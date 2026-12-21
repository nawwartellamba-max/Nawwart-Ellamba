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


/* ===== ترقية التجارب: حركة مستمرة + صوت + سؤالان لكل تجربة ===== */
/* ===== محرّك تجارب الإعدادي: حركة مستمرة + صوت + سؤالان لكل تجربة =====
   نسخة كاملة داخل كل ملف، بحراسة حتى لا يتعرّف المحرّك مرتين. */
(function () {
  var NS = 'p3x', PK = 'p3', SIMG = 'P3SIM', XG = 'P3X';
  if (window[XG]) return;
  var S = window[SIMG] || {};
  var SC = {}, ANS = {}, RAF = {};
  var AC = window.AudioContext || window.webkitAudioContext;
  var SND = { ctx: null, master: null, hum: null, muted: false, owner: null };
  try { SND.muted = localStorage.getItem(NS + '-snd') === '0'; } catch (e) {}
  var RM = false;
  try { RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
  var C = { ink: '#22303c', line: '#46596a', soft: '#8a97a3', grid: '#e3e8ec', bg: '#f5f7f9', blue: '#2f6f9f', green: '#1f6f5c', warm: '#a05a2c', red: '#9c3b34', paper: '#ffffff' };
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- الصوت ---------- */
  function actx() {
    if (SND.ctx || !AC) return SND.ctx;
    try { SND.ctx = new AC(); SND.master = SND.ctx.createGain(); SND.master.gain.value = 0.8; SND.master.connect(SND.ctx.destination); } catch (e) { SND.ctx = null; }
    return SND.ctx;
  }
  function wake() { var c = actx(); if (c && c.state === 'suspended' && c.resume) { try { c.resume(); } catch (e) {} } return c; }
  function tone(f, dur, type, gain, to) {
    if (SND.muted) return;
    var c = wake(); if (!c) return;
    var t0 = c.currentTime + 0.01, o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.05, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(SND.master); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function hum(f, gain, owner) {
    if (SND.muted) return;
    var c = wake(); if (!c) return;
    humStop();
    var o = c.createOscillator(), g = c.createGain();
    o.type = 'triangle'; o.frequency.value = f || 220;
    g.gain.value = 0.0001;
    o.connect(g); g.connect(SND.master); o.start();
    g.gain.linearRampToValueAtTime(gain || 0.04, c.currentTime + 0.06);
    SND.hum = { o: o, g: g }; SND.owner = owner || null;
  }
  function humLevel(v) { if (!SND.hum || !SND.ctx) return; try { SND.hum.g.gain.setTargetAtTime(Math.max(0.0001, v), SND.ctx.currentTime, 0.04); } catch (e) {} }
  function humStop() {
    if (!SND.hum) return;
    var h = SND.hum, c = SND.ctx; SND.hum = null; SND.owner = null;
    try { h.g.gain.setTargetAtTime(0.0001, c.currentTime, 0.02); h.o.stop(c.currentTime + 0.14); } catch (e) {}
  }
  function muteIcon(off) {
    return '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3L11 6v12l-4-3.5H4z"/>' + (off ? '<line x1="16" y1="9" x2="21" y2="15"/><line x1="21" y1="9" x2="16" y2="15"/>' : '<path d="M15.5 8.6a5 5 0 0 1 0 6.8"/><path d="M18.3 6.2a8.6 8.6 0 0 1 0 11.6"/>') + '</svg>';
  }

  /* ---------- أدوات الرسم ---------- */
  function at(o) { var s = '', k; for (k in o) if (o.hasOwnProperty(k) && o[k] != null) s += ' ' + k + '="' + o[k] + '"'; return s; }
  function st0(o) {
    return at({
      fill: o.fill == null ? 'none' : o.fill,
      stroke: o.stroke == null ? 'none' : o.stroke,
      'stroke-width': o.sw == null ? 1.6 : o.sw,
      'stroke-dasharray': o.dash, 'stroke-linecap': o.cap, opacity: o.op, class: o.cls, transform: o.tr
    });
  }
  var K = {
    C: C,
    esc: esc,
    t: function (x, y, s, o) {
      o = o || {};
      return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 11) + '" font-weight="' + (o.fw || 600) + '" fill="' + (o.fill || C.ink) + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.cls ? ' class="' + o.cls + '"' : '') + (o.op != null ? ' opacity="' + o.op + '"' : '') + (o.style ? ' style="' + o.style + '"' : '') + '>' + esc(s) + '</text>';
    },
    ln: function (x1, y1, x2, y2, o) { o = o || {}; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + st0(o) + (o.cls ? '' : '') + '/>'; },
    rc: function (x, y, w, h, o) { o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx == null ? 2 : o.rx) + '"' + st0(o) + '/>'; },
    ci: function (cx, cy, r, o) { o = o || {}; return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + st0(o) + '/>'; },
    pa: function (d, o) { o = o || {}; return '<path d="' + d + '"' + st0(o) + '/>'; },
    ar: function (x1, y1, x2, y2, o) {
      o = o || {};
      var a = Math.atan2(y2 - y1, x2 - x1), h = o.head || 6, col = o.stroke || C.line, sw = o.sw == null ? 1.8 : o.sw;
      var bx = x2 - Math.cos(a) * h, by = y2 - Math.sin(a) * h;
      var p1 = [bx - Math.sin(a) * h * 0.55, by + Math.cos(a) * h * 0.55], p2 = [bx + Math.sin(a) * h * 0.55, by - Math.cos(a) * h * 0.55];
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" stroke="' + col + '" stroke-width="' + sw + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + '/>' +
        '<polygon points="' + x2 + ',' + y2 + ' ' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1) + '" fill="' + col + '"' + (o.cls ? ' class="' + o.cls + '"' : '') + '/>';
    },
    tag: function (x, y, s, o) {
      o = o || {};
      var w = o.w || (String(s).length * 5.6 + 12), fs = o.fs || 10.5;
      return '<g><rect x="' + (x - w / 2) + '" y="' + (y - 9) + '" width="' + w + '" height="18" rx="4" fill="' + (o.fill || '#ffffff') + '" stroke="' + (o.stroke || C.grid) + '" stroke-width="1"/>' +
        K.t(x, y + 3.6, s, { fs: fs, fw: 700, fill: o.color || C.ink }) + '</g>';
    },
    /* صندوق بيانات: عنوان + أسطر */
    box: function (x, y, w, lines, o) {
      o = o || {};
      var h = o.h || (18 + lines.length * 15), s = K.rc(x, y, w, h, { fill: o.fill || '#ffffff', stroke: o.stroke || '#c9d3da', sw: 1.2, rx: 5 });
      lines.forEach(function (ln, i) {
        s += K.t(x + 8, y + 17 + i * 15, ln[0], { fs: ln[2] || 10.5, fw: ln[3] == null ? 600 : ln[3], fill: ln[1] || C.ink, anchor: 'start' });
      });
      return s;
    },
    /* رسم بياني: محوران + شبكة */
    axes: function (x, y, w, h, o) {
      o = o || {};
      var s = '';
      for (var i = 0; i <= (o.ny || 4); i++) s += K.ln(x, y + h * i / (o.ny || 4), x + w, y + h * i / (o.ny || 4), { stroke: C.grid, sw: 1, dash: '3 4' });
      s += K.ar(x, y + h, x + w + 4, y + h, { stroke: C.line, sw: 1.6, head: 5 });
      s += K.ar(x, y + h, x, y - 4, { stroke: C.line, sw: 1.6, head: 5 });
      if (o.xl) s += K.t(x + w / 2, y + h + 15, o.xl, { fs: 10, fw: 700, fill: C.line });
      if (o.yl) s += '<text x="' + (x - 6) + '" y="' + (y + h / 2) + '" font-size="10" font-weight="700" fill="' + C.line + '" text-anchor="middle" transform="rotate(-90 ' + (x - 6) + ' ' + (y + h / 2) + ')">' + esc(o.yl) + '</text>';
      return s;
    },
    cl: function (v, a, b) { return v < a ? a : v > b ? b : v; },
    lp: function (a, b, t) { return a + (b - a) * t; },
    ease: function (t) { t = K.cl(t, 0, 1); return 1 - (1 - t) * (1 - t); },
    /* تدرّج 0→1 يبدأ عند start ويستمر dur ثم يثبت عند 1 */
    seq: function (sec, start, dur) { return K.ease((sec - start) / (dur || 0.6)); },
    /* نبضة دورية 0..1 */
    pulse: function (sec, period) { return 0.5 + 0.5 * Math.sin(sec * Math.PI * 2 / (period || 2)); },
    q: function (el, sel) { return el ? el.querySelectorAll(sel) : []; },
    at: function (el, sel, attrs) { var n = K.q(el, sel), i, k; for (i = 0; i < n.length; i++) for (k in attrs) if (attrs.hasOwnProperty(k)) n[i].setAttribute(k, attrs[k]); },
    op: function (el, sel, v) { K.at(el, sel, { opacity: v }); },
    txt: function (el, sel, v) { var n = K.q(el, sel), i; for (i = 0; i < n.length; i++) n[i].textContent = v; }
  };

  /* ---------- تنسيقات ---------- */
  if (!document.getElementById(NS + '-css')) {
    var stl = document.createElement('style');
    stl.id = NS + '-css';
    stl.textContent =
      '.' + NS + '-bar{display:flex;align-items:center;gap:10px}' +
      '.' + NS + '-bar .simtitle{flex:1 1 auto;margin:0}' +
      '.' + NS + '-mute{flex:none;min-height:42px;min-width:44px;padding:0 10px;border-radius:21px;border:2px solid #d3dae0;background:#fff;color:#22303c;font:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}' +
      '.' + NS + '-mute[aria-pressed="true"]{background:#f4e8e7;border-color:#9c3b34;color:#8d2f28}' +
      '.' + NS + '-quiz{margin-top:4px;border-top:2px solid #e3e8ec;padding-top:12px;display:grid;gap:14px}' +
      '.' + NS + '-qh{margin:0;font-weight:800;color:#1f6f5c;font-size:16px}' +
      '.' + NS + '-qq{margin:0 0 8px;font-weight:700;line-height:1.7;font-size:15.5px}' +
      '.' + NS + '-fb{margin-top:9px;padding:10px 12px;border-radius:12px;background:#fdf6e3;border:2px solid #e3cf8e;line-height:1.65;font-size:14.5px}' +
      '.' + NS + '-fb.ok{background:#e6f2ec;border-color:#1f6f5c}' +
      '.' + NS + '-fb.no{background:#f7e8e6;border-color:#9c3b34}' +
      '.' + NS + '-fb b{display:block;margin-bottom:2px}' +
      '.' + NS + '-fb.ok b{color:#1f6f5c}.' + NS + '-fb.no b{color:#8d2f28}' +
      '.' + NS + '-cap{margin:6px 0 0;font-size:12.5px;color:#46596a;line-height:1.6}' +
      '.stage svg text{font-family:inherit}';
    document.head.appendChild(stl);
  }

  /* ---------- الأسئلة ---------- */
  function Q(qAr, qEn, a1, e1, a2, e2, a3, e3, r, exAr, exEn) {
    return { q: [qAr, qEn], o: [[a1, e1], [a2, e2], [a3, e3]], r: r, e: [exAr, exEn] };
  }
  function quizHtml(name, ar) {
    var c = SC[name], qs = c && c.spec.quiz;
    if (!qs || !qs.length) return '';
    var out = '<div class="' + NS + '-quiz"><p class="' + NS + '-qh">' + (ar ? 'أسئلة على التجربة' : 'Questions on the experiment') + '</p>';
    qs.forEach(function (q, qi) {
      var key = name + '#' + qi, pick = ANS[key];
      out += '<div class="' + NS + '-q" data-' + NS + '-q="' + qi + '"><p class="' + NS + '-qq">' + (ar ? (qi + 1) + '. ' : 'Q' + (qi + 1) + '. ') + esc(q.q[ar ? 0 : 1]) + '</p><div class="opts">';
      q.o.forEach(function (op, oi) {
        var cls = 'qopt';
        if (pick != null) { if (oi === q.r) cls += ' right'; else if (oi === pick) cls += ' wrong'; }
        out += '<button type="button" class="' + cls + '" data-' + NS + '-a="1" data-nm="' + name + '" data-q="' + qi + '" data-o="' + oi + '"' + (pick != null ? ' disabled' : '') + '>' + esc(op[ar ? 0 : 1]) + '</button>';
      });
      out += '</div>';
      if (pick != null) {
        var ok = pick === q.r;
        out += '<div class="' + NS + '-fb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? (ar ? 'إجابة صحيحة' : 'Correct') : (ar ? 'إجابة غير صحيحة' : 'Not correct')) + '</b>' + esc(q.e[ar ? 0 : 1]) + '</div>';
      } else out += '<div class="' + NS + '-fb" hidden></div>';
      out += '</div>';
    });
    return out + '</div>';
  }
  function answer(btn) {
    var name = btn.getAttribute('data-nm'), qi = +btn.getAttribute('data-q'), oi = +btn.getAttribute('data-o');
    var c = SC[name]; if (!c) return;
    var spec = c.spec.quiz[qi], key = name + '#' + qi, ar = c.ar;
    if (ANS[key] != null) return;
    ANS[key] = oi;
    var box = btn.parentNode;
    while (box && !(box.getAttribute && box.getAttribute('data-' + NS + '-q') != null)) box = box.parentNode;
    if (!box) return;
    var opts = box.querySelectorAll('.qopt'), i;
    for (i = 0; i < opts.length; i++) {
      opts[i].disabled = true;
      var o = +opts[i].getAttribute('data-o');
      if (o === spec.r) opts[i].className = 'qopt right'; else if (o === oi) opts[i].className = 'qopt wrong';
    }
    var fb = box.querySelector('.' + NS + '-fb'), ok = oi === spec.r;
    if (fb) {
      fb.className = NS + '-fb ' + (ok ? 'ok' : 'no');
      fb.removeAttribute('hidden');
      fb.innerHTML = '<b>' + (ok ? (ar ? 'إجابة صحيحة' : 'Correct') : (ar ? 'إجابة غير صحيحة' : 'Not correct')) + '</b>' + esc(spec.e[ar ? 0 : 1]);
    }
    if (ok) { tone(700, 0.1, 'sine', 0.05); setTimeout(function () { tone(1050, 0.14, 'sine', 0.045); }, 95); }
    else tone(190, 0.24, 'triangle', 0.045, 150);
  }

  /* ---------- تسجيل تجربة ---------- */
  function resultFrom(old, st, ar) {
    var h = '';
    try { h = old(st, ar) || ''; } catch (e) { return ''; }
    var i = h.indexOf('<div class="result"');
    if (i < 0) return '';
    var depth = 0, k = i, end = -1;
    while (k < h.length) {
      if (h.substr(k, 4) === '<div') depth++;
      else if (h.substr(k, 6) === '</div>') { depth--; if (!depth) { end = k + 6; break; } }
      k++;
    }
    return end > 0 ? h.slice(i, end) : '';
  }
  function autoRows(old, st, ar) {
    var h = '';
    try { h = old(st, ar) || ''; } catch (e) { return ''; }
    var t = h.indexOf('simtitle');
    if (t < 0) return '';
    var a = h.indexOf('</p>', t);
    if (a < 0) return '';
    a += 4;
    var cuts = ['<div data-' + PK + 'view', '<div class="stage"', '<div data-' + PK + 'out'].map(function (k) { var i = h.indexOf(k, a); return i < 0 ? h.length : i; });
    var b = Math.min.apply(null, cuts);
    return h.slice(a, b);
  }
  function stageHtml(spec, st, ar) {
    return '<div class="stage" dir="ltr"><svg viewBox="' + (spec.vb || '0 0 320 190') + '" role="img" aria-label="' + esc(spec.alt ? spec.alt[ar ? 0 : 1] : '') + '">' + spec.body(st, ar) + '</svg></div>' + (spec.cap ? '<p class="' + NS + '-cap">' + esc(spec.cap[ar ? 0 : 1]) + '</p>' : '');
  }
  function set(name, spec) {
    var old = S[name];
    var f = function (st, ar) {
      SC[name] = { spec: spec, st: st, ar: ar };
      var out = spec.out ? spec.out(st, ar) : (old ? resultFrom(old, st, ar) : '');
      return '<div class="sim ' + NS + '-sim" data-' + NS + '="' + name + '">' +
        '<div class="' + NS + '-bar"><p class="simtitle">' + (ar ? 'تجربة: ' : 'Experiment: ') + esc(spec.title[ar ? 0 : 1]) + '</p>' +
        '<button type="button" class="' + NS + '-mute" data-' + NS + '-mute="1" aria-pressed="' + (SND.muted ? 'true' : 'false') + '" aria-label="' + (ar ? (SND.muted ? 'تشغيل الصوت' : 'كتم الصوت') : (SND.muted ? 'Sound on' : 'Mute sound')) + '">' + muteIcon(SND.muted) + '</button></div>' +
        (spec.rows ? spec.rows(st, ar) : (old ? autoRows(old, st, ar) : '')) +
        '<div data-' + PK + 'view>' + stageHtml(spec, st, ar) + '</div>' +
        (out ? '<div data-' + PK + 'out>' + out + '</div>' : '') +
        quizHtml(name, ar) + '</div>';
    };
    f.view = function (st, ar) { return stageHtml(spec, st, ar); };
    if (spec.lbl) f.lbl = spec.lbl;
    f.out = function (st, ar) { return spec.out ? spec.out(st, ar) : (old ? resultFrom(old, st, ar) : ''); };
    S[name] = f;
  }

  /* ---------- التشغيل ---------- */
  function mount(el) {
    var name = el.getAttribute('data-' + NS), c = SC[name];
    if (!c || el.getAttribute('data-' + NS + '-m')) return;
    el.setAttribute('data-' + NS + '-m', '1');
    var spec = c.spec;
    if (RAF[name]) { try { cancelAnimationFrame(RAF[name]); } catch (e) {} RAF[name] = 0; }
    if (spec.init) { try { spec.init(el, c.st, c.ar); } catch (e) {} }
    if (!spec.tick) return;
    if (RM) { try { spec.tick(el, 1.6, c.st, c.ar); } catch (e) {} return; }
    var t0 = 0, live = true;
    function frame(ts) {
      if (!live) return;
      if (!document.documentElement.contains(el)) { live = false; RAF[name] = 0; if (SND.owner === name) humStop(); return; }
      if (!t0) t0 = ts;
      try { spec.tick(el, (ts - t0) / 1000, c.st, c.ar); } catch (e) {}
      RAF[name] = requestAnimationFrame(frame);
    }
    RAF[name] = requestAnimationFrame(frame);
  }
  function mountAll() { var n = document.querySelectorAll('.sim[data-' + NS + ']'), i; for (i = 0; i < n.length; i++) mount(n[i]); }
  if (window.MutationObserver) { try { new MutationObserver(mountAll).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  setTimeout(mountAll, 80); setTimeout(mountAll, 700);

  document.addEventListener('click', function (ev) {
    var el = ev.target;
    if (!el || !el.closest) return;
    var mb = el.closest('[data-' + NS + '-mute]');
    if (mb) {
      SND.muted = !SND.muted;
      try { localStorage.setItem(NS + '-snd', SND.muted ? '0' : '1'); } catch (e) {}
      if (SND.muted) humStop(); else tone(560, 0.08, 'sine', 0.04);
      var all = document.querySelectorAll('.' + NS + '-mute'), i;
      for (i = 0; i < all.length; i++) { all[i].setAttribute('aria-pressed', SND.muted ? 'true' : 'false'); all[i].innerHTML = muteIcon(SND.muted); }
      ev.preventDefault();
      return;
    }
    var a = el.closest('[data-' + NS + '-a]');
    if (a) { answer(a); return; }
    var pk = el.closest('[data-' + PK + 'pick]');
    if (pk) {
      var sim = pk.closest('.sim[data-' + NS + ']');
      var nm = sim ? sim.getAttribute('data-' + NS) : (pk.getAttribute('data-' + PK + 'sim') || '');
      var c = SC[nm];
      if (c && c.spec.snd) {
        var key = pk.getAttribute('data-' + PK + 'pick'), val = pk.getAttribute('data-v');
        try { c.spec.snd(key, val, c.st, c.ar); } catch (e) {}
      }
    }
  }, false);

  window[XG] = { set: set, K: K, Q: Q, C: C, tone: tone, hum: hum, humLevel: humLevel, humStop: humStop, RM: RM, snd: function () { return { muted: SND.muted, ctx: !!SND.ctx, hum: !!SND.hum }; } };
})();

(function () {
  var X = window.P3X;
  if (!X) return;
  var K = X.K, C = X.C, Q = X.Q;
  function dist(e) { var cap = [2, 8, 18, 32], out = [], left = e; for (var i = 0; i < 4; i++) { var c = Math.min(cap[i], left); out.push(c); left -= c; } return out; }
  function btn(sim, key, val, label, on) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p3sim="' + sim + '" data-p3pick="' + key + '" data-v="' + val + '">' + K.esc(label) + '</button>'; }
  function row(label, inner) { return '<div class="choice"><span class="clabel">' + K.esc(label) + '</span><div class="crow">' + inner + '</div></div>'; }
  /* إلكترونات مدارية: الحركة تُحسب في كل إطار من data-* */
  function orb(cx, cy, r, a0, sp, rad, col) {
    return '<circle class="p3x-el" data-cx="' + cx + '" data-cy="' + cy + '" data-r="' + r + '" data-a="' + a0.toFixed(3) + '" data-sp="' + sp + '" cx="' + (cx + Math.cos(a0) * r).toFixed(1) + '" cy="' + (cy + Math.sin(a0) * r).toFixed(1) + '" r="' + rad + '" fill="' + col + '"/>';
  }
  function spin(el, sec) {
    var n = el.querySelectorAll('.p3x-el'), i, e, cx, cy, r, a;
    for (i = 0; i < n.length; i++) {
      e = n[i]; cx = +e.getAttribute('data-cx'); cy = +e.getAttribute('data-cy'); r = +e.getAttribute('data-r');
      a = +e.getAttribute('data-a') + (+e.getAttribute('data-sp')) * sec;
      e.setAttribute('cx', (cx + Math.cos(a) * r).toFixed(2));
      e.setAttribute('cy', (cy + Math.sin(a) * r).toFixed(2));
    }
  }
  function atomSvg(cx, cy, d, o) {
    o = o || {};
    var s = '', i, j, r, c;
    for (i = 0; i < d.length; i++) {
      c = d[i]; if (!c) continue;
      r = (o.r0 || 26) + i * (o.dr || 17);
      s += K.ci(cx, cy, r, { stroke: '#b9c6cf', sw: 1, dash: '3 4' });
      for (j = 0; j < Math.min(c, o.maxE || 10); j++) s += orb(cx, cy, r, j * 2 * Math.PI / Math.min(c, o.maxE || 10) + i * 0.7, (o.sp || 0.5) / (i + 1) + 0.07, o.re || 3.2, C.blue);
    }
    return s;
  }
  function nucleus(cx, cy, p, n, rad) {
    var pos = [[0, 0], [1, -1], [-1, -1], [1, 1], [-1, 1], [0, -2], [2, 0], [-2, 0], [2, 2], [-2, 2], [0, 2], [2, -2], [-2, -2], [1, 3], [-1, 3], [3, 1], [-3, 1], [0, 3]], s = '';
    var np = Math.min(p, 9), nn = Math.min(n, 9), k, u = (rad || 6) * 1.45;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rad || 6) * 3.1 + '" fill="#eef2f5" stroke="#c9d3da" stroke-width="1"/>';
    for (k = 0; k < np + nn; k++) {
      var q = pos[k % pos.length];
      s += K.ci((cx + q[0] * u).toFixed(1), (cy + q[1] * u).toFixed(1), rad || 6, { fill: k < np ? C.red : '#5b6b78' });
    }
    return s;
  }
  /* صندوق بيانات: صفوف [عنوان، قيمة] */
  function infoBox(x, y, w, rows, o) {
    o = o || {};
    var lh = o.lh || 16, s = K.rc(x, y, w, 14 + rows.length * lh, { fill: '#fff', stroke: '#c9d3da', sw: 1.1, rx: 4 });
    rows.forEach(function (r, i) {
      s += K.t(x + 8, y + 16 + i * lh, r[0], { fs: o.fs || 10, fw: 600, fill: C.line, anchor: 'start' });
      s += K.t(x + w - 8, y + 16 + i * lh, r[1], { fs: o.fv || 11.5, fw: 800, fill: r[2] || C.ink, anchor: 'end' });
    });
    return s;
  }
  /* مفتاح ألوان أسفل الرسم: [[لون، نص]] */
  function legend(items, y, x0) {
    var x = x0 || 12, s = '';
    items.forEach(function (it) {
      s += K.ci(x + 4, y - 3.5, 4, { fill: it[0] });
      s += K.t(x + 12, y, it[1], { fs: 10, fw: 600, fill: C.line, anchor: 'start' });
      x += 20 + String(it[1]).length * 7;
    });
    return s;
  }
  /* شريط بيانات أسفل الرسم: خلايا متساوية */
  function dataStrip(y, items, w) {
    var n = items.length, cw = (w || 296) / n, s = '';
    items.forEach(function (it, i) {
      var x = 12 + i * cw;
      s += K.rc(x, y, cw - 4, 38, { fill: '#fff', stroke: '#c9d3da', sw: 1, rx: 4 });
      s += K.t(x + (cw - 4) / 2, y + 15, it[0], { fs: 9.4, fw: 600, fill: C.line });
      s += K.t(x + (cw - 4) / 2, y + 31, it[1], { fs: 12, fw: 800, fill: it[2] || C.ink });
    });
    return s;
  }
  /* ===== p3-1-1 تسخين الفلزات في اللهب ===== */
  var MET = [
    { ar: 'ماغنسيوم', en: 'magnesium', glow: 1, col: '#ffffff', out: ['يشتعل بلهب أبيض ساطع وينتج مسحوقًا أبيض هو أكسيد الماغنسيوم.', 'It burns with a dazzling white flame and leaves a white powder, magnesium oxide.'] },
    { ar: 'صوف فولاذي', en: 'steel wool', spark: 1, col: '#a05a2c', out: ['يحترق بشرر لامع وينتج أساسًا أكسيد الحديد المغناطيسي.', 'It burns with bright sparks and forms mainly magnetic iron oxide.'] },
    { ar: 'سلك نحاس', en: 'copper wire', black: 1, col: '#9c5a3a', out: ['لا يحترق بلهب مرئي، وتتكوّن على سطحه طبقة سوداء من أكسيد النحاس.', 'It shows no visible flame, but a black layer of copper oxide forms.'] }
  ];
  X.set('p3-1-1', {
    title: ['تسخين الفلزات في اللهب', 'Heating metals in a flame'],
    vb: '0 0 320 200',
    alt: ['ملقط يمسك فلزًا في لهب موقد', 'Tongs holding a metal in a burner flame'],
    rows: function (st, ar) {
      var i = +st.a || 0;
      return '<div class="crow">' + MET.map(function (x, k) {
        return '<button type="button" class="opt' + (k === i ? ' on' : '') + '" data-p3sim="p3-1-1" data-p3pick="a" data-v="' + k + '">' + K.esc(ar ? x.ar : x.en) + '</button>';
      }).join('') + '</div>';
    },
    body: function (st, ar) {
      var i = +st.a || 0, m = MET[i] || MET[0], s = '';
      s += K.rc(0, 168, 320, 32, { fill: '#eef1f3' });
      s += K.rc(136, 128, 48, 42, { fill: '#8a97a3', rx: 3 });
      s += K.rc(150, 116, 20, 14, { fill: '#6b7785' });
      s += '<path class="p3x-fl" d="M160 62 C176 88 182 102 160 116 C138 102 144 88 160 62 Z" fill="#c98a2c" opacity=".9"/>';
      s += '<path class="p3x-fl2" d="M160 80 C168 94 170 100 160 108 C150 100 152 94 160 80 Z" fill="#e8c45c" opacity=".9"/>';
      if (m.glow) s += '<circle class="p3x-gl" cx="160" cy="60" r="26" fill="#fff" opacity=".85"/>';
      if (m.spark) for (var k = 0; k < 5; k++) s += K.ci(150 + k * 5, 56, 1.8, { fill: '#e8c45c', cls: 'p3x-sp' });
      s += K.ln(196, 44, 124, 44, { stroke: '#46596a', sw: 3, cap: 'round' });
      s += K.rc(140, 38, 26, 12, { fill: m.col, stroke: '#6b7785', sw: 1.2, rx: 2 });
      if (m.black) s += K.rc(140, 38, 26, 4, { fill: '#22303c', rx: 1 });
      s += K.t(160, 190, ar ? m.out[0] : m.out[1], { fs: 9.6, fw: 700, fill: C.line });
      return s;
    },
    tick: function (el, sec, st) {
      var i = +st.a || 0, m = MET[i] || MET[0];
      var f = el.querySelector('.p3x-fl'), f2 = el.querySelector('.p3x-fl2');
      if (f) f.setAttribute('transform', 'translate(0,' + (-1.6 * K.pulse(sec, 0.8)).toFixed(2) + ') scale(1,' + (0.94 + 0.1 * K.pulse(sec, 0.6)).toFixed(3) + ')');
      if (f2) f2.setAttribute('transform', 'translate(0,' + (-1.1 * K.pulse(sec, 0.55)).toFixed(2) + ')');
      var g = el.querySelector('.p3x-gl');
      if (g) { g.setAttribute('r', (22 + 7 * K.pulse(sec, 1.1)).toFixed(1)); g.setAttribute('opacity', (0.55 + 0.35 * K.pulse(sec, 1.1)).toFixed(2)); }
      var sp = el.querySelectorAll('.p3x-sp'), k;
      for (k = 0; k < sp.length; k++) {
        var ph = ((sec * 0.9 + k * 0.2) % 1);
        sp[k].setAttribute('cy', (60 - ph * 34).toFixed(1));
        sp[k].setAttribute('cx', (146 + k * 6 + ph * 12).toFixed(1));
        sp[k].setAttribute('opacity', (1 - ph).toFixed(2));
      }
    },
    snd: function (key, val) {
      var i = +val || 0;
      if (i === 0) { X.hum(420, 0.02, 'p3-1-1'); X.tone(700, 0.2, 'sine', 0.045); }
      else if (i === 1) { X.humStop(); X.tone(320, 0.14, 'square', 0.03, 520); }
      else { X.humStop(); X.tone(240, 0.2, 'triangle', 0.035); }
    },
    quiz: [
      Q('سُخّن الماغنسيوم في الهواء فنتج مسحوق أبيض. ما نوع التغير وما الناتج؟',
        'Magnesium heated in air leaves a white powder. What kind of change, and what product?',
        'تغير كيميائي، والناتج أكسيد الماغنسيوم', 'a chemical change, and the product is magnesium oxide',
        'تغير فيزيائي، والناتج ماغنسيوم مسحوق', 'a physical change, and the product is powdered magnesium',
        'لا يحدث تغير', 'no change at all', 0,
        'احتراق الماغنسيوم تفاعل كيميائي مع أكسجين الهواء ينتج مادة جديدة هي أكسيد الماغنسيوم.',
        'Burning magnesium is a chemical reaction with oxygen in the air that gives a new substance, magnesium oxide.'),
      Q('لماذا يظهر على سلك النحاس طبقة سوداء عند تسخينه دون لهب مرئي؟',
        'Why does a copper wire get a black layer when heated, with no visible flame?',
        'لأنه يتحد مع الأكسجين مكوّنًا أكسيد النحاس الأسود', 'because it combines with oxygen to form black copper oxide',
        'لأن النحاس يذوب ويصبح أسود', 'because copper melts and turns black',
        'لأن السلك يحترق كاملًا', 'because the wire burns away completely', 0,
        'النحاس أقل نشاطًا من الماغنسيوم، فلا يشتعل بلهب مرئي، لكنه يتحد مع الأكسجين وتتكوّن طبقة سوداء من أكسيد النحاس.',
        'Copper is less active than magnesium, so it shows no visible flame, but it still combines with oxygen and a black layer of copper oxide forms.')
    ]
  });

  /* ===== p3-1-2 الاحتراق التام وغير التام ===== */
  X.set('p3-1-2', {
    title: ['الاحتراق التام وغير التام', 'Complete and incomplete combustion'],
    vb: '0 0 320 200',
    alt: ['لهب موقد أزرق وآخر أصفر مع هباب', 'A blue burner flame and a yellow sooty one'],
    rows: function (st, ar) {
      var i = +st.a || 0;
      return '<div class="crow">' +
        '<button type="button" class="opt' + (i === 0 ? ' on' : '') + '" data-p3sim="p3-1-2" data-p3pick="a" data-v="0">' + K.esc(ar ? 'هواء كافٍ (لهب أزرق)' : 'enough air (blue flame)') + '</button>' +
        '<button type="button" class="opt' + (i === 1 ? ' on' : '') + '" data-p3sim="p3-1-2" data-p3pick="a" data-v="1">' + K.esc(ar ? 'هواء قليل (لهب أصفر)' : 'little air (yellow flame)') + '</button></div>';
    },
    body: function (st, ar) {
      var i = +st.a || 0, s = '';
      s += K.rc(0, 168, 320, 32, { fill: '#eef1f3' });
      s += K.rc(136, 128, 48, 42, { fill: '#8a97a3', rx: 3 });
      s += K.rc(150, 114, 20, 16, { fill: '#6b7785' });
      s += '<path class="p3x-fl" d="M160 56 C178 84 184 100 160 114 C136 100 142 84 160 56 Z" fill="' + (i ? '#c9a22c' : '#5b9ec9') + '" opacity=".9"/>';
      s += '<path class="p3x-fl2" d="M160 74 C170 92 172 100 160 108 C148 100 150 92 160 74 Z" fill="' + (i ? '#e8c45c' : '#9fd0e8') + '" opacity=".9"/>';
      s += K.rc(232, 60, 66, 44, { fill: '#f4f7fb', stroke: '#8a97a3', sw: 1.2, rx: 3 });
      s += K.t(265, 116, ar ? 'الهواء' : 'air', { fs: 9, fw: 700, fill: C.soft });
      for (var k = 0; k < (i ? 2 : 5); k++) s += K.ar(232, 74 + k * 8, 200, 74 + k * 8, { stroke: i ? '#c9d3da' : C.blue, sw: 1.2, head: 4, cls: 'p3x-air' });
      if (i) for (var j = 0; j < 4; j++) s += K.ci(150 + j * 6, 60, 1.6, { fill: '#4a4a4a', cls: 'p3x-soot' });
      s += K.t(160, 190, i ? (ar ? 'احتراق غير تام: أول أكسيد كربون وهباب وحرارة أقل' : 'incomplete: carbon monoxide, soot, less heat') : (ar ? 'احتراق تام: ثاني أكسيد كربون وبخار ماء وحرارة كبيرة' : 'complete: carbon dioxide, water vapour, much heat'), { fs: 9.4, fw: 700, fill: i ? C.warm : C.green });
      return s;
    },
    tick: function (el, sec, st) {
      var f = el.querySelector('.p3x-fl'), f2 = el.querySelector('.p3x-fl2');
      if (f) f.setAttribute('transform', 'translate(0,' + (-1.8 * K.pulse(sec, 0.7)).toFixed(2) + ') scale(1,' + (0.93 + 0.12 * K.pulse(sec, 0.55)).toFixed(3) + ')');
      if (f2) f2.setAttribute('transform', 'translate(0,' + (-1.2 * K.pulse(sec, 0.5)).toFixed(2) + ')');
      var soot = el.querySelectorAll('.p3x-soot'), i;
      for (i = 0; i < soot.length; i++) {
        var ph = ((sec * 0.6 + i * 0.25) % 1);
        soot[i].setAttribute('cy', (64 - ph * 40).toFixed(1));
        soot[i].setAttribute('opacity', (1 - ph).toFixed(2));
      }
    },
    snd: function (key, val) { X.tone(val === '1' ? 240 : 520, 0.14, 'triangle', 0.04); X.hum(val === '1' ? 120 : 200, 0.012, 'p3-1-2'); },
    quiz: [
      Q('لهب الموقد أصفر مع تصاعد هباب. ماذا يعني ذلك؟',
        'A gas burner shows a yellow flame with soot. What does that mean?',
        'احتراق غير تام ينتج أول أكسيد الكربون والهباب', 'incomplete combustion producing carbon monoxide and soot',
        'احتراق تام ينتج ثاني أكسيد الكربون فقط', 'complete combustion producing only carbon dioxide',
        'لا احتراق في الموقد', 'no combustion at all', 0,
        'الهباب واللهب الأصفر دليل على نقص الأكسجين، فيحدث احتراق غير تام ينتج أول أكسيد الكربون السام والكربون.',
        'Soot and a yellow flame show a shortage of oxygen, so combustion is incomplete and gives toxic carbon monoxide and carbon.'),
      Q('ما نواتج الاحتراق التام للميثان؟',
        'What are the products of the complete combustion of methane?',
        'ثاني أكسيد الكربون وبخار الماء', 'carbon dioxide and water vapour',
        'أول أكسيد الكربون والهباب', 'carbon monoxide and soot',
        'كربون وهيدروجين', 'carbon and hydrogen', 0,
        'في الاحتراق التام: CH₄ + 2O₂ → CO₂ + 2H₂O، أي ثاني أكسيد كربون وبخار ماء مع كمية كبيرة من الحرارة.',
        'Complete combustion is CH4 + 2O2 -> CO2 + 2H2O: carbon dioxide and water vapour with a large amount of heat.')
    ]
  });

  /* ===== p3-1-3 التدخين ===== */
  X.set('p3-1-3', {
    title: ['تصنيف مواقف التدخين', 'Classifying smoking situations'],
    vb: '0 0 320 190',
    alt: ['شخصان ودخان يتصاعد بينهما', 'Two people with smoke drifting between them'],
    rows: function (st, ar) {
      var pick = (st.b == null || st.b === '' || +st.b < 0) ? -1 : +st.b;
      var names = ar ? ['تدخين نشط', 'تدخين سلبي', 'تدخين إلكتروني'] : ['active smoking', 'passive smoking', 'vaping'];
      return '<div class="crow">' + names.map(function (n, k) {
        return '<button type="button" class="opt' + (pick === k ? ' on' : '') + '" data-p3sim="p3-1-3" data-p3pick="b" data-v="' + k + '">' + K.esc(n) + '</button>';
      }).join('') + '</div>' +
        '<div class="crow"><button type="button" class="opt" data-p3sim="p3-1-3" data-p3pick="a" data-v="' + (((+st.a || 0) + 1) % 3) + '">' + K.esc(ar ? 'الموقف التالي' : 'next situation') + '</button></div>';
    },
    body: function (st, ar) {
      var s = +st.a || 0, s2 = '';
      s2 += K.ci(112, 76, 13, { fill: '#e8d6c2', stroke: '#a08a6c', sw: 1 });
      s2 += K.rc(98, 90, 28, 34, { rx: 8, fill: '#5b5b8a' });
      s2 += K.ci(208, 76, 13, { fill: '#e8d6c2', stroke: '#a08a6c', sw: 1 });
      s2 += K.rc(194, 90, 28, 34, { rx: 8, fill: '#1f6f5c' });
      s2 += K.rc(126, 68, 26, 4, { rx: 2, fill: '#fff', stroke: '#9aa8b3', sw: .8 });
      if (s === 2) s2 += K.rc(126, 60, 7, 15, { rx: 3, fill: '#5b5b8a' });
      for (var i = 0; i < 3; i++) s2 += '<path class="p3x-sm" d="M' + (136 + i * 6) + ' 66 q10 -10 0 -20 q-10 -10 0 -18" fill="none" stroke="#9aa8b3" stroke-width="2" opacity=".75"/>';
      s2 += K.t(160, 148, ({ 0: ar ? 'شخص يشعل سيجارة وينفث الدخان' : 'someone lights a cigarette and blows smoke', 1: ar ? 'غير مدخن يجلس بجوار مدخن' : 'a non-smoker sits beside a smoker', 2: ar ? 'شخص يستخدم سيجارة إلكترونية' : 'someone uses an e-cigarette' })[s], { fs: 10, fw: 700, fill: C.line });
      s2 += K.t(160, 172, ar ? 'اختر نوع التدخين في الموقف' : 'choose the kind of smoking', { fs: 9.4, fw: 600, fill: C.soft });
      return s2;
    },
    tick: function (el, sec) {
      var sm = el.querySelectorAll('.p3x-sm'), i;
      for (i = 0; i < sm.length; i++) sm[i].setAttribute('opacity', (0.3 + 0.5 * K.pulse(sec + i * 0.4, 2.6)).toFixed(2));
    },
    snd: function (key, val) { X.tone(key === 'b' ? 540 : 400, 0.07, 'sine', 0.03); },
    quiz: [
      Q('شخص غير مدخن يجلس بجوار مدخن ويستنشق الدخان. ما نوع التدخين؟',
        'A non-smoker beside a smoker breathes in the smoke. Which kind of smoking?',
        'تدخين سلبي', 'passive smoking',
        'تدخين نشط', 'active smoking',
        'لا تدخين إطلاقًا', 'no smoking at all', 0,
        'التدخين السلبي هو استنشاق غير المدخن دخان المدخن أو الدخان المنبعث من طرف السيجارة المحترقة.',
        'Passive smoking is a non-smoker breathing in the smoker\'s smoke or the smoke from the burning tip.'),
      Q('هل السيجارة الإلكترونية أقل ضررًا من التدخين التقليدي؟',
        'Is vaping less harmful than smoking tobacco?',
        'لا، فهي تسخّن سائلًا يحتوي النيكوتين ومواد ضارة', 'no: it heats a liquid containing nicotine and harmful substances',
        'نعم، لأنها لا تحتوي نيكوتين أبدًا', 'yes, because it never contains nicotine',
        'نعم، لأنها تنفث بخار ماء فقط', 'yes, because it gives off only water vapour', 0,
        'السيجارة الإلكترونية تسخّن سائلًا يحتوي النيكوتين، فهي ليست بديلًا آمنًا ولا أقل ضررًا من التدخين التقليدي.',
        'An e-cigarette heats a liquid that contains nicotine, so it is not a safe alternative and not less harmful than tobacco.')
    ]
  });
  /* ===== p3-2-1 توصيل الخلايا الكهربية ===== */
  X.set('p3-2-1', {
    title: ['توصيل الخلايا الكهربية', 'Connecting electric cells'],
    vb: '0 0 320 190',
    alt: ['دائرة كهربية بثلاث خلايا ومصباح وفولتميتر', 'A circuit with three cells, a lamp and a voltmeter'],
    rows: function (st, ar) {
      var i = +st.a || 0, L = [ar ? 'خلية واحدة' : 'one cell', ar ? 'ثلاث خلايا على التوالي' : 'three cells in series', ar ? 'ثلاث خلايا على التوازي' : 'three cells in parallel'];
      return '<div class="crow">' + L.map(function (t, k) {
        return '<button type="button" class="opt' + (k === i ? ' on' : '') + '" data-p3sim="p3-2-1" data-p3pick="a" data-v="' + k + '">' + K.esc(t) + '</button>';
      }).join('') + '</div>';
    },
    body: function (st, ar) {
      var i = +st.a || 0, v = i === 1 ? 4.5 : 1.5, s = '';
      function cell(x, y) { return K.rc(x, y, 26, 14, { fill: '#fff', stroke: '#46596a', sw: 1.6, rx: 2 }) + K.ln(x + 9, y + 3, x + 9, y + 11, { stroke: C.line, sw: 1.4 }) + K.ln(x + 16, y + 5, x + 16, y + 9, { stroke: C.line, sw: 2.2 }); }
      s += K.pa('M70 40 H250 V110 H70 Z', { stroke: '#46596a', sw: 2 });
      if (i === 0) s += cell(60, 33);
      else if (i === 1) s += cell(52, 33) + cell(86, 33) + cell(120, 33);
      else s += cell(60, 26) + cell(60, 40) + cell(60, 54);
      s += '<circle class="p3x-lamp" cx="160" cy="110" r="' + (i === 1 ? 18 : 13) + '" fill="#f4e7b8" stroke="#46596a" stroke-width="2"/>';
      s += K.ln(152, 102, 168, 118, { stroke: C.line, sw: 1.4 }) + K.ln(168, 102, 152, 118, { stroke: C.line, sw: 1.4 });
      s += K.rc(222, 52, 46, 26, { rx: 3, fill: '#fff', stroke: C.green, sw: 1.6 });
      s += K.t(245, 70, v + ' V', { fs: 11, fw: 800, fill: C.green });
      for (var k = 0; k < 6; k++) s += K.ci(70 + k * 30, 40, 2.4, { fill: C.blue, op: .8, cls: 'p3x-i' });
      s += K.t(160, 150, ar ? 'القوة الدافعة للبطارية: ' + v + ' فولت' : 'battery emf: ' + v + ' V', { fs: 10.5, fw: 800, fill: C.ink });
      s += K.t(160, 174, i === 1 ? (ar ? 'التوالي: تجمع قوى الخلايا فيضيء المصباح أقوى' : 'series: the emfs add up, so the lamp is brighter') : i === 2 ? (ar ? 'التوازي: القوة كخلية واحدة لكن البطارية تدوم أطول' : 'parallel: the emf stays as one cell but lasts longer') : (ar ? 'خلية واحدة: 1.5 فولت' : 'one cell: 1.5 V'), { fs: 9.4, fw: 600, fill: C.line });
      return s;
    },
    tick: function (el, sec, st) {
      var i = +st.a || 0, n = el.querySelectorAll('.p3x-i'), k;
      var sp = i === 1 ? 60 : i === 2 ? 26 : 34;
      for (k = 0; k < n.length; k++) {
        var ph = ((sec * sp / 120 + k / n.length) % 1);
        n[k].setAttribute('cx', (70 + ph * 180).toFixed(1));
      }
      var lamp = el.querySelector('.p3x-lamp');
      if (lamp) lamp.setAttribute('opacity', (i === 1 ? 0.95 : 0.7) + 0.05 * K.pulse(sec, 1.4));
    },
    snd: function (key, val) { X.tone(val === '1' ? 620 : val === '2' ? 380 : 460, 0.12, 'sine', 0.04); },
    quiz: [
      Q('وُصلت ثلاث خلايا جهد كل منها 1.5 فولت على التوالي. ما القوة الدافعة للبطارية؟',
        'Three 1.5 V cells are connected in series. What is the battery emf?',
        '4.5 فولت', '4.5 V', '1.5 فولت', '1.5 V', '0.5 فولت', '0.5 V', 0,
        'في التوصيل على التوالي تُجمع القوى الدافعة: 1.5 + 1.5 + 1.5 = 4.5 فولت.',
        'In series the emfs add up: 1.5 + 1.5 + 1.5 = 4.5 V.'),
      Q('ما ميزة توصيل الخلايا على التوازي؟',
        'What is the advantage of connecting cells in parallel?',
        'تبقى القوة الدافعة كخلية واحدة وتدوم البطارية مدة أطول', 'the emf stays as one cell and the battery lasts longer',
        'تتضاعف القوة الدافعة ثلاث مرات', 'the emf is tripled',
        'ينطفئ المصباح فورًا', 'the lamp goes out at once', 0,
        'في التوازي تكون القوة الدافعة مساوية لخلية واحدة، لكن سعة البطارية تزيد فتدوم مدة أطول.',
        'In parallel the emf equals one cell, but the capacity rises so the battery lasts longer.')
    ]
  });

  /* ===== p3-2-2 قانون أوم ===== */
  X.set('p3-2-2', {
    title: ['قانون أوم', 'Ohm\'s law'],
    vb: '0 0 320 190',
    alt: ['دائرة بها مقاومة وأميتر وفولتميتر', 'A circuit with a resistor, an ammeter and a voltmeter'],
    rows: function (st, ar) {
      var vi = +st.a || 0, ri = (st.b == null || st.b === '') ? 0 : +st.b;
      return '<div class="choice"><span class="clabel">' + K.esc(ar ? 'فرق الجهد' : 'potential difference') + '</span><div class="crow">' +
        [6, 12, 18].map(function (x, k) { return '<button type="button" class="opt' + (k === vi ? ' on' : '') + '" data-p3sim="p3-2-2" data-p3pick="a" data-v="' + k + '">' + x + ' V</button>'; }).join('') + '</div></div>' +
        '<div class="choice"><span class="clabel">' + K.esc(ar ? 'المقاومة' : 'resistance') + '</span><div class="crow">' +
        [2, 4, 6].map(function (x, k) { return '<button type="button" class="opt' + (k === ri ? ' on' : '') + '" data-p3sim="p3-2-2" data-p3pick="b" data-v="' + k + '">' + x + ' Ω</button>'; }).join('') + '</div></div>';
    },
    body: function (st, ar) {
      var vi = +st.a || 0, ri = (st.b == null || st.b === '') ? 0 : +st.b;
      var V = [6, 12, 18][vi], R = [2, 4, 6][ri], I = V / R, s = '';
      s += K.pa('M46 44 H274 V120 H46 Z', { stroke: '#46596a', sw: 2 });
      s += K.rc(40, 36, 12, 16, { fill: '#fff', stroke: '#46596a', sw: 1.6 });
      s += K.rc(196, 32, 54, 24, { rx: 3, fill: '#fff', stroke: C.line, sw: 1.4 }) + K.t(223, 48, V + ' V', { fs: 11, fw: 800, fill: C.ink });
      s += K.rc(126, 108, 68, 24, { rx: 3, fill: '#fff', stroke: C.line, sw: 1.4 }) + K.t(160, 125, R + ' Ω', { fs: 11, fw: 800, fill: C.ink });
      s += K.ci(272, 82, 17, { fill: '#fff', stroke: C.green, sw: 1.8 }) + K.t(272, 87, (Math.round(I * 10) / 10) + ' A', { fs: 10.5, fw: 800, fill: C.green });
      for (var k = 0; k < 8; k++) s += K.ci(60 + k * 26, 44, 2.2, { fill: C.blue, op: .85, cls: 'p3x-i', 'data-k': k });
      s += K.t(160, 154, 'I = V ÷ R = ' + V + ' ÷ ' + R + ' = ' + (Math.round(I * 10) / 10) + ' A', { fs: 11, fw: 800, fill: C.ink });
      s += K.t(160, 176, ar ? 'زيادة الجهد تزيد التيار، وزيادة المقاومة تقلله عند ثبوت الحرارة' : 'more voltage means more current; more resistance means less', { fs: 9.2, fw: 600, fill: C.soft });
      return s;
    },
    tick: function (el, sec, st) {
      var vi = +st.a || 0, ri = (st.b == null || st.b === '') ? 0 : +st.b;
      var I = [6, 12, 18][vi] / [2, 4, 6][ri];
      var n = el.querySelectorAll('.p3x-i'), k;
      for (k = 0; k < n.length; k++) {
        var ph = ((sec * I / 6 + k / n.length) % 1);
        n[k].setAttribute('cx', (56 + ph * 216).toFixed(1));
      }
    },
    snd: function () { X.tone(420, 0.06, 'sine', 0.03); },
    quiz: [
      Q('مقاومة 4 أوم وفرق جهد بين طرفيها 12 فولت. ما شدة التيار؟',
        'A 4 ohm resistor carries a potential difference of 12 V. What is the current?',
        '3 أمبير', '3 A', '48 أمبير', '48 A', '0.33 أمبير', '0.33 A', 0,
        'من قانون أوم: شدة التيار = فرق الجهد ÷ المقاومة = 12 ÷ 4 = 3 أمبير.',
        'From Ohm\'s law the current = potential difference / resistance = 12 / 4 = 3 A.'),
      Q('ثبتنا الجهد وزوّدنا المقاومة. ماذا يحدث لشدة التيار؟',
        'The voltage is fixed and the resistance is increased. What happens to the current?',
        'تقل شدة التيار', 'the current falls',
        'تزيد شدة التيار', 'the current rises',
        'لا تتغير', 'it stays the same', 0,
        'عند ثبوت درجة الحرارة، شدة التيار تتناسب عكسيًا مع المقاومة، فزيادة المقاومة تقلل التيار.',
        'At constant temperature the current is inversely proportional to the resistance, so more resistance means less current.')
    ]
  });

  /* ===== p3-2-3 المغناطيس الكهربي ===== */
  X.set('p3-2-3', {
    title: ['المغناطيس الكهربي وقوته', 'The electromagnet and its strength'],
    vb: '0 0 320 190',
    alt: ['ملف حول مسمار ومشابك ورق تنجذب إليه', 'A coil round a nail with paper clips attracted to it'],
    rows: function (st, ar) {
      var i = +st.a || 0;
      var L = [ar ? 'الدائرة مفتوحة' : 'circuit open', ar ? 'تيار صغير، ١٠ لفات' : 'small current, 10 turns', ar ? 'تيار صغير، ٢٠ لفة' : 'small current, 20 turns', ar ? 'تيار أكبر، ٢٠ لفة' : 'larger current, 20 turns'];
      return '<div class="crow">' + L.map(function (t, k) {
        return '<button type="button" class="opt' + (k === i ? ' on' : '') + '" data-p3sim="p3-2-3" data-p3pick="a" data-v="' + k + '">' + K.esc(t) + '</button>';
      }).join('') + '</div>';
    },
    body: function (st, ar) {
      var i = +st.a || 0, s = '', k;
      var clips = [0, 4, 7, 11][i], turns = i === 0 ? 0 : (i === 1 || i === 3 ? 10 : 20);
      s += K.rc(120, 40, 14, 96, { fill: '#9aa8b3', stroke: '#6b7785', sw: 1.2, rx: 3 });
      s += K.pa('M127 44 L127 132', { stroke: '#6b7785', sw: 1 });
      for (k = 0; k < Math.min(turns, 20); k++) {
        var y = 48 + k * (84 / Math.min(turns, 20));
        s += K.pa('M' + (104 + (k % 2) * 6) + ' ' + y.toFixed(1) + ' q23 5 46 0', { stroke: '#a05a2c', sw: 2, fill: 'none' });
      }
      s += K.pa('M104 48 L60 48 L60 140 L104 140', { stroke: '#46596a', sw: 1.8, fill: 'none' });
      s += K.rc(40, 88, 20, 16, { fill: '#fff', stroke: '#46596a', sw: 1.4 });
      s += K.t(50, 76, i === 3 ? (ar ? 'تيار أكبر' : 'more current') : i === 0 ? (ar ? 'مفتوحة' : 'open') : (ar ? 'تيار صغير' : 'small current'), { fs: 8.8, fw: 700, fill: i ? C.green : C.soft });
      for (k = 0; k < clips; k++) s += '<g class="p3x-clip"><rect x="' + (150 + (k % 4) * 12) + '" y="' + (140 + Math.floor(k / 4) * 8) + '" width="9" height="5" rx="2" fill="#8a97a3"/></g>';
      s += K.t(160, 172, ar ? 'مشابك منجذبة: ' + clips : 'clips attracted: ' + clips, { fs: 11, fw: 800, fill: C.ink });
      s += K.t(230, 60, ar ? 'عدد اللفات: ' + turns : 'turns: ' + turns, { fs: 9.4, fw: 700, fill: C.line });
      return s;
    },
    tick: function (el, sec, st) {
      var i = +st.a || 0, c = el.querySelectorAll('.p3x-clip'), k;
      for (k = 0; k < c.length; k++) {
        var ph = ((sec * 0.5 + k * 0.1) % 1);
        c[k].setAttribute('transform', 'translate(' + (i ? 1.4 * Math.sin(sec * 2 + k) : 0).toFixed(2) + ',' + (i ? -3 - 2 * Math.sin(ph * Math.PI) : 0).toFixed(2) + ')');
      }
    },
    snd: function (key, val) {
      var i = +val || 0;
      if (!i) { X.humStop(); X.tone(200, 0.1, 'triangle', 0.03); }
      else { X.hum(150 + i * 40, 0.02, 'p3-2-3'); X.tone(420 + i * 60, 0.1, 'sine', 0.035); }
    },
    quiz: [
      Q('كيف نزيد قوة المغناطيس الكهربي؟',
        'How can the strength of an electromagnet be increased?',
        'بزيادة عدد اللفات وزيادة شدة التيار', 'by increasing the number of turns and the current',
        'بفتح الدائرة', 'by opening the circuit',
        'باستخدام قلب من البلاستيك', 'by using a plastic core', 0,
        'قوة المغناطيس الكهربي تزيد بزيادة عدد اللفات وشدة التيار وبوجود قلب من الحديد المطاوع، وتنتهي بانفتاح الدائرة.',
        'The strength rises with more turns, more current and a soft-iron core, and it stops when the circuit is opened.'),
      Q('ما الذي يحدث للمغناطيس الكهربي عند فتح الدائرة؟',
        'What happens to the electromagnet when the circuit is opened?',
        'تفقد مغناطيسيته فورًا فتسقط المشابك', 'it loses its magnetism at once and the clips drop',
        'تحتفظ بمغناطيسيتها الدائمة', 'it keeps permanent magnetism',
        'تزداد قوتها', 'it becomes stronger', 0,
        'مغناطيسية المغناطيس الكهربي مؤقتة: تزول بانقطاع التيار، بخلاف المغناطيس الدائم.',
        'An electromagnet\'s magnetism is temporary: it disappears when the current stops, unlike a permanent magnet.')
    ]
  });
  /* ===== p3-3-1 مربع بانيت ===== */
  X.set('p3-3-1', {
    title: ['مربع بانيت ولون بذور البازلاء', 'A Punnett square for pea seed colour'],
    vb: '0 0 320 200',
    alt: ['مربع بانيت بأربع خلايا ونتائج التزويج', 'A Punnett square with four cells showing the cross results'],
    rows: function (st, ar) {
      var i = +st.a || 0;
      var L = [ar ? 'أصفر نقي × أخضر (YY × yy)' : 'pure yellow × green (YY × yy)', ar ? 'أفراد الجيل الأول × بعضهم (Yy × Yy)' : 'first generation × itself (Yy × Yy)'];
      return '<div class="crow">' + L.map(function (t, k) {
        return '<button type="button" class="opt' + (k === i ? ' on' : '') + '" data-p3sim="p3-3-1" data-p3pick="a" data-v="' + k + '">' + K.esc(t) + '</button>';
      }).join('') + '</div>';
    },
    body: function (st, ar) {
      var i = +st.a || 0, s = '', k;
      var gam = i ? [['Y', 'y'], ['Y', 'y']] : [['Y', 'Y'], ['y', 'y']];
      var cells = i ? ['YY', 'Yy', 'Yy', 'yy'] : ['Yy', 'Yy', 'Yy', 'Yy'];
      var yellow = i ? 3 : 4, green = i ? 1 : 0;
      var x0 = 92, y0 = 44, cw = 54, ch = 34;
      s += K.t(x0 + cw * 1, 34, ar ? 'الأمشاج' : 'gametes', { fs: 9, fw: 700, fill: C.soft });
      s += K.t(64, y0 + ch, ar ? 'الأمشاج' : 'gametes', { fs: 9, fw: 700, fill: C.soft });
      for (k = 0; k < 2; k++) {
        s += K.t(x0 + cw * k + cw / 2, y0 - 6, gam[0][k], { fs: 12, fw: 800, fill: C.line });
        s += K.t(x0 - 14, y0 + ch * k + ch / 2 + 4, gam[1][k], { fs: 12, fw: 800, fill: C.line });
      }
      cells.forEach(function (c, n) {
        var cx = x0 + (n % 2) * cw, cy = y0 + Math.floor(n / 2) * ch;
        var isGreen = c === 'yy';
        s += '<rect class="p3x-cc" x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" fill="' + (isGreen ? '#dfe9d4' : '#f7efcc') + '" stroke="#8a97a3" stroke-width="1.2"/>';
        s += K.t(cx + cw / 2, cy + 22, c, { fs: 13, fw: 800, fill: isGreen ? '#3a5b2a' : '#7a5b1c' });
      });
      s += K.t(160, 158, ar ? 'الطرز الجينية: ' + cells.join(' , ') : 'genotypes: ' + cells.join(' , '), { fs: 10, fw: 800, fill: C.ink });
      s += K.t(160, 178, i ? (ar ? 'الطراز الظاهري: 3 صفراء : 1 خضراء' : 'phenotypes: 3 yellow : 1 green') : (ar ? 'كل البذور صفراء 100%' : 'all seeds yellow, 100%'), { fs: 10, fw: 700, fill: C.green });
      s += K.t(160, 196, ar ? 'Y سائد للأصفر وy متنحٍ للأخضر' : 'Y dominant yellow, y recessive green', { fs: 9, fw: 600, fill: C.soft });
      return s;
    },
    tick: function (el, sec) {
      var cc = el.querySelectorAll('.p3x-cc'), k;
      for (k = 0; k < cc.length; k++) {
        var a = Math.min(1, Math.max(0, (sec - k * 0.12) * 2.4));
        cc[k].setAttribute('opacity', (0.25 + 0.75 * a).toFixed(2));
      }
    },
    snd: function (key, val) { X.tone(val === '1' ? 500 : 400, 0.1, 'sine', 0.035); },
    quiz: [
      Q('زُرع جيل أول كله أصفر (Yy) وتم تزويج أفراده معًا. ما نسبة الأصفر إلى الأخضر في الجيل الثاني؟',
        'An all-yellow first generation (Yy) is crossed with itself. What is the yellow to green ratio in the second generation?',
        '3 : 1', '3 : 1', '1 : 1', '1 : 1', 'كلها صفراء', 'all yellow', 0,
        'في مربع بانيت لـ Yy × Yy نحصل على YY وYy وYy وyy، فالطراز الظاهري 3 صفراء : 1 خضراء.',
        'The Yy by Yy square gives YY, Yy, Yy and yy, so the phenotypes are 3 yellow to 1 green.'),
      Q('لماذا تظهر البذور الخضراء في الجيل الثاني رغم اختفائها في الجيل الأول؟',
        'Why do green seeds reappear in the second generation although they vanished in the first?',
        'لأن الأليل المتنحي y يبقى كامنًا في أفراد الجيل الأول ويجتمع عند تزويج فردين حاملين له', 'because the recessive allele y stays hidden in the first generation and meets again when two carriers are crossed',
        'لأن اللون الأخضر صفة مكتسبة بالبيئة', 'because green is a trait acquired from the environment',
        'لأن الأليل Y تحول إلى y', 'because Y changed into y', 0,
        'أفراد الجيل الأول تحمل y متنحيًا لا يظهر أثره مع وجود Y، وعند تزويج فردين حاملين له يظهر الطراز yy أخضر.',
        'The first generation carries the recessive y, hidden by Y; crossing two carriers produces yy, which is green.')
    ]
  });

  /* ===== p3-3-2 الانتخاب الطبيعي ===== */
  X.set('p3-3-2', {
    title: ['الانتخاب الطبيعي: الفراشات وجذوع الأشجار', 'Natural selection: moths and tree trunks'],
    vb: '0 0 320 190',
    alt: ['فراشات فاتحة وداكنة على جذع شجرة', 'Pale and dark moths on a tree trunk'],
    rows: function (st, ar) {
      var i = +st.a || 0;
      var L = [ar ? 'قبل الثورة الصناعية: جذوع فاتحة' : 'before industry: pale trunks', ar ? 'بعد الثورة الصناعية: جذوع داكنة' : 'after industry: dark trunks'];
      return '<div class="crow">' + L.map(function (t, k) {
        return '<button type="button" class="opt' + (k === i ? ' on' : '') + '" data-p3sim="p3-3-2" data-p3pick="a" data-v="' + k + '">' + K.esc(t) + '</button>';
      }).join('') + '</div>';
    },
    body: function (st, ar) {
      var i = +st.a || 0, s = '', k;
      s += K.rc(20, 30, 280, 110, { fill: i ? '#4a4238' : '#e3ddcd', stroke: '#8a7a5a', sw: 1.6, rx: 4 });
      for (k = 0; k < 5; k++) s += K.ln(30 + k * 54, 32, 26 + k * 54, 138, { stroke: i ? '#3a332b' : '#d3ccb9', sw: 1.2 });
      var light = i ? 1 : 4, dark = i ? 4 : 1;
      for (k = 0; k < 5; k++) {
        var isDark = k < dark, x = 44 + k * 54, y = 62 + (k % 3) * 26;
        s += '<g class="p3x-m"><path d="M' + x + ' ' + y + ' q-14 -10 -16 -2 q-2 8 16 8 q18 0 16 -8 q-2 -8 -16 2" fill="' + (isDark ? '#2e2a26' : '#f2ecdc') + '" stroke="#8a7a5a" stroke-width="1"/></g>';
      }
      s += K.t(160, 160, ar ? 'فاتحة: ' + light + ' · داكنة: ' + dark : 'pale: ' + light + ' · dark: ' + dark, { fs: 10.5, fw: 800, fill: C.ink });
      s += K.t(160, 180, i ? (ar ? 'الجذوع الداكنة تحمي الداكنة، فتعيش وتتكاثر أكثر' : 'dark trunks hide the dark moths, so they survive and breed') : (ar ? 'الجذوع الفاتحة تحمي الفاتحة من الأعداء' : 'pale trunks hide the pale moths from predators'), { fs: 9.2, fw: 600, fill: C.line });
      return s;
    },
    tick: function (el, sec) {
      var m = el.querySelectorAll('.p3x-m'), k;
      for (k = 0; k < m.length; k++) m[k].setAttribute('transform', 'translate(' + (1.6 * Math.sin(sec * 0.9 + k * 1.7)).toFixed(2) + ',' + (1.2 * Math.cos(sec * 0.7 + k)).toFixed(2) + ')');
    },
    snd: function (key, val) { X.tone(val === '1' ? 320 : 460, 0.1, 'sine', 0.035); },
    quiz: [
      Q('بعد الثورة الصناعية اسودّت جذوع الأشجار، فزاد عدد الفراشات الداكنة. ما التفسير؟',
        'After the industrial revolution the trunks darkened and dark moths became commoner. Why?',
        'الانتخاب الطبيعي: الداكنة تخفى على الأعداء فتعيش وتتكاثر أكثر', 'natural selection: the dark moths are hidden from predators, so they survive and breed more',
        'الفراشات الداكنة اكتسبت لونها من السoot', 'the dark moths gained their colour from soot',
        'الأعداء انقرضوا', 'the predators died out', 0,
        'الصفة الداكنة كانت موجودة أصلًا، والانتخاب الطبيعي رجّح بقاءها لأنها أقل وضوحًا للأعداء على الجذوع الداكنة.',
        'The dark colour already existed; natural selection favoured it because it is less visible to predators on dark trunks.'),
      Q('هل يمنح الانتخاب الطبيعي الكائن صفات جديدة؟',
        'Does natural selection give an organism new traits?',
        'لا، بل يختار من الصفات الموجودة أصلًا في الأفراد', 'no: it selects among traits already present in the individuals',
        'نعم، يخلق صفة جديدة عند الحاجة', 'yes, it creates a new trait when needed',
        'نعم، يغيّر الجينات بحسب البيئة', 'yes, it changes genes to suit the environment', 0,
        'الانتخاب الطبيعي يختار من الاختلافات الموجودة أصلًا، ولا يمنح الكائن صفات جديدة.',
        'Natural selection works on variation that already exists; it does not give the organism new traits.')
    ]
  });

  /* ===== p3-4-1 السجل الحفري ===== */
  X.set('p3-4-1', {
    title: ['السجل الحفري وطبقات الصخور', 'The fossil record and rock layers'],
    vb: '0 0 320 200',
    alt: ['طبقات صخرية أفقية وحفرياتها', 'Horizontal rock layers with their fossils'],
    rows: function (st, ar) {
      var i = +st.a || 0;
      return '<div class="crow">' + [0, 1, 2, 3].map(function (k) {
        return '<button type="button" class="opt' + (k === i ? ' on' : '') + '" data-p3sim="p3-4-1" data-p3pick="a" data-v="' + k + '">' + K.esc(ar ? 'طبقة ' + (k + 1) : 'layer ' + (k + 1)) + '</button>';
      }).join('') + '</div>';
    },
    body: function (st, ar) {
      var i = +st.a || 0, s = '', k;
      var COL = ['#d9c7a3', '#cbb68c', '#bda67c', '#ae9569'];
      var NAME = [ar ? 'حفريات فقاريات' : 'vertebrate fossils', ar ? 'حفريات آثار أقدام' : 'footprint fossils', ar ? 'حفريات أمونيت' : 'ammonite fossils', ar ? 'حفريات لافقاريات (تريلوبيت)' : 'invertebrate fossils (trilobite)'];
      for (k = 0; k < 4; k++) {
        var y = 34 + k * 32;
        s += '<rect x="34" y="' + y + '" width="252" height="32" fill="' + COL[k] + '" stroke="' + (k === i ? '#9c3b34' : '#8a7a5a') + '" stroke-width="' + (k === i ? 2.4 : 1) + '"/>';
        if (k === 0) for (var a = 0; a < 3; a++) s += K.pa('M' + (70 + a * 70) + ' ' + (y + 22) + ' q10 -14 22 0 q-10 6 -22 0', { fill: '#8a7a5a' });
        if (k === 1) for (var b = 0; b < 3; b++) s += K.ci(80 + b * 70, y + 18, 3, { fill: '#6b5b3a' }) + K.ci(88 + b * 70, y + 14, 3, { fill: '#6b5b3a' });
        if (k === 2) for (var c = 0; c < 3; c++) s += K.ci(84 + c * 70, y + 16, 7, { fill: 'none', stroke: '#6b5b3a', sw: 1.6 });
        if (k === 3) for (var d = 0; d < 3; d++) s += K.pa('M' + (74 + d * 70) + ' ' + (y + 16) + ' q10 -8 20 0 q-10 8 -20 0', { fill: '#5b4b2a' });
        s += K.t(292, y + 20, String(k + 1), { fs: 10, fw: 800, fill: k === i ? C.red : C.line, anchor: 'end' });
      }
      s += K.t(160, 176, NAME[i], { fs: 10, fw: 800, fill: C.ink });
      s += K.t(160, 194, ar ? 'قانون التراكب: الأقدم أسفل والأحدث أعلى' : 'law of superposition: oldest at the bottom', { fs: 9.2, fw: 600, fill: C.soft });
      return s;
    },
    tick: function (el, sec) {
      var r = el.querySelectorAll('rect'), k;
      for (k = 0; k < r.length; k++) r[k].setAttribute('opacity', '1');
    },
    snd: function (key, val) { X.tone(300 + (+val || 0) * 60, 0.08, 'sine', 0.03); },
    quiz: [
      Q('في تعاقب طبقات غير مضطرب، أي طبقة تحتوي أقدم الحفريات؟',
        'In an undisturbed sequence, which layer holds the oldest fossils?',
        'الطبقة السفلى', 'the bottom layer',
        'الطبقة العليا', 'the top layer',
        'كلها نفس العمر', 'they are all the same age', 0,
        'قانون التراكب: في التعاقب غير المضطرب تكون الطبقات الأقدم في الأسفل والأحدث في الأعلى.',
        'The law of superposition: in an undisturbed sequence the oldest layers are at the bottom and the youngest at the top.'),
      Q('ما الذي تدل عليه الحفريات في طبقة صخرية؟',
        'What do the fossils in a rock layer show?',
        'نوع الكائنات التي عاشت في زمن تكوّن الطبقة', 'the kinds of living things that existed when the layer formed',
        'عمر الصخور النارية فقط', 'only the age of igneous rocks',
        'لون الصخور عند تكوّنها', 'the colour of the rock when it formed', 0,
        'الحفريات بقايا كائنات حية حفظت في الصخور، وهي تدل على صور الحياة في الزمن الذي تكوّنت فيه الطبقة.',
        'Fossils are the remains of living things preserved in rock, and they show what life was like when the layer formed.')
    ]
  });

  /* ===== p3-4-2 مقياس الزمن الجيولوجي ===== */
  X.set('p3-4-2', {
    title: ['مقياس الزمن الجيولوجي', 'The geologic time scale'],
    vb: '0 0 320 190',
    alt: ['وحدات الزمن الجيولوجي مرتبة من الأكبر للأصغر', 'Geologic time units ordered from largest to smallest'],
    rows: function (st, ar) {
      var n = +((st.a || '0:0').split(':')[0]) || 0;
      var U = [ar ? 'دهر' : 'eon', ar ? 'حقبة' : 'era', ar ? 'عصر' : 'period', ar ? 'حُقبة صغرى' : 'epoch'];
      return '<div class="crow">' + U.map(function (t, k) {
        return '<button type="button" class="opt" data-p3sim="p3-4-2" data-p3pick="a" data-v="' + n + ':' + k + '">' + K.esc(t) + '</button>';
      }).join('') + '</div>' +
        '<div class="crow"><button type="button" class="opt" data-p3sim="p3-4-2" data-p3pick="a" data-v="-1:-1">' + K.esc(ar ? 'ابدأ من جديد' : 'start again') + '</button></div>';
    },
    body: function (st, ar) {
      var n = Math.max(0, Math.min(4, +((st.a || '0:0').split(':')[0]) || 0)), s = '', k;
      var U = [ar ? 'دهر' : 'eon', ar ? 'حقبة' : 'era', ar ? 'عصر' : 'period', ar ? 'حُقبة صغرى' : 'epoch'];
      for (k = 0; k < 4; k++) {
        var w = 74 - k * 8, x = 30 + k * 70, done = k < n;
        s += K.rc(x, 60 - k * 4, w, 44, { fill: done ? '#e6f2ec' : '#f4f6f8', stroke: done ? C.green : '#c9d3da', sw: done ? 2 : 1.2, rx: 3 });
        s += K.t(x + w / 2, 78 - k * 4, U[k], { fs: 9.6, fw: 800, fill: done ? C.green : C.soft });
        s += K.t(x + w / 2, 94 - k * 4, String(k + 1), { fs: 9, fw: 700, fill: C.soft });
        if (k < 3) s += K.ar(x + w + 3, 82 - k * 4, x + w + 9, 82 - k * 4, { stroke: C.line, sw: 1.2, head: 4 });
      }
      s += K.t(160, 140, ar ? 'رتّب من الأكبر إلى الأصغر' : 'order from largest to smallest', { fs: 10.5, fw: 800, fill: C.ink });
      s += K.t(160, 162, n >= 4 ? (ar ? 'تمام: دهر ← حقبة ← عصر ← حُقبة صغرى' : 'correct: eon → era → period → epoch') : (ar ? 'الخطوة ' + (n + 1) + ' من 4' : 'step ' + (n + 1) + ' of 4'), { fs: 10, fw: 700, fill: n >= 4 ? C.green : C.line });
      s += K.t(160, 182, ar ? 'وحدات الزمن الجيولوجي تتدرّج من الأكبر إلى الأصغر' : 'geologic time units run from largest to smallest', { fs: 9, fw: 600, fill: C.soft });
      return s;
    },
    tick: function (el, sec) {
      var r = el.querySelectorAll('rect'), k;
      for (k = 0; k < r.length; k++) r[k].setAttribute('opacity', (0.9 + 0.1 * K.pulse(sec + k * 0.3, 2.4)).toFixed(2));
    },
    snd: function () { X.tone(500, 0.07, 'sine', 0.03); },
    quiz: [
      Q('رتّب وحدات الزمن الجيولوجي من الأكبر إلى الأصغر.',
        'Order the geologic time units from largest to smallest.',
        'دهر ← حقبة ← عصر ← حُقبة صغرى', 'eon → era → period → epoch',
        'عصر ← دهر ← حُقبة صغرى ← حقبة', 'period → eon → epoch → era',
        'حقبة ← دهر ← عصر ← حُقبة صغرى', 'era → eon → period → epoch', 0,
        'الدهر أكبر وحدة، ويليه الحقبة ثم العصر ثم الحُقبة الصغرى، وهذا هو ترتيب مقياس الزمن الجيولوجي.',
        'The eon is the largest unit, then the era, the period and the epoch: that is the order of the geologic time scale.'),
      Q('لماذا نستخدم مقياس الزمن الجيولوجي؟',
        'Why do we use the geologic time scale?',
        'لتنظيم أحداث تاريخ الأرض الممتد ملايين السنين', 'to organise the events of the Earth\'s history over millions of years',
        'لقياس عمر الإنسان بالساعات', 'to measure a person\'s age in hours',
        'لقياس درجة حرارة الصخور', 'to measure the temperature of rocks', 0,
        'تاريخ الأرض يمتد ملايين السنين، ومقياس الزمن الجيولوجي يرتب أحداثه في وحدات متدرجة من الدهر إلى الحُقبة الصغرى.',
        'Earth history spans millions of years, and the geologic time scale arranges its events in units from the eon down to the epoch.')
    ]
  });

})();
