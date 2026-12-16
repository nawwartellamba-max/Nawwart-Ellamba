/* نوّرت اللمبة — الصف السادس الابتدائي (علوم عربي + Science إنجليزي)
   ملف مستقل: بيتحمّل بعد كل ملفات الموقع، وبيمسك شاشات الصف السادس بس.
   المحتوى في ملفات g6c1.js .. g6c10.js (فصل لكل ملف، بالعربي والإنجليزي). */
(function () {
  'use strict';
  if (typeof render !== 'function' || typeof quizHtml !== 'function' || typeof gradeHtml !== 'function') return;

  var G = window.G6UNITS = window.G6UNITS || [];
  var SIM = window.G6SIM = window.G6SIM || {};
  var ST = window.G6STATE = window.G6STATE || { sim: {}, tab: {} };

  function isG6(v) { return v === 'g6' || v === 'g6final' || /^g6[u-]/.test(String(v)); }
  function unit(id) { var m = /^g6u(\d+)$/.exec(id); return m ? G[+m[1] - 1] : null; }
  function lesson(id) {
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
  function simHtml(id) {
    var f = SIM[id];
    if (!f) return '';
    return f(simState(id), lang === 'ar');
  }
  window.g6pick = function (sim, key, val) {
    var s = simState(sim);
    s[key] = val;
    if (window.render2) window.render2(); else render();
  };

  /* ---------- شاشة الفصل ---------- */
  function gradeHtml6() {
    var c = cnt();
    return '<h2>' + esc(gname('g6')) + '</h2><div class="sub">' + esc(cntTxt(c.n, lang === 'ar') + w(' في ' + G.length + ' فصول • ', ' in ' + G.length + ' chapters • ') + qTxt(c.q, lang === 'ar')) + '</div><div class="grid">' +
      G.map(function (u, i) {
        var qs = 0; u.l.forEach(function (l) { qs += (l.q || []).length; });
        return '<a href="#" class="card" style="--c:' + COL[(i) % COL.length] + '" data-act="go:g6u' + u.n + '"><b class="ico num">' + u.n + '</b><strong>' + esc(tt(u.t)) + '</strong><span>' +
          esc(cntTxt(u.l.length, lang === 'ar') + ' • ' + qTxt(qs, lang === 'ar')) + '</span></a>';
      }).join('') + '</div>' +
      '<div class="btns" style="margin-top:18px"><button type="button" class="btn primary" data-g6final onclick="if(window.g6Final){window.g6Final();}return false;">' + w('امتحان آخر المنهج', 'End-of-curriculum exam') + '</button></div>' +
      '<div class="note"><strong>' + w('امتحان آخر المنهج', 'End-of-curriculum exam') + '</strong><br>' + esc(w('أسئلة من كل دروس الصف السادس: ٣ أسئلة من كل درس على الأقل.', 'Questions from every Grade 6 lesson: at least 3 per lesson.')) + '</div>';
  }
  var COL = ['#19b5a5', '#f08a24', '#7c5cff', '#e8554e', '#2f8fe0', '#9a6a43', '#19b5a5', '#f08a24', '#7c5cff', '#e8554e'];

  /* ---------- شاشة الوحدة ---------- */
  function unitHtml(u) {
    var i = u.n - 1, out = '<div class="hero" style="--c:' + COL[i % COL.length] + '"><b class="ico big num">' + u.n + '</b><div><div class="sub">' + esc(gname('g6')) + '</div><h2>' + esc(tt(u.t)) + '</h2></div></div><div class="grid">';
    u.l.forEach(function (l, j) {
      var q = (l.q || []).length;
      out += '<a href="#" class="card" style="--c:' + COL[i % COL.length] + '" data-act="go:' + l.id + '"><b class="ico num">' + (j + 1) + '</b><strong>' + esc(tt(l.t)) + '</strong><span>' +
        esc(w('شرح + ' + (l.sim ? 'تجربة + ' : '') + 'اختبار (' + qTxt(q, true) + ')', 'Explanation + ' + (l.sim ? 'experiment + ' : '') + 'quiz (' + qTxt(q, false) + ')')) + '</span></a>';
    });
    return out + '</div><div class="btns">' + btn(w('العودة إلى الفصول', 'Back to chapters'), 'go:g6') + '</div>';
  }

  /* ---------- شاشة الدرس ---------- */
  function lessonHtml6(x) {
    var u = x.u, l = x.l, i = u.n - 1, c = COL[i % COL.length];
    var tab = ST.tab[l.id] || 'explain';
    var qn = (l.q || []).length;
    var out = '<div class="hero" style="--c:' + c + '"><b class="ico big num">' + u.n + '</b><div><div class="sub">' + esc(tt(u.t)) + '</div><h2>' + esc(tt(l.t)) + '</h2></div></div>' +
      '<div class="tabs"><button type="button" class="' + (tab === 'explain' ? 'on' : '') + '" data-g6tab="explain">' + w('الشرح', 'Explanation') + '</button>' +
      '<button type="button" class="' + (tab === 'quiz' ? 'on' : '') + '" data-g6tab="quiz">' + esc(w('اختبر نفسك', 'Quiz')) + ' (' + qn + ')</button></div>';
    if (tab === 'quiz') {
      out += '<div class="sim">' + quizHtml(l.id).replace(/<p>[^<]*<small>\([^<]*\)<\/small><\/p>/g, '') + '</div>' +
        '<div class="btns">' + btn(w('العودة إلى الدروس', 'Back to lessons'), 'go:g6u' + u.n) + '</div>';
      return out;
    }
    if (l.sim) out += simHtml(l.sim);
    out += '<div dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '">';
    (l.sec || []).forEach(function (s) { out += secHtml6(s); });
    out += '</div>';
    if (l.vocab && l.vocab.length) {
      out += '<h3>' + w('الكلمات (إنجليزي / عربي)', 'Words (English / Arabic)') + '</h3><div class="voc">' +
        l.vocab.map(function (v) { return '<span><b>' + esc(v[0]) + '</b> ' + esc(v[1]) + '</span>'; }).join('') + '</div>';
    }
    return out + '<div class="btns">' + btn(w('العودة إلى الدروس', 'Back to lessons'), 'go:g6u' + u.n) + '<button type="button" class="btn primary" data-g6tab="quiz">' + esc(w('اختبر نفسك', 'Quiz')) + '</button>' + '</div>';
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
  function finalList() {
    var out = [];
    G.forEach(function (u) {
      u.l.forEach(function (l) {
        var qs = l.q || [];
        if (!qs.length) return;
        var picks = qs.length <= 3 ? qs.map(function (_, i) { return i; }) : [0, Math.floor((qs.length - 1) / 2), qs.length - 1];
        picks.forEach(function (i) { out.push({ lesson: l.id, q: qs[i] }); });
      });
    });
    return out;
  }
  function finalHtml() {
    var total = finalList().length;
    return '<div class="hero" style="--c:#7c5cff"><b class="ico big num">★</b><div><div class="sub">' + esc(gname('g6')) + '</div><h2>' + w('امتحان آخر المنهج', 'End-of-curriculum exam') + '</h2></div></div>' +
      '<div class="note"><strong>' + w('امتحان', 'Exam') + '</strong><br>' + esc(w(total + ' سؤالًا من كل دروس المنهج، ٣ أسئلة من كل درس على الأقل. النتيجة تظهر في النهاية مع مراجعة الأسئلة التي أخطأت فيها.', total + ' questions from every lesson, at least 3 per lesson. Your score appears at the end with the questions you missed.')) + '</div>' +
      '<div class="sim">' + quizHtml('g6final') + '</div>' +
      '<div class="btns">' + btn(w('العودة إلى الفصول', 'Back to chapters'), 'go:g6') + '</div>';
  }
  function qlist6(id) {
    if (id === 'g6final') {
      var fl = finalList(), order = balancedOrder('g6final', fl.length);
      return fl.map(function (it, i) {
        var t = it.q, o = (t.o || []).slice(), target = order[i] % Math.max(1, o.length);
        var right = o[t.r], others = o.filter(function (_, k) { return k !== t.r; });
        var mixed = [], oi = 0;
        for (var k = 0; k < o.length; k++) mixed.push(k === target ? right : others[oi++]);
        return { l: id, q: t.q, opts: mixed, right: target, line: t.line || '', page: '' };
      });
    }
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

  gradeHtml = function (g) { return g === 'g6' && G.length ? gradeHtml6() : prevGrade(g); };

  stageHtml = function (s) {
    var out = prevStage(s);
    if (s !== 'primary' || !G.length) return out;
    var c = cnt();
    return out.replace(/(data-act="go:g6">[\s\S]*?<span>)[^<]*(<\/span>)/, '$1' + esc(w(G.length + ' فصول • ' + cntTxt(c.n, true), G.length + ' chapters • ' + cntTxt(c.n, false))) + '$2');
  };

  crumbs = function () {
    if (!isG6(view)) return prevCrumbs();
    var t = '<a href="#" data-act="go:home">' + esc(tt(HOME)) + '</a>' +
      '<a href="#" data-act="go:primary">' + esc(tt(STG.primary.n)) + '</a>' +
      '<a href="#" data-act="go:g6"' + (view === 'g6' ? ' class="cur"' : '') + '>' + esc(gname('g6')) + '</a>';
    var u = unit(view) || (lesson(view) || {}).u;
    if (u) t += '<a href="#" data-act="go:g6u' + u.n + '"' + (view === 'g6u' + u.n ? ' class="cur"' : '') + '>' + esc(tt(u.t)) + '</a>';
    var x = lesson(view);
    if (x) t += '<a href="#" class="cur">' + esc(tt(x.l.t)) + '</a>';
    if (view === 'g6final') t += '<a href="#" class="cur">' + w('امتحان آخر المنهج', 'End-of-curriculum exam') + '</a>';
    return '<nav>' + t + '</nav>';
  };

  qlist = function (id) { return isG6(id) ? qlist6(id) : prevQ(id); };

  render = function () {
    if (!isG6(view) || !G.length) return prevRender();
    var body;
    if (view === 'g6') body = gradeHtml6();
    else if (view === 'g6final') body = finalHtml();
    else if (unit(view)) body = unitHtml(unit(view));
    else if (lesson(view)) body = lessonHtml6(lesson(view));
    else { view = 'g6'; body = gradeHtml6(); }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('app').innerHTML = '<div class="page">' + brand() +
      '<div class="lang"><button type="button" class="' + (lang === 'en' ? 'on' : '') + '" data-act="lang:en">English</button><button type="button" class="' + (lang === 'ar' ? 'on' : '') + '" data-act="lang:ar">العربية</button></div>' +
      '<h1>' + esc(tt(ui.title)) + '</h1><p class="intro">' + esc(tt(ui.intro)) + '</p>' + crumbs() +
      '<main>' + body + '</main><p class="foot">' + esc(tt(ui.note)) + '</p></div>';
  };

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-g6tab]');
    if (t && lesson(view)) {
      e.preventDefault();
      ST.tab[view] = t.getAttribute('data-g6tab');
      render();
      window.scrollTo(0, 0);
      return;
    }
    var f = e.target.closest('[data-g6final]');
    if (f) {
      e.preventDefault();
      view = 'g6final';
      render();
      window.scrollTo(0, 0);
      return;
    }
    var g = e.target.closest('[data-g6pick]');
    if (g) {
      e.preventDefault();
      window.g6pick(g.getAttribute('data-g6sim'), g.getAttribute('data-g6pick'), g.getAttribute('data-v'));
    }
  });

  window.g6Final = function () { view = 'g6final'; render(); window.scrollTo(0, 0); };
  if (typeof render2 !== 'function') window.render2 = function () { var y = window.scrollY; render(); window.scrollTo(0, y); };
  var xs = document.createElement('script');
  xs.src = 'g6x.js';
  xs.onload = function () { try { if (isG6(view)) render(); } catch (e) { } };
  document.body.appendChild(xs);

  var ss = document.createElement('script');
  ss.src = 'g6s.js?v=2';
  ss.onload = function () { try { if (isG6(view)) render(); } catch (e) { } };
  document.body.appendChild(ss);

  setTimeout(function () { try { render(); } catch (e) { } }, 0);
})();
