/* ===== Grade 5 practical activities (new) =====
/* Each lesson gets one hands-on activity: a numbered experiment (seq) or a
   choose-and-see result (pick). Text is bilingual and taken from the lesson. */

/* ==== grade 5 practical activities: shared helpers ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {};
  var S = window.G5S = window.G5S || {};
  S.t = function(a, en, ar){ return a ? ar : en; };
  S.d = function(a){ return a ? ' dir="rtl"' : ''; };
  S.svg = function(inner, bg){
    return '<svg viewBox="0 0 320 180" role="img" aria-hidden="true"><rect width="320" height="180" rx="12" fill="' + (bg || '#eef8f6') + '"/>' + inner + '</svg>';
  };
  S.lbl = function(x, y, txt, size, color, anchor){
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 11) + '" font-weight="700" text-anchor="' + (anchor || 'middle') + '" fill="' + (color || '#251f21') + '">' + txt + '</text>';
  };
  S.head = function(a, o){
    return '<div class="sim"><p class="simtitle">' + (a ? 'جرّب: ' : 'Try it: ') + S.t(a, o.title[0], o.title[1]) + '</p>';
  };
  /* sequence sim: numbered steps + result */
  S.seq = function(o){
    return function(st, isAr){
      st = st || {};
      var n = o.steps.length, i = Math.max(0, Math.min(st.s || 0, n)), done = i >= n;
      var out = S.head(isAr, o) + '<div class="crow" role="group">', k;
      for (k = 0; k < n; k++) out += '<button type="button" class="opt' + (k === i ? ' on' : '') + '" data-act="g5m:' + o.k + ':s:' + k + '">' + (k + 1) + '</button>';
      out += '<button type="button" class="opt' + (done ? ' on' : '') + '" data-act="g5m:' + o.k + ':s:' + n + '">' + (isAr ? 'النتيجة' : 'Result') + '</button></div>';
      out += '<div class="stage" dir="ltr">' + S.svg(o.draw(i, isAr, st)) + '</div>';
      out += '<div class="result" role="status">';
      if (!done) {
        out += '<p class="win"' + S.d(isAr) + '><bdi>' + (i + 1) + '</bdi></p><p' + S.d(isAr) + '>' + S.t(isAr, o.steps[i][0], o.steps[i][1]) + '</p>';
      } else {
        out += '<p class="win"' + S.d(isAr) + '>' + S.t(isAr, o.res[0], o.res[1]) + '</p>';
        if (o.con) out += '<p' + S.d(isAr) + '>' + S.t(isAr, o.con[0], o.con[1]) + '</p>';
      }
      out += '</div><div class="btns"><button type="button" class="btn primary" data-act="g5m:' + o.k + ':s:' + (done ? 0 : i + 1) + '">' + (done ? (isAr ? 'أعد التجربة' : 'Try again') : (isAr ? 'التالي' : 'Next')) + '</button></div></div>';
      return out;
    };
  };
  /* choice sim: pick one option, see the drawing and the result */
  S.pick = function(o){
    return function(st, isAr){
      st = st || {};
      var v = Math.max(0, Math.min(st.v || 0, o.opts.length - 1));
      var out = S.head(isAr, o) + '<div class="crow" role="group">';
      o.opts.forEach(function(op, k){
        out += '<button type="button" class="opt' + (k === v ? ' on' : '') + '" data-act="g5m:' + o.k + ':v:' + k + '">' + S.t(isAr, op[0], op[1]) + '</button>';
      });
      out += '</div><div class="stage" dir="ltr">' + S.svg(o.draw(v, isAr, st)) + '</div>';
      out += '<div class="result" role="status">' + o.res(v, isAr, st) + '</div></div>';
      return out;
    };
  };
  S.lines = function(a, arr){ return arr.map(function(t){ return '<p' + S.d(a) + '>' + t + '</p>'; }).join(''); };
})();

/* ==== f1-1 muscles of the arm ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function muscle(cx, cy, wide, tall, dark){
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + wide + '" ry="' + tall + '" fill="' + (dark ? '#c0392b' : '#f0b3b3') + '" stroke="#8e2b20" stroke-width="1.5"/>';
  }
  function draw(v, a){
    var bend = v === 0;
    var out = '<line x1="52" y1="104" x2="150" y2="104" stroke="#f3ead8" stroke-width="11" stroke-linecap="round"/>';
    out += '<line x1="52" y1="104" x2="150" y2="104" stroke="#c9b489" stroke-width="4" stroke-linecap="round"/>';
    out += bend
      ? '<line x1="150" y1="104" x2="150" y2="46" stroke="#f3ead8" stroke-width="11" stroke-linecap="round"/><line x1="150" y1="104" x2="150" y2="46" stroke="#c9b489" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="34" r="11" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/>'
      : '<line x1="150" y1="104" x2="246" y2="104" stroke="#f3ead8" stroke-width="11" stroke-linecap="round"/><line x1="150" y1="104" x2="246" y2="104" stroke="#c9b489" stroke-width="4" stroke-linecap="round"/><circle cx="257" cy="104" r="11" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/>';
    out += '<circle cx="52" cy="104" r="9" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/>';
    out += muscle(101, 88, bend ? 30 : 38, bend ? 12 : 8, bend);
    out += muscle(101, 120, bend ? 38 : 30, bend ? 8 : 12, !bend);
    out += S.lbl(101, 54, S.t(a, 'inner muscle', 'العضلة الأمامية'), 11);
    out += S.lbl(101, 70, bend ? S.t(a, 'contracted', 'منقبضة') : S.t(a, 'relaxed', 'منبسطة'), 10, bend ? '#c0392b' : '#8a7a6a');
    out += S.lbl(101, 168, S.t(a, 'outer muscle', 'العضلة الخلفية'), 11);
    out += S.lbl(101, 152, bend ? S.t(a, 'relaxed', 'منبسطة') : S.t(a, 'contracted', 'منقبضة'), 10, bend ? '#8a7a6a' : '#c0392b');
    return out;
  }
  h['f1-1'] = S.pick({
    k: 'f1-1',
    title: ['the two muscles of the arm', 'عضلتا الذراع'],
    opts: [['Bend the arm', 'ثنى الذراع'], ['Stretch the arm', 'فرد الذراع']],
    draw: draw,
    res: function(v, a){
      var s = v === 0
        ? S.lines(a, [S.t(a, 'Bending the arm: the inner muscle contracts (it becomes shorter and harder) and pulls the bone, while the outer muscle relaxes (it becomes longer and softer).', 'ثنى الذراع: تنقبض العضلة الأمامية (تصبح أقصر وأكثر صلابة) وتشد العظم، وتنبسط العضلة الخلفية (تصبح أطول وأكثر لينًا).')])
        : S.lines(a, [S.t(a, 'Stretching the arm: the outer muscle contracts (it becomes shorter and harder) and pulls the bone, while the inner muscle relaxes (it becomes longer and softer).', 'فرد الذراع: تنقبض العضلة الخلفية (تصبح أقصر وأكثر صلابة) وتشد العظم، وتنبسط العضلة الأمامية (تصبح أطول وأكثر لينًا).')]);
      s += '<p class="win"' + S.d(a) + '>' + S.t(a, 'Muscles work in pairs: one contracts while the other relaxes, so the bones move.', 'تعمل العضلات فى أزواج متعاكسة: تنقبض عضلة وتنبسط الأخرى، وبذلك تتحرك العظام.') + '</p>';
      return s;
    }
  });
})();

/* ==== f1-2 joints ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  var J = {shoulder: [118, 70], elbow: [104, 104], wrist: [92, 136], hip: [150, 112], knee: [140, 148], ankle: [140, 174]};
  function figure(hi){
    var o = '<circle cx="150" cy="44" r="14" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/>';
    o += '<line x1="150" y1="58" x2="150" y2="112" stroke="#c9a87a" stroke-width="5" stroke-linecap="round"/>';
    o += '<line x1="150" y1="70" x2="118" y2="70" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="118" y1="70" x2="104" y2="104" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="104" y1="104" x2="92" y2="136" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    o += '<line x1="150" y1="70" x2="182" y2="70" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="182" y1="70" x2="196" y2="104" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="196" y1="104" x2="208" y2="136" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    o += '<line x1="150" y1="112" x2="140" y2="148" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="140" y1="148" x2="140" y2="174" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    o += '<line x1="150" y1="112" x2="160" y2="148" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="160" y1="148" x2="160" y2="174" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    Object.keys(J).forEach(function(k){
      var p = J[k], on = hi.indexOf(k) >= 0;
      o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (on ? 8 : 5) + '" fill="' + (on ? '#f08a24' : '#19b5a5') + '" stroke="#fff" stroke-width="2"/>';
    });
    return o;
  }
  function arrow(x, y, dx, dy, txt){
    return '<path d="M' + x + ' ' + y + ' q' + (dx / 2) + ' ' + (dy / 2) + ' ' + dx + ' ' + dy + '" stroke="#f08a24" stroke-width="3" fill="none" marker-end="url(#ar1)"/>' +
      '<text x="' + (x + dx) + '" y="' + (y + dy - 6) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#c96a10">' + txt + '</text>';
  }
  h['f1-2'] = S.pick({
    k: 'f1-2',
    title: ['move a joint and see how it works', 'حرّك المفصل وشاهد نوع حركته'],
    opts: [['Raise the arm (shoulder)', 'رفع الذراع (الكتف)'], ['Bend the elbow', 'ثنى الذراع (المرفق)'], ['Bend the knee', 'ثنى الركبة'], ['Move the palm (wrist)', 'تحريك راحة اليد (الرسغ)']],
    draw: function(v, a){
      var o = figure(v === 0 ? ['shoulder'] : v === 1 ? ['elbow'] : v === 2 ? ['knee'] : ['wrist']);
      o += '<defs><marker id="ar1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#f08a24"/></marker></defs>';
      if (v === 0) o += arrow(112, 64, -26, -20, S.t(a, 'up and round', 'لأعلى وللخلف'));
      if (v === 1) o += arrow(100, 110, -24, 22, S.t(a, 'bend', 'ثنى'));
      if (v === 2) o += arrow(146, 150, 22, 18, S.t(a, 'bend', 'ثنى'));
      if (v === 3) o += arrow(88, 140, -22, 14, S.t(a, 'all round', 'فى كل اتجاه'));
      o += S.lbl(268, 44, S.t(a, 'joints', 'المفاصل'), 11, '#0f8c80');
      o += S.lbl(268, 62, S.t(a, 'cartilage', 'الغضروف'), 11, '#0f8c80');
      o += S.lbl(268, 80, S.t(a, 'cuts friction', 'يقلل الاحتكاك'), 10, '#5b6b68');
      return o;
    },
    res: function(v, a){
      var one = v === 1 || v === 2;
      var body = v === 0
        ? S.t(a, 'Shoulder joint: it allows movement in more than one direction (forward, backward, sideways and circular) and helps to raise the arm.', 'مفصل الكتف: يسمح بالحركة فى أكثر من اتجاه (أمامًا وخلفًا وجانبيًا وحركة دائرية)، ويساعد على رفع الذراع.')
        : v === 1
        ? S.t(a, 'Elbow joint: it allows movement in one direction only and helps to bend and stretch the arm.', 'مفصل المرفق: يسمح بالحركة فى اتجاه واحد فقط، ويساعد على ثنى الذراع وفردها.')
        : v === 2
        ? S.t(a, 'Knee joint: it allows movement in one direction only and helps to bend and stretch the leg, stand, sit, walk and run.', 'مفصل الركبة: يسمح بالحركة فى اتجاه واحد فقط، ويساعد على ثنى الساق وفردها والوقوف والجلوس والمشى والجرى.')
        : S.t(a, 'Wrist joint: it allows movement in more than one direction and helps to move the palm of the hand.', 'مفصل الرسغ: يسمح بالحركة فى أكثر من اتجاه، ويساعد على تحريك راحة اليد.');
      var s = S.lines(a, [body]);
      s += '<p class="win"' + S.d(a) + '>' + (one
        ? S.t(a, 'Joints that allow movement in one direction.', 'مفصل يسمح بالحركة فى اتجاه واحد.')
        : S.t(a, 'Joints that allow movement in more than one direction.', 'مفصل يسمح بالحركة فى أكثر من اتجاه.')) + '</p>';
      s += S.lines(a, [S.t(a, 'Cartilage is a part that acts as a cushion between the ends of bones, so it reduces rubbing of the bones against each other.', 'الغضروف جزء يعمل كوسادة بين طرفى العظمين، فيقلل احتكاك العظام ببعضها.')]);
      return s;
    }
  });
})();

/* ==== f1-3 skeleton parts ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function skel(hi){
    var c = function(part){ return hi === part ? '#f08a24' : '#e8e2d6'; };
    var st = function(part){ return hi === part ? '#c96a10' : '#b9b2a3'; };
    var o = '';
    /* skull */
    o += '<ellipse cx="150" cy="42" rx="22" ry="24" fill="' + c('skull') + '" stroke="' + st('skull') + '" stroke-width="2"/>';
    o += '<rect x="142" y="62" width="16" height="8" rx="3" fill="' + c('skull') + '" stroke="' + st('skull') + '" stroke-width="1.5"/>';
    /* ribs */
    o += '<line x1="150" y1="70" x2="150" y2="130" stroke="' + c('back') + '" stroke-width="7" stroke-linecap="round"/>';
    for (var i = 0; i < 5; i++) {
      var y = 78 + i * 11;
      o += '<path d="M150 ' + y + ' q-30 4 -32 16" stroke="' + c('ribs') + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
      o += '<path d="M150 ' + y + ' q30 4 32 16" stroke="' + c('ribs') + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    }
    /* arms and legs */
    o += '<line x1="150" y1="76" x2="106" y2="104" stroke="#e8e2d6" stroke-width="5" stroke-linecap="round"/><line x1="106" y1="104" x2="88" y2="140" stroke="#e8e2d6" stroke-width="5" stroke-linecap="round"/>';
    o += '<line x1="150" y1="76" x2="194" y2="104" stroke="#e8e2d6" stroke-width="5" stroke-linecap="round"/><line x1="194" y1="104" x2="212" y2="140" stroke="#e8e2d6" stroke-width="5" stroke-linecap="round"/>';
    o += '<line x1="150" y1="130" x2="126" y2="172" stroke="#e8e2d6" stroke-width="5" stroke-linecap="round"/><line x1="150" y1="130" x2="174" y2="172" stroke="#e8e2d6" stroke-width="5" stroke-linecap="round"/>';
    return o;
  }
  h['f1-3'] = S.pick({
    k: 'f1-3',
    title: ['the parts of the skeleton', 'أجزاء الهيكل العظمى'],
    opts: [['Skull', 'الجمجمة'], ['Ribs', 'القفص الصدرى'], ['Backbone', 'العمود الفقرى']],
    draw: function(v, a){
      var o = skel(v === 0 ? 'skull' : v === 1 ? 'ribs' : 'back');
      if (v === 0) o += S.lbl(250, 44, S.t(a, 'brain', 'المخ'), 11, '#0f8c80') + '<path d="M214 44 L232 44" stroke="#0f8c80" stroke-width="2"/>';
      if (v === 1) o += S.lbl(258, 96, S.t(a, 'heart and lungs', 'القلب والرئتان'), 11, '#0f8c80') + '<path d="M196 94 L244 94" stroke="#0f8c80" stroke-width="2"/>';
      if (v === 2) o += S.lbl(60, 110, S.t(a, 'supports the body', 'يدعم الجسم'), 11, '#0f8c80') + '<path d="M76 106 L138 100" stroke="#0f8c80" stroke-width="2"/>';
      return o;
    },
    res: function(v, a){
      var t = v === 0
        ? [S.t(a, 'Skull: in the head region. It consists of strong bones acting like a helmet. It protects the brain, which is a soft organ.', 'الجمجمة: توجد فى منطقة الرأس، وتتكون من عظام قوية تعمل كالخوذة، وتحمى المخ الذى هو عضو لين.')]
        : v === 1
        ? [S.t(a, 'Ribs: in the chest region. They are thin bones on both sides of the chest forming a cage, and they protect the heart and lungs.', 'القفص الصدرى: يوجد فى منطقة الصدر، ويتكون من عظام رقيقة على جانبى الصدر تشكل قفصًا، ويحمى القلب والرئتين.')]
        : [S.t(a, 'Backbone: in the back region. It consists of small bumpy bones lined up vertically and connected in one line. It acts as a pillar that supports the whole body and gives it flexibility to bend and move.', 'العمود الفقرى: يوجد فى منطقة الظهر، ويتكون من عظام صغيرة بارزة مرتبة رأسيًا ومتصلة فى خط واحد، ويعمل كعمود يدعم الجسم كله ويمنحه مرونة للانحناء والحركة.')];
      return S.lines(a, t) + '<p class="win"' + S.d(a) + '>' + S.t(a, 'The skeleton of the human body is made up of about 206 connected bones.', 'يتكون الهيكل العظمى لجسم الإنسان من حوالى ٢٠٦ عظمة متصلة معًا.') + '</p>';
    }
  });
})();

/* ==== f1-4 animal bodies ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function human(){
    return '<circle cx="96" cy="44" r="12" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/>' +
      '<line x1="96" y1="56" x2="96" y2="104" stroke="#c9a87a" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="96" y1="66" x2="74" y2="92" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="74" y1="92" x2="62" y2="120" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="96" y1="66" x2="118" y2="92" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="118" y1="92" x2="130" y2="120" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="96" y1="104" x2="82" y2="140" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="82" y1="140" x2="80" y2="168" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="96" y1="104" x2="110" y2="140" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="110" y1="140" x2="112" y2="168" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="74" cy="66" r="6" fill="#f08a24"/><circle cx="74" cy="92" r="6" fill="#19b5a5"/><circle cx="62" cy="120" r="6" fill="#19b5a5"/>' +
      '<circle cx="96" cy="104" r="6" fill="#f08a24"/><circle cx="82" cy="140" r="6" fill="#19b5a5"/><circle cx="80" cy="168" r="6" fill="#19b5a5"/>';
  }
  function quadruped(rabbit){
    var y = 104, o = '';
    o += '<ellipse cx="112" cy="' + (y - 12) + '" rx="' + (rabbit ? 34 : 38) + '" ry="' + (rabbit ? 17 : 19) + '" fill="#f3ead8" stroke="#c9b489" stroke-width="2"/>';
    o += '<circle cx="' + (rabbit ? 160 : 168) + '" cy="' + (y - 24) + '" r="' + (rabbit ? 14 : 13) + '" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/>';
    if (rabbit) {
      o += '<path d="M154 ' + (y - 36) + ' q-6 -20 -16 -22" stroke="#c9a87a" stroke-width="3" fill="none"/><path d="M162 ' + (y - 36) + ' q2 -20 -6 -24" stroke="#c9a87a" stroke-width="3" fill="none"/>';
    } else {
      o += '<path d="M172 ' + (y - 34) + ' q6 -14 14 -14" stroke="#c9a87a" stroke-width="3" fill="none"/>';
    }
    /* forelimb: shoulder, elbow, wrist */
    o += '<line x1="92" y1="' + (y - 6) + '" x2="80" y2="' + (y + 24) + '" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    o += '<line x1="80" y1="' + (y + 24) + '" x2="74" y2="' + (y + 52) + '" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    /* hind limb: hip, knee, ankle */
    var hx = rabbit ? 142 : 134, kx = rabbit ? 152 : 140;
    o += '<line x1="' + hx + '" y1="' + (y - 4) + '" x2="' + kx + '" y2="' + (y + (rabbit ? 30 : 22)) + '" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    o += '<line x1="' + kx + '" y1="' + (y + (rabbit ? 30 : 22)) + '" x2="' + (kx - 6) + '" y2="' + (y + 52) + '" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    /* second pair */
    o += '<line x1="108" y1="' + (y - 2) + '" x2="100" y2="' + (y + 26) + '" stroke="#c9b489" stroke-width="3.5" stroke-linecap="round"/><line x1="100" y1="' + (y + 26) + '" x2="96" y2="' + (y + 52) + '" stroke="#c9b489" stroke-width="3.5" stroke-linecap="round"/>';
    o += '<line x1="128" y1="' + (y - 2) + '" x2="' + (kx - 12) + '" y2="' + (y + 22) + '" stroke="#c9b489" stroke-width="3.5" stroke-linecap="round"/><line x1="' + (kx - 12) + '" y1="' + (y + 22) + '" x2="' + (kx - 14) + '" y2="' + (y + 52) + '" stroke="#c9b489" stroke-width="3.5" stroke-linecap="round"/>';
    /* joints */
    o += '<circle cx="92" cy="' + (y - 6) + '" r="5" fill="#f08a24"/><circle cx="80" cy="' + (y + 24) + '" r="5" fill="#f08a24"/><circle cx="74" cy="' + (y + 52) + '" r="5" fill="#f08a24"/>';
    o += '<circle cx="' + hx + '" cy="' + (y - 4) + '" r="6" fill="#f08a24"/><circle cx="' + kx + '" cy="' + (y + (rabbit ? 30 : 22)) + '" r="6" fill="#f08a24"/><circle cx="' + (kx - 6) + '" cy="' + (y + 52) + '" r="6" fill="#f08a24"/>';
    return o;
  }
  h['f1-4'] = S.pick({
    k: 'f1-4',
    title: ['compare the human skeleton with animal skeletons', 'قارن هيكل الإنسان بهيكل بعض الحيوانات'],
    opts: [['Human', 'الإنسان'], ['Dog', 'الكلب'], ['Rabbit', 'الأرنب']],
    draw: function(v, a){
      var o = v === 0 ? human() : quadruped(v === 2);
      o += '<circle cx="272" cy="26" r="6" fill="#19b5a5"/><circle cx="272" cy="46" r="6" fill="#f08a24"/>';
      o += S.lbl(272, 68, S.t(a, 'one direction', 'اتجاه واحد'), 9, '#5b6b68');
      o += S.lbl(272, 82, S.t(a, 'more than one', 'أكثر من اتجاه'), 9, '#5b6b68');
      return o;
    },
    res: function(v, a){
      var t = v === 0
        ? [S.t(a, 'Human: the upper limb (arm) has shoulder, elbow and wrist joints, which help to bend and extend the arm. The lower limb (leg) has hip, knee and ankle joints, which help to walk and run.', 'الإنسان: الطرف العلوى (الذراع) به مفاصل الكتف والمرفق والرسغ، وتساعد على ثنى الذراع وفردها. والطرف السفلى (الساق) به مفاصل الحوض والركبة والكاحل، وتساعد على المشى والجرى.')]
        : v === 1
        ? [S.t(a, 'Dog: the forelimb has shoulder, elbow and wrist joints, which help to bend the leg, walk and run steadily.', 'الكلب: الطرف الأمامى به مفاصل الكتف والمرفق والرسغ، وتساعد على ثنى الساق والمشى والجرى بثبات.')]
        : [S.t(a, 'Rabbit: the hind limb has hip, knee and ankle joints, and the hind limbs are long and strong, which help it to run and jump quickly.', 'الأرنب: الطرف الخلفى به مفاصل الحوض والركبة والكاحل، والطرفان الخلفيان طويلان وقويان، ويساعدانه على الجرى والقفز بسرعة.')];
      return S.lines(a, t) + '<p class="win"' + S.d(a) + '>' + S.t(a, 'The bones of the dog and the rabbit are similar to human bones, and they also have joints that help them move, such as the elbow and the knee joints.', 'عظام الكلب والأرنب تشبه عظام الإنسان، وفيها أيضًا مفاصل تساعدها على الحركة مثل مفصلى المرفق والركبة.') + '</p>';
    }
  });
})();

/* ==== f3-1 inside the seed ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function seed(x, y, s, fill){
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (26 * s) + '" ry="' + (18 * s) + '" fill="' + (fill || '#a9724a') + '" stroke="#7a4a24" stroke-width="2"/>';
  }
  function draw(i, a){
    var o = '<rect x="30" y="160" width="260" height="16" rx="7" fill="#dff1f7" stroke="#6fa8bd" stroke-width="2"/>';
    o += '<path d="M34 168 H286" stroke="#a9d3e2" stroke-width="1"/>';
    if (i === 0) {
      o += seed(160, 118, 1.25);
      o += '<path d="M132 108 q28 -20 56 0" stroke="#7a4a24" stroke-width="3" fill="none"/>';
      o += S.lbl(160, 46, S.t(a, 'a kidney bean seed soaked in water', 'بذرة فاصوليا منقوعة فى الماء'), 12);
      o += S.lbl(160, 74, S.t(a, 'the seed coat', 'غلاف البذرة'), 11, '#0f8c80');
      o += '<path d="M160 80 L160 96" stroke="#0f8c80" stroke-width="1.5"/>';
    } else if (i === 1) {
      o += '<path d="M104 118 q30 -34 54 -4 q-26 32 -54 4 Z" fill="#c08a5a" stroke="#7a4a24" stroke-width="2"/>';
      o += '<path d="M162 114 q28 -30 54 4 q-28 30 -54 -4 Z" fill="#c08a5a" stroke="#7a4a24" stroke-width="2"/>';
      o += '<path d="M160 104 q12 12 0 26 q-12 -14 0 -26 Z" fill="#f4e04d" stroke="#b9a12a" stroke-width="1.5"/>';
      o += S.lbl(160, 46, S.t(a, 'the embryo between the two cotyledons', 'الجنين بين الفلقتين'), 12);
      o += S.lbl(160, 74, S.t(a, 'embryo', 'الجنين'), 11, '#c96a10') + '<path d="M160 80 L160 100" stroke="#c96a10" stroke-width="1.5"/>';
      o += S.lbl(108, 144, S.t(a, 'cotyledon', 'فلقة'), 11, '#0f8c80') + S.lbl(212, 144, S.t(a, 'cotyledon', 'فلقة'), 11, '#0f8c80');
    } else if (i === 2) {
      o += seed(160, 118, 1.25, '#2b3f8f');
      o += '<rect x="146" y="26" width="28" height="34" rx="5" fill="#cfe6ef" stroke="#6fa8bd" stroke-width="2"/><path d="M150 30 L170 30" stroke="#6fa8bd" stroke-width="2"/>';
      o += '<circle cx="160" cy="72" r="4.5" fill="#3b4fa8"/><circle cx="160" cy="88" r="4" fill="#3b4fa8" fill-opacity=".7"/>';
      o += S.lbl(216, 44, S.t(a, 'iodine solution', 'محلول اليود'), 11, '#0f8c80');
      o += S.lbl(160, 148, S.t(a, 'dark blue: starch is there', 'أزرق داكن: يوجد نشا'), 11, '#2b3f8f');
    } else {
      o += '<ellipse cx="160" cy="120" rx="22" ry="15" fill="#b7a08a" stroke="#7a4a24" stroke-width="2"/>';
      o += '<path d="M160 106 L160 74" stroke="#3aa655" stroke-width="4" stroke-linecap="round"/>';
      o += '<path d="M160 86 q-18 -4 -22 -18 q16 -2 22 12 Z" fill="#4cb45f"/><path d="M160 80 q18 -6 22 -20 q-16 -2 -22 14 Z" fill="#4cb45f"/>';
      o += '<path d="M156 134 q-8 12 -14 14 M164 134 q8 12 14 14" stroke="#c9a87a" stroke-width="2.5" fill="none"/>';
      o += S.lbl(160, 46, S.t(a, 'a seed germinated for several days', 'بذرة منبتة منذ عدة أيام'), 12);
      o += S.lbl(160, 158, S.t(a, 'the blue is faint or absent', 'الأزرق باهت أو غير ظاهر'), 11, '#8a7a6a');
    }
    return o;
  }
  h['f3-1'] = S.seq({
    k: 'f3-1',
    title: ['open the seed and test it with iodine', 'نفتح البذرة ونختبرها باليود'],
    steps: [
      ['Soak a kidney bean seed in water, then bring a magnifying glass, iodine solution, a dropper and a small dish.', 'ننقع بذرة فاصوليا فى الماء، ثم نحضر عدسة مكبرة ومحلول اليود وقطارة وطبقًا صغيرًا.'],
      ['Split the seed into two equal halves and look with the magnifying glass: the embryo appears between the two cotyledons.', 'نشق البذرة إلى نصفين متساويين وننظر بالعدسة المكبرة: يظهر الجنين بين الفلقتين.'],
      ['Add iodine solution to an ungerminated seed: its colour changes into dark blue.', 'نضع محلول اليود على بذرة غير منبتة: يتحول لونها إلى الأزرق الداكن.'],
      ['Add iodine solution to a seed germinated for several days: the dark blue does not appear, or it may be very faint.', 'نضع محلول اليود على بذرة منبتة منذ عدة أيام: لا يظهر اللون الأزرق الداكن أو يظهر باهتًا جدًا.']
    ],
    draw: draw,
    res: [
      'The two cotyledons store starch that feeds the embryo at the beginning of germination.',
      'الفلقتان تخزنان النشا الذى يغذى الجنين فى بداية الإنبات.'
    ],
    con: [
      'The dark blue means starch is present. It is faint in the germinated seed because the embryo has used the stored starch during germination.',
      'اللون الأزرق الداكن يعنى وجود النشا. وهو باهت فى البذرة المنبتة لأن الجنين استهلك النشا المخزن أثناء الإنبات.'
    ]
  });
})();

/* ==== f5-1 male and female luffa flower ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function flower(female, a){
    var o = '<line x1="160" y1="176" x2="160" y2="126" stroke="#3aa655" stroke-width="7" stroke-linecap="round"/>';
    o += '<path d="M160 126 q-20 -4 -26 -18 q20 4 26 18 Z" fill="#4cb45f"/><path d="M160 126 q20 -4 26 -18 q-20 4 -26 18 Z" fill="#4cb45f"/>';
    o += female
      ? '<ellipse cx="160" cy="122" rx="13" ry="16" fill="#8fd07a" stroke="#3aa655" stroke-width="2"/>'
      : '<ellipse cx="160" cy="122" rx="6" ry="9" fill="#8fd07a" stroke="#3aa655" stroke-width="2"/>';
    for (var i = 0; i < 6; i++) {
      var ang = i * Math.PI / 3 - Math.PI / 2, cx = 160 + 27 * Math.cos(ang), cy = 88 + 24 * Math.sin(ang);
      o += '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="19" ry="10" fill="#ffd34d" stroke="#e8b52a" stroke-width="1.5" transform="rotate(' + (i * 60) + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')"/>';
    }
    if (female) {
      o += '<circle cx="160" cy="88" r="8" fill="#8fd07a" stroke="#3aa655" stroke-width="2"/>';
      o += '<path d="M160 80 L160 62 M160 62 L151 52 M160 62 L169 52" stroke="#3aa655" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
      o += S.lbl(160, 34, S.t(a, 'pistil with a split tip', 'المتاع ذو الطرف المشقوق'), 11, '#0f8c80');
      o += '<path d="M176 122 L196 132" stroke="#0f8c80" stroke-width="1.5"/>' + S.lbl(250, 138, S.t(a, 'a small swelling', 'انتفاخ صغير'), 9, '#0f8c80');
      o += S.lbl(250, 158, S.t(a, 'no stamens', 'لا يوجد متك'), 9, '#5b6b68');
    } else {
      o += '<circle cx="160" cy="88" r="8" fill="#e8b52a"/>';
      o += '<path d="M160 88 L148 74 M160 88 L172 74 M160 88 L160 70" stroke="#e8b52a" stroke-width="2.5"/>';
      o += '<circle cx="148" cy="74" r="4.5" fill="#f4e04d" stroke="#c9a12a" stroke-width="1"/><circle cx="172" cy="74" r="4.5" fill="#f4e04d" stroke="#c9a12a" stroke-width="1"/><circle cx="160" cy="70" r="4.5" fill="#f4e04d" stroke="#c9a12a" stroke-width="1"/>';
      o += S.lbl(160, 34, S.t(a, 'stamens with yellow pollen', 'المتك وعليه حبوب اللقاح الصفراء'), 11, '#0f8c80');
      o += '<path d="M168 124 L196 138" stroke="#0f8c80" stroke-width="1.5"/>' + S.lbl(250, 144, S.t(a, 'no swelling', 'بدون انتفاخ'), 9, '#0f8c80');
    }
    o += S.lbl(40, 62, S.t(a, 'petals', 'التويج'), 10, '#5b6b68') + '<path d="M62 60 L120 74" stroke="#5b6b68" stroke-width="1"/>';
    o += S.lbl(40, 106, S.t(a, 'sepals', 'الكأس'), 10, '#5b6b68') + '<path d="M62 104 L136 120" stroke="#5b6b68" stroke-width="1"/>';
    return o;
  }
  h['f5-1'] = S.pick({
    k: 'f5-1',
    title: ['distinguish the male flower from the female flower', 'نميز بين الزهرة المذكرة والزهرة المؤنثة'],
    opts: [['First flower', 'الزهرة الأولى'], ['Second flower', 'الزهرة الثانية']],
    draw: function(v, a){ return flower(v === 1, a); },
    res: function(v, a){
      var t = v === 0
        ? S.t(a, 'First flower: the base of the flower is thin and has no swelling, and the centre of the flower has the stamens with yellow powder (pollen grains) on it. So it is a male flower.', 'الزهرة الأولى: قاعدة الزهرة رقيقة ولا يوجد بها انتفاخ، ومركز الزهرة به المتك وعليه مسحوق أصفر (حبوب اللقاح). إذن هى زهرة مذكرة.')
        : S.t(a, 'Second flower: the base of the flower has a swelling that looks like a small fruit, and the centre of the flower has the pistil with a split tip. So it is a female flower.', 'الزهرة الثانية: قاعدة الزهرة بها انتفاخ يشبه الثمرة الصغيرة، ومركز الزهرة به المتاع ذو الطرف المشقوق. إذن هى زهرة مؤنثة.');
      return S.lines(a, [t]) + '<p class="win"' + S.d(a) + '>' + S.t(a, 'The two flowers are similar in the sepals and the petals, and they differ in the centre of the flower and in the base.', 'الزهرتان متشابهتان فى الكأس والتويج، وتختلفان فى مركز الزهرة وفى قاعدة الزهرة.') + '</p>';
    }
  });
})();

/* ==== f5-2 the microscope ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function pollen(x, y, big){
    if (!big) return '<circle cx="' + x + '" cy="' + y + '" r="2.2" fill="#e8b52a"/><circle cx="' + (x + 8) + '" cy="' + (y + 4) + '" r="2.2" fill="#e8b52a"/><circle cx="' + (x + 3) + '" cy="' + (y + 9) + '" r="2.2" fill="#e8b52a"/><circle cx="' + (x + 11) + '" cy="' + (y + 12) + '" r="2.2" fill="#e8b52a"/>';
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="6" fill="#f4e04d" stroke="#c9a12a" stroke-width="1.5" transform="rotate(-18 ' + x + ' ' + y + ')"/><ellipse cx="' + (x + 18) + '" cy="' + (y + 9) + '" rx="10" ry="6" fill="#f4e04d" stroke="#c9a12a" stroke-width="1.5" transform="rotate(12 ' + (x + 18) + ' ' + (y + 9) + ')"/>';
  }
  function scope(hi){
    var c = function(n){ return hi === n ? '#f08a24' : '#cfe0e6'; };
    var o = '<rect x="96" y="150" width="104" height="13" rx="6" fill="#8fb6c2"/>';
    o += '<path d="M150 150 q-6 -34 8 -50" stroke="#8fb6c2" stroke-width="9" fill="none" stroke-linecap="round"/>';
    o += '<rect x="140" y="40" width="26" height="12" rx="4" fill="' + c('eye') + '" stroke="#6f8f99" stroke-width="1.5"/>';
    o += '<rect x="146" y="52" width="14" height="52" rx="4" fill="' + c('tube') + '" stroke="#6f8f99" stroke-width="1.5"/>';
    o += '<rect x="140" y="104" width="26" height="8" rx="3" fill="' + c('obj') + '" stroke="#6f8f99" stroke-width="1.5"/>';
    o += '<rect x="112" y="116" width="86" height="7" rx="3" fill="' + c('stage') + '" stroke="#6f8f99" stroke-width="1.5"/>';
    o += '<rect x="146" y="112" width="14" height="4" fill="#dfeef3"/>';
    o += '<circle cx="128" cy="132" r="7" fill="' + c('mirror') + '" stroke="#6f8f99" stroke-width="1.5"/>';
    o += '<circle cx="176" cy="104" r="6" fill="' + c('knob') + '" stroke="#6f8f99" stroke-width="1.5"/>';
    return o;
  }
  h['f5-2'] = S.seq({
    k: 'f5-2',
    title: ['use the microscope and read its magnification', 'نستخدم المجهر ونقرأ قوة تكبيره'],
    steps: [
      ['Put the glass slide with the pollen grains on the stage and hold it with the clips.', 'نضع الشريحة الزجاجية وعليها حبوب اللقاح على المنصة، ونثبتها بالمشابك.'],
      ['Turn the reflector so that light goes up to the stage, then look through the eyepiece lens.', 'ندير المرآة حتى ينعكس الضوء إلى المنصة، ثم ننظر من خلال العدسة العينية.'],
      ['Start with the low magnification to find the object: the view is wide and bright.', 'نبدأ بالتكبير المنخفض لنعثر على الشىء: المجال واسع والصورة مضيئة.'],
      ['Then move to the high magnification: the view is narrow and dark, but the fine details appear.', 'ثم ننتقل إلى التكبير العالى: المجال ضيق والصورة داكنة، لكن التفاصيل الدقيقة تظهر.'],
      ['Microscope magnification = eyepiece lens 10 x objective lens 40 = 400 times.', 'قوة تكبير المجهر = العدسة العينية ١٠ × العدسة الشيئية ٤٠ = ٤٠٠ مرة.']
    ],
    draw: function(i, a){
      var hi = i === 0 ? 'stage' : i === 1 ? 'mirror' : i === 2 ? 'eye' : i === 3 ? 'obj' : 'knob';
      var o = scope(hi);
      if (i === 0) o += S.lbl(238, 120, S.t(a, 'stage and clips', 'المنصة والمشابك'), 10, '#0f8c80');
      if (i === 1) o += S.lbl(238, 134, S.t(a, 'reflector', 'المرآة'), 10, '#0f8c80');
      if (i === 2) {
        o += '<circle cx="240" cy="52" r="34" fill="#fff" stroke="#6f8f99" stroke-width="3"/>' + pollen(222, 44, false);
        o += S.lbl(240, 100, S.t(a, 'low: pollen looks like powder', 'تكبير منخفض: اللقاح يبدو مسحوقًا'), 9, '#5b6b68');
      }
      if (i === 3) {
        o += '<circle cx="240" cy="52" r="34" fill="#fff" stroke="#6f8f99" stroke-width="3"/>' + pollen(222, 46, true);
        o += S.lbl(240, 100, S.t(a, 'high: oval grains', 'تكبير عالٍ: حبيبات بيضاوية'), 9, '#5b6b68');
      }
      if (i >= 4) {
        o += '<circle cx="240" cy="52" r="34" fill="#fff" stroke="#6f8f99" stroke-width="3"/>' + pollen(222, 46, true);
        o += S.lbl(240, 100, '10 x 40 = 400', 12, '#0f8c80');
      }
      return o;
    },
    res: [
      'The microscope helps us to see very small things that the eye cannot see clearly, such as pollen grains.',
      'يساعدنا المجهر على رؤية الأشياء الصغيرة جدًا التى لا تراها العين بوضوح، مثل حبوب اللقاح.'
    ],
    con: [
      'The object appears upside down and reversed left to right, so we move the slide in the opposite direction we want it to go.',
      'يظهر الشىء مقلوبًا من أعلى إلى أسفل ومقلوبًا من اليمين إلى اليسار، لذلك نحرك الشريحة فى عكس الاتجاه الذى نريده.'
    ]
  });
})();

/* ==== f6-1 stages of human growth ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function person(x, h, headR, stoop){
    var top = 168 - h, o = '';
    var hy = top + headR;
    o += '<circle cx="' + (x + (stoop ? 6 : 0)) + '" cy="' + hy + '" r="' + headR + '" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/>';
    var ny = hy + headR, by = 168 - h * 0.34;
    o += '<line x1="' + (x + (stoop ? 6 : 0)) + '" y1="' + ny + '" x2="' + x + '" y2="' + by + '" stroke="#c9a87a" stroke-width="5" stroke-linecap="round"/>';
    o += '<line x1="' + x + '" y1="' + (ny + 6) + '" x2="' + (x - 12) + '" y2="' + (by - 2) + '" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="' + x + '" y1="' + (ny + 6) + '" x2="' + (x + 12) + '" y2="' + (by - 2) + '" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    o += '<line x1="' + x + '" y1="' + by + '" x2="' + (x - 8) + '" y2="168" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="' + x + '" y1="' + by + '" x2="' + (x + 8) + '" y2="168" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    return o;
  }
  var H = [30, 58, 84, 92, 88];
  h['f6-1'] = S.pick({
    k: 'f6-1',
    title: ['the stages of human growth', 'مراحل نمو الإنسان'],
    opts: [['Infancy', 'الرضاعة'], ['Childhood', 'الطفولة'], ['Youth', 'الشباب'], ['Adulthood', 'البلوغ'], ['Old age', 'الشيخوخة']],
    draw: function(v, a){
      var o = '<path d="M20 168 H300" stroke="#cfe0e6" stroke-width="3"/>';
      o += person(80, H[v], 9 + v * 1.2, v === 4);
      o += '<text x="80" y="176" font-size="10" font-weight="700" text-anchor="middle" fill="#0f8c80">' + S.t(a, ['Infancy', 'Childhood', 'Youth', 'Adulthood', 'Old age'][v], ['الرضاعة', 'الطفولة', 'الشباب', 'البلوغ', 'الشيخوخة'][v]) + '</text>';
      o += '<path d="M150 60 q60 0 90 20" stroke="#19b5a5" stroke-width="2" fill="none" stroke-dasharray="5 4"/>';
      o += person(258, 96, 13, false);
      o += S.lbl(258, 40, S.t(a, 'growth', 'النمو'), 11, '#0f8c80');
      return o;
    },
    res: function(v, a){
      var t = [
        [S.t(a, 'Infancy: it starts at birth after the baby spends 9 months inside the mother. The body is small and the baby depends completely on the mother for food, care and protection.', 'الرضاعة: تبدأ عند الولادة بعد أن يقضى الطفل ٩ أشهر داخل جسم الأم. حجم الجسم صغير، والطفل يعتمد اعتمادًا كاملًا على الأم فى الغذاء والرعاية والحماية.')],
        [S.t(a, 'Childhood: the child starts walking, talking, playing and going to school. The body gets bigger, and the bones and muscles get stronger gradually.', 'الطفولة: يبدأ الطفل المشى والكلام واللعب والذهاب إلى المدرسة. يزداد حجم الجسم، وتزداد قوة العظام والعضلات تدريجيًا.')],
        [S.t(a, 'Youth: the human can learn, work and practise different activities. The body gets bigger and the human becomes stronger and more active.', 'الشباب: يستطيع الإنسان أن يتعلم ويعمل ويمارس أنشطة مختلفة. يزداد حجم الجسم، ويصبح الإنسان أقوى وأكثر نشاطًا.')],
        [S.t(a, 'Adulthood: the human can carry responsibilities and care for a family and a community. The growth of the body is completed.', 'البلوغ: يستطيع الإنسان تحمل المسئوليات ورعاية أسرة ومجتمع. يكتمل نمو الجسم.')],
        [S.t(a, 'Old age: the human needs more rest and more care of health, and the body becomes weaker.', 'الشيخوخة: يحتاج الإنسان إلى راحة أكثر وعناية أكبر بالصحة، ويصبح الجسم أضعف.')]
      ][v];
      return S.lines(a, t) + '<p class="win"' + S.d(a) + '>' + S.t(a, 'Growth is the change in the shape and size of the living organism over time.', 'النمو هو التغير فى شكل الكائن الحى وحجمه بمرور الوقت.') + '</p>';
    }
  });
})();

/* ==== f6-2 inherited features ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function face(x, skin, hair, eye, hi){
    var o = '<circle cx="' + x + '" cy="76" r="30" fill="' + skin + '" stroke="#c9a87a" stroke-width="2"/>';
    if (hi === 'hair') o += '<path d="M' + (x - 30) + ' 68 q6 -34 30 -34 q24 0 30 34 q-14 -14 -30 -14 q-16 0 -30 14 Z" fill="' + hair + '" stroke="' + (hi === 'hair' ? '#f08a24' : '#8a7a6a') + '" stroke-width="' + (hi === 'hair' ? 3 : 1) + '"/>';
    else o += '<path d="M' + (x - 30) + ' 68 q6 -34 30 -34 q24 0 30 34 q-14 -14 -30 -14 q-16 0 -30 14 Z" fill="' + hair + '"/>';
    o += '<circle cx="' + (x - 11) + '" cy="80" r="5" fill="#fff" stroke="' + (hi === 'eye' ? '#f08a24' : '#8a7a6a') + '" stroke-width="' + (hi === 'eye' ? 3 : 1) + '"/><circle cx="' + (x + 11) + '" cy="80" r="5" fill="#fff" stroke="' + (hi === 'eye' ? '#f08a24' : '#8a7a6a') + '" stroke-width="' + (hi === 'eye' ? 3 : 1) + '"/>';
    o += '<circle cx="' + (x - 11) + '" cy="80" r="2.6" fill="' + eye + '"/><circle cx="' + (x + 11) + '" cy="80" r="2.6" fill="' + eye + '"/>';
    o += '<path d="M' + (x - 8) + ' 94 q8 6 16 0" stroke="#a8724a" stroke-width="2" fill="none"/>';
    if (hi === 'skin') o += '<circle cx="' + x + '" cy="76" r="30" fill="none" stroke="#f08a24" stroke-width="3"/>';
    if (hi === 'shape') o += '<circle cx="' + x + '" cy="76" r="34" fill="none" stroke="#f08a24" stroke-width="3" stroke-dasharray="6 4"/>';
    return o;
  }
  var SKIN = ['#f2cba6', '#e8b98f', '#d9a273'], HAIR = ['#3b2a20', '#6b4a2a', '#2a2118'], EYE = ['#5a3a1e', '#3b6fa8', '#2f6b3a'];
  h['f6-2'] = S.pick({
    k: 'f6-2',
    title: ['features children inherit from their parents', 'صفات يرثها الأبناء من الآباء'],
    opts: [['Eye colour', 'لون العين'], ['Hair colour', 'لون الشعر'], ['Skin colour', 'لون الجلد'], ['Shape', 'الشكل']],
    draw: function(v, a){
      var hi = ['eye', 'hair', 'skin', 'shape'][v];
      var o = face(70, SKIN[0], HAIR[0], EYE[0], hi) + face(160, SKIN[1], HAIR[1], EYE[1], hi) + face(250, SKIN[1], HAIR[0], EYE[0], hi);
      o += S.lbl(70, 128, S.t(a, 'father', 'الأب'), 11, '#0f8c80') + S.lbl(160, 128, S.t(a, 'mother', 'الأم'), 11, '#0f8c80') + S.lbl(250, 128, S.t(a, 'child', 'الابن'), 11, '#0f8c80');
      o += '<path d="M70 140 q40 22 90 12" stroke="#19b5a5" stroke-width="2" fill="none" stroke-dasharray="4 4"/>';
      o += '<path d="M250 140 q-40 22 -90 12" stroke="#19b5a5" stroke-width="2" fill="none" stroke-dasharray="4 4"/>';
      return o;
    },
    res: function(v, a){
      var f = [S.t(a, 'eye colour', 'لون العين'), S.t(a, 'hair colour', 'لون الشعر'), S.t(a, 'skin colour', 'لون الجلد'), S.t(a, 'shape', 'الشكل')][v];
      return S.lines(a, [S.t(a, 'The child looks like the father and the mother in the ' + ['eye colour', 'hair colour', 'skin colour', 'shape'][v] + ', because he inherits some features from them.', 'يشبه الابن أباه وأمه فى ' + ['لون العين', 'لون الشعر', 'لون الجلد', 'الشكل'][v] + '؛ لأنه يرث بعض الصفات منهما.')]) +
        '<p class="win"' + S.d(a) + '>' + S.t(a, 'Inherited features are the features that children inherit from their parents, such as eye colour, hair colour, skin colour and shape.', 'الصفات الموروثة هى الصفات التى يرثها الأبناء من الآباء، مثل لون العين ولون الشعر ولون الجلد والشكل.') + '</p>';
    }
  });
})();

/* ==== f6-3 conditions for healthy growth ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  var C = [['Healthy food', 'غذاء صحى'], ['Enough sleep', 'نوم كافٍ'], ['Physical exercise', 'تمرين رياضى']];
  function icon(k, x, y, on){
    var c = on ? '#19b5a5' : '#d8d4d4';
    if (k === 0) return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + c + '"/><circle cx="' + x + '" cy="' + y + '" r="7" fill="#fff" fill-opacity="' + (on ? .9 : .5) + '"/>';
    if (k === 1) return '<path d="M' + (x - 10) + ' ' + y + ' a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0" fill="' + c + '"/><circle cx="' + (x + 10) + '" cy="' + (y - 8) + '" r="5" fill="' + c + '"/>';
    return '<path d="M' + (x - 12) + ' ' + (y + 10) + ' l8 -14 l6 8 l6 -12 l8 18" stroke="' + c + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  }
  h['f6-3'] = function(st, isAr){
    st = st || {};
    var on = [st.a || 0, st.b || 0, st.c || 0], n = on[0] + on[1] + on[2], all = n === 3;
    var out = S.head(isAr, {title: ['the three conditions for healthy growth', 'الشروط الثلاثة للنمو الصحى']}) + '<div class="crow" role="group">';
    C.forEach(function(c, k){
      var slot = ['a', 'b', 'c'][k];
      out += '<button type="button" class="opt' + (on[k] ? ' on' : '') + '" data-act="g5m:f6-3:' + slot + ':' + (on[k] ? 0 : 1) + '">' + (on[k] ? '✓ ' : '') + S.t(isAr, c[0], c[1]) + '</button>';
    });
    out += '</div><div class="stage" dir="ltr">';
    var svg = '<path d="M20 168 H300" stroke="#cfe0e6" stroke-width="3"/>';
    var hgt = 44 + n * 20;
    svg += '<circle cx="120" cy="' + (168 - hgt) + '" r="13" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/>';
    svg += '<line x1="120" y1="' + (168 - hgt + 13) + '" x2="120" y2="' + (168 - hgt * .34) + '" stroke="#c9a87a" stroke-width="5" stroke-linecap="round"/>';
    svg += '<line x1="120" y1="' + (168 - hgt + 22) + '" x2="104" y2="' + (168 - hgt * .6) + '" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="120" y1="' + (168 - hgt + 22) + '" x2="136" y2="' + (168 - hgt * .6) + '" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    svg += '<line x1="120" y1="' + (168 - hgt * .34) + '" x2="110" y2="168" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/><line x1="120" y1="' + (168 - hgt * .34) + '" x2="130" y2="168" stroke="#c9a87a" stroke-width="4" stroke-linecap="round"/>';
    for (var k = 0; k < 3; k++) svg += icon(k, 230, 40 + k * 44, !!on[k]);
    svg += S.lbl(230, 160, n + ' / 3', 12, all ? '#0f8c80' : '#8a7a6a');
    out += S.svg(svg) + '</div><div class="result" role="status">';
    var txt = [];
    if (on[0]) txt.push(S.t(isAr, 'Healthy food gives the body the nutrients it needs, such as vegetables, fruit and milk.', 'الغذاء الصحى يمد الجسم بالعناصر الغذائية التى يحتاجها، مثل الخضراوات والفواكه وشرب اللبن.'));
    if (on[1]) txt.push(S.t(isAr, 'When we get enough sleep, the brain rests and the body is built.', 'عندما ننام نومًا كافيًا يرتاح المخ ويُبنى الجسم.'));
    if (on[2]) txt.push(S.t(isAr, 'Moving the body makes the heart and the muscles stronger.', 'تحريك الجسم يجعل القلب والعضلات أقوى.'));
    if (!txt.length) txt.push(S.t(isAr, 'Turn on the conditions one by one and watch the child grow.', 'شغّل الشروط واحدًا واحدًا وشاهد نمو الطفل.'));
    out += S.lines(isAr, txt);
    out += '<p class="win"' + S.d(isAr) + '>' + (all ? S.t(isAr, 'With the three conditions together, the child grows strong and healthy.', 'باجتماع الشروط الثلاثة ينمو الطفل قويًا وسليمًا.') : S.t(isAr, 'One or more conditions are still missing.', 'ما زال شرط أو أكثر ناقصًا.')) + '</p>';
    return out + '</div></div>';
  };
})();

/* ==== f7-1 animals that give birth: the cat ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function cat(x, y, k, color){
    var o = '<ellipse cx="' + x + '" cy="' + (y - 14 * k) + '" rx="' + (26 * k) + '" ry="' + (14 * k) + '" fill="' + color + '" stroke="#8a6a3a" stroke-width="1.5"/>';
    o += '<circle cx="' + (x + 24 * k) + '" cy="' + (y - 30 * k) + '" r="' + (11 * k) + '" fill="' + color + '" stroke="#8a6a3a" stroke-width="1.5"/>';
    o += '<path d="M' + (x + 18 * k) + ' ' + (y - 38 * k) + ' l' + (3 * k) + ' ' + (-8 * k) + ' l' + (5 * k) + ' ' + (6 * k) + ' Z" fill="' + color + '" stroke="#8a6a3a" stroke-width="1.5"/>';
    o += '<path d="M' + (x + 30 * k) + ' ' + (y - 38 * k) + ' l' + (4 * k) + ' ' + (-8 * k) + ' l' + (3 * k) + ' ' + (8 * k) + ' Z" fill="' + color + '" stroke="#8a6a3a" stroke-width="1.5"/>';
    o += '<circle cx="' + (x + 27 * k) + '" cy="' + (y - 31 * k) + '" r="' + (1.6 * k) + '" fill="#251f21"/><circle cx="' + (x + 33 * k) + '" cy="' + (y - 31 * k) + '" r="' + (1.6 * k) + '" fill="#251f21"/>';
    o += '<path d="M' + (x - 26 * k) + ' ' + (y - 18 * k) + ' q' + (-12 * k) + ' ' + (-6 * k) + ' ' + (-10 * k) + ' ' + (-18 * k) + '" stroke="#8a6a3a" stroke-width="' + (3 * k) + '" fill="none" stroke-linecap="round"/>';
    for (var i = 0; i < 4; i++) {
      var lx = x - 14 * k + i * 12 * k;
      o += '<line x1="' + lx + '" y1="' + (y - 4 * k) + '" x2="' + lx + '" y2="' + y + '" stroke="#8a6a3a" stroke-width="' + (3.5 * k) + '" stroke-linecap="round"/>';
    }
    return o;
  }
  h['f7-1'] = S.pick({
    k: 'f7-1',
    title: ['the stages of growth of the cat', 'مراحل نمو القطة'],
    opts: [['Newborn kitten', 'صغير وليد'], ['Small cat', 'قطة صغيرة'], ['Adult cat', 'قطة بالغة']],
    draw: function(v, a){
      var o = '<path d="M20 168 H300" stroke="#cfe0e6" stroke-width="3"/>';
      o += cat(90, 168, [.55, .85, 1.15][v], '#e8b06a');
      o += cat(230, 168, 1.15, '#c99a5c');
      o += S.lbl(90, 26, S.t(a, 'size: ' + ['small', 'medium', 'large'][v], 'الحجم: ' + ['صغير', 'متوسط', 'كبير'][v]), 11, '#0f8c80');
      o += S.lbl(230, 26, S.t(a, 'the mother', 'الأم'), 11, '#5b6b68');
      if (v < 2) o += '<path d="M150 120 q40 -16 56 -20" stroke="#19b5a5" stroke-width="2" fill="none" stroke-dasharray="5 4"/>';
      return o;
    },
    res: function(v, a){
      var t = v === 0
        ? S.t(a, 'Newborn kitten: small size, and it depends completely on the mother for food and care.', 'الصغير الوليد: حجمه صغير، ويعتمد اعتمادًا كاملًا على الأم فى الغذاء والرعاية.')
        : v === 1
        ? S.t(a, 'Small cat: medium size, and it depends partially on the mother for food and care.', 'القطة الصغيرة: حجمها متوسط، وتعتمد جزئيًا على الأم فى الغذاء والرعاية.')
        : S.t(a, 'Adult cat: large size, and it does not depend on the mother, it lives independently.', 'القطة البالغة: حجمها كبير، ولا تعتمد على الأم وتعيش مستقلة.');
      return S.lines(a, [t]) + '<p class="win"' + S.d(a) + '>' + S.t(a, 'The mother cat carries her babies inside her body, gives birth to them completely grown, then feeds them warm mother milk and cleans their bodies until they become strong.', 'تحمل القطة الأم صغارها داخل جسمها، وتلدهم وقد اكتمل نموهم، ثم ترضعهم لبنًا دافئًا وتنظف أجسامهم حتى تصبح قوية.') + '</p>';
    }
  });
})();

/* ==== f7-2 animals that lay eggs: the fish ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function fish(x, y, k, color, flip){
    var o = '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (20 * k) + '" ry="' + (12 * k) + '" fill="' + color + '" stroke="#2f6f8a" stroke-width="1.5"/>';
    o += '<path d="M' + (x + (flip ? -20 : 20) * k) + ' ' + y + ' l' + (flip ? -12 : 12) * k + ' ' + (-8 * k) + ' l0 ' + (16 * k) + ' Z" fill="' + color + '" stroke="#2f6f8a" stroke-width="1.5"/>';
    o += '<circle cx="' + (x + (flip ? -10 : 10) * k) + '" cy="' + (y - 3 * k) + '" r="' + (2 * k) + '" fill="#251f21"/>';
    return o;
  }
  function eggs(n, big, eyes){
    var o = '';
    for (var i = 0; i < n; i++) {
      var cx = 120 + (i % 5) * 16, cy = 96 + Math.floor(i / 5) * 15;
      o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (big ? 6 : 4.5) + '" fill="#fff7cc" stroke="#c9b46a" stroke-width="1.2"/>';
      if (eyes) o += '<circle cx="' + (cx - 1.5) + '" cy="' + cy + '" r="1.4" fill="#251f21"/><circle cx="' + (cx + 1.5) + '" cy="' + cy + '" r="1.4" fill="#251f21"/>';
    }
    return o;
  }
  h['f7-2'] = S.seq({
    k: 'f7-2',
    title: ['the fish lays its eggs in the water', 'تضع السمكة بيضها فى الماء'],
    steps: [
      ['The mother fish releases a huge amount of eggs into the water.', 'تطلق سمكة الأم كمية هائلة من البيض فى الماء.'],
      ['After a certain period of time, the young begin to form inside the eggs.', 'بعد فترة من الوقت تبدأ الصغار فى التكوّن داخل البيض.'],
      ['The young come out of the eggs, are released into the water and start to swim.', 'تخرج الصغار من البيض وتنطلق فى الماء وتبدأ فى السباحة.']
    ],
    draw: function(i, a){
      var o = '<rect x="0" y="46" width="320" height="120" fill="#dff1f7"/><path d="M0 46 q40 -10 80 0 q40 10 80 0 q40 -10 80 0 q40 10 80 0" stroke="#a9d3e2" stroke-width="3" fill="none"/>';
      if (i === 0) {
        o += fish(240, 92, 1.15, '#f08a24', true) + eggs(15, false, false);
        o += S.lbl(160, 36, S.t(a, 'a huge amount of eggs', 'كمية هائلة من البيض'), 11, '#0f8c80');
      } else if (i === 1) {
        o += eggs(10, true, true);
        o += S.lbl(160, 36, S.t(a, 'the young form inside the eggs', 'الصغار تتكون داخل البيض'), 11, '#0f8c80');
      } else {
        o += fish(80, 84, .7, '#8fd07a', false) + fish(140, 116, .7, '#8fd07a', true) + fish(210, 84, .7, '#8fd07a', false) + fish(262, 120, .7, '#8fd07a', true);
        o += '<circle cx="60" cy="128" r="4" fill="#fff7cc" stroke="#c9b46a" stroke-width="1"/>';
        o += S.lbl(160, 36, S.t(a, 'hatching: the young come out of the eggs', 'الفقس: خروج الصغار من البيض'), 11, '#0f8c80');
      }
      return o;
    },
    res: [
      'Hatching is the process in which young animals come out of eggs.',
      'الفقس هو عملية خروج صغار الحيوانات من البيض.'
    ],
    con: [
      'The fish lays a huge amount of eggs so that many small fish can survive in the open water.',
      'تضع السمكة كمية هائلة من البيض حتى يستطيع عدد كبير من الصغار أن يبقى حيًا فى الماء.'
    ]
  });
})();

/* ==== f7-3 nature reserves ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function animal(x, y, kind){
    if (kind === 0) return '<ellipse cx="' + x + '" cy="' + y + '" rx="11" ry="7" fill="#c99a5c" stroke="#8a6a3a" stroke-width="1.2"/><circle cx="' + (x + 11) + '" cy="' + (y - 6) + '" r="5" fill="#c99a5c" stroke="#8a6a3a" stroke-width="1.2"/>';
    if (kind === 1) return '<ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="5" fill="#8fd07a" stroke="#3a7a4a" stroke-width="1.2"/><circle cx="' + (x + 8) + '" cy="' + (y - 4) + '" r="4" fill="#8fd07a" stroke="#3a7a4a" stroke-width="1.2"/>';
    return '<path d="M' + (x - 6) + ' ' + y + ' l6 -8 l6 8 Z" fill="#e0b3d9" stroke="#8a5a80" stroke-width="1.2"/>';
  }
  function scene(safe, a){
    var o = '';
    if (safe) {
      o += '<rect x="26" y="40" width="268" height="112" rx="10" fill="#eef8e6" stroke="#3aa655" stroke-width="3" stroke-dasharray="8 5"/>';
      o += '<rect x="26" y="40" width="268" height="112" rx="10" fill="none" stroke="#3aa655" stroke-width="1"/>';
      o += S.lbl(160, 30, S.t(a, 'a nature reserve', 'محمية طبيعية'), 11, '#2f7a3a');
      o += '<path d="M40 152 q10 -30 20 0" stroke="#8a6a3a" stroke-width="4" fill="none"/><circle cx="50" cy="118" r="12" fill="#4cb45f"/>';
      o += '<path d="M270 152 q10 -26 20 0" stroke="#8a6a3a" stroke-width="4" fill="none"/><circle cx="280" cy="122" r="11" fill="#4cb45f"/>';
      o += animal(110, 130, 0) + animal(160, 112, 1) + animal(205, 136, 2) + animal(130, 96, 2);
      o += S.lbl(160, 166, S.t(a, 'animals reproduce safely and their numbers increase', 'تتكاثر الحيوانات بأمان وتزداد أعدادها'), 10, '#2f7a3a');
    } else {
      o += '<rect x="26" y="40" width="268" height="112" rx="10" fill="#fdf3e6" stroke="#d8c4a8" stroke-width="2"/>';
      o += S.lbl(160, 30, S.t(a, 'without a nature reserve', 'بدون محمية طبيعية'), 11, '#a8722a');
      o += animal(120, 128, 0);
      o += S.lbl(160, 166, S.t(a, 'animals may decrease in number', 'قد تتناقص أعداد الحيوانات'), 10, '#a8722a');
    }
    return o;
  }
  h['f7-3'] = S.pick({
    k: 'f7-3',
    title: ['what happens to animals in a nature reserve?', 'ماذا يحدث للحيوانات فى المحمية الطبيعية؟'],
    opts: [['With a nature reserve', 'مع محمية طبيعية'], ['Without a nature reserve', 'بدون محمية طبيعية']],
    draw: function(v, a){ return scene(v === 0, a); },
    res: function(v, a){
      var t = v === 0
        ? [S.t(a, 'A nature reserve is a natural area set up by countries to protect animals, which preserves their species. It prevents the decrease in numbers of important animals, and animals reproduce safely inside it, so their numbers increase.', 'المحمية الطبيعية منطقة طبيعية تنشئها الدول لحماية الحيوانات، فتحافظ على أنواعها. وتمنع تناقص أعداد الحيوانات المهمة، وتتكاثر الحيوانات داخلها بأمان فتزداد أعدادها.')]
        : [S.t(a, 'Without protection, the dangers around the animals may make some species disappear from Earth.', 'بدون حماية، قد تؤدى الأخطار التى تحيط بالحيوانات إلى اختفاء بعض الأنواع من الأرض.')];
      return S.lines(a, t) + '<p class="win"' + S.d(a) + '>' + S.t(a, 'Examples of nature reserves in Egypt: the White Desert and Ras Mohammed.', 'من أمثلة المحميات الطبيعية فى مصر: محمية الصحراء البيضاء، ومحمية رأس محمد.') + '</p>';
    }
  });
})();

/* ==== f8-1 cloud cover ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function cloud(x, y, k, dark){
    var c = dark ? '#8f9aa3' : '#ffffff';
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (15 * k) + '" ry="' + (9 * k) + '" fill="' + c + '" stroke="' + (dark ? '#6f7a83' : '#cfe0e6') + '" stroke-width="1.5"/>' +
      '<ellipse cx="' + (x + 10 * k) + '" cy="' + (y - 5 * k) + '" rx="' + (10 * k) + '" ry="' + (8 * k) + '" fill="' + c + '" stroke="' + (dark ? '#6f7a83' : '#cfe0e6') + '" stroke-width="1.5"/>';
  }
  h['f8-1'] = S.pick({
    k: 'f8-1',
    title: ['cloud cover and the weather', 'كمية السحب والطقس'],
    opts: [['0', '٠'], ['1', '١'], ['2', '٢'], ['3', '٣'], ['4', '٤'], ['5', '٥'], ['6', '٦'], ['7', '٧'], ['8', '٨']],
    draw: function(v, a){
      var o = '<rect x="20" y="20" width="280" height="140" rx="10" fill="#dff1f7"/>';
      if (v <= 6) o += '<circle cx="42" cy="34" r="11" fill="#ffc83d"/>';
      for (var i = 0; i < 8; i++) {
        var col = i % 4, row = Math.floor(i / 4);
        var x = 20 + col * 70 + 35, y = 48 + row * 56 + 28;
        o += '<rect x="' + (20 + col * 70) + '" y="' + (48 + row * 56) + '" width="70" height="56" fill="none" stroke="#a9d3e2" stroke-width="1"/>';
        if (i < v) o += cloud(x, y, .62, v >= 7);
      }
      o += S.lbl(160, 176, S.t(a, v + ' of 8 blocks covered by clouds', 'عدد المربعات المغطاة بالسحب: ' + ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨'][v] + ' من ٨'), 10, '#0f8c80');
      return o;
    },
    res: function(v, a){
      var sunny = v <= 6;
      return S.lines(a, [sunny
        ? S.t(a, 'From 0 to 6 blocks: the weather is sunny or clear, because the Sun is still visible and its rays reach us despite some clouds.', 'من ٠ إلى ٦ مربعات: الطقس مشمس أو صافٍ؛ لأن الشمس ما زالت ظاهرة وأشعتها تصل إلينا رغم وجود بعض السحب.')
        : S.t(a, 'From 7 to 8 blocks: the weather is cloudy, because the clouds cover a large part of the sky.', 'من ٧ إلى ٨ مربعات: الطقس غائم؛ لأن السحب تغطى جزءًا كبيرًا من السماء.')]) +
        '<p class="win"' + S.d(a) + '>' + S.t(a, 'Cloud cover is the part of the sky that is covered by clouds. When rain falls the weather is rainy, and when snow falls the weather is snowy.', 'كمية السحب هى الجزء المغطى بالسحب من السماء. وعندما يسقط المطر يكون الطقس ممطرًا، وعندما يسقط الثلج يكون الطقس ثلجيًا.') + '</p>';
    }
  });
})();

/* ==== f8-2 cloud movement ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function cloud(x, y){
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="15" fill="#fff" stroke="#cfe0e6" stroke-width="2"/><ellipse cx="' + (x + 16) + '" cy="' + (y - 8) + '" rx="16" ry="12" fill="#fff" stroke="#cfe0e6" stroke-width="2"/>';
  }
  function compass(x, y){
    return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#fff" stroke="#6f8f99" stroke-width="2"/>' +
      '<path d="M' + x + ' ' + (y - 11) + ' l4 13 l-4 -3.5 l-4 3.5 Z" fill="#e04a4a"/>' +
      '<text x="' + x + '" y="' + (y - 17) + '" font-size="8" font-weight="700" text-anchor="middle" fill="#251f21">N</text>';
  }
  h['f8-2'] = S.seq({
    k: 'f8-2',
    title: ['follow the cloud and find its direction', 'نتابع السحابة ونحدد اتجاه حركتها'],
    steps: [
      ['Stand in front of a fixed object that does not move, such as a tall tree, and call it the reference point.', 'نقف أمام جسم ثابت لا يتحرك، مثل شجرة عالية، ونسميه نقطة المرجع.'],
      ['Use the compass to know the directions: its magnetic needle points north.', 'نستخدم البوصلة لمعرفة الاتجاهات: إبرتها المغناطيسية تشير إلى الشمال.'],
      ['Record the position of the cloud compared with the tree.', 'نسجل موضع السحابة بالنسبة للشجرة.'],
      ['After 15 minutes, the position of the cloud compared with the tree has changed: it moved east.', 'بعد ١٥ دقيقة يتغير موضع السحابة بالنسبة للشجرة: لقد تحركت ناحية الشرق.']
    ],
    draw: function(i, a){
      var o = '<rect x="20" y="20" width="280" height="140" rx="10" fill="#dff1f7"/>';
      o += '<rect x="20" y="136" width="280" height="24" fill="#d9c9a8"/>';
      o += '<line x1="96" y1="136" x2="96" y2="96" stroke="#8a6a3a" stroke-width="6" stroke-linecap="round"/>';
      o += '<circle cx="96" cy="86" r="20" fill="#4cb45f"/>';
      o += S.lbl(96, 156, S.t(a, 'reference point', 'نقطة المرجع'), 9, '#5b6b68');
      if (i >= 3) {
        o += '<g opacity=".35">' + cloud(96, 64) + '</g>';
        o += cloud(228, 64);
        o += '<path d="M146 64 H196" stroke="#19b5a5" stroke-width="3" marker-end="url(#ar8)"/>';
      } else {
        o += cloud(120, 62);
      }
      o += compass(292, 40);
      o += '<defs><marker id="ar8" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#19b5a5"/></marker></defs>';
      if (i === 0) o += S.lbl(200, 100, S.t(a, 'fixed, does not move', 'ثابت لا يتحرك'), 10, '#0f8c80');
      if (i === 1) o += S.lbl(200, 100, S.t(a, 'north is this way', 'الشمال من هنا'), 10, '#0f8c80');
      if (i === 2) o += S.lbl(200, 100, S.t(a, 'the cloud is here now', 'السحابة هنا الآن'), 10, '#0f8c80');
      return o;
    },
    res: [
      'The clouds move from west to east, because the wind pushes them.',
      'تتحرك السحب من الغرب إلى الشرق؛ لأن الرياح تدفعها.'
    ],
    con: [
      'In Egypt, the winds usually move from west to east.',
      'فى مصر تهب الرياح عادة من الغرب إلى الشرق.'
    ]
  });
})();

/* ==== f8-3 weather forecast ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function scloud(x, y, k){
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (18 * k) + '" ry="' + (10 * k) + '" fill="#fff" stroke="#8f9aa3" stroke-width="1.5"/><ellipse cx="' + (x + 11 * k) + '" cy="' + (y - 6 * k) + '" rx="' + (11 * k) + '" ry="' + (8 * k) + '" fill="#fff" stroke="#8f9aa3" stroke-width="1.5"/>';
  }
  h['f8-3'] = S.pick({
    k: 'f8-3',
    title: ['read the satellite picture and forecast the weather', 'نقرأ صورة القمر الصناعى ونتنبأ بالطقس'],
    opts: [['Clouds in the west', 'سحب فى الغرب'], ['No clouds in the west', 'لا سحب فى الغرب']],
    draw: function(v, a){
      var o = '<rect x="20" y="20" width="280" height="140" rx="10" fill="#0f3f5a"/>';
      o += '<circle cx="272" cy="44" r="14" fill="#ffc83d" opacity=".8"/>';
      o += '<path d="M20 120 q70 -16 140 -4 q70 12 140 -6 v50 H20 Z" fill="#2f7a4a"/>';
      o += '<circle cx="240" cy="126" r="4" fill="#e04a4a"/>' + S.lbl(240, 114, S.t(a, 'our city', 'مدينتنا'), 9, '#fff');
      o += S.lbl(46, 148, S.t(a, 'west', 'الغرب'), 10, '#ffd34d') + S.lbl(286, 148, S.t(a, 'east', 'الشرق'), 10, '#ffd34d');
      if (v === 0) {
        o += scloud(52, 62, 1) + scloud(84, 82, .9) + scloud(40, 96, .8) + scloud(96, 52, .8);
        o += '<path d="M120 78 H212" stroke="#19b5a5" stroke-width="3" marker-end="url(#ar9)"/>';
        o += '<defs><marker id="ar9" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#19b5a5"/></marker></defs>';
      } else {
        o += scloud(150, 60, .7);
      }
      return o;
    },
    res: function(v, a){
      return S.lines(a, [v === 0
        ? S.t(a, 'The clouds are gathered in the west, so they will move east towards our city, pushed by the wind. Tomorrow the weather is expected to be cloudy.', 'السحب متجمعة فى الغرب، لذلك ستتحرك ناحية الشرق فى اتجاه مدينتنا بدفع الرياح. ونتوقع أن يكون طقس الغد غائمًا.')
        : S.t(a, 'There are no clouds in the west, so we expect the sunny weather to continue for a while.', 'لا توجد سحب فى الغرب، لذلك نتوقع أن يستمر الطقس المشمس لفترة.')]) +
        '<p class="win"' + S.d(a) + '>' + S.t(a, 'The white areas in the satellite pictures are the clouds, and the wind moves them from west to east.', 'المناطق البيضاء فى صور الأقمار الصناعية هى السحب، والرياح تحركها من الغرب إلى الشرق.') + '</p>';
    }
  });
})();

/* ==== f9-1 where did the water go? ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  function cup(x, level, cover, drops, sun){
    var o = '<path d="M' + (x - 30) + ' 62 H' + (x + 30) + ' L' + (x + 24) + ' 156 H' + (x - 24) + ' Z" fill="#eaf7fb" fill-opacity=".7" stroke="#6fa8bd" stroke-width="2.5"/>';
    if (level > 0) o += '<path d="M' + (x - 28 + (1 - level) * 0) + ' ' + (156 - level) + ' H' + (x + 28) + ' L' + (x + 24) + ' 156 H' + (x - 24) + ' Z" fill="#4aa8e0" fill-opacity=".55"/>';
    if (cover) o += '<rect x="' + (x - 34) + '" y="54" width="68" height="10" rx="5" fill="#cfe6ef" stroke="#6fa8bd" stroke-width="2"/>';
    if (drops) for (var i = 0; i < 4; i++) o += '<circle cx="' + (x - 18 + i * 12) + '" cy="' + (62 + (i % 2) * 6) + '" r="2.5" fill="#4aa8e0"/>';
    if (sun) o += '<circle cx="' + (x + 44) + '" cy="46" r="9" fill="#ffc83d"/>';
    return o;
  }
  h['f9-1'] = S.seq({
    k: 'f9-1',
    title: ['where does the water go?', 'إلى أين يذهب الماء؟'],
    steps: [
      ['Put an equal amount of water in two cups.', 'نضع كمية متساوية من الماء فى كوبين.'],
      ['Cover one cup with transparent plastic wrap and fix it with a rubber band, and leave the other cup open.', 'نغطى أحد الكوبين بغلاف بلاستيك شفاف ونثبته بالأستيك، ونترك الكوب الآخر مفتوحًا.'],
      ['Leave both cups in a warm sunny place for a while.', 'نترك الكوبين فى مكان دافئ ومشمس لفترة.'],
      ['Observe: the water in the open cup is less than the water in the covered cup, and water droplets have collected on the inside of the plastic wrap.', 'نلاحظ: ماء الكوب المفتوح أقل من ماء الكوب المغطى، وتجمعت قطرات ماء على السطح الداخلى للغلاف البلاستيك.']
    ],
    draw: function(i, a){
      var o = '<path d="M30 156 H290" stroke="#cfe0e6" stroke-width="3"/>';
      if (i === 0) o += cup(110, 52, false, false, false) + cup(210, 52, false, false, false);
      if (i === 1) o += cup(110, 52, false, false, false) + cup(210, 52, true, false, false);
      if (i === 2) o += cup(110, 52, false, false, true) + cup(210, 52, true, false, true);
      if (i >= 3) o += cup(110, 40, false, false, false) + cup(210, 74, true, true, false);
      o += S.lbl(110, 172, S.t(a, 'open cup', 'كوب مفتوح'), 10, '#0f8c80') + S.lbl(210, 172, S.t(a, 'covered cup', 'كوب مغطى'), 10, '#0f8c80');
      if (i >= 3) o += S.lbl(160, 34, S.t(a, 'droplets on the plastic wrap', 'قطرات على الغلاف'), 10, '#c96a10');
      return o;
    },
    res: [
      'The water in both cups evaporated. In the open cup the vapour spread into the air, so the water decreased. In the covered cup the vapour condensed on the plastic wrap and returned to the cup, so the cup kept almost the same amount of water.',
      'تبخر الماء فى الكوبين. فى الكوب المفتوح انتشر البخار فى الهواء فقل الماء، وفى الكوب المغطى تكاثف البخار على الغلاف وعاد إلى الكوب، فاحتفظ الكوب بنفس كمية الماء تقريبًا.'
    ],
    con: [
      'Water evaporates faster in hot weather and when there is wind.',
      'يتبخر الماء أسرع فى الجو الحار وعند وجود الرياح.'
    ]
  });
})();

/* ==== f9-2 where did the droplets come from? ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  h['f9-2'] = S.seq({
    k: 'f9-2',
    title: ['where did the water droplets come from?', 'من أين جاءت قطرات الماء؟'],
    steps: [
      ['Put ice-cold water in a glass cup and leave it for a short time.', 'نضع ماءً مثلجًا فى كوب زجاجى ونتركه فترة قصيرة.'],
      ['Look at the outside surface of the cup and at the water level inside it.', 'ننظر إلى السطح الخارجى للكوب وإلى منسوب الماء بداخله.'],
      ['Small water droplets have formed on the outside of the cup, and the water level inside has not changed.', 'تتكون قطرات ماء صغيرة على السطح الخارجى للكوب، ومنسوب الماء بداخله لم يتغير.']
    ],
    draw: function(i, a){
      var o = '<path d="M30 156 H290" stroke="#cfe0e6" stroke-width="3"/>';
      o += '<path d="M130 58 H190 L184 156 H136 Z" fill="#eaf7fb" fill-opacity=".7" stroke="#6fa8bd" stroke-width="2.5"/>';
      o += '<path d="M133 96 H187 L184 156 H136 Z" fill="#4aa8e0" fill-opacity=".5"/>';
      if (i >= 1) for (var r = 0; r < 4; r++) o += '<circle cx="128" cy="' + (100 + r * 14) + '" r="3" fill="#4aa8e0"/><circle cx="192" cy="' + (108 + r * 12) + '" r="3" fill="#4aa8e0"/>';
      if (i === 0) o += '<rect x="150" y="76" width="14" height="14" rx="3" fill="#dff1f7" stroke="#6fa8bd" stroke-width="1.5"/>' + S.lbl(150, 70, S.t(a, 'ice-cold water', 'ماء مثلج'), 10, '#0f8c80');
      if (i >= 2) o += S.lbl(240, 120, S.t(a, 'the level did not change', 'المنسوب لم يتغير'), 10, '#c96a10');
      if (i >= 1) o += S.lbl(70, 110, S.t(a, 'droplets outside', 'قطرات من الخارج'), 10, '#0f8c80');
      return o;
    },
    res: [
      'The droplets on the outside of the cup did not leak from inside it. They were formed by the condensation of water vapour in the air when it touched the cold surface of the cup.',
      'القطرات التى تكونت على السطح الخارجى للكوب لم تتسرب من داخله، بل تكونت من تكاثف بخار الماء فى الهواء عند ملامسته للسطح البارد للكوب.'
    ],
    con: [
      'Evaporation happens by heating, and condensation happens by cooling.',
      'التبخر يحدث بالتسخين، والتكاثف يحدث بالتبريد.'
    ]
  });
})();

/* ==== f9-3 the water cycle ==== */
(function(){
  var h = window.G5SIM = window.G5SIM || {}, S = window.G5S;
  h['f9-3'] = S.seq({
    k: 'f9-3',
    title: ['the journey of water in nature', 'رحلة الماء فى الطبيعة'],
    steps: [
      ['Water in the seas, rivers and lakes absorbs heat from the Sun and changes into invisible water vapour that rises into the air.', 'يمتص الماء فى البحار والأنهار والبحيرات حرارة الشمس فيتحول إلى بخار ماء غير مرئى يرتفع فى الهواء.'],
      ['The vapour rises to higher layers of the atmosphere where it is cold, so it cools and changes into small water droplets that gather and form clouds.', 'يرتفع البخار إلى طبقات الجو العليا حيث البرودة، فيبرد ويتحول إلى قطرات ماء صغيرة تتجمع وتكون السحب.'],
      ['When the clouds become full of water droplets, the water falls to the surface of the Earth as rain, or as snow when it is very cold.', 'عندما تمتلئ السحب بقطرات الماء يسقط الماء على سطح الأرض مطرًا، أو ثلجًا عندما تكون الحرارة منخفضة جدًا.'],
      ['The water returns to the sea, and the cycle starts again: sea, sky, Earth, sea.', 'يعود الماء إلى البحر وتبدأ الدورة من جديد: بحر، سماء، أرض، بحر.']
    ],
    draw: function(i, a){
      var o = '<rect x="0" y="112" width="320" height="56" fill="#4aa8e0" fill-opacity=".45"/>';
      o += '<path d="M0 112 q30 -10 60 0 q30 10 60 0 q30 -10 60 0 q30 10 60 0 q30 -10 60 0 V180 H0 Z" fill="#4aa8e0" fill-opacity=".45"/>';
      o += '<path d="M0 112 q40 -12 80 0 q40 12 80 0 q40 -12 80 0 q40 12 80 0" stroke="#2f7a8a" stroke-width="3" fill="none"/>';
      o += '<circle cx="272" cy="34" r="15" fill="#ffc83d"/>';
      if (i >= 0) for (var k = 0; k < 3; k++) {
        var x = 90 + k * 40, y = 92 - k * 12;
        o += '<path d="M' + x + ' 100 q-8 -12 0 -18 q8 6 0 18 Z" fill="#8fd3ea" opacity="' + (i >= 0 ? .9 : .3) + '"/>';
      }
      if (i >= 1) {
        o += '<ellipse cx="150" cy="46" rx="30" ry="15" fill="#fff" stroke="#cfe0e6" stroke-width="2"/><ellipse cx="172" cy="38" rx="18" ry="12" fill="#fff" stroke="#cfe0e6" stroke-width="2"/>';
      }
      if (i >= 2) {
        for (var r = 0; r < 5; r++) o += '<line x1="' + (128 + r * 10) + '" y1="64" x2="' + (124 + r * 10) + '" y2="' + (86 + (r % 2) * 6) + '" stroke="#3b8fb0" stroke-width="2.5" stroke-linecap="round"/>';
        o += S.lbl(150, 106, S.t(a, 'rain', 'مطر'), 10, '#0f8c80');
      }
      if (i >= 3) {
        o += '<path d="M60 150 q60 -26 120 -6" stroke="#19b5a5" stroke-width="2.5" fill="none" stroke-dasharray="6 4" marker-end="url(#ar10)"/>';
        o += '<defs><marker id="ar10" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#19b5a5"/></marker></defs>';
        o += S.lbl(150, 140, S.t(a, 'back to the sea', 'العودة إلى البحر'), 10, '#0f8c80');
      }
      o += S.lbl(276, 60, S.t(a, 'Sun', 'الشمس'), 9, '#c96a10');
      return o;
    },
    res: [
      'The water cycle is the continuous circular movement of water on the planet Earth.',
      'دورة الماء هى الحركة الدائرية المستمرة للماء على سطح الأرض.'
    ],
    con: [
      'The water cycle in nature continues as follows: sea, sky, Earth, sea.',
      'تستمر دورة الماء فى الطبيعة هكذا: بحر، سماء، أرض، بحر.'
    ]
  });
})();
