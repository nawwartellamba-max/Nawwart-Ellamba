/* تحميل الصفوف عند الحاجة - نوّرت اللمبة (نسخة ٢)
   إيه اللي اتغيّر عن النسخة القديمة:
   - مفيش تنزيل لكل الصفوف السبعة في الخلفية بعد فتح الموقع (ده كان بيحمّل ~٣ ميجا
     ويبطّئ/يعلّق التطبيق على الموبايل). دلوقتي بنحمّل صف واحد بس: آخر صف فتحه الطالب.
   - التحميل بقى متوازي (٦ ملفات مع بعض) بدل ملف ورا ملف، والترتيب زي ما هو.
   - شاشة تحميل واضحة بدل تعتيم الصفحة، وبترجع تختفي أول ما الصف يخلص.
   - بنتجاهل التحميل في الخلفية لو النت بطيء أو الطالب مفعّل توفير البيانات. */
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

 var PAR = 6;                 /* عدد الملفات اللي بتتحمّل مع بعض */
 var IDLE_MS = 3000;          /* نستنى الصفحة تهدى شوية قبل تحميل الخلفية */
 var loaded = {}, done = {}, pending = {}, quizReady = 0, booting = 0;

 function loadFile(src) {
  return new Promise(function (res) {
   if (loaded[src]) { res(); return; }
   loaded[src] = 1;
   var s = document.createElement('script');
   s.src = src;
   s.async = false;           /* async=false معناها: التنفيذ بترتيب الإضافة */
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
    var files = G[name] || [], total = files.length, i = 0, running = 0, finished = 0;
    if (!total) { done[name] = 1; after(name); res(); return; }
    function pump() {
     while (running < PAR && i < total) {
      running++;
      loadFile(files[i++]).then(function () {
       running--; finished++;
       if (finished >= total) { done[name] = 1; after(name); res(); }
       else pump();
      });
     }
    }
    pump();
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
  if (v === 'home') return [];
  if (v === 'primary') return ar ? ['g4', 'g5', 'ar5', 'g6'] : ['g4', 'g5', 'g6'];
  if (v === 'prep') return ['p1', 'p2', 'p3'];
  var g = groupOf(v);
  if (!g) return [];
  if (g === 'g5' && ar) return ['g5', 'ar5'];
  return [g];
 }

 /* الشاشة دي بتاعة أنهي صف */
 function groupOf(v) {
  v = String(v || '');
  if (v === 'g4' || /^c\d/.test(v) || v === 'quiz' || v === 'wind' || v === 'force' ||
      v === 'rubber' || v === 'soil') return 'g4';
  if (v === 'g5' || /^f\d/.test(v)) return 'g5';
  if (v === 'g6' || /^g6/.test(v)) return 'g6';
  if (/^p1/.test(v)) return 'p1';
  if (/^p2/.test(v)) return 'p2';
  if (/^p3/.test(v)) return 'p3';
  return null;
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

 /* ستايل شاشة التحميل - جوه الملف ده عشان مفيش ملف تاني يتلمس */
 function injectLoaderCSS() {
  if (document.getElementById('nl-load-css')) return;
  var st = document.createElement('style');
  st.id = 'nl-load-css';
  st.textContent = '.nlload{display:flex;align-items:center;justify-content:center;gap:12px;padding:64px 16px;' +
   'font:inherit;font-weight:700;color:#251f21;opacity:.85}' +
   '.nlspin{width:26px;height:26px;border-radius:50%;border:4px solid #d8f3ef;border-top-color:#19b5a5;' +
   'animation:nlspin .8s linear infinite;display:inline-block}' +
   '@keyframes nlspin{to{transform:rotate(360deg)}}';
  document.head.appendChild(st);
 }

 function showLoader() {
  var app = document.getElementById('app');
  if (!app || app.querySelector('.nlload')) return;
  var ar = window.lang === 'ar';
  app.innerHTML = '<div class="nlload"><span class="nlspin"></span><span>' +
   (ar ? 'لحظة… بنحمّل الدروس' : 'One moment… loading') + '</span></div>';
 }

 /* الشاشة: لو الصف مش محمّل، بنحمّله الأول وبعدين نرسم */
 var base = window.render;
 if (typeof base === 'function') {
  window.render = function () {
   var need = needFor(window.view);
   if (need.length && !allDone(need)) {
    injectLoaderCSS();
    if (!booting) {
     booting = 1;
     showLoader();
    }
    Promise.all(need.map(loadGroup)).then(function () {
     booting = 0;
     if (typeof window.render === 'function') window.render();
    });
    return;
   }
   booting = 0;
   var r = base.apply(this, arguments);
   rememberGrade();
   return r;
  };
 }
 /* عشان شاشة التحميل متفضلش عالقة لو حصل خطأ */
 addEventListener('error', function () { booting = 0; });

 /* بنفتكر آخر صف فتحه الطالب عشان نحمّله في الخلفية */
 function rememberGrade() {
  var g = groupOf(window.view);
  if (!g) return;
  try { localStorage.setItem('nl-last-grade', g); } catch (e) {}
 }

 /* التحميل في الخلفية: صف واحد بس - آخر صف فتحه الطالب (أو رابعة أول مرة) */
 function prefetch() {
  var c = navigator.connection;
  if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return;
  if (navigator.deviceMemory && navigator.deviceMemory <= 2) return;
  if (window.view && window.view !== 'home') return;   /* الطالب بدأ يتنقّل - منزحمهوش */
  var last = null;
  try { last = localStorage.getItem('nl-last-grade'); } catch (e) {}
  var name = (last && G[last]) ? last : 'g4';
  loadGroup(name);
 }

 function start() {
  var go = function () {
   if ('requestIdleCallback' in window) requestIdleCallback(prefetch, { timeout: IDLE_MS });
   else setTimeout(prefetch, IDLE_MS);
  };
  if (document.readyState === 'complete') setTimeout(go, IDLE_MS);
  else addEventListener('load', function () { setTimeout(go, IDLE_MS); });
 }
 start();
})();
