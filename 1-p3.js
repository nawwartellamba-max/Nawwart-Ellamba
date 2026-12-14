/* Prep 3 - Unit 4 exam pages (Arabic). Load this after every other site script. */
(function () {
  if (typeof render !== 'function' || typeof quizHtml !== 'function' || typeof gradeHtml !== 'function') return;
  var UNIT = 'الوحدة الرابعة: تأريخ كوكب الأرض';
  var TITLE = {
    'p3u4-1': { h: 'الدرس الأول: السجل الحفري', n: '1' },
    'p3u4-2': { h: 'الدرس الثاني: الأزمنة الجيولوجية — مقياس الزمن الجيولوجي', n: '2' }
  };
  var IDS = ['p3u4-1', 'p3u4-2'];
  var prevQlist = qlist, prevGrade = gradeHtml, prevStage = stageHtml, prevRender = render, prevQuiz = quizHtml;

  function data(id) { return (window.P3Q || {})[id] || []; }

  qlist = function (id) {
    var q = data(id);
    if (!q.length) return prevQlist(id);
    return q.map(function (t) {
      return {
        l: id,
        q: { ar: t[0], en: t[0] },
        opts: t[1].map(function (o) { return { ar: o, en: o }; }),
        right: t[2],
        line: { ar: t[3] || '', en: t[3] || '' },
        page: ''
      };
    });
  };

  quizHtml = function (id) {
    var out = prevQuiz(id);
    var bank = data(id);
    if (!bank.length || !out) return out;
    var st = qs(id);
    if (!st || st.i >= bank.length) return out;
    if (st.pick !== null) {
      var t = bank[st.idx ? st.idx[st.i] : st.i];
      if (t && t[3]) {
        out = out.replace(/(<div class="result" role="status"><p class="win">[\s\S]*?<\/p>)/, '$1<p>' + esc(t[3]) + '</p>');
      }
    }
    return out.replace(/(<p class="score">[\s\S]*?)النتيجة/, '$1نقاطك حتى الآن');
  };

  gradeHtml = function (g) {
    if (g !== 'p3') return prevGrade(g);
    var out = '<h2>' + esc('الصف الثالث الإعدادي') + '</h2><div class="sub">' + esc(UNIT) + '</div><div class="grid">';
    var any = 0;
    IDS.forEach(function (id, i) {
      var n = data(id).length;
      if (!n) return;
      any++;
      out += '<a href="#" class="card" style="--c:' + (i ? '#7c5cff' : '#2f8fe0') + '" data-act="go:' + id + '">' +
        '<b class="ico num">' + TITLE[id].n + '</b><strong>' + esc(TITLE[id].h) + '</strong>' +
        '<span>' + esc(n + ' سؤالًا') + '</span></a>';
    });
    out += '</div>';
    if (!any) out += '<div class="note">' + esc('الامتحان سيتوفر قريبًا.') + '</div>';
    return out;
  };

  stageHtml = function (s) {
    var out = prevStage(s);
    if (s !== 'prep') return out;
    return out.replace(/(data-act="go:p3">[\s\S]*?<span>)[^<]*(<\/span>)/, '$1' + esc(UNIT) + '$2');
  };

  function examHtml(id) {
    var n = data(id).length;
    var h = '<div class="hero" style="--c:' + (id === 'p3u4-1' ? '#2f8fe0' : '#7c5cff') + '">' +
      '<b class="ico big num">' + TITLE[id].n + '</b><div><div class="sub">' + esc(UNIT) + '</div>' +
      '<h2>' + esc(TITLE[id].h) + '</h2></div></div>';
    h += '<div class="note"><strong>' + esc('امتحان') + '</strong><br>' +
      esc(n + ' سؤالًا اختيار من متعدد، لكل سؤال إجابة واحدة صحيحة. النتيجة تظهر فى النهاية، مع مراجعة الأسئلة التى أخطأت فيها.') + '</div>';
    h += '<div class="sim">' + quizHtml(id) + '</div>';
    h += '<div class="btns">' + btn('العودة إلى الامتحانات', 'go:p3') + '</div>';
    return h.replace(/\((?:الكتاب يقول)[,،]?\s*\)/g, '');
  }

  function navHtml(v) {
    var t = '<a href="#" data-act="go:home">' + esc(T(HOME)) + '</a>' +
      '<a href="#" data-act="go:prep">' + esc(T(STG.prep.n)) + '</a>' +
      '<a href="#"' + (v === 'p3' ? ' class="cur"' : '') + ' data-act="go:p3">' + esc('الثالث الإعدادي') + '</a>';
    if (TITLE[v]) t += '<a href="#" class="cur">' + esc(TITLE[v].h) + '</a>';
    return t;
  }

  var savedLang = null;

  render = function () {
    if (view !== 'p3' && !TITLE[view]) {
      if (savedLang !== null) { lang = savedLang; savedLang = null; }
      return prevRender();
    }
    if (savedLang === null) savedLang = lang;
    var v = view;
    lang = 'ar';
    view = 'home';
    try { prevRender(); } finally { view = v; }
    var main = document.querySelector('#app main');
    if (main) {
      main.innerHTML = (v === 'p3') ? gradeHtml('p3') : examHtml(v);
      main.setAttribute('dir', 'rtl');
    }
    var nav = document.querySelector('#app nav');
    if (nav) nav.innerHTML = navHtml(v);
    var lg = document.querySelector('#app .lang');
    if (lg) lg.style.display = 'none';
    document.documentElement.dir = 'rtl';
  };
})();
