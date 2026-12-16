/* نوّرت اللمبة — الصف السادس: تجارب تفاعلية متحركة (عربي + إنجليزي)
   الملف بيشتغل بعد ملفات الفصول، وبيستبدل تجارب «جرّب» بنسخة متحركة خفيفة.
   الحركة CSS فقط (transform/opacity)، وبتتوقف مع prefers-reduced-motion. */
(function () {
  'use strict';
  var S = window.G6SIM;
  if (!S) return;

  function E(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function W(ar, en, isAr) { return isAr ? ar : en; }
  function opt(sim, key, val, label, on) {
    return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-g6sim="' + sim + '" data-g6pick="' + key + '" data-v="' + val + '">' + E(label) + '</button>';
  }
  function box(title, btns, svg, txt) {
    return '<div class="sim"><p class="simtitle">' + E(title) + '</p><div class="crow" role="group">' + btns + '</div>' +
      '<div class="stage" dir="ltr">' + svg + '</div><div class="result" role="status"><p class="win">' + E(txt) + '</p></div></div>';
  }
  /* نقطة متحركة: تبدأ عند (x,y) وتتحرك بمقدار (dx,dy) */
  function mv(x, y, r, fill, dx, dy, dur, delay) {
    return '<circle class="g6mv" cx="' + x + '" cy="' + y + '" r="' + (r || 4) + '" fill="' + (fill || '#2f8fe0') +
      '" style="--dx:' + dx + 'px;--dy:' + dy + 'px;animation-duration:' + (dur || 2) + 's;animation-delay:' + (delay || 0) + 's"/>';
  }
  function txt(x, y, s, size, anchor, fill) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 13) + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || '#251f21') + '">' + E(s) + '</text>';
  }
  var CSS = '.g6mv{animation-name:g6mv;animation-timing-function:linear;animation-iteration-count:infinite;transform-box:fill-box;transform-origin:center}' +
    '@keyframes g6mv{0%{transform:translate(0,0);opacity:0}12%{opacity:1}82%{opacity:1}100%{transform:translate(var(--dx,0px),var(--dy,-40px));opacity:0}}' +
    '.g6fl{animation:g6fl 1s ease-in-out infinite;transform-box:fill-box;transform-origin:bottom center}' +
    '@keyframes g6fl{0%,100%{transform:scale(1,1)}50%{transform:scale(.9,1.12)}}' +
    '.g6die{animation:g6die 2.6s ease-in forwards;transform-box:fill-box;transform-origin:bottom center}' +
    '@keyframes g6die{0%{transform:scale(1,1);opacity:1}55%{transform:scale(.7,.45);opacity:.85}100%{transform:scale(.15,.05);opacity:0}}' +
    '.g6bt{animation:g6bt .9s ease-in-out infinite;transform-box:fill-box;transform-origin:center}' +
    '@keyframes g6bt{0%,100%{transform:scale(1)}14%{transform:scale(1.14)}28%{transform:scale(1)}42%{transform:scale(1.08)}56%{transform:scale(1)}}' +
    '.g6hi{animation:g6hi 1.3s ease-in-out infinite}@keyframes g6hi{0%,100%{opacity:.45}50%{opacity:1}}' +
    '.g6sw{animation:g6sw 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}' +
    '@keyframes g6sw{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}' +
    '.g6in{animation:g6in 1.4s ease forwards}@keyframes g6in{from{opacity:0}to{opacity:1}}' +
    '.g6up{animation:g6up 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}' +
    '@keyframes g6up{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(-8px);opacity:1}}' +
    '.g6dash{stroke-dasharray:6 8;animation:g6dash 1s linear infinite}@keyframes g6dash{to{stroke-dashoffset:-14}}' +
    '@media (prefers-reduced-motion: reduce){.g6mv,.g6fl,.g6die,.g6bt,.g6hi,.g6sw,.g6in,.g6up,.g6dash{animation:none!important}.g6die{opacity:0}}';
  (function () {
    if (document.getElementById('g6simcss')) return;
    var st = document.createElement('style');
    st.id = 'g6simcss';
    st.textContent = CSS;
    document.head.appendChild(st);
  })();

  /* ---------- 1) الشمعة داخل الوعاء ---------- */
  S.burnJar = function (st, isAr) {
    var c = st.case || 'open';
    var lid = c === 'lid', gaps = c === 'gaps';
    var lit = !lid;
    var btns = opt('burnJar', 'case', 'open', W('بدون غطاء', 'No lid', isAr), c === 'open') +
      opt('burnJar', 'case', 'lid', W('مع غطاء', 'With a lid', isAr), lid) +
      opt('burnJar', 'case', 'gaps', W('فتحتان أعلى وأسفل', 'Gaps top and bottom', isAr), gaps);
    var s = '<svg viewBox="0 0 420 250" role="img"><rect width="420" height="250" fill="#f3fbfa" rx="14"/>' +
      '<rect x="60" y="200" width="300" height="14" rx="4" fill="#b98b5a"/>' +
      '<rect x="150" y="186" width="120" height="16" rx="6" fill="#c9a06a"/>' +
      '<rect x="196" y="120" width="28" height="70" rx="4" fill="#f2e3cf" stroke="#d9c4a3" stroke-width="2"/>' +
      '<line x1="210" y1="120" x2="210" y2="112" stroke="#5a4a3a" stroke-width="2"/>';
    if (lit) {
      s += '<g class="g6fl"><path d="M210 112 q12 -18 4 -34 q16 14 5 34 Z" fill="#ffb400" stroke="#f08a24" stroke-width="2"/></g>';
    } else {
      s += '<g class="g6die"><path d="M210 112 q12 -18 4 -34 q16 14 5 34 Z" fill="#ffb400" stroke="#f08a24" stroke-width="2"/></g>' +
        mv(210, 104, 3, '#9aa7b0', 6, -46, 3, 1.6);
    }
    s += '<rect x="150" y="56" width="120" height="146" fill="#cfeaf4" fill-opacity=".22" stroke="#8fb6c9" stroke-width="3"/>';
    if (lid) s += '<rect x="146" y="48" width="128" height="12" rx="3" fill="#9aa7b0"/>';
    if (gaps) {
      s += '<rect x="146" y="48" width="66" height="12" rx="3" fill="#9aa7b0"/>' +
        '<rect x="152" y="194" width="26" height="10" fill="#f3fbfa"/>' +
        mv(165, 196, 4, '#2f8fe0', 0, -110, 2.4, 0) + mv(165, 196, 3, '#2f8fe0', 0, -110, 2.4, 1.2) +
        mv(255, 60, 4, '#8a7a6a', 0, -6, 2.4, .4);
    }
    if (c === 'open') {
      s += mv(126, 196, 4, '#2f8fe0', 14, -104, 2.6, 0) + mv(294, 196, 4, '#2f8fe0', -14, -104, 2.6, 1.1) +
        mv(120, 120, 3, '#2f8fe0', 30, 0, 2.2, .5) + mv(300, 120, 3, '#2f8fe0', -30, 0, 2.2, 1.5);
    }
    s += txt(210, 236, W(lit ? 'اللهب مستمر' : 'انطفأ اللهب', lit ? 'Flame keeps burning' : 'The flame is out', isAr), 15) + '</svg>';
    var t = { open: W('الهواء يتجدد باستمرار من المحيط، لذلك تستمر الشمعة في الاحتراق.', 'Fresh air keeps coming in from around, so the candle keeps burning.', isAr),
      lid: W('لا يدخل هواء جديد، فيُستهلك الهواء الموجود داخل الوعاء، وبمجرد نفاده ينطفئ اللهب.', 'No new air gets in, so the air inside is used up and the flame goes out.', isAr),
      gaps: W('الهواء يدخل من الفتحة السفلية ويخرج من العلوية، فيتجدد الهواء ويستمر الاحتراق.', 'Air enters at the bottom gap and leaves at the top, so the flame keeps burning.', isAr) }[c];
    return box(W('جرّب: الشمعة داخل الوعاء الزجاجي', 'Try it: the candle inside the glass jar', isAr), btns, s, t);
  };

  /* ---------- 2) الاحتراق في ثلاثة غازات ---------- */
  S.gasJar = function (st, isAr) {
    var g = st.gas || 'oxygen';
    var lit = g === 'oxygen';
    var btns = opt('gasJar', 'gas', 'oxygen', W('أكسجين', 'Oxygen', isAr), g === 'oxygen') +
      opt('gasJar', 'gas', 'nitrogen', W('نيتروجين', 'Nitrogen', isAr), g === 'nitrogen') +
      opt('gasJar', 'gas', 'co2', W('ثاني أكسيد الكربون', 'Carbon dioxide', isAr), g === 'co2');
    var s = '<svg viewBox="0 0 420 240" role="img"><rect width="420" height="240" fill="#f3fbfa" rx="14"/>' +
      '<rect x="140" y="40" width="140" height="160" fill="#dff1f6" fill-opacity=".28" stroke="#8fb6c9" stroke-width="3"/>' +
      '<rect x="186" y="168" width="48" height="16" rx="5" fill="#c9a06a"/>' +
      '<line x1="210" y1="168" x2="210" y2="112" stroke="#8a6a3a" stroke-width="4"/>';
    if (lit) {
      s += '<g class="g6fl"><path d="M210 112 q14 -22 5 -42 q18 16 6 42 Z" fill="#ffb400" stroke="#f08a24" stroke-width="2"/></g>' +
        mv(210, 76, 2.5, '#ffd34d', -8, -20, 1.1, 0) + mv(210, 76, 2, '#ffd34d', 8, -22, 1.3, .5);
    } else {
      s += '<g class="g6die"><path d="M210 112 q12 -18 4 -34 q16 14 5 34 Z" fill="#ffb400" stroke="#f08a24" stroke-width="2"/></g>' +
        mv(210, 104, 3, '#9aa7b0', 4, -60, 3.2, .9) + mv(210, 104, 2.5, '#9aa7b0', -5, -54, 3.4, 1.8);
    }
    s += '<rect x="136" y="34" width="148" height="10" rx="3" fill="#9aa7b0"/>' +
      txt(210, 228, W(lit ? 'اشتعال قوي وضوء ساطع' : 'انطفأ اللهب', lit ? 'Burns brightly' : 'The flame is out', isAr), 15) + '</svg>';
    var t = {
      oxygen: W('الأكسجين يساعد على الاحتراق، فيشتعل عود البخور بقوة وضوء ساطع.', 'Oxygen helps burning, so the stick burns brightly.', isAr),
      nitrogen: W('النيتروجين لا يساعد على الاحتراق، فينطفئ اللهب.', 'Nitrogen does not help burning, so the flame goes out.', isAr),
      co2: W('ثاني أكسيد الكربون لا يساعد على الاحتراق، فينطفئ اللهب.', 'Carbon dioxide does not help burning, so the flame goes out.', isAr)
    }[g];
    return box(W('جرّب: عود بخور مشتعل في ثلاثة غازات', 'Try it: a burning incense stick in three gases', isAr), btns, s, t);
  };

  /* ---------- 3) ماء الجير ---------- */
  S.limeJar = function (st, isAr) {
    var burned = st.burned === 'yes';
    var btns = opt('limeJar', 'burned', 'no', W('وعاء بدون شمعة', 'Jar without a candle', isAr), !burned) +
      opt('limeJar', 'burned', 'yes', W('وعاء احترقت فيه شمعة', 'Jar where a candle burned', isAr), burned);
    var liq = burned ? '#f4f4ef' : '#dff0f7';
    var s = '<svg viewBox="0 0 420 240" role="img"><rect width="420" height="240" fill="#f3fbfa" rx="14"/>' +
      '<rect x="128" y="48" width="164" height="156" rx="14" fill="#cfeaf4" fill-opacity=".18" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path d="M132 116 h156 v74 a14 14 0 0 1 -14 14 h-128 a14 14 0 0 1 -14 -14 Z" fill="' + liq + '"/>' +
      '<line x1="132" y1="116" x2="288" y2="116" stroke="#8fb6c9" stroke-width="2"/>';
    if (burned) {
      s += '<g class="g6in"><circle cx="168" cy="150" r="6" fill="#fff"/><circle cx="206" cy="168" r="5" fill="#fff"/><circle cx="246" cy="146" r="6" fill="#fff"/><circle cx="266" cy="172" r="4" fill="#fff"/><circle cx="188" cy="132" r="4" fill="#fff"/><circle cx="228" cy="186" r="4" fill="#fff"/></g>' +
        '<rect x="196" y="96" width="22" height="34" rx="3" fill="#f2e3cf" stroke="#d9c4a3" stroke-width="2"/>' +
        mv(210, 92, 3, '#9aa7b0', 4, -30, 3, .6);
    } else {
      s += mv(210, 190, 3, '#bfe3f5', 0, -60, 3.2, 0) + mv(240, 186, 2.5, '#bfe3f5', 0, -54, 3.6, 1.2);
    }
    s += txt(210, 228, W(burned ? 'ماء الجير تعكّر وأصبح أبيض' : 'ماء الجير رائق', burned ? 'Limewater turned milky' : 'Limewater stays clear', isAr), 14) + '</svg>';
    var t = burned
      ? W('بعد احتراق الشمعة زاد ثاني أكسيد الكربون، فتعكّر ماء الجير وتحوّل إلى اللون الأبيض.', 'After the candle burned, carbon dioxide increased, so the limewater turned milky white.', isAr)
      : W('الهواء لم يتغير، فبقي ماء الجير رائقًا وعديم اللون.', 'The air did not change, so the limewater stayed clear and colourless.', isAr);
    return box(W('جرّب: ماء الجير يكشف ثاني أكسيد الكربون', 'Try it: limewater detects carbon dioxide', isAr), btns, s, t);
  };

  /* ---------- 4) هواء الزفير ---------- */
  S.breathBag = function (st, isAr) {
    var ex = (st.bag || 'exhale') === 'exhale';
    var btns = opt('breathBag', 'bag', 'room', W('كيس هواء الغرفة', 'Bag of room air', isAr), !ex) +
      opt('breathBag', 'bag', 'exhale', W('الكيس الذي نفخت فيه', 'Bag you breathed into', isAr), ex);
    var s = '<svg viewBox="0 0 420 230" role="img"><rect width="420" height="230" fill="#f3fbfa" rx="14"/>' +
      '<path class="g6sw" d="M140 46 q56 -16 92 6 q34 22 20 66 q-14 46 -60 48 q-54 2 -66 -44 q-10 -40 14 -76 Z" fill="#cfeaf4" fill-opacity=".22" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path d="M182 42 q10 -12 20 0" stroke="#8fb6c9" stroke-width="3" fill="none"/>' +
      '<path d="M152 118 q60 -10 96 8 q-4 34 -48 38 q-44 4 -52 -30 Z" fill="' + (ex ? '#f4f4ef' : '#dff0f7') + '"/>';
    if (ex) {
      s += '<g class="g6in"><circle cx="172" cy="136" r="6" fill="#fff"/><circle cx="206" cy="146" r="5" fill="#fff"/><circle cx="236" cy="132" r="5" fill="#fff"/><circle cx="196" cy="122" r="4" fill="#fff"/></g>' +
        mv(200, 158, 3, '#ffffff', 6, -26, 4.2, 0) + mv(224, 150, 2.5, '#ffffff', -4, -22, 4.8, 1.4);
    }
    s += txt(310, 118, W('ماء جير', 'Limewater', isAr), 15) + txt(310, 146, W(ex ? 'تعكّر' : 'رائق', ex ? 'Milky' : 'Clear', isAr), 15) + '</svg>';
    var t = ex
      ? W('ماء الجير تعكّر: هواء الزفير يحتوي على ثاني أكسيد الكربون أكثر، وأكسجين أقل من هواء الشهيق.', 'The limewater turned milky: breathed-out air has more carbon dioxide and less oxygen than room air.', isAr)
      : W('ماء الجير بقي رائقًا: هواء الغرفة يحتوي على ثاني أكسيد الكربون أقل.', 'The limewater stayed clear: room air has less carbon dioxide.', isAr);
    return box(W('جرّب: ماء الجير وهواء الزفير', 'Try it: limewater and breathed-out air', isAr), btns, s, t);
  };

  /* ---------- 5) مسار الهواء وتبادل الغازات ---------- */
  S.lungFlow = function (st, isAr) {
    var step = st.step || 'in';
    var btns = opt('lungFlow', 'step', 'in', W('شهيق', 'Breathe in', isAr), step === 'in') +
      opt('lungFlow', 'step', 'exchange', W('تبادل الغازات', 'Gas exchange', isAr), step === 'exchange') +
      opt('lungFlow', 'step', 'out', W('زفير', 'Breathe out', isAr), step === 'out');
    var s = '<svg viewBox="0 0 460 250" role="img"><rect width="460" height="250" fill="#f3fbfa" rx="14"/>' +
      '<circle cx="62" cy="96" r="30" fill="#dff1f6" stroke="#8fb6c9" stroke-width="3"/>' + txt(62, 101, W('أنف وفم', 'Nose/mouth', isAr), 10) +
      '<path d="M92 104 L196 138" stroke="#8fb6c9" stroke-width="16" stroke-linecap="round" fill="none"/>' + txt(146, 122, W('قصبة هوائية', 'Trachea', isAr), 9, 'middle', '#3b5a63') +
      '<ellipse cx="240" cy="160" rx="42" ry="52" fill="#f6d7d2" stroke="#c98f86" stroke-width="3"/>' +
      '<ellipse cx="344" cy="160" rx="42" ry="52" fill="#f6d7d2" stroke="#c98f86" stroke-width="3"/>' +
      txt(292, 236, W('الرئتان', 'Lungs', isAr), 13) +
      '<circle cx="240" cy="158" r="8" fill="#fff" stroke="#c98f86" stroke-width="2"/>' +
      '<path d="M386 158 q26 2 34 14" stroke="#e8554e" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      txt(410, 196, W('الدم', 'Blood', isAr), 11, 'middle', '#e8554e');
    if (step === 'in') {
      s += mv(92, 104, 4, '#2f8fe0', 104, 34, 2, 0) + mv(92, 104, 3.5, '#2f8fe0', 104, 34, 2, .8) + mv(92, 104, 3, '#2f8fe0', 104, 34, 2, 1.4) +
        txt(210, 40, W('الهواء داخل ←', 'Air in →', isAr), 14, 'middle', '#2f8fe0');
    } else if (step === 'out') {
      s += mv(240, 158, 4, '#8a7a6a', -104, -34, 2, 0) + mv(240, 158, 3.5, '#8a7a6a', -104, -34, 2, .8) + mv(240, 158, 3, '#8a7a6a', -104, -34, 2, 1.5) +
        txt(210, 40, W('← هواء الزفير خارج', '← Breathed-out air leaves', isAr), 14, 'middle', '#8a7a6a');
    } else {
      s += mv(248, 158, 4, '#e8554e', 72, 8, 1.8, 0) + mv(248, 158, 3.5, '#e8554e', 72, 8, 1.8, .9) +
        mv(336, 168, 3.5, '#2f8fe0', -72, -10, 1.8, .3) + mv(336, 168, 3, '#2f8fe0', -72, -10, 1.8, 1.2) +
        txt(210, 40, W('أكسجين ← الدم، وثاني أكسيد الكربون ← الرئة', 'Oxygen → blood, carbon dioxide → lung', isAr), 12);
    }
    s += '</svg>';
    var t = {
      'in': W('الهواء يدخل من الأنف والفم، ويمر بالقصبة الهوائية إلى الرئتين.', 'Air goes in through the nose and mouth, then down the trachea to the lungs.', isAr),
      exchange: W('الأكسجين ينتقل من الحويصلات الهوائية إلى الدم، وثاني أكسيد الكربون من الدم إلى الحويصلات.', 'Oxygen moves from the alveoli into the blood, and carbon dioxide from the blood into the alveoli.', isAr),
      out: W('الهواء المحمّل بثاني أكسيد الكربون يخرج من الرئتين عبر القصبة الهوائية إلى الأنف والفم.', 'Air carrying carbon dioxide leaves the lungs through the trachea to the nose and mouth.', isAr)
    }[step];
    return box(W('جرّب: مسار الهواء وتبادل الغازات', 'Try it: the path of air and gas exchange', isAr), btns, s, t);
  };

  /* ---------- 6) رحلة الطعام ---------- */
  S.foodPath = function (st, isAr) {
    var i = Math.max(0, Math.min(6, st.i == null ? 0 : +st.i));
    var names = isAr ? ['الفم', 'البلعوم', 'المريء', 'المعدة', 'الأمعاء الدقيقة', 'الأمعاء الغليظة', 'فتحة الشرج']
      : ['Mouth', 'Pharynx', 'Esophagus', 'Stomach', 'Small intestine', 'Large intestine', 'Anus'];
    var notes = isAr
      ? ['يُفتَّت الطعام بالمضغ ويُبلع.', 'يمر الطعام من الفم إلى البلعوم.', 'ينقل المريء الطعام إلى المعدة.', 'تُنتَج في المعدة عصارة هاضمة.', 'تُهضم بقية الطعام ويُمتص معظم الغذاء والماء.', 'يُمتص مزيد من الماء وتتكوّن الفضلات.', 'يخرج الطعام غير المهضوم برازًا.']
      : ['Food is chewed and swallowed.', 'Food passes from the mouth into the pharynx.', 'The esophagus carries food to the stomach.', 'A digestive juice is made in the stomach.', 'The rest of the food is digested and most nutrients and water are absorbed.', 'More water is absorbed and waste forms.', 'Undigested food leaves the body as feces.'];
    var pos = [[210, 30], [210, 50], [210, 80], [176, 120], [208, 158], [256, 190], [210, 222]];
    var btns = names.map(function (n, k) { return opt('foodPath', 'i', k, (k + 1), k === i); }).join('');
    var s = '<svg viewBox="0 0 420 250" role="img"><rect width="420" height="250" fill="#f3fbfa" rx="14"/>' +
      '<ellipse cx="210" cy="28" rx="32" ry="15" fill="#f6d7d2" stroke="#c98f86" stroke-width="2"/>' +
      '<rect x="198" y="40" width="24" height="18" rx="6" fill="#f6d7d2" stroke="#c98f86" stroke-width="2"/>' +
      '<path d="M210 58 L210 100" stroke="#f6d7d2" stroke-width="16" stroke-linecap="round"/>' +
      '<path d="M210 96 q-42 8 -40 38 q2 28 40 30 q36 2 34 -24 q-2 -22 -34 -20" fill="#f3c7a8" stroke="#c98f86" stroke-width="2"/>' +
      '<path d="M210 164 q44 4 38 28 q-6 24 -42 26 q-36 2 -38 -22" stroke="#f6b7a8" stroke-width="15" fill="none" stroke-linecap="round"/>' +
      '<path d="M244 164 q34 14 28 46 q-6 30 -44 38" stroke="#e0a89a" stroke-width="13" fill="none" stroke-linecap="round"/>' +
      '<path d="M210 200 L210 232" stroke="#f6b7a8" stroke-width="11" stroke-linecap="round"/>';
    pos.forEach(function (p, k) {
      if (k === i) s += '<g class="g6hi"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#ffc83d" stroke="#f08a24" stroke-width="2"/></g><circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#8a5a2b"/>';
      else s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#c8d6da"/>';
    });
    s += txt(322, 118, names[i], 13) + txt(322, 138, W('المرحلة ' + (i + 1) + ' من ٧', 'Step ' + (i + 1) + ' of 7', isAr), 11, 'middle', '#585254') + '</svg>';
    return box(W('جرّب: رحلة الطعام في القناة الهضمية', 'Try it: the journey of food', isAr), btns, s, notes[i]);
  };

  /* ---------- 7) اللعاب والنشا ---------- */
  S.salivaTest = function (st, isAr) {
    var sal = (st.tube || 'water') === 'saliva';
    var btns = opt('salivaTest', 'tube', 'water', W('نشا + ماء', 'Starch + water', isAr), !sal) +
      opt('salivaTest', 'tube', 'saliva', W('نشا + لعاب', 'Starch + saliva', isAr), sal);
    var col = sal ? '#f7f4d8' : '#2f3b6b';
    var s = '<svg viewBox="0 0 420 230" role="img"><rect width="420" height="230" fill="#f3fbfa" rx="14"/>' +
      '<rect x="60" y="150" width="300" height="60" rx="12" fill="#e8f4f8" stroke="#8fb6c9" stroke-width="2"/>' +
      txt(210, 200, W('ماء دافئ نحو ٤٠ درجة مئوية', 'Warm water, about 40°C', isAr), 12) +
      '<rect x="150" y="40" width="46" height="120" rx="16" fill="' + col + '" stroke="#8fb6c9" stroke-width="3"/>' +
      '<rect x="226" y="40" width="46" height="120" rx="16" fill="#f7f4d8" stroke="#8fb6c9" stroke-width="3"/>' +
      txt(173, 176, W('ماء', 'Water', isAr), 12) + txt(249, 176, W('لعاب', 'Saliva', isAr), 12) +
      mv(sal ? 249 : 173, 34, 4, '#5a3b1e', 0, 96, 1.6, 0) + mv(sal ? 249 : 173, 34, 3, '#5a3b1e', 0, 96, 1.6, 1.2) +
      '<g class="g6in">' + txt(210, 22, W('نضيف قطرات اليود', 'Add drops of iodine', isAr), 12) + '</g>';
    if (!sal) s += '<g class="g6in"><rect x="150" y="86" width="46" height="74" rx="16" fill="#22306b" fill-opacity=".85"/></g>';
    s += '</svg>';
    var t = sal
      ? W('لا يتحول اللون إلى الأزرق الداكن، لأن اللعاب كسّر النشا.', 'The colour does not turn dark blue, because the saliva broke the starch down.', isAr)
      : W('يتحول اللون إلى الأزرق الداكن، لأن النشا ما زال موجودًا.', 'The colour turns dark blue, because the starch is still there.', isAr);
    return box(W('جرّب: هل يغيّر اللعاب النشا؟', 'Try it: does saliva change starch?', isAr), btns, s, t);
  };

  /* ---------- 8) الخملات ---------- */
  S.villi = function (st, isAr) {
    var v = (st.mode || 'villi') === 'villi';
    var btns = opt('villi', 'mode', 'flat', W('سطح ملساء', 'Smooth surface', isAr), !v) +
      opt('villi', 'mode', 'villi', W('سطح به خملات', 'Surface with villi', isAr), v);
    var s = '<svg viewBox="0 0 420 220" role="img"><rect width="420" height="220" fill="#f3fbfa" rx="14"/>';
    if (v) {
      for (var k = 0; k < 11; k++) s += '<path d="M' + (46 + k * 30) + ' 150 q7 -48 0 -48 q11 0 11 48 Z" fill="#ffd98a" stroke="#f08a24" stroke-width="1.6"/>';
    } else {
      s += '<rect x="46" y="112" width="330" height="38" fill="#ffd98a" stroke="#f08a24" stroke-width="2"/>';
    }
    s += '<rect x="46" y="150" width="330" height="16" fill="#f3b7a8"/>';
    var n = v ? 8 : 3;
    for (var d = 0; d < n; d++) {
      s += mv(60 + d * (v ? 42 : 100), 150, 3.5, '#2f8fe0', 0, v ? -26 : -10, v ? 1.8 : 3.4, d * .35);
    }
    s += txt(210, 196, W(v ? 'مساحة أكبر ← امتصاص أكثر' : 'مساحة أقل ← امتصاص أقل', v ? 'Bigger area → more absorption' : 'Smaller area → less absorption', isAr), 13) + '</svg>';
    var t = v
      ? W('الخملات نتوءات صغيرة متقاربة تزيد مساحة السطح الداخلي، فيمتص الجسم الغذاء والماء بكفاءة أعلى.', 'Villi are tiny, tightly packed projections that increase the inner surface area, so nutrients and water are absorbed better.', isAr)
      : W('السطح الملساء مساحتها أصغر، فالامتصاص أقل كفاءة. مثل منشفة بحلقات كثيرة تمتص أكثر من قطعة قماش ملساء.', 'A smooth surface has a smaller area, so absorption is weaker. A towel with many loops absorbs more than a smooth cloth.', isAr);
    return box(W('جرّب: الخملات ومساحة الامتصاص', 'Try it: villi and absorption area', isAr), btns, s, t);
  };

  /* ---------- 9) النبض ---------- */
  S.heartPulse = function (st, isAr) {
    var ex = st.ex === 'yes';
    var btns = opt('heartPulse', 'ex', 'no', W('في الراحة', 'At rest', isAr), !ex) +
      opt('heartPulse', 'ex', 'yes', W('بعد الرياضة', 'After exercise', isAr), ex);
    var dur = ex ? .45 : .95;
    var s = '<svg viewBox="0 0 420 210" role="img"><rect width="420" height="210" fill="#f3fbfa" rx="14"/>' +
      '<g class="g6bt" style="animation-duration:' + dur + 's">' +
      '<path d="M120 96 q-26 -30 0 -44 q22 -12 30 12 q8 -24 30 -12 q26 14 0 44 q-15 18 -30 34 q-15 -16 -30 -34 Z" fill="#e8554e"/></g>' +
      '<polyline class="g6dash" points="60,150 140,150 158,124 176,178 194,150 320,150 338,132 352,150 372,150" fill="none" stroke="#2f8fe0" stroke-width="4" style="animation-duration:' + (ex ? .5 : 1) + 's"/>' +
      txt(210, 196, W(ex ? 'نبض سريع' : 'نبض أبطأ', ex ? 'Faster pulse' : 'Slower pulse', isAr), 15) + '</svg>';
    var t = ex
      ? W('بعد الرياضة ينبض القلب أسرع، لنقل مزيد من الأكسجين والعناصر الغذائية إلى الجسم بسرعة.', 'After exercise the heart beats faster, to carry more oxygen and nutrients around the body quickly.', isAr)
      : W('في الراحة ينبض القلب بسرعة أقل، لأن حاجة الجسم أقل.', 'At rest the heart beats more slowly, because the body needs less.', isAr);
    return box(W('جرّب: النبض قبل الرياضة وبعدها', 'Try it: pulse before and after exercise', isAr), btns, s, t);
  };

  /* ---------- 10) الكليتان ---------- */
  S.kidney = function (st, isAr) {
    var step = st.step || 'filter';
    var btns = opt('kidney', 'step', 'filter', W('الترشيح', 'Filtering', isAr), step === 'filter') +
      opt('kidney', 'step', 'store', W('التخزين في المثانة', 'Stored in the bladder', isAr), step === 'store') +
      opt('kidney', 'step', 'out', W('الخروج من الجسم', 'Leaving the body', isAr), step === 'out');
    var s = '<svg viewBox="0 0 420 240" role="img"><rect width="420" height="240" fill="#f3fbfa" rx="14"/>' +
      '<path d="M150 40 q30 24 16 68 q-14 44 12 64 q-46 8 -58 -38 q-14 -48 4 -94 Z" fill="#d7b3a5" stroke="#a8806f" stroke-width="2"/>' +
      '<path d="M270 40 q-30 24 -16 68 q14 44 -12 64 q46 8 58 -38 q14 -48 -4 -94 Z" fill="#d7b3a5" stroke="#a8806f" stroke-width="2"/>' +
      txt(210, 26, W('الكليتان', 'Kidneys', isAr), 13) +
      '<path d="M172 116 q-6 34 22 48" stroke="#8fb6c9" stroke-width="6" fill="none"/>' +
      '<path d="M248 116 q6 34 -22 48" stroke="#8fb6c9" stroke-width="6" fill="none"/>' +
      '<ellipse cx="210" cy="184" rx="40" ry="26" fill="#e8f4f8" stroke="#8fb6c9" stroke-width="3"/>' +
      txt(210, 228, W('المثانة', 'Bladder', isAr), 12);
    if (step === 'filter') {
      s += mv(150, 30, 4, '#e8554e', 6, 44, 1.8, 0) + mv(270, 30, 4, '#e8554e', -6, 44, 1.8, .7) +
        mv(164, 148, 3.5, '#e6c34a', 18, 26, 2, .4) + mv(256, 148, 3.5, '#e6c34a', -18, 26, 2, 1.2);
    } else if (step === 'store') {
      s += '<g class="g6in"><path d="M176 196 a34 22 0 0 0 68 0 Z" fill="#f2e08a"/></g>' +
        mv(210, 156, 3.5, '#e6c34a', 0, 26, 1.8, 0) + mv(210, 156, 3, '#e6c34a', 0, 26, 1.8, .9);
    } else {
      s += '<g class="g6in"><path d="M196 206 h28 l-6 14 h-16 Z" fill="#f2e08a"/></g>' +
        mv(210, 208, 4, '#e6c34a', 0, 24, 1.6, 0) + mv(210, 208, 3, '#e6c34a', 0, 24, 1.6, .8) +
        txt(300, 226, W('خارج الجسم', 'Out of the body', isAr), 11);
    }
    s += '</svg>';
    var t = {
      filter: W('يدخل الدم إلى الكليتين، فتُرشَّح الفضلات والماء الزائد لتكوين البول.', 'Blood enters the kidneys, where waste and extra water are filtered out as urine.', isAr),
      store: W('ينتقل البول عبر أنبوبين إلى المثانة، ويُخزَّن فيها مؤقتًا.', 'Urine travels down two tubes and is stored in the bladder for a while.', isAr),
      out: W('يُطرَد البول خارج الجسم، فيبقى داخل الجسم نظيفًا.', 'Urine leaves the body, so the inside stays clean.', isAr)
    }[step];
    return box(W('جرّب: كيف يتخلص الجسم من الفضلات؟', 'Try it: how the body gets rid of waste', isAr), btns, s, t);
  };

  /* ---------- 11) مواقع الأعضاء ---------- */
  S.organMap = function (st, isAr) {
    var part = st.part || 'chest';
    var btns = opt('organMap', 'part', 'chest', W('الصدر', 'Chest', isAr), part === 'chest') +
      opt('organMap', 'part', 'abdomen', W('البطن', 'Abdomen', isAr), part === 'abdomen') +
      opt('organMap', 'part', 'back', W('أسفل الظهر', 'Lower back', isAr), part === 'back');
    var hi = '#ffe9b8';
    var band = function (y, h, on) { return '<rect x="142" y="' + y + '" width="136" height="' + h + '" rx="12" fill="' + (on ? hi : '#f7f7f5') + '" stroke="#8fb6c9" stroke-width="2"' + (on ? ' class="g6hi"' : '') + '/>'; };
    var s = '<svg viewBox="0 0 420 250" role="img"><rect width="420" height="250" fill="#f3fbfa" rx="14"/>' +
      '<path d="M150 22 q60 -14 120 0 q16 4 16 22 l-4 190 q-72 14 -144 0 l-4 -190 q0 -18 16 -22 Z" fill="#fff" stroke="#d8d4d4" stroke-width="2"/>' +
      band(26, 72, part === 'chest') + band(102, 62, part === 'abdomen') + band(168, 56, part === 'back') +
      '<ellipse cx="186" cy="58" rx="19" ry="24" fill="#f6d7d2"/><ellipse cx="234" cy="58" rx="19" ry="24" fill="#f6d7d2"/>' +
      '<circle cx="210" cy="62" r="11" fill="#e8554e"/>' +
      '<ellipse cx="210" cy="120" rx="24" ry="13" fill="#f3c7a8"/>' +
      '<path d="M176 142 q34 18 68 0 q-10 15 -34 15 q-24 0 -34 -15 Z" fill="#f6b7a8"/>' +
      '<ellipse cx="182" cy="196" rx="13" ry="17" fill="#d7b3a5"/><ellipse cx="238" cy="196" rx="13" ry="17" fill="#d7b3a5"/>' +
      txt(316, 64, W('الرئتان والقلب', 'Lungs & heart', isAr), 11, 'middle', part === 'chest' ? '#0f8c80' : '#585254') +
      txt(316, 134, W('المعدة والأمعاء', 'Stomach & gut', isAr), 11, 'middle', part === 'abdomen' ? '#0f8c80' : '#585254') +
      txt(316, 198, W('الكليتان', 'Kidneys', isAr), 11, 'middle', part === 'back' ? '#0f8c80' : '#585254') +
      txt(66, 64, W('أمام', 'Front', isAr), 11, 'middle', '#8a8486') + '</svg>';
    var t = {
      chest: W('في الصدر توجد الرئتان، ويقع القلب بينهما، وتحميها الأضلاع.', 'The lungs are in the chest, the heart sits between them, and the ribs protect them.', isAr),
      abdomen: W('المعدة في الجزء العلوي من البطن، والأمعاء الدقيقة أسفلها، وتحيط بها الأمعاء الغليظة.', 'The stomach is at the top of the abdomen, the small intestine below it, and the large intestine surrounds it.', isAr),
      back: W('في أسفل الظهر من الجهة الخلفية توجد كلية واحدة على كل جانب من جانبي العمود الفقري.', 'In the lower back there is one kidney on each side of the backbone.', isAr)
    }[part];
    return box(W('جرّب: أين توجد الأعضاء؟', 'Try it: where the organs are', isAr), btns, s, t);
  };

  /* ---------- 12) ضوء الشمس والنشا ---------- */
  S.leafStarch = function (st, isAr) {
    var cov = st.cov === 'yes';
    var btns = opt('leafStarch', 'cov', 'no', W('ورقة تعرضت للشمس', 'Leaf in sunlight', isAr), !cov) +
      opt('leafStarch', 'cov', 'yes', W('جزء محجوب بورق الألومنيوم', 'Part covered with foil', isAr), cov);
    var s = '<svg viewBox="0 0 420 230" role="img"><rect width="420" height="230" fill="#f3fbfa" rx="14"/>' +
      '<path d="M110 152 Q205 56 322 118 Q248 206 110 152 Z" fill="' + (cov ? '#cfe0c6' : '#bfe3a8') + '" stroke="#2d7a3d" stroke-width="3"/>' +
      '<path d="M110 152 Q220 128 322 118" stroke="#2d7a3d" stroke-width="2" fill="none"/>';
    if (cov) {
      s += '<path d="M252 94 Q304 86 318 116 Q272 150 246 132 Z" fill="#b9bcc0" stroke="#8a8f96" stroke-width="2"/>' +
        txt(286, 116, W('محجوب', 'Covered', isAr), 10);
    } else {
      s += '<g class="g6in"><path d="M124 150 Q208 78 314 118 Q246 196 124 150 Z" fill="#17306b" fill-opacity=".92"/></g>';
    }
    s += mv(210, 22, 4, '#5a3b1e', 0, 58, 1.6, 0) + mv(232, 22, 3, '#5a3b1e', 0, 58, 1.6, 1.1) +
      txt(210, 214, W(cov ? 'اليود لا يغيّر لون الجزء المحجوب' : 'اليود يحوّل الورقة إلى أزرق داكن', cov ? 'Iodine leaves the covered part unchanged' : 'Iodine turns the leaf dark blue', isAr), 12) + '</svg>';
    var t = cov
      ? W('الجزء المحجوب بورق الألومنيوم لا يتغير لونه، لأنه لم يصنع نشا في غياب ضوء الشمس.', 'The part covered with foil does not change colour, because no starch was made without sunlight.', isAr)
      : W('الورقة التي تعرضت لضوء الشمس يظهر بها لون أزرق داكن مع اليود، أي أنها تحتوي على نشا.', 'The leaf in sunlight turns dark blue with iodine, so it contains starch.', isAr);
    return box(W('جرّب: ضوء الشمس والنشا', 'Try it: sunlight and starch', isAr), btns, s, t);
  };

  /* ---------- 13) النهار والليل ---------- */
  S.dayNight = function (st, isAr) {
    var day = (st.t || 'day') === 'day';
    var btns = opt('dayNight', 't', 'day', W('نهار', 'Day', isAr), day) + opt('dayNight', 't', 'night', W('ليل', 'Night', isAr), !day);
    var s = '<svg viewBox="0 0 420 240" role="img"><rect width="420" height="240" fill="' + (day ? '#eaf7ff' : '#e6e9f4') + '" rx="14"/>';
    s += day ? '<circle class="g6hi" cx="70" cy="50" r="22" fill="#ffc83d"/>' : '<circle cx="70" cy="50" r="20" fill="#f2f2f8" stroke="#c8c8d8" stroke-width="2"/><circle cx="62" cy="44" r="16" fill="' + '#e6e9f4' + '"/>';
    s += '<rect x="196" y="176" width="16" height="40" fill="#8a5a2b"/>' +
      '<g class="g6sw"><circle cx="204" cy="130" r="46" fill="#3aa655" fill-opacity=".9"/><circle cx="168" cy="150" r="30" fill="#2d7a3d"/><circle cx="242" cy="150" r="30" fill="#2d7a3d"/></g>' +
      '<rect x="140" y="70" width="128" height="140" rx="20" fill="none" stroke="#8fb6c9" stroke-width="3" stroke-dasharray="7 6"/>';
    if (day) {
      s += mv(300, 90, 4, '#8a7a6a', -90, 0, 2.2, 0) + mv(300, 106, 3.5, '#8a7a6a', -90, 0, 2.2, 1) +
        mv(250, 132, 4, '#2f8fe0', 70, -34, 2.4, .4) + mv(250, 150, 3.5, '#2f8fe0', 70, -34, 2.4, 1.5) +
        txt(210, 226, W('ثاني أكسيد الكربون يدخل، والأكسجين يخرج', 'Carbon dioxide in, oxygen out', isAr), 12);
    } else {
      s += mv(300, 90, 4, '#2f8fe0', -90, 0, 2.6, 0) + mv(250, 132, 3.5, '#8a7a6a', 70, -34, 2.8, .6) +
        txt(210, 226, W('أكسجين يدخل، وثاني أكسيد الكربون يخرج', 'Oxygen in, carbon dioxide out', isAr), 12);
    }
    s += '</svg>';
    var t = day
      ? W('في النهار يمتص النبات ثاني أكسيد الكربون ويطلق الأكسجين بفعل ضوء الشمس، ويحدث التنفس أيضًا لكن بشكل أقل.', 'In the day the plant takes in carbon dioxide and gives out oxygen, thanks to sunlight; respiration also happens, but less.', isAr)
      : W('في الليل لا يوجد ضوء، فيتنفس النبات فقط: يمتص الأكسجين ويطلق ثاني أكسيد الكربون.', 'At night there is no light, so the plant only respires: it takes in oxygen and gives out carbon dioxide.', isAr);
    return box(W('جرّب: النبات في النهار والليل', 'Try it: a plant by day and by night', isAr), btns, s, t);
  };

  /* ---------- 14) النتح ---------- */
  S.transpire = function (st, isAr) {
    var leaf = (st.p || 'leafy') === 'leafy';
    var btns = opt('transpire', 'p', 'leafy', W('نبات بأوراق', 'Plant with leaves', isAr), leaf) +
      opt('transpire', 'p', 'bare', W('نبات منزوع الأوراق', 'Plant with leaves removed', isAr), !leaf);
    var s = '<svg viewBox="0 0 420 250" role="img"><rect width="420" height="250" fill="#f3fbfa" rx="14"/>' +
      '<rect x="118" y="38" width="184" height="176" rx="28" fill="#cfeaf4" fill-opacity=".18" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path d="M200 38 q-12 -10 0 -18 q12 8 0 18" fill="#8fb6c9"/>' +
      '<rect x="176" y="146" width="16" height="56" fill="#8a5a2b"/>' +
      '<path d="M184 190 q-14 8 -20 18 M192 190 q14 8 20 18" stroke="#8a5a2b" stroke-width="4" fill="none"/>';
    if (leaf) {
      s += '<g class="g6sw"><circle cx="184" cy="130" r="34" fill="#3aa655"/><circle cx="150" cy="150" r="22" fill="#2d7a3d"/><circle cx="218" cy="150" r="22" fill="#2d7a3d"/></g>' +
        mv(150, 118, 3, '#8fd8ff', 4, 34, 3, 0) + mv(214, 114, 3, '#8fd8ff', -4, 38, 3, .8) + mv(184, 102, 2.5, '#8fd8ff', 0, 44, 3.4, 1.6) +
        '<g class="g6in"><circle cx="146" cy="196" r="4" fill="#8fd8ff"/><circle cx="164" cy="204" r="3" fill="#8fd8ff"/><circle cx="220" cy="198" r="4" fill="#8fd8ff"/><circle cx="236" cy="206" r="3" fill="#8fd8ff"/></g>' +
        txt(210, 232, W('قطرات ماء على الجدار الداخلي للكيس', 'Water drops on the inside of the bag', isAr), 11);
    } else {
      s += '<rect x="176" y="116" width="16" height="30" fill="#8a5a2b"/>' +
        txt(210, 120, W('بدون أوراق', 'No leaves', isAr), 12) +
        txt(210, 232, W('الكيس جاف تقريبًا', 'The bag stays almost dry', isAr), 11);
    }
    s += '</svg>';
    var t = leaf
      ? W('قطرات الماء تتكوّن داخل الكيس، لأن الماء خرج من الأوراق في عملية النتح.', 'Water drops form inside the bag, because water left the leaves by transpiration.', isAr)
      : W('لا تتكوّن قطرات إلا قليلًا أو لا تتكوّن، لأن النبات منزوع الأوراق.', 'Almost no drops form, because the plant has no leaves.', isAr);
    return box(W('جرّب: هل يخرج الماء من الأوراق؟', 'Try it: does water leave the leaves?', isAr), btns, s, t);
  };

  /* ---------- 15) مسار الماء الملوّن ---------- */
  S.waterPath = function (st, isAr) {
    var part = st.part || 'root';
    var btns = opt('waterPath', 'part', 'root', W('الجذور', 'Roots', isAr), part === 'root') +
      opt('waterPath', 'part', 'stem', W('الساق', 'Stem', isAr), part === 'stem') +
      opt('waterPath', 'part', 'leaf', W('الأوراق', 'Leaves', isAr), part === 'leaf');
    var s = '<svg viewBox="0 0 420 250" role="img"><rect width="420" height="250" fill="#f3fbfa" rx="14"/>' +
      '<path d="M148 146 h124 l-12 94 h-100 Z" fill="#f6d7d2" fill-opacity=".45" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path d="M158 198 h104 l-6 42 h-92 Z" fill="#e8554e" fill-opacity=".55"/>' +
      txt(210, 240, W('ماء ملوّن', 'Coloured water', isAr), 11) +
      '<rect x="202" y="92" width="16" height="60" fill="' + (part === 'stem' ? '#c94a4a' : '#8a5a2b') + '"' + (part === 'stem' ? ' class="g6in"' : '') + '/>' +
      '<g' + (part === 'leaf' ? ' class="g6in"' : '') + '><circle cx="210" cy="70" r="26" fill="' + (part === 'leaf' ? '#d9705f' : '#3aa655') + '"/><circle cx="184" cy="86" r="16" fill="' + (part === 'leaf' ? '#c9553f' : '#2d7a3d') + '"/><circle cx="236" cy="86" r="16" fill="' + (part === 'leaf' ? '#c9553f' : '#2d7a3d') + '"/></g>';
    s += '<path d="M210 152 v26 M196 152 q-8 20 -22 30 M224 152 q8 20 22 30 M210 178 q-4 14 -12 20" stroke="' + (part === 'root' ? '#c94a4a' : '#8a5a2b') + '" stroke-width="5" fill="none" stroke-linecap="round"' + (part === 'root' ? ' class="g6in"' : '') + '/>' +
      mv(210, 186, 3.5, '#e8554e', 0, -98, 2.6, 0) + mv(210, 186, 3, '#e8554e', 0, -98, 2.6, 1.1) + '</svg>';
    var t = {
      root: W('الجذور هي أول جزء يتلوّن، لأنها تمتص الماء الملوّن من الدورق.', 'The roots colour first, because they take the coloured water in from the flask.', isAr),
      stem: W('يمر الماء في مسارات داخل الساق صاعدًا إلى الأوراق.', 'Water moves up through channels inside the stem towards the leaves.', isAr),
      leaf: W('يصل الماء إلى الأوراق، فتبدو مساراتها ملوّنة عند تقطيعها وفحصها بالعدسة.', 'Water reaches the leaves, so their channels look coloured when cut and examined with a lens.', isAr)
    }[part];
    return box(W('جرّب: إلى أين ينتقل الماء الملوّن؟', 'Try it: where does the coloured water go?', isAr), btns, s, t);
  };

  /* ---------- 16) السلسلة الغذائية ---------- */
  S.chain = function (st, isAr) {
    var orgs = isAr ? ['عشب', 'جرادة', 'ضفدع', 'ثعبان', 'بومة'] : ['Grass', 'Locust', 'Frog', 'Snake', 'Owl'];
    var n = Math.max(1, Math.min(orgs.length, st.n == null ? 1 : +st.n));
    var btns = opt('chain', 'n', Math.min(orgs.length, n + 1), W('أضف الحلقة التالية', 'Add the next link', isAr), false) +
      opt('chain', 'n', 1, W('من البداية', 'Start again', isAr), false);
    var s = '<svg viewBox="0 0 420 230" role="img"><rect width="420" height="230" fill="#f3fbfa" rx="14"/>';
    for (var k = 0; k < n; k++) {
      var x = 40 + k * 72;
      s += '<rect x="' + x + '" y="80" width="64" height="56" rx="14" fill="' + (k === n - 1 ? '#ffe9b8' : '#e8f6f3') + '" stroke="#19b5a5" stroke-width="2.5"/>' +
        txt(x + 32, 114, orgs[k], 12);
      if (k < n - 1) s += '<path class="g6dash" d="M' + (x + 66) + ' 108 h6" stroke="#0f8c80" stroke-width="4"/>';
      else if (k < orgs.length - 1) s += '<path d="M' + (x + 66) + ' 108 h6" stroke="#c8d6da" stroke-width="4" stroke-dasharray="4 4"/>';
    }
    s += txt(210, 40, W('السهم يعني: الطاقة تنتقل إلى من يأكل', 'The arrow means: energy passes to the eater', isAr), 12) +
      txt(210, 190, W('حلقات السلسلة: ' + n + ' من ' + orgs.length, 'Links shown: ' + n + ' of ' + orgs.length, isAr), 13) + '</svg>';
    var t = n === orgs.length
      ? W('السلسلة كاملة: عشب ← جرادة ← ضفدع ← ثعبان ← بومة، وكل سهم يشير إلى الكائن الذي يأكل الذي قبله.', 'The chain is complete: grass → locust → frog → snake → owl; each arrow points to the eater.', isAr)
      : W('ابدأ بالنبات ثم أضف الكائن الذي يتغذى عليه، حتى تكتمل السلسلة.', 'Start with the plant, then add the animal that feeds on it, until the chain is complete.', isAr);
    return box(W('جرّب: لِنُكمل السلسلة الغذائية', 'Try it: complete the food chain', isAr), btns, s, t);
  };

  /* ---------- 17) الماء والهواء ---------- */
  S.airWater = function (st, isAr) {
    var step = st.step || 'evap';
    var btns = opt('airWater', 'step', 'evap', W('تبخّر ونتح', 'Evaporation & transpiration', isAr), step === 'evap') +
      opt('airWater', 'step', 'cloud', W('تكوّن السحب', 'Clouds form', isAr), step === 'cloud') +
      opt('airWater', 'step', 'rain', W('سقوط المطر', 'Rain falls', isAr), step === 'rain');
    var s = '<svg viewBox="0 0 420 240" role="img"><rect width="420" height="240" fill="#f3fbfa" rx="14"/>' +
      '<rect x="0" y="176" width="420" height="64" fill="#bfe3f5"/>' +
      txt(90, 214, W('بحر ونهر', 'Sea and river', isAr), 11) +
      '<circle cx="330" cy="46" r="20" fill="#ffc83d" class="g6hi"/>' +
      '<rect x="196" y="150" width="12" height="30" fill="#8a5a2b"/><circle cx="202" cy="136" r="24" fill="#3aa655"/>';
    if (step === 'evap') {
      s += mv(80, 176, 3.5, '#2f8fe0', 20, -80, 2.6, 0) + mv(140, 176, 3, '#2f8fe0', -10, -84, 2.8, 1) +
        mv(202, 120, 3, '#8fd8ff', 10, -70, 3, .4) + mv(202, 126, 2.5, '#8fd8ff', -12, -66, 3.2, 1.6) +
        txt(210, 226, W('بخار الماء يتصاعد', 'Water vapour rises', isAr), 12);
    } else if (step === 'cloud') {
      s += '<g class="g6in"><ellipse cx="210" cy="62" rx="54" ry="22" fill="#e3eef5" stroke="#b9cfda" stroke-width="2"/><ellipse cx="176" cy="54" rx="30" ry="16" fill="#eef6fa" stroke="#b9cfda" stroke-width="2"/><ellipse cx="248" cy="52" rx="28" ry="15" fill="#eef6fa" stroke="#b9cfda" stroke-width="2"/></g>' +
        mv(120, 160, 3, '#8fd8ff', 60, -70, 3, 0) + txt(210, 226, W('البخار يتكاثف ويكوّن السحب', 'Vapour condenses into clouds', isAr), 12);
    } else {
      s += '<ellipse cx="210" cy="62" rx="54" ry="22" fill="#d8e6ef" stroke="#b9cfda" stroke-width="2"/>' +
        mv(180, 84, 3.5, '#2f8fe0', -6, 80, 1.8, 0) + mv(210, 84, 3.5, '#2f8fe0', 0, 84, 1.8, .6) + mv(240, 84, 3.5, '#2f8fe0', 6, 80, 1.8, 1.2) +
        txt(210, 226, W('المطر يعود إلى الأرض', 'Rain returns to the ground', isAr), 12);
    }
    s += '</svg>';
    var t = {
      evap: W('الماء يتبخر من البحار والأنهار، والنباتات تطلق بخار الماء من أوراقها بالنتح.', 'Water evaporates from seas and rivers, and plants release vapour from their leaves by transpiration.', isAr),
      cloud: W('بخار الماء يرتفع ويتكاثف فيكوّن السحب.', 'The vapour rises and condenses to form clouds.', isAr),
      rain: W('الماء يعود إلى الأرض مطرًا، فتستمر دورة الماء.', 'Water returns to the ground as rain, so the water cycle keeps going.', isAr)
    }[step];
    return box(W('جرّب: دورة الماء والهواء', 'Try it: the water cycle', isAr), btns, s, t);
  };

  /* ---------- 18) سلاسل مصر ---------- */
  S.egyptChain = function (st, isAr) {
    var env = st.env || 'nile';
    var nile = env === 'nile';
    var names = nile
      ? (isAr ? ['طحالب ونباتات مائية', 'بلطي نيلي', 'قشر بياض', 'تمساح النيل'] : ['Algae and water plants', 'Nile tilapia', 'Nile perch', 'Nile crocodile'])
      : (isAr ? ['شجيرات وحشائش', 'جراد ويربوع', 'ثعلب الفنك', 'نسور مصرية'] : ['Shrubs and grasses', 'Locust and jerboa', 'Fennec fox', 'Egyptian vultures']);
    var roles = isAr ? ['منتج', 'مستهلك أولي', 'مستهلك ثانوي', 'مفترس القمة'] : ['Producer', 'Primary consumer', 'Secondary consumer', 'Top predator'];
    var btns = opt('egyptChain', 'env', 'nile', W('نهر النيل', 'The Nile', isAr), nile) +
      opt('egyptChain', 'env', 'desert', W('الصحراء', 'The desert', isAr), !nile);
    var s = '<svg viewBox="0 0 420 250" role="img"><rect width="420" height="250" fill="' + (nile ? '#eaf6fb' : '#fdf3e2') + '" rx="14"/>' +
      txt(210, 22, W(nile ? 'بيئة مائية: نهر النيل' : 'بيئة جافة: الصحراء', nile ? 'Water habitat: the Nile' : 'Dry habitat: the desert', isAr), 12);
    names.forEach(function (nm, k) {
      var y = 34 + k * 52;
      s += '<rect x="70" y="' + y + '" width="280" height="40" rx="12" fill="#fff" stroke="#19b5a5" stroke-width="2.5"/>' +
        txt(82, y + 18, nm, 11, 'start') + txt(82, y + 33, roles[k], 9, 'start', '#585254');
      if (k < 3) s += '<path class="g6dash" d="M210 ' + (y + 40) + ' v12" stroke="#0f8c80" stroke-width="3"/>';
    });
    s += '</svg>';
    var t = nile
      ? W('سلسلة نهر النيل: الطحالب والنباتات المائية ← البلطي النيلي ← قشر البياض ← تمساح النيل.', 'The Nile chain: algae and water plants → Nile tilapia → Nile perch → Nile crocodile.', isAr)
      : W('سلسلة الصحراء: الشجيرات والحشائش ← الجراد واليربوع ← ثعلب الفنك والنسور المصرية.', 'The desert chain: shrubs and grasses → locust and jerboa → fennec fox and Egyptian vultures.', isAr);
    return box(W('جرّب: سلسلتان في بيئتين مختلفتين', 'Try it: two chains in two habitats', isAr), btns, s, t);
  };

  /* ---------- 19) عباد الشمس ---------- */
  S.litmus = function (st, isAr) {
    var kind = st.kind || 'acid';
    var btns = opt('litmus', 'kind', 'acid', W('محلول حمضي', 'Acidic solution', isAr), kind === 'acid') +
      opt('litmus', 'kind', 'neutral', W('محلول متعادل', 'Neutral solution', isAr), kind === 'neutral') +
      opt('litmus', 'kind', 'alkali', W('محلول قلوي', 'Alkaline solution', isAr), kind === 'alkali');
    var blue = kind === 'acid' ? '#d9534f' : '#2f6fd0';
    var red = kind === 'alkali' ? '#2f6fd0' : '#d9534f';
    var s = '<svg viewBox="0 0 420 230" role="img"><rect width="420" height="230" fill="#f3fbfa" rx="14"/>' +
      '<rect x="70" y="60" width="280" height="110" rx="10" fill="#fbfbf6" stroke="#c8c8c0" stroke-width="2"/>' +
      '<rect x="120" y="86" width="76" height="26" rx="4" fill="' + blue + '"' + (kind !== 'neutral' ? ' class="g6in"' : '') + '/>' +
      '<rect x="224" y="86" width="76" height="26" rx="4" fill="' + red + '"' + (kind !== 'neutral' ? ' class="g6in"' : '') + '/>' +
      txt(158, 132, W('ورقة زرقاء', 'Blue paper', isAr), 11) + txt(262, 132, W('ورقة حمراء', 'Red paper', isAr), 11) +
      mv(210, 24, 4, kind === 'acid' ? '#e8b23a' : kind === 'alkali' ? '#7c5cff' : '#9fc9e8', 0, 52, 1.4, 0) +
      txt(210, 196, W('قطرة واحدة على كل شريط', 'One drop on each strip', isAr), 12) + '</svg>';
    var t = {
      acid: W('المحلول الحمضي يحوّل ورقة عباد الشمس الزرقاء إلى اللون الأحمر، ولا يغيّر الحمراء.', 'An acidic solution turns blue litmus red and leaves red litmus unchanged.', isAr),
      neutral: W('المحلول المتعادل لا يغيّر لون أي من الورقتين.', 'A neutral solution changes neither paper.', isAr),
      alkali: W('المحلول القلوي يحوّل ورقة عباد الشمس الحمراء إلى اللون الأزرق، ولا يغيّر الزرقاء.', 'An alkaline solution turns red litmus blue and leaves blue litmus unchanged.', isAr)
    }[kind];
    return box(W('جرّب: تصنيف المحاليل بورقة عباد الشمس', 'Try it: sorting solutions with litmus', isAr), btns, s, t);
  };

  /* ---------- 20) التبخير ---------- */
  S.evaporate = function (st, isAr) {
    var fizzy = (st.kind || 'salt') === 'fizzy';
    var btns = opt('evaporate', 'kind', 'salt', W('محلول ملح', 'Salt solution', isAr), !fizzy) +
      opt('evaporate', 'kind', 'fizzy', W('ماء فوار', 'Fizzy water', isAr), fizzy);
    var s = '<svg viewBox="0 0 420 240" role="img"><rect width="420" height="240" fill="#f3fbfa" rx="14"/>' +
      '<path d="M126 138 h168 q-6 34 -84 34 q-78 0 -84 -34 Z" fill="#f7f7f2" stroke="#c8c8c0" stroke-width="3"/>' +
      '<ellipse cx="210" cy="138" rx="84" ry="18" fill="#fbfbf7" stroke="#c8c8c0" stroke-width="2"/>' +
      '<ellipse cx="210" cy="140" rx="70" ry="13" fill="' + (fizzy ? '#e8f4f8' : '#eaf4fb') + '"/>' +
      '<path d="M170 172 v28 M250 172 v28" stroke="#9aa7b0" stroke-width="5"/>' +
      '<rect x="150" y="198" width="120" height="7" rx="3" fill="#9aa7b0"/>' +
      '<path d="M210 206 q11 14 0 24 q-11 -10 0 -24 Z" fill="#f08a24" class="g6fl"/>' +
      txt(210, 60, W('طبق تبخير على نار هادئة', 'Evaporating dish on low heat', isAr), 12);
    if (fizzy) {
      s += mv(210, 132, 3.2, '#8fd8ff', -18, -46, 1.8, 0) + mv(210, 132, 2.6, '#8fd8ff', 16, -50, 2, .7) +
        mv(210, 132, 2.6, '#ffffff', 0, -42, 1.6, 1.2) +
        txt(210, 92, W('الغاز يتطاير، ولا يتبقى شيء', 'The gas escapes, nothing is left', isAr), 11);
    } else {
      s += mv(210, 132, 3.2, '#8fd8ff', -22, -44, 2, 0) + mv(210, 132, 3.2, '#8fd8ff', 18, -46, 2.2, .9) +
        '<g class="g6in"><rect x="194" y="136" width="7" height="5" rx="1" fill="#fff" stroke="#b9bec4" stroke-width="1"/><rect x="206" y="139" width="8" height="5" rx="1" fill="#fff" stroke="#b9bec4" stroke-width="1"/><rect x="220" y="136" width="6" height="5" rx="1" fill="#fff" stroke="#b9bec4" stroke-width="1"/></g>' +
        txt(210, 92, W('بلورات الملح تتبقى في الطبق', 'Salt crystals are left in the dish', isAr), 11);
    }
    s += '</svg>';
    var t = fizzy
      ? W('الماء يتبخر، والغاز الذائب يتصاعد ويتطاير، فلا يتبقى في الطبق شيء.', 'The water evaporates and the dissolved gas escapes, so nothing is left in the dish.', isAr)
      : W('الماء يتبخر، ويتبقى الملح الصلب في الطبق، فنعرف أن الملح كان ذائبًا في الماء.', 'The water evaporates and solid salt is left behind, which shows the salt had been dissolved in the water.', isAr);
    return box(W('جرّب: نسخّن ونستخرج ما ذاب', 'Try it: heating to find what was dissolved', isAr), btns, s, t);
  };

  /* ---------- 21) المحاليل والفلزات ---------- */
  S.metalAcid = function (st, isAr) {
    var acid = (st.l || 'acid') === 'acid';
    var btns = opt('metalAcid', 'l', 'acid', W('نضيف حمض الهيدروكلوريك', 'Add hydrochloric acid', isAr), acid) +
      opt('metalAcid', 'l', 'water', W('نضيف ماء', 'Add water', isAr), !acid);
    var s = '<svg viewBox="0 0 420 240" role="img"><rect width="420" height="240" fill="#f3fbfa" rx="14"/>';
    [120, 250].forEach(function (x, k) {
      s += '<rect x="' + x + '" y="44" width="50" height="146" rx="16" fill="' + (acid ? '#f7f2c8' : '#e8f4f8') + '" stroke="#8fb6c9" stroke-width="3"/>' +
        (k === 0 ? '<rect x="' + (x + 14) + '" y="152" width="22" height="14" rx="3" fill="#9aa2aa" stroke="#6f767d" stroke-width="1.5"/>'
          : '<circle cx="' + (x + 25) + '" cy="158" r="11" fill="#c8ccd2" stroke="#8a9098" stroke-width="1.5"/>') +
        txt(x + 25, 212, W(k === 0 ? 'ألومنيوم' : 'سلك أواني', k === 0 ? 'Aluminium' : 'Wire wool', isAr), 11);
      if (acid) {
        for (var b = 0; b < 5; b++) s += '<circle class="g6mv" cx="' + (x + 12 + b * 6) + '" cy="158" r="' + (3 + (b % 2)) + '" fill="#ffffff" stroke="#7fb6d6" stroke-width="1.4" style="--dx:0px;--dy:-70px;animation-duration:' + (1.6 + b * .2) + 's;animation-delay:' + (b * .3) + 's"/>';
      }
    });
    s += txt(210, 28, W(acid ? 'فقاعات غازية تتصاعد' : 'لا تفاعل ملحوظ', acid ? 'Gas bubbles rise' : 'No visible reaction', isAr), 13) + '</svg>';
    var t = acid
      ? W('يتفاعل الحمض مع الألومنيوم وسلك الأواني، فتتكوّن فقاعات غازية.', 'The acid reacts with the aluminium and the wire wool, and gas bubbles form.', isAr)
      : W('الماء لا يتفاعل مع الفلز، فلا تظهر فقاعات.', 'Water does not react with the metal, so no bubbles appear.', isAr);
    return box(W('جرّب: تفاعل المحاليل مع الفلزات', 'Try it: solutions and metals', isAr), btns, s, t);
  };

  /* ---------- 22) المادة المتبقية ---------- */
  S.metalLeft = function (st, isAr) {
    var step = st.step || 'evap';
    var btns = opt('metalLeft', 'step', 'evap', W('تبخير المحلول', 'Evaporate the solution', isAr), step === 'evap') +
      opt('metalLeft', 'step', 'acid', W('إضافة حمض للمسحوق', 'Add acid to the powder', isAr), step === 'acid');
    var s = '<svg viewBox="0 0 420 240" role="img"><rect width="420" height="240" fill="#f3fbfa" rx="14"/>' +
      '<ellipse cx="210" cy="150" rx="80" ry="24" fill="#f7f7f2" stroke="#c8c8c0" stroke-width="3"/>';
    if (step === 'evap') {
      s += '<ellipse cx="210" cy="152" rx="66" ry="17" fill="#eef4f8"/>' +
        mv(210, 146, 3, '#8fd8ff', -22, -46, 2, 0) + mv(210, 146, 3, '#8fd8ff', 20, -48, 2.2, .8) +
        '<g class="g6in"><circle cx="198" cy="152" r="3" fill="#cfd4d8"/><circle cx="210" cy="156" r="3.5" fill="#cfd4d8"/><circle cx="222" cy="152" r="3" fill="#cfd4d8"/></g>' +
        txt(210, 80, W('السائل يتبخر ويتبقى مسحوق جاف', 'The liquid evaporates, a dry powder is left', isAr), 11);
    } else {
      s += '<ellipse cx="210" cy="152" rx="66" ry="17" fill="#f7f2c8"/>' +
        '<g class="g6in"><circle cx="196" cy="152" r="3.5" fill="#b9bec4"/><circle cx="210" cy="156" r="4" fill="#b9bec4"/><circle cx="224" cy="152" r="3.5" fill="#b9bec4"/></g>' +
        txt(210, 80, W('لا فقاعات ولا ذوبان', 'No bubbles, no dissolving', isAr), 11) +
        txt(210, 200, W('المسحوق يبقى كما هو', 'The powder stays as it is', isAr), 12);
    }
    s += '</svg>';
    var t = step === 'evap'
      ? W('بعد التبخير يتبقى مسحوق جاف، وليس فلزًا لامعًا كما كان قبل التفاعل.', 'After evaporation a dry powder is left, not a shiny metal as before the reaction.', isAr)
      : W('المسحوق لا يذوب ولا تتكوّن فقاعات، فالمادة الجديدة ليست الفلز الأصلي.', 'The powder neither dissolves nor fizzes, so the new substance is not the original metal.', isAr);
    return box(W('جرّب: لنختبر حقيقة المسحوق', 'Try it: testing the powder', isAr), btns, s, t);
  };
})();
