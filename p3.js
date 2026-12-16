/* نوّرت اللمبة — الصف الثالث الإعدادي (علوم عربي + Science إنجليزي)
   ملف مستقل: بيتحمّل بعد كل ملفات الموقع، وبيمسك شاشات الصف الثالث الإعدادي بس.
   المحتوى في ملفات p3c1.js .. p3c4.js (فصل لكل ملف، بالعربي والإنجليزي). */
(function () {
  'use strict';
  if (typeof render !== 'function' || typeof quizHtml !== 'function' || typeof gradeHtml !== 'function') return;

  var G = window.P3UNITS = window.P3UNITS || [];
  var SIM = window.P3SIM = window.P3SIM || {};
  var ST = window.P3STATE = window.P3STATE || { sim: {}, tab: {} };
  var EXU = { n: '\u2605', t: { ar: 'امتحان آخر المنهج', en: 'End-of-term exam' } };
  /* أسماء صفوف المرحلة الإعدادية بالإنجليزي: Prep 1/2/3 بدل Grade 1/2/3 */
  function exam() {
    return { id: 'p3exam', t: { ar: 'امتحان شامل على المنهج كله', en: 'Full exam on the whole curriculum' },
      q: window.P3EXAM || [] };
  }

  function isP3(v) { return v === 'p3' || v === 'p3exam' || /^p3[u-]/.test(String(v)); }
  function unit(id) { var m = /^p3u(\d+)$/.exec(id); return m ? G[+m[1] - 1] : null; }
  function lesson(id) {
    if (id === 'p3exam') return { u: EXU, l: exam() };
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
  /* يعزل المعادلات الكيميائية في اتجاه من اليسار لليمين جوه النص العربي */
  var EQCH = /[A-Za-z0-9\u2080-\u209C\u2070-\u207F()\+\-\u2192\u2191\u2193\u00B7. ]/;
  function eq(s) {
    s = String(s == null ? '' : s);
    if (s.indexOf('\u2192') < 0) return s;
    var out = '', i = 0;
    while (i < s.length) {
      var j = s.indexOf('\u2192', i);
      if (j < 0) { out += s.slice(i); break; }
      var a = j, b = j;
      while (a > i && EQCH.test(s.charAt(a - 1))) a--;
      while (b + 1 < s.length && EQCH.test(s.charAt(b + 1))) b++;
      while (a < j && /[ +\-\u00B7]/.test(s.charAt(a))) a++;
      while (b > j && /[ +\-\u00B7]/.test(s.charAt(b))) b--;
      out += s.slice(i, a) + '\u2066' + s.slice(a, b + 1) + '\u2069';
      i = b + 1;
    }
    return out;
  }
  function tx(o) { return esc(eq(tt(o))); }
  function secHtml6(s) {
    var out = s.h ? '<h3>' + tx(s.h) + '</h3>' : '';
    (s.p || []).forEach(function (p) { out += '<p>' + tx(p) + '</p>'; });
    if (s.ul && s.ul.length) out += '<ul>' + s.ul.map(function (x) { return '<li>' + tx(x) + '</li>'; }).join('') + '</ul>';
    if (s.steps && s.steps.length) out += '<ol class="stp">' + s.steps.map(function (x) { return '<li><b>' + tx(x[0]) + '</b><br>' + tx(x[1]) + '</li>'; }).join('') + '</ol>';
    if (s.def) out += '<div class="def"><b>' + w('ماذا نعني بـ', 'What is meant by') + ' ' + tx(s.def.t) + '?</b><br>' + tx(s.def.d) + '</div>';
    if (s.gr && s.gr.length) out += s.gr.map(function (x) {
      return '<div class="gr"><b>' + w('علل:', 'Give reason:') + '</b> ' + tx(x[0]) + '<br><span>' + tx(x[1]) + '</span></div>';
    }).join('');
    if (s.tbl) {
      out += '<div class="tw"><table><tr>' + s.tbl.head.map(function (h) { return '<th>' + tx(h) + '</th>'; }).join('') + '</tr>' +
        s.tbl.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return (i ? '<td>' : '<th>') + tx(c) + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table></div>';
    }
    if (s.note) out += '<div class="note"><strong>' + tx(s.note[0]) + '</strong><br>' + tx(s.note[1]) + '</div>';
    if (s.p2 && s.p2.length) out += '<div class="note"><strong>' + w('مثال محلول', 'Worked example') + '</strong><br>' + s.p2.map(function (p) { return tx(p); }).join('<br>') + '</div>';
    if (s.sim) out += simHtml(s.sim);
    return out;
  }

  /* ---------- التجارب التفاعلية ---------- */
  function hasSim(l) {
    if (l.sim) return true;
    var ss = l.sec || [];
    for (var i = 0; i < ss.length; i++) if (ss[i].sim) return true;
    return false;
  }
  function simState(id) { return ST.sim[id] || (ST.sim[id] = { a: 0 }); }
  function simHtml(id) {
    var f = SIM[id];
    if (!f) return '';
    return f(simState(id), lang === 'ar');
  }
  window.p3pick = function (sim, key, val) {
    var s = simState(sim);
    s[key] = val;
    if (window.render2) window.render2(); else render();
  };

  /* ---------- أدوات التجارب التفاعلية ---------- */
  function sbtn(id, key, val, txt, on) {
    return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p3sim="' + id + '" data-p3pick="' + key + '" data-v="' + val + '">' + txt + '</button>';
  }
  function srow(html) { return '<div class="crow">' + html + '</div>'; }
  function slbl(t) { return '<div class="clabel">' + t + '</div>'; }
  function sstage(html) { return '<div class="stage">' + html + '</div>'; }
  function sres(html) { return '<div class="result">' + html + '</div>'; }
  function sbox(title, html) {
    return '<div class="sim"><style>.sim .result small,.sim .note small{display:inline;color:#585254;font-weight:400;font-size:13px}</style><p class="simtitle">' + title + '</p>' + html + '</div>';
  }
  function ltr(x) { return '\u2066' + x + '\u2069'; }
  function srm(name) { return '<style>@media (prefers-reduced-motion:reduce){.' + name + '{animation:none!important;opacity:1!important}}</style>'; }

  /* تجربة ١-١: تسخين الفلزات في اللهب (نشاط ١) */
  SIM['p3-1-1'] = function (st, ar) {
    var id = 'p3-1-1', i = +st.a || 0;
    var M = [
      { ar: 'ماغنسيوم', en: 'Magnesium', col: '#ffffff', fl: '#dfefff',
        ar2: 'يشتعل بلهب أبيض ساطع، وينتج مسحوقًا أبيض هو أكسيد الماغنسيوم.', en2: 'It burns with a dazzling white flame and leaves a white powder, magnesium oxide.',
        eq: '2Mg(s) + O₂(g) → 2MgO(s)' },
      { ar: 'صوف فولاذي', en: 'Steel wool', col: '#ffb400', fl: '#ff8a1e',
        ar2: 'يحترق بشرر لامع، وينتج أساسًا أكسيد الحديد المغناطيسي.', en2: 'It burns with bright sparks and forms mainly magnetic iron oxide.',
        eq: '3Fe(s) + 2O₂(g) → Fe₃O₄(s)' },
      { ar: 'سلك نحاس', en: 'Copper wire', col: '#c0563a', fl: '#7fbfe0',
        ar2: 'لا يحترق بلهب مرئي، وتتكوّن على سطحه طبقة سوداء من أكسيد النحاس.', en2: 'It shows no visible flame, but a black layer of copper oxide forms on its surface.',
        eq: '2Cu(s) + O₂(g) → 2CuO(s)' }
    ];
    var m = M[i] || M[0];
    var glow = i === 0 ? '<circle cx="160" cy="42" r="30" fill="#fff" opacity=".95" class="p3s1g"/>' +
      '<circle cx="160" cy="42" r="46" fill="#fff" opacity=".35" class="p3s1g"/>' : '';
    var sparks = i === 1 ? '<circle cx="146" cy="30" r="3" fill="#ffd34d" class="p3s1s"/><circle cx="176" cy="36" r="2.5" fill="#ffd34d" class="p3s1s"/><circle cx="162" cy="22" r="2" fill="#ffe89a" class="p3s1s"/>' : '';
    var svg = '<svg viewBox="0 0 320 190" role="img" aria-label="' + (ar ? 'تجربة تسخين الفلز' : 'Heating a metal') + '">' +
      '<rect width="320" height="190" fill="#f7fbfa" rx="14"/>' +
      '<rect y="158" width="320" height="32" fill="#e3dede"/>' +
      '<rect x="138" y="120" width="44" height="40" rx="7" fill="#8a8486"/>' +
      '<rect x="152" y="106" width="16" height="18" fill="#6f6a6b"/>' +
      '<path d="M160 60 C 174 84, 180 96, 160 106 C 140 96, 146 84, 160 60 Z" fill="' + m.fl + '" opacity=".85" class="p3s1f"/>' +
      '<path d="M160 74 C 168 88, 170 94, 160 100 C 150 94, 152 88, 160 74 Z" fill="#ffffff" opacity=".6"/>' +
      glow + sparks +
      '<line x1="196" y1="46" x2="126" y2="46" stroke="#585254" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="140" y="40" width="24" height="12" rx="3" fill="' + m.col + '" stroke="#585254" stroke-width="1.5"/>' +
      (i === 2 ? '<rect x="140" y="40" width="24" height="5" rx="2" fill="#251f21"/>' : '') +
      '</svg>' + srm('p3s1f') + srm('p3s1g') + srm('p3s1s') +
      '<style>.p3s1f{transform-origin:160px 106px;animation:p3s1k 1.1s ease-in-out infinite alternate}' +
      '@keyframes p3s1k{from{transform:scaleY(.94)}to{transform:scaleY(1.06)}}' +
      '.p3s1g{animation:p3s1o 1.4s ease-in-out infinite alternate}' +
      '@keyframes p3s1o{from{opacity:.55}to{opacity:1}}' +
      '.p3s1s{animation:p3s1o .7s ease-in-out infinite alternate}</style>';
    var out = sstage(svg) + slbl(ar ? 'اختار المادة اللي هنسخّنها في اللهب:' : 'Pick the substance to heat in the flame:') +
      srow(M.map(function (x, k) { return sbtn(id, 'a', k, ar ? x.ar : x.en, k === i); }).join(''));
    out += sres('<b>' + (ar ? m.ar2 : m.en2) + '</b><br><small>' + ltr(m.eq) + '</small>');
    out += '<small>' + (ar ? 'نشاط (1) من الدرس: كل الفلزات تتحد مع الأكسجين بالحرارة، لكنها تختلف في نشاطها.' : 'Activity (1) from the lesson: all these metals combine with oxygen when heated, but they differ in activity.') + '</small>';
    return sbox((ar ? 'جرّب: سخّن الفلز في اللهب' : 'Try it: heat the metal in the flame'), out);
  };

  /* تجربة ١-٢: الاحتراق التام وغير التام (نشاط ٣) */
  SIM['p3-1-2'] = function (st, ar) {
    var id = 'p3-1-2', i = +st.a || 0;
    var fl = i ? '#ffc928' : '#5ac8f5', fl2 = i ? '#ff8a1e' : '#2f8fe0';
    var svg = '<svg viewBox="0 0 320 190" role="img" aria-label="' + (ar ? 'لهب الموقد' : 'Burner flame') + '">' +
      '<rect width="320" height="190" fill="#f7fbfa" rx="14"/>' +
      '<rect y="158" width="320" height="32" fill="#e3dede"/>' +
      '<rect x="138" y="120" width="44" height="40" rx="7" fill="#8a8486"/>' +
      '<rect x="152" y="104" width="16" height="20" fill="#6f6a6b"/>' +
      '<path d="M160 52 C 178 82, 184 96, 160 106 C 136 96, 142 82, 160 52 Z" fill="' + fl + '" opacity=".9" class="p3s2f"/>' +
      '<path d="M160 70 C 170 88, 172 96, 160 102 C 148 96, 150 88, 160 70 Z" fill="' + fl2 + '" opacity=".85"/>' +
      '<rect x="228" y="40" width="60" height="8" rx="3" fill="#8a8486"/>' +
      '<path d="M228 48 h60 l-6 34 h-48 Z" fill="#b9c8ff" opacity=".55"/>' +
      (i ? '<rect x="232" y="52" width="52" height="8" fill="#251f21" opacity=".8"/><circle cx="240" cy="30" r="3" fill="#585254" class="p3s2k"/><circle cx="256" cy="22" r="2.5" fill="#585254" class="p3s2k"/><circle cx="270" cy="28" r="2" fill="#585254" class="p3s2k"/>' : '') +
      '</svg>' + srm('p3s2f') + srm('p3s2k') +
      '<style>.p3s2f{transform-origin:160px 106px;animation:p3s2a 1s ease-in-out infinite alternate}' +
      '@keyframes p3s2a{from{transform:scaleY(.95)}to{transform:scaleY(1.05)}}' +
      '.p3s2k{animation:p3s2b 1.6s linear infinite}' +
      '@keyframes p3s2b{to{transform:translateY(-18px);opacity:0}}</style>';
    var out = sstage(svg) + slbl(ar ? 'غيّر كمية الهواء الداخلة إلى الموقد:' : 'Change the air reaching the burner:') +
      srow(sbtn(id, 'a', 0, ar ? 'هواء كافٍ (لهب أزرق)' : 'Enough air (blue flame)', i === 0) +
        sbtn(id, 'a', 1, ar ? 'هواء قليل (لهب أصفر)' : 'Little air (yellow flame)', i === 1));
    out += i
      ? sres('<b>' + (ar ? 'احتراق غير تام: ينتج أول أكسيد الكربون السام والهباب (كربون)، وطاقة حرارية أقل.' : 'Incomplete combustion: toxic carbon monoxide and soot (carbon) form, with less heat energy.') + '</b><br><small>' + ltr('2CH₄ + 3O₂ → 2CO + 4H₂O') + '</small><br><small>' + ltr('CH₄ + O₂ → C + 2H₂O') + '</small>')
      : sres('<b>' + (ar ? 'احتراق تام: ينتج ثاني أكسيد الكربون وبخار الماء وكمية كبيرة من الحرارة.' : 'Complete combustion: carbon dioxide, water vapour and a large amount of heat form.') + '</b><br><small>' + ltr('CH₄ + 2O₂ → CO₂ + 2H₂O') + '</small>');
    out += '<small>' + (ar ? 'نشاط (3) من الدرس: لون اللهب في موقد الغاز المنزلي يدل على نوع الاحتراق.' : 'Activity (3) from the lesson: the flame colour of a gas stove shows which kind of combustion is happening.') + '</small>';
    return sbox((ar ? 'جرّب: لهب الموقد' : 'Try it: the burner flame'), out);
  };

  /* تجربة ١-٣: تحليل مواقف التدخين (نشاط ٢) */
  SIM['p3-1-3'] = function (st, ar) {
    var id = 'p3-1-3', s = +st.a || 0, pick = (st.b == null || st.b === '') ? -1 : +st.b;
    var S = [
      { ar: 'شخص يشعل سيجارة وينفث الدخان في الهواء.', en: 'A person lights a cigarette and blows the smoke into the air.', ans: 0,
        ar2: 'تدخين نشط: المدخن نفسه يستنشق دخان التبغ المحترق.', en2: 'Active smoking: the smoker himself inhales the smoke of burning tobacco.' },
      { ar: 'شخص غير مدخن يجلس بجوار مدخن ويستنشق الدخان.', en: 'A non-smoker sits next to a smoker and breathes in the smoke.', ans: 1,
        ar2: 'تدخين سلبي: غير المدخن يستنشق دخان المدخن أو الدخان المنبعث من طرف السيجارة.', en2: 'Passive smoking: a non-smoker breathes the smoker\'s smoke or the smoke from the burning tip.' },
      { ar: 'شخص يستخدم سيجارة إلكترونية وينفث البخار.', en: 'A person uses an e-cigarette and blows out vapour.', ans: 2,
        ar2: 'تدخين إلكتروني (فيب): تسخين سائل يحتوي النيكوتين، وليس أقل ضررًا من التدخين التقليدي.', en2: 'Electronic smoking (vaping): a nicotine liquid is heated, and it is not less harmful than smoking.' }
    ];
    var q = S[s], names = ar ? ['تدخين نشط', 'تدخين سلبي', 'تدخين إلكتروني'] : ['Active smoking', 'Passive smoking', 'Vaping'];
    var smoke = '<path d="M120 70 C 130 60, 118 52, 126 44" stroke="#b8b2b3" stroke-width="3" fill="none" opacity=".8" class="p3s3m"/>' +
      '<path d="M132 74 C 144 62, 130 54, 140 44" stroke="#b8b2b3" stroke-width="3" fill="none" opacity=".6" class="p3s3m"/>';
    var svg = '<svg viewBox="0 0 320 150" role="img" aria-label="' + (ar ? 'موقف' : 'Situation') + '">' +
      '<rect width="320" height="150" fill="#f7fbfa" rx="14"/>' +
      '<circle cx="110" cy="72" r="14" fill="#e3b58a"/><rect x="96" y="88" width="28" height="34" rx="8" fill="#7c5cff"/>' +
      '<circle cx="210" cy="72" r="14" fill="#e3b58a"/><rect x="196" y="88" width="28" height="34" rx="8" fill="#19b5a5"/>' +
      (s === 1 ? '<path d="M168 60 C 186 56, 186 66, 168 70" stroke="#b8b2b3" stroke-width="3" fill="none"/>' : '') +
      '<rect x="124" y="66" width="30" height="5" rx="2" fill="#fff"/>' +
      (s === 2 ? '<rect x="124" y="60" width="8" height="17" rx="3" fill="#7c5cff"/>' : '<rect x="154" y="65" width="6" height="7" rx="2" fill="#ff8a1e"/>') +
      smoke + '</svg>' + srm('p3s3m') +
      '<style>.p3s3m{animation:p3s3a 2.4s ease-in-out infinite alternate}' +
      '@keyframes p3s3a{from{opacity:.35;transform:translateY(3px)}to{opacity:.85;transform:translateY(-3px)}}</style>';
    var out = sstage(svg) + sres('<b>' + (ar ? q.ar : q.en) + '</b>');
    out += slbl(ar ? 'إيه نوع التدخين في الموقف ده؟' : 'Which kind of smoking is this?');
    out += srow(names.map(function (n, k) { return sbtn(id, 'b', k, n, pick === k); }).join(''));
    if (pick >= 0) {
      out += (pick === q.ans)
        ? sres('<b>' + (ar ? 'إجابة صحيحة ✓ ' : 'Correct ✓ ') + (ar ? q.ar2 : q.en2) + '</b>')
        : sres('<b>' + (ar ? 'مش الإجابة الصح. الصح: ' : 'Not quite. The answer is: ') + names[q.ans] + '</b><br>' + (ar ? q.ar2 : q.en2));
    }
    out += srow(sbtn(id, 'a', (s + 1) % 3, ar ? 'الموقف التالي' : 'Next situation', false) + sbtn(id, 'b', -1, ar ? 'مسح الإجابة' : 'Clear answer', false));
    out += '<small>' + (ar ? 'نشاط (2) من الدرس: في كل صورة من صور التدخين يستنشق الشخص أو من حوله مواد ضارة.' : 'Activity (2) from the lesson: in every form of smoking the person, or those around them, breathe in harmful substances.') + '</small>';
    return sbox((ar ? 'جرّب: صنّف الموقف' : 'Try it: classify the situation'), out);
  };

  /* تجربة ٢-١: توصيل الخلايا الكهربية (نشاط ٣) */
  SIM['p3-2-1'] = function (st, ar) {
    var id = 'p3-2-1', i = +st.a || 0;
    var v = i === 1 ? 4.5 : 1.5;
    function cell(x, y) {
      return '<line x1="' + x + '" y1="' + (y - 12) + '" x2="' + x + '" y2="' + (y + 12) + '" stroke="#585254" stroke-width="3"/>' +
        '<line x1="' + (x + 7) + '" y1="' + (y - 6) + '" x2="' + (x + 7) + '" y2="' + (y + 6) + '" stroke="#585254" stroke-width="5"/>';
    }    var icons = '';
    function cellIcon(x, y) {
      return '<rect x="' + x + '" y="' + y + '" width="26" height="14" rx="3" fill="#fff" stroke="#585254" stroke-width="2"/>' +
        '<rect x="' + (x + 26) + '" y="' + (y + 4) + '" width="4" height="6" fill="#585254"/>' +
        '<line x1="' + (x + 8) + '" y1="' + (y + 2) + '" x2="' + (x + 8) + '" y2="' + (y + 12) + '" stroke="#585254" stroke-width="2"/>' +
        '<line x1="' + (x + 13) + '" y1="' + (y + 4) + '" x2="' + (x + 13) + '" y2="' + (y + 10) + '" stroke="#585254" stroke-width="2"/>';
    }
    var cells = '';
    if (i === 0) cells = cellIcon(64, 48);
    else if (i === 1) cells = cellIcon(36, 44) + cellIcon(68, 44) + cellIcon(100, 44);
    else cells = cellIcon(42, 38) + cellIcon(42, 58) + cellIcon(42, 78);
    var glowR = i === 1 ? 26 : (i === 2 ? 16 : 12);
    var svg = '<svg viewBox="0 0 320 170" role="img" aria-label="' + (ar ? 'دائرة كهربية' : 'Circuit') + '">' +
      '<rect width="320" height="170" fill="#f7fbfa" rx="14"/>' +
      '<path d="M74 30 H240 V96 H74 Z" fill="none" stroke="#585254" stroke-width="3"/>' +
      icons + cells +
      '<circle cx="155" cy="96" r="' + glowR + '" fill="#ffd34d" opacity="' + (i === 1 ? '.55' : '.4') + '" class="p3s4g"/>' +
      '<circle cx="155" cy="96" r="15" fill="#fff8d9" stroke="#585254" stroke-width="3"/>' +
      '<path d="M148 88 L162 104 M162 88 L148 104" stroke="#585254" stroke-width="2"/>' +
      '<circle cx="255" cy="60" r="18" fill="#fff" stroke="#0f8c80" stroke-width="3"/>' +
      '<text direction="ltr" x="255" y="66" font-size="13" font-weight="700" fill="#0f8c80" text-anchor="middle">' + v + ' V</text>' +
      '</svg>' + srm('p3s4g') +
      '<style>.p3s4g{animation:p3s4a 1.6s ease-in-out infinite alternate}' +
      '@keyframes p3s4a{from{opacity:.35}to{opacity:.7}}</style>';
    var out = sstage(svg) + slbl(ar ? 'اختار طريقة توصيل ثلاث خلايا، قوة كل منها 1.5 فولت:' : 'Choose how to connect three cells, each 1.5 V:');
    out += srow(sbtn(id, 'a', 0, ar ? 'خلية واحدة' : 'One cell', i === 0) +
      sbtn(id, 'a', 1, ar ? 'ثلاث خلايا على التوالي' : 'Three cells in series', i === 1) +
      sbtn(id, 'a', 2, ar ? 'ثلاث خلايا على التوازي' : 'Three cells in parallel', i === 2));
    var msg = i === 1
      ? (ar ? 'على التوالي: القوة الدافعة للبطارية = مجموع قوى الخلايا = 4.5 فولت، والمصباح يضيء أقوى.' : 'In series: the battery emf equals the sum of the cells, 4.5 V, and the lamp shines brighter.')
      : i === 2
        ? (ar ? 'على التوازي: القوة الدافعة للبطارية = قوة خلية واحدة = 1.5 فولت، والمصباح يضيء مثل خلية واحدة لكن البطارية تكفي مدة أطول.' : 'In parallel: the battery emf equals one cell, 1.5 V. The lamp shines as with one cell, but the battery lasts longer.')
        : (ar ? 'خلية واحدة: القوة الدافعة 1.5 فولت.' : 'One cell: the emf is 1.5 V.');
    out += sres('<b>' + msg + '</b><br><small>' + (ar ? 'قراءة الفولتميتر: ' : 'Voltmeter reading: ') + ltr(v + ' V') + '</small>');
    out += '<small>' + (ar ? 'نشاط (3) من الدرس: في الكشاف تُوصل الخلايا على التوالي، وفي بعض بنوك الطاقة تُوصل على التوازي.' : 'Activity (3) from the lesson: a flashlight uses cells in series, some power banks use them in parallel.') + '</small>';
    return sbox((ar ? 'جرّب: وصّل الخلايا' : 'Try it: connect the cells'), out);
  };

  /* تجربة ٢-٢: قانون أوم */
  SIM['p3-2-2'] = function (st, ar) {
    var id = 'p3-2-2', vi = +st.a || 0, ri = (st.b == null || st.b === '') ? 0 : +st.b;
    var V = [6, 12, 18][vi], R = [2, 4, 6][ri], I = V / R;
    var svg = '<svg viewBox="0 0 320 170" role="img" aria-label="' + (ar ? 'دائرة قانون أوم' : 'Ohm law circuit') + '">' +
      '<rect width="320" height="170" fill="#f7fbfa" rx="14"/>' +
      '<path d="M40 40 H280 V120 H40 Z" fill="none" stroke="#585254" stroke-width="3"/>' +
      '<line x1="40" y1="66" x2="40" y2="94" stroke="#585254" stroke-width="3"/>' +
      '<line x1="30" y1="72" x2="30" y2="88" stroke="#585254" stroke-width="3"/><line x1="50" y1="66" x2="50" y2="94" stroke="#585254" stroke-width="5"/>' +
      '<line x1="150" y1="34" x2="150" y2="46" stroke="#585254" stroke-width="3"/><line x1="158" y1="38" x2="158" y2="42" stroke="#585254" stroke-width="5"/>' +
      '<rect x="196" y="28" width="54" height="24" rx="4" fill="#fff" stroke="#585254" stroke-width="2"/>' +
      '<text direction="ltr" x="223" y="45" font-size="13" font-weight="700" fill="#251f21" text-anchor="middle">' + V + ' V</text>' +
      '<rect x="120" y="108" width="70" height="24" rx="4" fill="#fff" stroke="#585254" stroke-width="2"/>' +
      '<text direction="ltr" x="155" y="125" font-size="13" font-weight="700" fill="#251f21" text-anchor="middle">' + R + ' Ω</text>' +
      '<circle cx="270" cy="80" r="17" fill="#fff" stroke="#0f8c80" stroke-width="3"/>' +
      '<text direction="ltr" x="270" y="85" font-size="12" font-weight="700" fill="#0f8c80" text-anchor="middle">' + (Math.round(I * 10) / 10) + ' A</text>' +
      '</svg>';
    var out = sstage(svg) + slbl(ar ? 'فرق الجهد بين طرفي المقاومة:' : 'Potential difference across the resistor:') +
      srow([6, 12, 18].map(function (x, k) { return sbtn(id, 'a', k, ltr(x + ' V'), k === vi); }).join(''));
    out += slbl(ar ? 'قيمة المقاومة الثابتة:' : 'Value of the fixed resistor:') +
      srow([2, 4, 6].map(function (x, k) { return sbtn(id, 'b', k, ltr(x + ' Ω'), k === ri); }).join(''));
    out += sres('<b>' + ltr('I = V ÷ R = ' + V + ' ÷ ' + R + ' = ' + (Math.round(I * 10) / 10) + ' A') + '</b><br><small>' +
      (ar ? 'لما الجهد يزيد التيار يزيد، ولما المقاومة تزيد التيار يقل عند ثبوت درجة الحرارة.' : 'Raising the voltage raises the current; raising the resistance lowers it at constant temperature.') + '</small>');
    return sbox((ar ? 'جرّب: قانون أوم' : 'Try it: Ohm law'), out);
  };

  /* تجربة ٢-٣: المغناطيس الكهربي (نشاط ٢) */
  SIM['p3-2-3'] = function (st, ar) {
    var id = 'p3-2-3', i = +st.a || 0;
    var clips = [0, 2, 4, 7][i] || 0;
    var coil = '', n = [0, 5, 8, 8][i] || 0;
    for (var k = 0; k < n; k++) coil += '<ellipse cx="120" cy="' + (48 + k * 9) + '" rx="17" ry="5" fill="none" stroke="#c46a10" stroke-width="3"/>';
    var drawn = '';
    for (var c = 0; c < clips; c++) {
      drawn += '<rect x="' + (100 + (c % 4) * 13) + '" y="' + (128 - Math.floor(c / 4) * 9) + '" width="9" height="5" rx="2" fill="#b9b3b4" stroke="#585254" stroke-width="1"/>';
    }
    var svg = '<svg viewBox="0 0 320 170" role="img" aria-label="' + (ar ? 'مغناطيس كهربي' : 'Electromagnet') + '">' +
      '<rect width="320" height="170" fill="#f7fbfa" rx="14"/>' +
      '<rect x="112" y="34" width="16" height="88" rx="4" fill="#9a9aa6"/>' +
      '<rect x="106" y="26" width="28" height="12" rx="3" fill="#c8c8d0"/>' +
      coil +
      '<path d="M137 40 H240 V120 H150" fill="none" stroke="' + (i ? '#e8554e' : '#c9c3c4') + '" stroke-width="3" stroke-dasharray="' + (i ? '0' : '5 5') + '"/>' +
      '<rect x="232" y="110" width="30" height="20" rx="3" fill="#fff" stroke="#585254" stroke-width="2"/>' +
      '<text direction="ltr" x="247" y="124" font-size="11" font-weight="700" fill="#251f21" text-anchor="middle">' + (i > 2 ? '2' : '1') + '</text>' +
      (i ? '<circle cx="120" cy="122" r="10" fill="#19b5a5" opacity=".25" class="p3s6m"/>' : '') +
      drawn + '</svg>' + srm('p3s6m') +
      '<style>.p3s6m{animation:p3s6a 1.4s ease-in-out infinite alternate}' +
      '@keyframes p3s6a{from{opacity:.15}to{opacity:.4}}</style>';
    var out = sstage(svg) + slbl(ar ? 'اختار حالة الدائرة وعدد اللفات:' : 'Choose the circuit state and the number of turns:');
    out += srow(sbtn(id, 'a', 0, ar ? 'الدائرة مفتوحة' : 'Circuit open', i === 0) +
      sbtn(id, 'a', 1, ar ? 'تيار صغير، ١٠ لفات' : 'Small current, 10 turns', i === 1) +
      sbtn(id, 'a', 2, ar ? 'تيار صغير، ٢٠ لفة' : 'Small current, 20 turns', i === 2) +
      sbtn(id, 'a', 3, ar ? 'تيار أكبر، ٢٠ لفة' : 'Larger current, 20 turns', i === 3));
    out += sres('<b>' + (ar ? 'عدد مشابك الورق المنجذبة: ' + ltr(clips) : 'Paper clips attracted: ' + clips) + '</b><br><small>' +
      (ar ? 'قوة المغناطيس الكهربي تزيد بزيادة عدد اللفات وشدة التيار، وبقلب من الحديد المطاوع، وتنتهي بانفتاح الدائرة.' : 'The electromagnet gets stronger with more turns, more current and a soft iron core, and loses its magnetism when the circuit opens.') + '</small>');
    out += '<small>' + (ar ? 'نشاط (2) من الدرس: عدد مشابك الورق مؤشر على قوة المغناطيس الكهربي.' : 'Activity (2) from the lesson: the number of paper clips shows the strength of the electromagnet.') + '</small>';
    return sbox((ar ? 'جرّب: اعمل مغناطيسًا كهربيًا' : 'Try it: build an electromagnet'), out);
  };

  /* تجربة ٣-١: تهجين مندل ومربع بانيت */
  SIM['p3-3-1'] = function (st, ar) {
    var id = 'p3-3-1', i = +st.a || 0;
    var G1 = i ? ['Y', 'y'] : ['Y', 'Y'], G2 = i ? ['Y', 'y'] : ['y', 'y'];
    var cells = [];
    G2.forEach(function (g2) { G1.forEach(function (g1) { cells.push(g1 + g2); }); });
    var tall = cells.filter(function (c) { return c.indexOf('Y') >= 0; }).length;
    var short = 4 - tall;
    var svg = '<svg viewBox="0 0 320 190" role="img" aria-label="' + (ar ? 'مربع بانيت' : 'Punnett square') + '">' +
      '<rect width="320" height="190" fill="#f7fbfa" rx="14"/>';
    var X0 = 84, Y0 = 44, W = 56, HH = 38;
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 3; c++) {
        svg += '<rect x="' + (X0 + c * W) + '" y="' + (Y0 + r * HH) + '" width="' + W + '" height="' + HH + '" fill="' + (r === 0 || c === 0 ? '#e8f9f6' : '#fff') + '" stroke="#cfe9e6" stroke-width="2"/>';
      }
    }
    function ct(r, c, txt, col) {
      return '<text direction="ltr" x="' + (X0 + c * W + W / 2) + '" y="' + (Y0 + r * HH + 25) + '" font-size="15" font-weight="700" fill="' + col + '" text-anchor="middle">' + txt + '</text>';
    }
    svg += ct(0, 1, G2[0], '#0f8c80') + ct(0, 2, G2[1], '#0f8c80') + ct(1, 0, G1[0], '#0f8c80') + ct(2, 0, G1[1], '#0f8c80');
    [[1, 1, 0], [1, 2, 2], [2, 1, 1], [2, 2, 3]].forEach(function (m) {
      var g = cells[m[2]];
      svg += ct(m[0], m[1], g, g.indexOf('Y') >= 0 ? '#0f8c80' : '#e8554e');
    });
    svg += '</svg>';
    var out = sstage(svg) + slbl(ar ? 'اختار التزويج (لون بذور البازلاء):' : 'Choose the cross (pea seed colour):');
    out += srow(sbtn(id, 'a', 0, ar ? 'أصفر نقي × أخضر (YY × yy)' : 'Pure yellow × green (YY × yy)', i === 0) +
      sbtn(id, 'a', 1, ar ? 'أفراد الجيل الأول × بعضهم (Yy × Yy)' : 'First generation × itself (Yy × Yy)', i === 1));
    out += sres('<b>' + (ar ? 'الطرز الجينية: ' : 'Genotypes: ') + ltr(cells.join(' , ')) + '</b><br>' +
      (ar ? 'الطراز الظاهري: ' + (short ? 'صفراء ' + tall + ' : خضراء ' + short + ' (3 : 1)' : 'كل البذور صفراء 100%') : 'Phenotypes: ' + (short ? tall + ' yellow : ' + short + ' green (3 : 1)' : 'all seeds yellow, 100%')) +
      '<br><small>' + (ar ? 'Y أليل سائد للون الأصفر، y أليل متنحٍ للأخضر.' : 'Y is the dominant yellow allele, y is the recessive green allele.') + '</small>');
    return sbox((ar ? 'جرّب: مربع بانيت' : 'Try it: Punnett square'), out);
  };

  /* تجربة ٣-٢: الانتخاب الطبيعي في الفراشات (نشاط ٣) */
  SIM['p3-3-2'] = function (st, ar) {
    var id = 'p3-3-2', i = +st.a || 0;
    var bark = i ? '#4a3b34' : '#e8dcc6';
    var lightAlive = i ? 2 : 5, darkAlive = i ? 5 : 2;
    var bf = '';
    var posL = [[46, 40], [104, 30], [196, 44], [248, 34], [140, 62]];
    var posD = [[70, 66], [160, 34], [222, 62], [36, 70], [260, 66]];
    function moth(x, y, fill, line, op) {
      return '<g opacity="' + op + '">' +
        '<ellipse cx="' + (x - 6) + '" cy="' + (y - 2) + '" rx="6" ry="7" fill="' + fill + '" stroke="' + line + '" stroke-width="1.2" transform="rotate(-20 ' + (x - 6) + ' ' + y + ')"/>' +
        '<ellipse cx="' + (x + 6) + '" cy="' + (y - 2) + '" rx="6" ry="7" fill="' + fill + '" stroke="' + line + '" stroke-width="1.2" transform="rotate(20 ' + (x + 6) + ' ' + y + ')"/>' +
        '<line x1="' + x + '" y1="' + (y - 7) + '" x2="' + x + '" y2="' + (y + 6) + '" stroke="' + line + '" stroke-width="1.6"/></g>';
    }
    for (var k = 0; k < 5; k++) {
      bf += moth(posL[k][0], posL[k][1], '#f6f1e2', '#b9b3a4', k < lightAlive ? 1 : .22);
      bf += moth(posD[k][0], posD[k][1], '#3a2f2a', '#1d1613', k < darkAlive ? 1 : .22);
    }
    var svg = '<svg viewBox="0 0 300 110" role="img" aria-label="' + (ar ? 'فراشات على جذع شجرة' : 'Moths on a tree trunk') + '">' +
      '<rect width="300" height="110" fill="' + bark + '" rx="14"/>' +
      '<path d="M0 30 q40 8 80 0 t80 0 t80 0 t60 0" stroke="' + (i ? '#5b4a41' : '#d6c8ad') + '" stroke-width="4" fill="none" opacity=".7"/>' +
      '<path d="M0 78 q40 8 80 0 t80 0 t80 0 t60 0" stroke="' + (i ? '#5b4a41' : '#d6c8ad') + '" stroke-width="4" fill="none" opacity=".7"/>' +
      bf + '</svg>';
    var out = sstage(svg) + slbl(ar ? 'اختار لون جذوع الأشجار:' : 'Choose the colour of the tree trunks:');
    out += srow(sbtn(id, 'a', 0, ar ? 'قبل الثورة الصناعية: جذوع فاتحة' : 'Before industry: pale trunks', i === 0) +
      sbtn(id, 'a', 1, ar ? 'بعد الثورة الصناعية: جذوع داكنة' : 'After industry: dark trunks', i === 1));
    out += sres('<b>' + (ar
      ? (i ? 'الجذوع الداكنة: الفراشات الداكنة أقل وضوحًا للمفترسات فتنجو وتتكاثر، ويقل عدد الفاتحة مع الزمن.' : 'الجذوع الفاتحة: الفراشات الفاتحة أقل وضوحًا للمفترسات فتنجو وتتكاثر، ويقل عدد الداكنة.')
      : (i ? 'Dark trunks: dark moths are less visible to predators, so they survive and breed, and pale moths become rarer.' : 'Pale trunks: pale moths are less visible to predators, so they survive and breed, and dark moths become rarer.')) + '</b><br><small>' +
      (ar ? 'الباقي في المثال: الفاتحة ' + lightAlive + ' والداكنة ' + darkAlive + ' من كل ٥.' : 'Left in the example: ' + lightAlive + ' pale and ' + darkAlive + ' dark out of 5 each.') + '</small>');
    out += '<small>' + (ar ? 'نشاط (3) من الدرس: الانتخاب الطبيعي يختار من الصفات الموجودة أصلًا، ولا يمنح الكائن صفات جديدة.' : 'Activity (3) from the lesson: natural selection picks from traits already present; it does not give organisms new ones.') + '</small>';
    return sbox((ar ? 'جرّب: الانتخاب الطبيعي' : 'Try it: natural selection'), out);
  };

  /* تجربة ٤-١: طبقات الصخور والحفريات */
  SIM['p3-4-1'] = function (st, ar) {
    var id = 'p3-4-1', i = (st.a == null || st.a === '') ? 0 : +st.a;
    var L = [
      { ar: 'حفريات فقاريات', en: 'Vertebrate fossils', age: ar ? 'أحدث طبقة' : 'Youngest layer', ageEn: 'Youngest layer', col: '#d9c7a3' },
      { ar: 'حفريات آثار أقدام', en: 'Footprint fossils', age: ar ? 'أقدم من اللي فوقها' : 'Older than the layer above', ageEn: 'Older than the layer above', col: '#cbb68f' },
      { ar: 'حفريات أمونيت', en: 'Ammonite fossils', age: ar ? 'أقدم من اللي فوقها' : 'Older than the layer above', ageEn: 'Older than the layer above', col: '#bda67c' },
      { ar: 'حفريات لافقاريات (تريلوبيت)', en: 'Invertebrate fossils (trilobite)', age: ar ? 'أقدم طبقة' : 'Oldest layer', ageEn: 'Oldest layer', col: '#ae9569' }
    ];
    var svg = '<svg viewBox="0 0 300 190" role="img" aria-label="' + (ar ? 'طبقات صخرية' : 'Rock layers') + '">' +
      '<rect width="300" height="190" fill="#f7fbfa" rx="14"/>';
    L.forEach(function (x, k) {
      var y = 16 + k * 40, on = k === i;
      svg += '<rect x="30" y="' + y + '" width="240" height="38" fill="' + x.col + '" stroke="' + (on ? '#0f8c80' : '#a89b86') + '" stroke-width="' + (on ? 4 : 2) + '"/>';
      svg += '<circle cx="' + (70 + k * 22) + '" cy="' + (y + 19) + '" r="7" fill="' + (on ? '#0f8c80' : '#8a7f6b') + '" opacity=".8"/>';
      svg += '<path d="M' + (150 + k * 10) + ' ' + (y + 12) + ' q8 6 0 12 q-8 -6 0 -12" fill="' + (on ? '#0f8c80' : '#8a7f6b') + '" opacity=".7"/>';
    });
    svg += '</svg>';
    var q = L[i];
    var out = sstage(svg) + slbl(ar ? 'دوس على طبقة لتعرف حفرياتها وعمرها:' : 'Tap a layer to see its fossils and age:');
    out += srow(L.map(function (x, k) { return sbtn(id, 'a', k, ar ? 'طبقة ' + (k + 1) : 'Layer ' + (k + 1), k === i); }).join(''));
    out += sres('<b>' + (ar ? 'الطبقة ' + (i + 1) + ': ' + q.ar : 'Layer ' + (i + 1) + ': ' + q.en) + '</b><br>' + (ar ? q.age : q.ageEn) +
      '<br><small>' + (ar ? 'قانون التراكب: في التعاقب غير المضطرب الطبقات الأقدم في الأسفل والأحدث في الأعلى.' : 'Law of superposition: in an undisturbed sequence the oldest layers are at the bottom and the youngest at the top.') + '</small>');
    return sbox((ar ? 'جرّب: اقرأ السجل الحفري' : 'Try it: read the fossil record'), out);
  };

  /* تجربة ٤-٢: رتّب وحدات الزمن الجيولوجي */
  SIM['p3-4-2'] = function (st, ar) {
    var id = 'p3-4-2';
    var U = [
      { ar: 'الدهر', en: 'Eon' },
      { ar: 'الحقبة', en: 'Era' },
      { ar: 'العصر', en: 'Period' },
      { ar: 'الحُقبة الصغرى', en: 'Epoch' }
    ];
    var raw = String(st.a == null ? '' : st.a), n = 0, bad = -1;
    if (raw.indexOf(':') > 0) {
      var pp = raw.split(':'), p = +pp[0], kk = +pp[1];
      if (kk === p) n = p + 1; else { n = p < 0 ? 0 : p; bad = kk; }
    }
    if (n < 0) n = 0; if (n > 4) n = 4;
    var slots = '';
    for (var k = 0; k < 4; k++) {
      slots += '<rect x="' + (40 + k * 56) + '" y="34" width="50" height="34" rx="8" fill="' + (k < n ? '#d9f6f1' : '#fff') + '" stroke="#0f8c80" stroke-width="2"/>' +
        '<text x="' + (65 + k * 56) + '" y="56" font-size="11" font-weight="700" fill="#0f8c80" text-anchor="middle">' + (k < n ? U[k][ar ? 'ar' : 'en'] : (k + 1)) + '</text>' +
        (k < 3 ? '<text x="' + (94 + k * 56) + '" y="56" font-size="12" fill="#585254" text-anchor="middle">←</text>' : '');
    }
    var svg = '<svg viewBox="0 0 300 90" role="img" aria-label="' + (ar ? 'وحدات الزمن الجيولوجي' : 'Geologic time units') + '">' +
      '<rect width="300" height="90" fill="#f7fbfa" rx="14"/>' + slots + '</svg>';
    var out = sstage(svg) + slbl(ar ? 'رتّب من الأكبر إلى الأصغر، دوس بالترتيب الصح:' : 'Order from largest to smallest, tap in the right order:');
    out += srow(U.map(function (x, k) { return sbtn(id, 'a', n + ':' + k, ar ? x.ar : x.en, false); }).join(''));
    if (n >= 4) out += sres('<b>' + (ar ? 'تمام ✓ الترتيب الصح: دهر ← حقبة ← عصر ← حُقبة صغرى.' : 'Correct ✓ Eon ← Era ← Period ← Epoch.') + '</b>');
    else out += sres('<b>' + (ar ? (bad >= 0 ? 'مش ده اللي بعده، جرّب تاني.' : 'الوحدة اللي بعدها في الترتيب؟') : (bad >= 0 ? 'Not the next one, try again.' : 'Which unit comes next?')) + '</b><br><small>' + (ar ? 'الترتيب: ' + n + ' من 4' : 'Progress: ' + n + ' of 4') + '</small>');
    out += srow(sbtn(id, 'a', '-1:-1', ar ? 'ابدأ من جديد' : 'Start again', false));
    return sbox((ar ? 'جرّب: مقياس الزمن الجيولوجي' : 'Try it: the geologic time scale'), out);
  };


  /* ---------- شاشة الفصل ---------- */
  function gradeHtml6() {
    var c = cnt();
    return '<h2>' + esc(gname('p3')) + '</h2><div class="sub">' + esc(cntTxt(c.n, lang === 'ar') + w(' في ' + G.length + ' فصول • ', ' in ' + G.length + ' chapters • ') + qTxt(c.q, lang === 'ar')) + '</div><div class="grid">' +
      G.map(function (u, i) {
        var qs = 0; u.l.forEach(function (l) { qs += (l.q || []).length; });
        return '<a href="#" class="card" style="--c:' + COL[(i) % COL.length] + '" data-act="go:p3u' + u.n + '"><b class="ico num">' + u.n + '</b><strong>' + esc(tt(u.t)) + '</strong><span>' +
          esc(cntTxt(u.l.length, lang === 'ar') + ' • ' + qTxt(qs, lang === 'ar')) + '</span></a>';
      }).join('') +
      '<a href="#" class="card q" style="--c:#ffb400" data-act="go:p3exam"><b class="ico">' + (typeof ic === 'function' ? ic('quiz') : '\u2605') + '</b><strong>' + w('امتحان آخر المنهج', 'End-of-term exam') + '</strong><span>' + esc(w((window.P3EXAM || []).length + ' سؤالًا من كل الوحدات', (window.P3EXAM || []).length + ' questions from all units')) + '</span></a></div>';
  }
  var COL = ['#19b5a5', '#f08a24', '#7c5cff', '#e8554e', '#2f8fe0', '#9a6a43', '#19b5a5', '#f08a24', '#7c5cff', '#e8554e'];

  /* ---------- شاشة الوحدة ---------- */
  function unitHtml(u) {
    var i = u.n - 1, out = '<div class="hero" style="--c:' + COL[i % COL.length] + '"><b class="ico big num">' + u.n + '</b><div><div class="sub">' + esc(gname('p3')) + '</div><h2>' + esc(tt(u.t)) + '</h2></div></div><div class="grid">';
    u.l.forEach(function (l, j) {
      var q = (l.q || []).length;
      out += '<a href="#" class="card" style="--c:' + COL[i % COL.length] + '" data-act="go:' + l.id + '"><b class="ico num">' + (j + 1) + '</b><strong>' + esc(tt(l.t)) + '</strong><span>' +
        esc(w('شرح + ' + (hasSim(l) ? 'تجربة + ' : '') + 'اختبار (' + qTxt(q, true) + ')', 'Explanation + ' + (hasSim(l) ? 'experiment + ' : '') + 'quiz (' + qTxt(q, false) + ')')) + '</span></a>';
    });
    return out + '</div><div class="btns">' + btn(w('العودة إلى الفصول', 'Back to chapters'), 'go:p3') + '</div>';
  }

  /* ---------- شاشة الدرس ---------- */
  function lessonHtml6(x) {
    var u = x.u, l = x.l, i = u.n - 1, c = (l.id === 'p3exam') ? '#ffb400' : COL[i % COL.length];
    var tab = ST.tab[l.id] || (l.id === 'p3exam' ? 'quiz' : 'explain');
    var qn = (l.q || []).length;
    var out = '<div class="hero" style="--c:' + c + '"><b class="ico big num">' + u.n + '</b><div><div class="sub">' + esc(tt(u.t)) + '</div><h2>' + esc(tt(l.t)) + '</h2></div></div>' +
      (l.id === 'p3exam' ? '' : '<div class="tabs"><button type="button" class="' + (tab === 'explain' ? 'on' : '') + '" data-p3tab="explain">' + w('الشرح', 'Explanation') + '</button>' +
      '<button type="button" class="' + (tab === 'quiz' ? 'on' : '') + '" data-p3tab="quiz">' + esc(w('اختبر نفسك', 'Quiz')) + ' (' + qn + ')</button></div>');
    if (tab === 'quiz') {
      out += '<div class="sim">' + quizHtml(l.id).replace(/<p>[^<]*<small>\([^<]*\)<\/small><\/p>/g, '') + '</div>' +
        '<div class="btns">' + btn(w('العودة إلى الدروس', 'Back to lessons'), (l.id === 'p3exam') ? 'go:p3' : 'go:p3u' + u.n) + '</div>';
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
    var backTo = (l.id === 'p3exam') ? 'go:p3' : 'go:p3u' + u.n;
    return out + '<div class="btns">' + btn(w('العودة إلى الدروس', 'Back to lessons'), backTo) + '<button type="button" class="btn primary" data-p3tab="quiz">' + esc(w('اختبر نفسك', 'Quiz')) + '</button>' + '</div>';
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

  gradeHtml = function (g) { return g === 'p3' && G.length ? gradeHtml6() : prevGrade(g); };

  stageHtml = function (s) {
    var out = prevStage(s);
    if (s !== 'prep' || !G.length) return out;
    var c = cnt();
    return out.replace(/(data-act="go:p3">[\s\S]*?<span>)[^<]*(<\/span>)/, '$1' + esc(w(G.length + ' وحدات • ' + cntTxt(c.n, true), G.length + ' chapters • ' + cntTxt(c.n, false))) + '$2');
  };

  crumbs = function () {
    if (!isP3(view)) return prevCrumbs();
    var t = '<a href="#" data-act="go:home">' + esc(tt(HOME)) + '</a>' +
      '<a href="#" data-act="go:prep">' + esc(tt(STG.prep.n)) + '</a>' +
      '<a href="#" data-act="go:p3"' + (view === 'p3' ? ' class="cur"' : '') + '>' + esc(gname('p3')) + '</a>';
    var u = unit(view) || ((lesson(view) || {}).u);
    if (u === EXU) u = null;
    if (u) t += '<a href="#" data-act="go:p3u' + u.n + '"' + (view === 'p3u' + u.n ? ' class="cur"' : '') + '>' + esc(tt(u.t)) + '</a>';
    var x = lesson(view);
    if (x) t += '<a href="#" class="cur">' + esc(tt(x.l.t)) + '</a>';
    return '<nav>' + t + '</nav>';
  };

  qlist = function (id) { return isP3(id) ? qlist6(id) : prevQ(id); };

  render = function () {
    if (!isP3(view) || !G.length) return prevRender();
    var body;
    if (view === 'p3') body = gradeHtml6();
    else if (unit(view)) body = unitHtml(unit(view));
    else if (lesson(view)) body = lessonHtml6(lesson(view));
    else { view = 'p3'; body = gradeHtml6(); }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('app').innerHTML = '<div class="page">' + brand() +
      '<div class="lang"><button type="button" class="' + (lang === 'en' ? 'on' : '') + '" data-act="lang:en">English</button><button type="button" class="' + (lang === 'ar' ? 'on' : '') + '" data-act="lang:ar">العربية</button></div>' +
      '<h1>' + esc(tt(ui.title)) + '</h1><p class="intro">' + esc(tt(ui.intro)) + '</p>' + crumbs() +
      '<main>' + body + '</main><p class="foot">' + esc(tt(ui.note)) + '</p></div>';
  };

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-p3tab]');
    if (t && lesson(view)) {
      e.preventDefault();
      ST.tab[view] = t.getAttribute('data-p3tab');
      render();
      window.scrollTo(0, 0);
      return;
    }
    var g = e.target.closest('[data-p3pick]');
    if (g) {
      e.preventDefault();
      window.p3pick(g.getAttribute('data-p3sim'), g.getAttribute('data-p3pick'), g.getAttribute('data-v'));
    }
  });

  if (typeof render2 !== 'function') window.render2 = function () { var y = window.scrollY; render(); window.scrollTo(0, y); };
  setTimeout(function () { try { render(); } catch (e) { } }, 0);
})();
