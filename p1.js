/* نوّرت اللمبة — الصف الأول الإعدادي (علوم عربي + Science إنجليزي)
   ملف مستقل: بيتحمّل بعد كل ملفات الموقع، وبيمسك شاشات الصف الأول الإعدادي بس.
   المحتوى في ملفات p1c1.js .. p1c4.js (فصل لكل ملف، بالعربي والإنجليزي). */
(function () {
  'use strict';
  if (typeof render !== 'function' || typeof quizHtml !== 'function' || typeof gradeHtml !== 'function') return;

  var G = window.P1UNITS = window.P1UNITS || [];
  var SIM = window.P1SIM = window.P1SIM || {};
  var ST = window.P1STATE = window.P1STATE || { sim: {}, tab: {} };
  var EXU = { n: '\u2605', t: { ar: 'امتحان آخر المنهج', en: 'End-of-term exam' } };
  /* أسماء صفوف المرحلة الإعدادية بالإنجليزي: Prep 1/2/3 بدل Grade 1/2/3 */
  var prevGname = gname;
  gname = function (g) {
    if (g === 'p1' || g === 'p2' || g === 'p3') {
      var ar = { p1: 'الصف الأول', p2: 'الصف الثاني', p3: 'الصف الثالث' };
      return lang === 'ar' ? ar[g] : 'Prep ' + g.slice(1);
    }
    return prevGname(g);
  };
  function exam() {
    return { id: 'p1exam', t: { ar: 'امتحان شامل على المنهج كله', en: 'Full exam on the whole curriculum' },
      q: window.P1EXAM || [] };
  }

  function isP1(v) { return v === 'p1' || v === 'p1exam' || /^p1[u-]/.test(String(v)); }
  function unit(id) { var m = /^p1u(\d+)$/.exec(id); return m ? G[+m[1] - 1] : null; }
  function lesson(id) {
    if (id === 'p1exam') return { u: EXU, l: exam() };
    for (var i = 0; i < G.length; i++) for (var j = 0; j < G[i].l.length; j++) if (G[i].l[j].id === id) return { u: G[i], l: G[i].l[j] };
    return null;
  }
  function tt(o) { return o == null ? '' : typeof o === 'string' ? o : (o[lang] || o.ar || o.en || ''); }
  function cnt() {
    var n = 0, q = 0;
    G.forEach(function (u) { u.l.forEach(function (l) { n++; q += (l.q || []).length; }); });
    return { n: n, q: q };
  }

  function pluralAr(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return n + ' ' + few;
    return n + ' ' + many;
  }
  function cntTxt(n, isAr) {
    return isAr ? pluralAr(n, 'درس', 'درسان', 'دروس', 'درسًا') : (n === 1 ? '1 lesson' : n + ' lessons');
  }
  function qTxt(n, isAr) {
    return isAr ? pluralAr(n, 'سؤال', 'سؤالان', 'أسئلة', 'سؤالًا') : (n === 1 ? '1 question' : n + ' questions');
  }

  /* ---------- نصوص الواجهة ---------- */
  function w(ar, en) { return lang === 'ar' ? ar : en; }

  /* ---------- الشرح ---------- */
  function secHtml6(s) {
    var out = s.h ? '<h3>' + esc(tt(s.h)) + '</h3>' : '';
    (s.p || []).forEach(function (p) { out += '<p>' + esc(tt(p)) + '</p>'; });
    if (s.ul && s.ul.length) out += '<ul>' + s.ul.map(function (x) { return '<li>' + esc(tt(x)) + '</li>'; }).join('') + '</ul>';
    if (s.steps && s.steps.length) out += '<ol class="stp">' + s.steps.map(function (x) { return '<li><b>' + esc(tt(x[0])) + '</b><br>' + esc(tt(x[1])) + '</li>'; }).join('') + '</ol>';
    if (s.def) out += '<div class="def"><b>' + w('ماذا نعني بـ', 'What is meant by') + ' ' + esc(tt(s.def.t)) + '?</b><br>' + esc(tt(s.def.d)) + '</div>';
    if (s.gr && s.gr.length) out += s.gr.map(function (x) {
      return '<div class="gr"><b>' + w('علل:', 'Give reason:') + '</b> ' + esc(tt(x[0])) + '<br><span>' + esc(tt(x[1])) + '</span></div>';
    }).join('');
    if (s.tbl) {
      out += '<div class="tw"><table><tr>' + s.tbl.head.map(function (h) { return '<th>' + esc(tt(h)) + '</th>'; }).join('') + '</tr>' +
        s.tbl.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return (i ? '<td>' : '<th>') + esc(tt(c)) + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table></div>';
    }
    if (s.note) out += '<div class="note"><strong>' + esc(tt(s.note[0])) + '</strong><br>' + esc(tt(s.note[1])) + '</div>';
    return out;
  }

  /* ---------- التجارب التفاعلية ---------- */
  function simState(id) { return ST.sim[id] || (ST.sim[id] = { a: 0 }); }
  function simCss() {
    if (document.getElementById('p1simcss')) return;
    var el = document.createElement('style');
    el.id = 'p1simcss';
    el.textContent = '.p1s-legend{margin:6px 0 0;font-size:12.5px;color:#585254;line-height:1.6}' +
      '.p1s-cap{margin:4px 0 0;font-size:12px;color:#585254;text-align:center}' +
      '.p1s-row2{display:flex;gap:8px;align-items:flex-start;justify-content:center;flex-wrap:wrap}' +
      '.p1s-row2>div{flex:1 1 40%;max-width:210px}' +
      '.p1s-row2 svg{width:100%;height:auto;display:block}' +
      '.p1s-rngrow{display:grid;gap:6px;font-size:14px;font-weight:700;color:#0f8c80}' +
      '.p1s-rng{width:100%;height:36px;accent-color:#19b5a5}' +
      '.p1s-slide{transition:transform .5s ease}' +
      '.p1s-spin{animation:p1spin 9s linear infinite}' +
      '.p1s-pulse{animation:p1pulse 2.4s ease-in-out infinite}' +
      '.p1s-bub{animation:p1bub 2.6s ease-in infinite}' +
      '@keyframes p1spin{to{transform:rotate(360deg)}}' +
      '@keyframes p1pulse{50%{opacity:.6}}' +
      '@keyframes p1bub{0%{transform:translateY(0);opacity:0}30%{opacity:1}100%{transform:translateY(-46px);opacity:0}}' +
      '@media(prefers-reduced-motion:reduce){.p1s-spin,.p1s-pulse,.p1s-bub{animation:none}.p1s-slide{transition:none}}';
    document.head.appendChild(el);
  }
  function simHtml(id) {
    var f = SIM[id];
    if (!f) return '';
    simCss();
    return f(simState(id), lang === 'ar');
  }
  function setVals(s, key, val) {
    var ks = String(key).split(','), vs = String(val).split(',');
    for (var i = 0; i < ks.length; i++) {
      var v = vs[i];
      s[ks[i]] = (v !== '' && !isNaN(+v)) ? +v : v;
    }
  }
  window.p1pick = function (sim, key, val) {
    setVals(simState(sim), key, val);
    if (window.render2) window.render2(); else render();
  };
  /* شرائح التحكم داخل التجربة: تحديث الرسم والنتيجة فقط من غير إعادة رسم الصفحة */
  function simRefresh(rng) {
    var id = rng.getAttribute('data-p1sim'), key = rng.getAttribute('data-p1rng');
    if (!id || !key || !SIM[id]) return;
    var st = simState(id), isAr = lang === 'ar';
    setVals(st, key, rng.value);
    var box = rng.closest('.sim');
    if (!box) return;
    var vw = box.querySelector('[data-p1view]');
    if (vw && SIM[id].view) vw.innerHTML = SIM[id].view(st, isAr);
    var ot = box.querySelector('[data-p1out]');
    if (ot && SIM[id].out) ot.innerHTML = SIM[id].out(st, isAr);
    var lb = box.querySelector('[data-p1lbl]');
    if (lb && SIM[id].lbl) lb.textContent = SIM[id].lbl(st, key, isAr);
  }

  /* ---------- شاشة الفصل ---------- */
  function gradeHtml6() {
    var c = cnt();
    return '<h2>' + esc(gname('p1')) + '</h2><div class="sub">' + esc(cntTxt(c.n, lang === 'ar') + w(' في ' + G.length + ' فصول • ', ' in ' + G.length + ' chapters • ') + qTxt(c.q, lang === 'ar')) + '</div><div class="grid">' +
      G.map(function (u, i) {
        var qs = 0; u.l.forEach(function (l) { qs += (l.q || []).length; });
        return '<a href="#" class="card" style="--c:' + COL[(i) % COL.length] + '" data-act="go:p1u' + u.n + '"><b class="ico num">' + u.n + '</b><strong>' + esc(tt(u.t)) + '</strong><span>' +
          esc(cntTxt(u.l.length, lang === 'ar') + ' • ' + qTxt(qs, lang === 'ar')) + '</span></a>';
      }).join('') +
      '<a href="#" class="card q" style="--c:#ffb400" data-act="go:p1exam"><b class="ico">' + (typeof ic === 'function' ? ic('quiz') : '\u2605') + '</b><strong>' + w('امتحان آخر المنهج', 'End-of-term exam') + '</strong><span>' + esc(w((window.P1EXAM || []).length + ' سؤالًا من كل الوحدات', (window.P1EXAM || []).length + ' questions from all units')) + '</span></a></div>';
  }
  var COL = ['#19b5a5', '#f08a24', '#7c5cff', '#e8554e', '#2f8fe0', '#9a6a43', '#19b5a5', '#f08a24', '#7c5cff', '#e8554e'];

  /* ---------- شاشة الوحدة ---------- */
  function unitHtml(u) {
    var i = u.n - 1, out = '<div class="hero" style="--c:' + COL[i % COL.length] + '"><b class="ico big num">' + u.n + '</b><div><div class="sub">' + esc(gname('p1')) + '</div><h2>' + esc(tt(u.t)) + '</h2></div></div><div class="grid">';
    u.l.forEach(function (l, j) {
      var q = (l.q || []).length;
      out += '<a href="#" class="card" style="--c:' + COL[i % COL.length] + '" data-act="go:' + l.id + '"><b class="ico num">' + (j + 1) + '</b><strong>' + esc(tt(l.t)) + '</strong><span>' +
        esc(w('شرح + ' + (l.sim ? 'تجربة + ' : '') + 'اختبار (' + qTxt(q, true) + ')', 'Explanation + ' + (l.sim ? 'experiment + ' : '') + 'quiz (' + qTxt(q, false) + ')')) + '</span></a>';
    });
    return out + '</div><div class="btns">' + btn(w('العودة إلى الفصول', 'Back to chapters'), 'go:p1') + '</div>';
  }

  /* ---------- شاشة الدرس ---------- */
  function lessonHtml6(x) {
    var u = x.u, l = x.l, i = u.n - 1, c = (l.id === 'p1exam') ? '#ffb400' : COL[i % COL.length];
    var tab = ST.tab[l.id] || (l.id === 'p1exam' ? 'quiz' : 'explain');
    var qn = (l.q || []).length;
    var out = '<div class="hero" style="--c:' + c + '"><b class="ico big num">' + u.n + '</b><div><div class="sub">' + esc(tt(u.t)) + '</div><h2>' + esc(tt(l.t)) + '</h2></div></div>' +
      '<div class="tabs"><button type="button" class="' + (tab === 'explain' ? 'on' : '') + '" data-p1tab="explain">' + w('الشرح', 'Explanation') + '</button>' +
      '<button type="button" class="' + (tab === 'quiz' ? 'on' : '') + '" data-p1tab="quiz">' + esc(w('اختبر نفسك', 'Quiz')) + ' (' + qn + ')</button></div>';
    if (tab === 'quiz') {
      out += '<div class="sim">' + quizHtml(l.id).replace(/<p>[^<]*<small>\([^<]*\)<\/small><\/p>/g, '') + '</div>' +
        '<div class="btns">' + btn(w('العودة إلى الدروس', 'Back to lessons'), (l.id === 'p1exam') ? 'go:p1' : 'go:p1u' + u.n) + '</div>';
      return out;
    }
    var dir = lang === 'ar' ? 'rtl' : 'ltr', secs = l.sec || [], at = (typeof l.simAt === 'number') ? l.simAt : 0;
    out += '<div dir="' + dir + '">';
    secs.forEach(function (s, i) {
      out += secHtml6(s);
      if (l.sim && i === at) out += simHtml(l.sim);
    });
    if (l.sim && !secs.length) out += simHtml(l.sim);
    out += '</div>';
    if (l.vocab && l.vocab.length) {
      out += '<h3>' + w('الكلمات (إنجليزي / عربي)', 'Words (English / Arabic)') + '</h3><div class="voc">' +
        l.vocab.map(function (v) { return '<span><b>' + esc(v[0]) + '</b> ' + esc(v[1]) + '</span>'; }).join('') + '</div>';
    }
    var backTo = (l.id === 'p1exam') ? 'go:p1' : 'go:p1u' + u.n;
    return out + '<div class="btns">' + btn(w('العودة إلى الدروس', 'Back to lessons'), backTo) + '<button type="button" class="btn primary" data-p1tab="quiz">' + esc(w('اختبر نفسك', 'Quiz')) + '</button>' + '</div>';
  }

  /* ---------- الأسئلة ---------- */
  /* توزيع الإجابة الصحيحة على أ/ب/ج بشكل متوازن وثابت لكل درس
     (لا يبدأ دائمًا بنفس الحرف، ولا تتكرر نفس الإجابة أكثر من مرتين متتاليتين) */
  function balancedOrder(id, n) {
    var seed = 7;
    for (var i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) & 0x7fffffff;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    var counts = [0, 0, 0];
    for (var k = 0; k < n; k++) counts[k % 3]++;
    var bag = [];
    counts.forEach(function (c, idx) { for (var j = 0; j < c; j++) bag.push(idx); });
    for (var t = 0; t < 300; t++) {
      for (var i2 = bag.length - 1; i2 > 0; i2--) { var j2 = Math.floor(rnd() * (i2 + 1)), tmp = bag[i2]; bag[i2] = bag[j2]; bag[j2] = tmp; }
      var ok = true;
      for (var i3 = 2; i3 < bag.length; i3++) if (bag[i3] === bag[i3 - 1] && bag[i3] === bag[i3 - 2]) ok = false;
      if (ok) break;
    }
    return bag;
  }
  function qlist6(id) {
    var x = lesson(id);
    if (!x) return [];
    var qs = x.l.q || [];
    var order = balancedOrder(id, qs.length);
    return qs.map(function (t, i) {
      var o = (t.o || []).slice(), target = order[i] % Math.max(1, o.length);
      var right = o[t.r], others = o.filter(function (_, k) { return k !== t.r; });
      var mixed = [], oi = 0;
      for (var k = 0; k < o.length; k++) mixed.push(k === target ? right : others[oi++]);
      return { l: id, q: t.q, opts: mixed, right: target, line: t.line || '', page: '' };
    });
  }

  /* ---------- الهيكل: التنقل والرندر ---------- */
  var prevGrade = gradeHtml, prevStage = stageHtml, prevCrumbs = crumbs, prevRender = render, prevQ = qlist;

  gradeHtml = function (g) { return g === 'p1' && G.length ? gradeHtml6() : prevGrade(g); };

  stageHtml = function (s) {
    var out = prevStage(s);
    if (s !== 'prep' || !G.length) return out;
    var c = cnt();
    return out.replace(/(data-act="go:p1">[\s\S]*?<span>)[^<]*(<\/span>)/, '$1' + esc(w(G.length + ' وحدات • ' + cntTxt(c.n, true), G.length + ' chapters • ' + cntTxt(c.n, false))) + '$2');
  };

  crumbs = function () {
    if (!isP1(view)) return prevCrumbs();
    var t = '<a href="#" data-act="go:home">' + esc(tt(HOME)) + '</a>' +
      '<a href="#" data-act="go:prep">' + esc(tt(STG.prep.n)) + '</a>' +
      '<a href="#" data-act="go:p1"' + (view === 'p1' ? ' class="cur"' : '') + '>' + esc(gname('p1')) + '</a>';
    var u = unit(view) || ((lesson(view) || {}).u);
    if (u === EXU) u = null;
    if (u) t += '<a href="#" data-act="go:p1u' + u.n + '"' + (view === 'p1u' + u.n ? ' class="cur"' : '') + '>' + esc(tt(u.t)) + '</a>';
    var x = lesson(view);
    if (x) t += '<a href="#" class="cur">' + esc(tt(x.l.t)) + '</a>';
    return '<nav>' + t + '</nav>';
  };

  qlist = function (id) { return isP1(id) ? qlist6(id) : prevQ(id); };

  render = function () {
    if (!isP1(view) || !G.length) return prevRender();
    var body;
    if (view === 'p1') body = gradeHtml6();
    else if (unit(view)) body = unitHtml(unit(view));
    else if (lesson(view)) body = lessonHtml6(lesson(view));
    else { view = 'p1'; body = gradeHtml6(); }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('app').innerHTML = '<div class="page">' + brand() +
      '<div class="lang"><button type="button" class="' + (lang === 'en' ? 'on' : '') + '" data-act="lang:en">English</button><button type="button" class="' + (lang === 'ar' ? 'on' : '') + '" data-act="lang:ar">العربية</button></div>' +
      '<h1>' + esc(tt(ui.title)) + '</h1><p class="intro">' + esc(tt(ui.intro)) + '</p>' + crumbs() +
      '<main>' + body + '</main><p class="foot">' + esc(tt(ui.note)) + '</p></div>';
  };

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-p1tab]');
    if (t && lesson(view)) {
      e.preventDefault();
      ST.tab[view] = t.getAttribute('data-p1tab');
      render();
      window.scrollTo(0, 0);
      return;
    }
    var g = e.target.closest('[data-p1pick]');
    if (g) {
      e.preventDefault();
      window.p1pick(g.getAttribute('data-p1sim'), g.getAttribute('data-p1pick'), g.getAttribute('data-v'));
    }
  });
  document.addEventListener('input', function (e) {
    var r = e.target.closest ? e.target.closest('[data-p1rng]') : null;
    if (r) simRefresh(r);
  });
  document.addEventListener('change', function (e) {
    var r = e.target.closest ? e.target.closest('[data-p1rng]') : null;
    if (r) simRefresh(r);
  });

  if (typeof render2 !== 'function') window.render2 = function () { var y = window.scrollY; render(); window.scrollTo(0, y); };
  setTimeout(function () { try { render(); } catch (e) { } }, 0);
})();
