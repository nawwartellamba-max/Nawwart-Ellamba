/* تحميل الصفوف عند الحاجة - نوّرت اللمبة
   كل صف بملفات بينزّل أول ما الطالب يفتحه، وبيتم تحميله فى الخلفية بعد ما الرئيسية تفتح
   عشان الضغط يبقى فورى. لو الطالب ضغط قبل ما التحميل يخلص، بنستناه ونكمّل لوحدنا. */
(function () {
  var G = {
    g6: ['g6.js','g6c1.js','g6c2.js','g6c3.js','g6c4.js','g6c5.js','g6c6.js','g6c7.js','g6c8.js','g6c9.js','g6c10.js','g6x.js'],
    p1: ['p1.js','p1c1.js?v=4','p1c2.js?v=4','p1c3.js?v=4','p1c4.js?v=4','p1x.js'],
    p2: ['p2.js','p2c1.js?v=2','p2c2.js?v=2','p2c3.js?v=2','p2c4.js?v=2','p2x.js'],
    p3: ['p3.js?v=4','p3c1.js?v=4','p3c2.js?v=4','p3c3.js?v=4','p3c4.js?v=4','p3x.js']
  };
  var state = {}, done = {}, busy = false;

  function loadOne(src) {
    return new Promise(function (res) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = s.onerror = function () { res(); };
      document.head.appendChild(s);
    });
  }

  function loadGroup(name) {
    if (state[name]) return state[name];
    state[name] = new Promise(function (res) {
      var files = G[name] || [], i = 0;
      (function next() {
        if (i >= files.length) { done[name] = 1; res(); return; }
        loadOne(files[i++]).then(function () { setTimeout(next, 30); });
      })();
    });
    return state[name];
  }

  /* التحميل فى الخلفية بعد ما الرئيسية تظهر، صف ورا صف */
  function prefetch() {
    if (busy) return; busy = true;
    var order = ['g6', 'p1', 'p2', 'p3'];
    (function next() {
      var name = order.shift();
      if (!name) { busy = false; return; }
      loadGroup(name).then(function () { setTimeout(next, 200); });
    })();
  }

  function start() {
    var go = function () {
      if ('requestIdleCallback' in window) requestIdleCallback(prefetch, { timeout: 1500 });
      else setTimeout(prefetch, 400);
    };
    if (document.readyState === 'complete') go();
    else addEventListener('load', function () { setTimeout(go, 200); });
  }
  start();

  /* الشاشة: لو الصف مش محمّل، بنحمّله الأول وبعدين نرسم - من غير ما الطالب يحس بحاجة */
  var base = window.render;
  if (typeof base === 'function') {
    window.render = function () {
      var v = String(window.view || '');
      var need = /^g6/.test(v) ? 'g6' : /^p1/.test(v) ? 'p1' : /^p2/.test(v) ? 'p2' : /^p3/.test(v) ? 'p3' : null;
      if (need && !done[need]) {
        var app = document.getElementById('app');
        var t = setTimeout(function () { if (app) app.style.opacity = '0.6'; }, 150);
        loadGroup(need).then(function () {
          clearTimeout(t);
          if (app) app.style.opacity = '';
          base();
        });
        return;
      }
      return base.apply(this, arguments);
    };
  }
})();
