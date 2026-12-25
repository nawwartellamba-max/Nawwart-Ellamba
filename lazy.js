/* تحميل الصفوف عند الحاجة - نوّرت اللمبة
   كل صف بملفات بينزّل أول ما الطالب يفتحه، ومفيش صف بيتحمّل قبل كده.
   بعد ما الرئيسية تظهر بنحمّل باقي الصفوف في الخلفية صف ورا صف،
   عشان الضغط على أي صف تاني يبقى فوري. لو الطالب ضغط قبل ما التحميل يخلص،
   بنستناه ونكمّل لوحدنا - من غير ما الطالب يحس بحاجة.
   ترتيب الملفات جوه كل صف هو نفس ترتيبها القديم في index.html بالظبط،
   لأن ملفات الموقع بتزوّد على بعضها (كل ملف بيلف اللي قبله). */
(function () {
 var G = {
   g4: ['s02.js','s03.js','s04.js','s05.js','s06.js','s07.js','s08.js','s09.js','s10.js',
      's11.js','s12.js','s13.js','s14.js','s15.js','s16.js','s17.js','s18.js','s19.js','s20.js',
      's21.js','s22.js','s23.js','s24.js','s25.js','s26.js','ar4q.js','sim1.js','sim2.js',
      'sim3.js','sim4.js','sim5.js','g4e.js','g4a.js?v=9','g4a2.js?v=9','g4a3.js?v=9',
      'g4b.js?v=9','g4c.js?v=9','g4c2.js?v=9','g4c3.js?v=9','g4d.js?v=9','g4d2.js?v=9',
      'g4d3.js?v=9'],
   g5: ['d1.js','d2.js','d3.js','d4.js','d5.js','d6.js','d7.js','d8.js','d9.js','sim1.js',
      'sim2.js','sim3.js','sim4.js','sim5.js','g5sim.js?v=8','g5x0.js?v=1','g5x1.js?v=1',
      'g5x2.js?v=1','g5x3.js?v=1','g5x4.js?v=1','g5x5.js?v=1','g5x6.js?v=1','g5x7.js?v=1',
      'g5b.js','g5.js?v=2'],
   ar5: ['ar5.js','ar5t.js','ar5d1.js','ar5d2.js','ar5d3.js','ar5d4.js','ar5d5.js','ar5d6.js',
      'ar5d7.js','ar5d8.js','ar5d9.js','ar5d10.js','ar5d11.js','ar5d12.js','ar5d13.js',
      'ar5d14.js','ar5d15.js','ar5d16.js','ar5d17.js','ar5d18.js','ar5d19.js','ar5d20.js',
      'ar5d21.js','ar5d22.js','ar5d23.js','ar5d24.js','ar5d25.js','ar5d26.js','ar5d27.js',
      'ar5d28.js','ar5d29.js','ar5d30.js','ar5d31.js','ar5d32.js','ar5d33.js','ar5d34.js',
      'ar5d35.js','ar5d36.js','ar5d37.js','ar5d38.js','ar5d39.js','ar5d40.js','ar5q.js'],
   g6: ['g6.js','g6c1.js','g6c2.js','g6c3.js','g6c4.js','g6c5.js','g6c6.js','g6c7.js','g6c8.js',
      'g6c9.js','g6c10.js','g6x.js'],
   p1: ['p1.js','p1c1.js?v=4','p1c2.js?v=4','p1c3.js?v=4','p1c4.js?v=4','p1x.js'],
   p2: ['p2.js','p2c1.js?v=2','p2c2.js?v=2','p2c3.js?v=2','p2c4.js?v=2','p2x.js'],
   p3: ['p3.js?v=4','p3c1.js?v=4','p3c2.js?v=4','p3c3.js?v=4','p3c4.js?v=4','p3x.js']
 };

 /* صف محتاج صف تاني قبل منه (عربي خامسة بيزوّد على إنجليزي خامسة) */
 var DEPS = { ar5: ['g5'] };

 /* ترتيب التحميل في الخلفية */
 var ORDER = ['g4', 'g5', 'ar5', 'g6', 'p1', 'p2', 'p3'];

 var loaded = {}, done = {}, pending = {}, quizReady = 0;

 function loadFile(src) {
  return new Promise(function (res) {
   if (loaded[src]) { res(); return; }
   loaded[src] = 1;
   var s = document.createElement('script');
   s.src = src;
   s.async = false;
   s.onload = s.onerror = function () { res(); };
   document.head.appendChild(s);
  });
 }

 function loadGroup(name) {
  if (done[name]) return Promise.resolve();
  if (pending[name]) return pending[name];
  pending[name] = new Promise(function (res) {
   var deps = DEPS[name] || [];
   var chain = Promise.resolve();
   deps.forEach(function (d) { chain = chain.then(function () { return loadGroup(d); }); });
   chain.then(function () {
    var files = G[name] || [], i = 0;
    (function next() {
     if (i >= files.length) { done[name] = 1; after(name); res(); return; }
     loadFile(files[i++]).then(function () { setTimeout(next, 20); });
    })();
   });
  });
  return pending[name];
 }

 function allDone(list) {
  for (var i = 0; i < list.length; i++) { if (!done[list[i]]) return false; }
  return true;
 }

 /* الصفوف اللي الشاشة الحالية محتاجاها */
 function needFor(v) {
  v = String(v || '');
  var ar = window.lang === 'ar';
  if (v === 'home' || v === 'primary' || v === 'prep') {
   if (v === 'primary') return ar ? ['g4', 'g5', 'ar5', 'g6'] : ['g4', 'g5', 'g6'];
   if (v === 'prep') return ['p1', 'p2', 'p3'];
   return [];
  }
  if (/^c\d/.test(v) || v === 'quiz' || v === 'wind' || v === 'force' || v === 'rubber' || v === 'soil' || v === 'g4') return ['g4'];
  if (/^f\d/.test(v) || v === 'g5') return ar ? ['g5', 'ar5'] : ['g5'];
  if (/^g6/.test(v)) return ['g6'];
  if (/^p1/.test(v)) return ['p1'];
  if (/^p2/.test(v)) return ['p2'];
  if (/^p3/.test(v)) return ['p3'];
  return [];
 }

 /* حاجات بتتعمل مرة واحدة بعد ما الصف يخلص تحميله */
 function after(name) {
  if (name !== 'g4') return;
  try {
   /* s27 بيقرا CUR وقت التحميل، وملفات رابعة (s02) بتوصل بعده - فنوصّل المرجع تاني */
   if (window.SCI_CUR && window.CUR !== window.SCI_CUR) window.CUR = window.SCI_CUR;
   /* بنك أسئلة «اختبر نفسك» لرابعة بيتبنى من فصول CH وقت تحميل s27؛
      الفصول اللي وصلت بعده بنضيفها هنا بنفس الترتيب */
   if (!quizReady) {
    quizReady = 1;
    var CH = window.SCI_CH || {}, q = window.SCI_DATA && window.SCI_DATA.quiz;
    if (q) {
     var seen = {};
     q.forEach(function (x) { if (x && x.l) seen[x.l] = 1; });
     Object.keys(CH).forEach(function (k) {
      if (!/^c\d+-\d+$/.test(k) || seen[k] || !CH[k] || !CH[k].q) return;
      CH[k].q.forEach(function (t) {
       q.push({ l: k, q: { en: t[0] }, opts: t[1].map(function (e) { return { en: e }; }), right: t[2], line: { en: t[3] }, page: 'p' + t[4] });
      });
     });
    }
   }
  } catch (e) { }
 }

 /* الشاشة: لو الصف مش محمّل، بنحمّله الأول وبعدين نرسم - من غير ما الطالب يحس بحاجة */
 var base = window.render;
 if (typeof base === 'function') {
  window.render = function () {
   var need = needFor(window.view);
   if (need.length && !allDone(need)) {
    var app = document.getElementById('app');
    var t = setTimeout(function () { if (app) app.style.opacity = '0.6'; }, 150);
    Promise.all(need.map(loadGroup)).then(function () {
     clearTimeout(t);
     if (app) app.style.opacity = '';
     if (typeof window.render === 'function') window.render();
    });
    return;
   }
   return base.apply(this, arguments);
  };
 }

 /* التحميل في الخلفية بعد ما الرئيسية تظهر */
 function prefetch() {
  var c = navigator.connection;
  if (c && (c.saveData || c.effectiveType === 'slow-2g' || c.effectiveType === '2g')) return;
  var order = ORDER.slice();
  if (window.lang !== 'ar') order = order.filter(function (n) { return n !== 'ar5'; });
  (function next() {
   var name = order.shift();
   if (!name) return;
   loadGroup(name).then(function () { setTimeout(next, 300); });
  })();
 }

 function start() {
  var go = function () {
   if ('requestIdleCallback' in window) requestIdleCallback(prefetch, { timeout: 1500 });
   else setTimeout(prefetch, 600);
  };
  if (document.readyState === 'complete') go();
  else addEventListener('load', function () { setTimeout(go, 300); });
 }
 start();
})();
