/* خامسة ابتدائي — تجارب: شروط الإنبات (الهواء والحرارة) ونمو النبات (الضوء والسماد) */
(function () {
  var X = window.G5X;
  if (!X) return;
  var esc = X.esc, tx = X.tx, bg = X.bg, sp = X.sp, cl = X.cl, fr = X.fr, FX = X.FX;

  function pot(x, y, s) {
    return '<g transform="translate(' + x + "," + y + ') scale(' + s + ')"><path d="M-16 -4 h32 l-4 18 q-1 3 -4 3 h-16 q-3 0 -4 -3z" fill="#c98a5a" stroke="#a06a3f" stroke-width="2"/><rect x="-17" y="-8" width="34" height="6" rx="2" fill="#b9793f"/></g>';
  }
  function plantShape(x, y, h, stem, leaf1, leaf2, n, cls) {
    var out = '<g class="' + (cls || "") + '">';
    out += '<path d="M' + x + " " + y + " C" + (x - 3) + " " + (y - h * 0.4) + " " + (x + 4) + " " + (y - h * 0.7) + " " + x + " " + (y - h) + '" fill="none" stroke="' + stem + '" stroke-width="' + (h > 50 ? 4 : 2.6) + '" stroke-linecap="round"/>';
    for (var i = 0; i < n; i++) {
      var ly = y - h * (0.28 + 0.66 * i / Math.max(1, n - 1)), lx = x + (i % 2 ? 1 : -1) * (8 + (i % 3) * 3);
      out += '<ellipse class="g5x-lf" data-x="' + lx.toFixed(1) + '" data-y="' + ly.toFixed(1) + '" cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" rx="' + (9 + (i % 2) * 3) + '" ry="' + (5 + (i % 2) * 2) + '" fill="' + (i % 2 ? leaf1 : leaf2) + '" transform="rotate(' + (i % 2 ? -20 : 20) + " " + lx.toFixed(1) + " " + ly.toFixed(1) + ')"/>';
    }
    return out + "</g>";
  }
  function swayLeaves(root, sec) {
    var lf = root.querySelectorAll(".g5x-lf"), i;
    for (i = 0; i < lf.length; i++) {
      var bx = +lf[i].getAttribute("data-x"), by = +lf[i].getAttribute("data-y");
      var a = (i % 2 ? -20 : 20) + 8 * Math.sin(2 * Math.PI * 0.45 * sec + i);
      lf[i].setAttribute("transform", "rotate(" + a.toFixed(2) + " " + bx + " " + by + ")");
    }
  }

  /* ============ f3-3: هل تحتاج البذور إلى الهواء؟ ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#eef8f6");
      s += '<rect y="152" width="320" height="28" fill="#e8dfd0"/>';
      s += '<g>' + sp("cup", 84, 152, 1.7) + '<rect x="60" y="120" width="48" height="16" rx="3" fill="#e8e2d6"/></g>';
      s += '<g>' + sp("cup", 236, 152, 1.7) + '<rect x="212" y="120" width="48" height="16" rx="3" fill="#e8e2d6"/></g>';
      s += '<ellipse cx="84" cy="122" rx="22" ry="6" fill="#bcdff0"/>';
      s += '<ellipse cx="236" cy="122" rx="22" ry="6" fill="#bcdff0"/>';
      s += '<ellipse cx="78" cy="119" rx="5.5" ry="4" fill="#a9703c"/><ellipse cx="92" cy="120" rx="5.5" ry="4" fill="#8f5c2e"/>';
      s += '<ellipse cx="230" cy="119" rx="5.5" ry="4" fill="#a9703c"/><ellipse cx="244" cy="120" rx="5.5" ry="4" fill="#8f5c2e"/>';
      s += '<g class="g5x-sprA" opacity="0"><path d="M84 116 v-18" stroke="#3aa655" stroke-width="2.6"/><path d="M84 98 q-9 -2 -10 -9 q9 1 10 9z" fill="#4cc06a"/><path d="M84 104 q9 -2 10 -9 q-9 1 -10 9z" fill="#3aa655"/></g>';
      s += '<g class="g5x-lid"><ellipse cx="236" cy="106" rx="26" ry="5" fill="#dfe9f0" stroke="#9ab0bd" stroke-width="2"/><path d="M210 106 q26 -12 52 0" fill="#eef5f9" stroke="#9ab0bd" stroke-width="2"/></g>';
      for (var i = 0; i < 7; i++) s += '<circle class="g5x-air" data-x="' + (62 + i * 8) + '" data-y="' + (58 + (i * 11) % 50) + '" cx="' + (62 + i * 8) + '" cy="' + (58 + (i * 11) % 50) + '" r="2.6" fill="#8fd6e8" opacity=".9"/>';
      s += tx(84, 172, ar ? "كأس (أ) معرضة للهواء" : "cup (A) exposed to air", 9, "#0f6b60", "middle", "", ar);
      s += tx(236, 172, ar ? "كأس (ب) غير معرضة للهواء" : "cup (B) not exposed to air", 9, "#8a3a3a", "middle", "", ar);
      s += tx(160, 20, ar ? "الشروط متساوية إلا الهواء" : "same conditions except air", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f3-3", {
      t: ["do seeds need air to germinate?", "هل تحتاج البذور إلى الهواء لتنبت؟"],
      build: scene,
      caps: function (tab, ar) {
        return [ar ? "في كأس (أ): الهواء يصل إلى البذور، وباقي الشروط متساوية (ماء، درجة حرارة، ضوء)، فتنبت البذور." : "In cup (A) air reaches the seeds and the other conditions are the same (water, temperature, light), so the seeds germinate.",
          ar ? "في كأس (ب): الكأس مغطاة فالهواء لا يصل إلى البذور، والبذور لا تنبت، فالنتيجة أن البذور تحتاج الهواء لتبدأ الإنبات." : "In cup (B) the cup is sealed so air cannot reach the seeds, and they do not germinate: seeds need air to begin germination."];
      },
      init: function (tab, root, st) { st.g = 0; },
      tick: function (tab, root, sec, st, ar) {
        var spr = root.querySelector(".g5x-sprA"), cyc = (sec % 7) / 7;
        var g = cyc < 0.3 ? cyc / 0.3 : cyc < 0.86 ? 1 : 1 - (cyc - 0.86) / 0.14;
        if (spr) {
          spr.setAttribute("opacity", g > 0.02 ? "1" : "0");
          spr.setAttribute("transform", "translate(84,116) scale(" + (0.2 + 0.8 * g).toFixed(3) + ") translate(-84,-116)");
        }
        var air = root.querySelectorAll(".g5x-air"), i;
        for (i = 0; i < air.length; i++) {
          var by = +air[i].getAttribute("data-y");
          var y = 50 + (((by - 50) + 40 * sec * (0.4 + fr(i, 3) * 0.5)) % 70);
          air[i].setAttribute("cy", y.toFixed(1));
          air[i].setAttribute("opacity", y > 108 ? "0" : ".85");
        }
        var lid = root.querySelector(".g5x-lid");
        if (lid) lid.setAttribute("transform", "translate(0," + (0.8 * Math.sin(sec * 2)).toFixed(2) + ")");
        var n = Math.floor(sec * 0.8);
        if (n !== st.g) { st.g = n; try { X.snd.noise(0.25, 700, 0.012, "bandpass"); } catch (e) {} }
      },
      amb: function () { X.snd.amb("noise", 620, 0.01, "f3-3"); },
      quiz: [
        X.Q("لماذا لم تنبت البذور في الكأس المغطاة؟", "Why did the seeds in the covered cup not germinate?",
          "لأن الهواء لم يصل إليها", "Because air could not reach them",
          "لأن الماء كان كثيرًا جدًا", "Because there was too much water",
          "لأن الضوء كان قويًا", "Because the light was too strong", 0,
          "الكأس المغطاة تمنع وصول الهواء إلى البذور، والهواء شرط لازم للإنبات مثل الماء ودرجة الحرارة المناسبة.",
          "The sealed cup keeps air away from the seeds, and air is a necessary condition for germination, like water and suitable temperature."),
        X.Q("ماذا كانت النتيجة في الكأس المعرضة للهواء؟", "What was the result in the cup exposed to air?",
          "نبتت البذور", "The seeds germinated",
          "لم تنبت البذور", "The seeds did not germinate",
          "تحولت البذور إلى ثمار", "The seeds turned into fruits", 0,
          "البذور التي وصلها الهواء مع الماء ودرجة الحرارة المناسبة نبتت، وهذا يثبت أن الهواء شرط لازم للإنبات.",
          "The seeds that got air, water and a suitable temperature germinated, which shows air is needed for germination.")
      ]
    });
  })();

  /* ============ f3-4: هل تؤثر درجة الحرارة؟ ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#eef8f6");
      s += '<rect y="152" width="320" height="28" fill="#e8dfd0"/>';
      s += '<rect x="26" y="36" width="122" height="118" rx="8" fill="#fff7e0" stroke="#f0c060" stroke-width="2"/>';
      s += '<g>' + sp("cup", 84, 150, 1.5) + '<rect x="63" y="122" width="42" height="14" rx="3" fill="#e8e2d6"/></g>';
      s += '<ellipse cx="84" cy="124" rx="19" ry="5" fill="#bcdff0"/>';
      s += '<ellipse cx="79" cy="121" rx="5" ry="3.6" fill="#a9703c"/><ellipse cx="91" cy="122" rx="5" ry="3.6" fill="#8f5c2e"/>';
      s += '<g class="g5x-sprA" opacity="0"><path d="M84 118 v-18" stroke="#3aa655" stroke-width="2.6"/><path d="M84 100 q-9 -2 -10 -9 q9 1 10 9z" fill="#4cc06a"/><path d="M84 106 q9 -2 10 -9 q-9 1 -10 9z" fill="#3aa655"/></g>';
      s += '<rect x="186" y="40" width="110" height="112" rx="10" fill="#dce9f4" stroke="#8fb0c9" stroke-width="2"/>';
      s += '<rect x="186" y="40" width="110" height="16" rx="8" fill="#b8d0e2"/>';
      s += '<g>' + sp("cup", 240, 148, 1.4) + '<rect x="220" y="122" width="40" height="13" rx="3" fill="#dfe9f0"/></g>';
      s += '<ellipse cx="240" cy="124" rx="18" ry="5" fill="#cfe6f2"/>';
      s += '<ellipse cx="235" cy="121" rx="4.6" ry="3.4" fill="#8f6a45"/><ellipse cx="246" cy="122" rx="4.6" ry="3.4" fill="#7a5232"/>';
      s += '<g class="g5x-snow2">';
      for (var i = 0; i < 6; i++) s += '<circle class="g5x-fl" data-x="' + (196 + i * 16) + '" data-y="' + (58 + (i * 13) % 40) + '" cx="' + (196 + i * 16) + '" cy="' + (58 + (i * 13) % 40) + '" r="1.8" fill="#9fc4dd"/>';
      s += "</g>";
      s += tx(84, 172, ar ? "كأس (أ) دافئة" : "cup (A) warm", 9, "#b8791a", "middle", "", ar);
      s += tx(240, 172, ar ? "كأس (ب) في الثلاجة" : "cup (B) in the fridge", 9, "#3a6a90", "middle", "", ar);
      s += tx(160, 20, ar ? "الشروط متساوية إلا درجة الحرارة" : "same conditions except temperature", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f3-4", {
      t: ["does temperature affect germination?", "هل تؤثر درجة الحرارة في الإنبات؟"],
      build: scene,
      caps: function (tab, ar) {
        return [ar ? "في كأس (أ): درجة حرارة مناسبة (دفء) مع الماء والهواء، فتنبت البذور." : "In cup (A) there is a suitable temperature (warmth) with water and air, so the seeds germinate.",
          ar ? "في كأس (ب): درجة حرارة غير مناسبة (برودة الثلاجة)، فلا تنبت البذور. وإذا غاب أي شرط من الشروط الثلاثة (الماء والهواء والحرارة المناسبة) لا تنبت البذور." : "In cup (B) the temperature is not suitable (the cold fridge), so the seeds do not germinate. If any of the three conditions is missing, seeds will not germinate."];
      },
      init: function (tab, root, st) { st.g = 0; },
      tick: function (tab, root, sec, st, ar) {
        var spr = root.querySelector(".g5x-sprA"), cyc = (sec % 7) / 7;
        var g = cyc < 0.3 ? cyc / 0.3 : cyc < 0.86 ? 1 : 1 - (cyc - 0.86) / 0.14;
        if (spr) {
          spr.setAttribute("opacity", g > 0.02 ? "1" : "0");
          spr.setAttribute("transform", "translate(84,118) scale(" + (0.2 + 0.8 * g).toFixed(3) + ") translate(-84,-118)");
        }
        var fl = root.querySelectorAll(".g5x-fl"), i;
        for (i = 0; i < fl.length; i++) {
          var by = +fl[i].getAttribute("data-y");
          var y = 54 + (((by - 54) + 26 * sec * (0.5 + fr(i, 2))) % 80);
          fl[i].setAttribute("cy", y.toFixed(1));
        }
        var n = Math.floor(sec * 0.9);
        if (n !== st.g) { st.g = n; try { X.snd.tone(320, 0.06, "sine", 0.008); } catch (e) {} }
      },
      amb: function () { X.snd.amb("hum", 92, 0.012, "f3-4"); },
      quiz: [
        X.Q("في أي كأس نبتت البذور؟", "In which cup did the seeds germinate?",
          "كأس (أ) الدافئة", "Cup (A), the warm one",
          "كأس (ب) في الثلاجة", "Cup (B) in the fridge",
          "في الكأسين معًا", "In both cups", 0,
          "البذور تحتاج درجة حرارة مناسبة (دفء)، وفي البرودة الشديدة لا تنبت البذور.",
          "Seeds need a suitable temperature (warmth); in severe cold they do not germinate."),
        X.Q("ماذا يحدث إذا غاب شرط واحد من شروط الإنبات الثلاثة؟", "What happens if one of the three germination conditions is missing?",
          "لا تنبت البذور", "The seeds do not germinate",
          "تنبت البذور أسرع", "The seeds germinate faster",
          "تنبت البذور لكن ببطء", "The seeds germinate, but slowly", 0,
          "الماء والهواء ودرجة الحرارة المناسبة شروط لازمة للإنبات، وإذا غاب أي شرط منها لا تنبت البذور.",
          "Water, air and a suitable temperature are all necessary for germination; if any one is missing, seeds do not germinate.")
      ]
    });
  })();

  /* ============ f4-1: النمو مع ضوء الشمس وبدونه ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#eef8f6");
      s += '<rect y="150" width="320" height="30" fill="#e0cfa8"/>';
      s += sp("sun", 44, 30, 1.05);
      s += '<g class="g5x-rays">';
      for (var i = 0; i < 5; i++) s += '<line class="g5x-ray" x1="58" y1="46" x2="' + (108 + i * 6) + '" y2="' + (96 + i * 10) + '" stroke="#ffd34d" stroke-width="3" stroke-linecap="round" opacity=".55"/>';
      s += "</g>";
      s += pot(96, 150, 1.5);
      s += plantShape(96, 140, 62, "#2f7a3a", "#2f9e44", "#3aa655", 6, "g5x-good");
      s += '<rect x="196" y="70" width="98" height="80" rx="6" fill="#4a4a52"/>';
      s += '<rect x="196" y="70" width="98" height="10" rx="4" fill="#5c5c66"/>';
      s += '<g opacity=".9"><rect x="198" y="82" width="94" height="66" fill="#3a3a42"/></g>';
      s += pot(244, 150, 1.4);
      s += plantShape(244, 140, 40, "#8a9a4a", "#c8d46a", "#d8e07a", 4, "g5x-bad");
      s += tx(96, 172, ar ? "أصيص (أ) في الضوء" : "pot (A) in sunlight", 9, "#2f7a3a", "middle", "", ar);
      s += tx(244, 172, ar ? "أصيص (ب) في الظلام" : "pot (B) in the dark", 9, "#5c5c66", "middle", "", ar);
      return s;
    }
    X.reg("f4-1", {
      t: ["growth with and without sunlight", "النمو مع ضوء الشمس وبدونه"],
      build: scene,
      caps: function (tab, ar) {
        return [ar ? "أصيص (أ): يوجد ضوء، فالنبات ينمو جيدًا: ساق قوية قادرة على حمل النبات ومقاومة الريح، وأوراق خضراء داكنة قادرة على صنع غذائها." : "Pot (A) has sunlight, so the plant grows well: a strong stem that supports it and withstands the wind, and dark green leaves that can make their own food.",
          ar ? "أصيص (ب): لا يوجد ضوء، فالنبات ينمو ضعيفًا: ساق ضعيفة وأوراق صفراء، لأن ضوء الشمس أول وأهم عامل إضافي يحتاجه نمو النبات." : "Pot (B) has no sunlight, so the plant grows weakly: a weak stem and yellow leaves, because sunlight is the first and most important extra factor for growth."];
      },
      init: function (tab, root, st) { st.g = 0; },
      tick: function (tab, root, sec, st, ar) {
        swayLeaves(root, sec);
        var good = root.querySelector(".g5x-good"), bad = root.querySelector(".g5x-bad");
        if (good) good.setAttribute("transform", "translate(0," + (1.2 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(2) + ")");
        if (bad) bad.setAttribute("transform", "translate(0," + (2.4 * Math.sin(2 * Math.PI * 0.35 * sec + 1)).toFixed(2) + ")");
        var rays = root.querySelectorAll(".g5x-ray"), i;
        for (i = 0; i < rays.length; i++) rays[i].setAttribute("opacity", (0.25 + 0.3 * (0.5 + 0.5 * Math.sin(sec * 1.6 + i * 0.6))).toFixed(2));
      },
      quiz: [
        X.Q("كيف نما النبات في الأصيص الذي حُجب عنه الضوء؟", "How did the plant in the dark pot grow?",
          "نموًا ضعيفًا: ساق ضعيفة وأوراق صفراء", "Weakly: a weak stem and yellow leaves",
          "نموًا قويًا وأوراقًا خضراء داكنة", "Strongly, with dark green leaves",
          "لم ينمُ على الإطلاق", "It did not grow at all", 0,
          "في غياب ضوء الشمس ينمو النبات ضعيفًا: ساق ضعيفة وأوراق صفراء، أما في الضوء فتكون الساق قوية والأوراق خضراء داكنة.",
          "Without sunlight the plant grows weakly with a weak stem and yellow leaves; in sunlight the stem is strong and the leaves dark green."),
        X.Q("ما أهم عامل إضافي يحتاجه نمو النبات وصحته؟", "What is the first and most important extra factor plants need to grow and stay healthy?",
          "ضوء الشمس", "Sunlight",
          "الظلام", "Darkness",
          "الملح", "Salt", 0,
          "ضوء الشمس هو أول وأهم عامل إضافي يحتاجه نمو النبات وصحته.",
          "Sunlight is the first and most important extra factor for a plant's growth and health.")
      ]
    });
  })();

  /* ============ f4-2: النمو مع السماد وبدونه ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#eef8f6");
      s += '<rect y="150" width="320" height="30" fill="#e0cfa8"/>';
      s += sp("sun", 286, 28, 0.85);
      s += pot(92, 150, 1.5);
      s += plantShape(92, 140, 44, "#8a9a4a", "#c8d46a", "#d8e07a", 4, "g5x-weak");
      s += pot(236, 150, 1.6);
      s += plantShape(236, 140, 74, "#2f7a3a", "#2f9e44", "#3aa655", 7, "g5x-strong");
      s += '<g class="g5x-gran">';
      for (var i = 0; i < 8; i++) s += '<circle cx="' + (222 + (i * 7) % 26) + '" cy="' + (146 + (i * 5) % 6) + '" r="2" fill="#7c5cff" opacity=".8"/>';
      s += "</g>";
      s += '<g class="g5x-ruler"><rect x="150" y="70" width="10" height="80" rx="2" fill="#f7f3e6" stroke="#c9b489" stroke-width="1.6"/>';
      for (var k = 0; k < 8; k++) s += '<line x1="150" y1="' + (74 + k * 10) + '" x2="' + (155 + (k % 2) * 5) + '" y2="' + (74 + k * 10) + '" stroke="#8a7a5a" stroke-width="1.4"/>';
      s += "</g>";
      s += tx(92, 172, ar ? "أصيص (أ) بدون سماد" : "pot (A) without fertilizer", 9, "#8a7a2a", "middle", "", ar);
      s += tx(236, 172, ar ? "أصيص (ب) مع سماد" : "pot (B) with fertilizer", 9, "#2f7a3a", "middle", "", ar);
      return s;
    }
    X.reg("f4-2", {
      t: ["growth with and without fertilizer", "النمو مع السماد وبدونه"],
      build: scene,
      caps: function (tab, ar) {
        return [ar ? "أصيص (أ): بدون سماد، ينمو النبات ضعيفًا: حجم صغير، وساق قصيرة ضعيفة، وأوراق صغيرة قليلة وأقل خضرة." : "Pot (A) without fertilizer: the plant grows weakly, with a small size, a short weak stem and small, few, less green leaves.",
          ar ? "أصيص (ب): مع السماد، ينمو النبات جيدًا وبسرعة: حجم أكبر، وساق أطول وأقوى، وأوراق أكبر وأكثر عددًا وأكثر خضرة، لأن السماد يمد النبات بالعناصر الغذائية التي يمتصها مع الماء." : "Pot (B) with fertilizer: the plant grows well and quickly, with a larger size, a longer stronger stem and more, larger, greener leaves, because fertilizer supplies nutrients the plant absorbs with water."];
      },
      init: function (tab, root, st) { st.g = 0; },
      tick: function (tab, root, sec, st, ar) {
        swayLeaves(root, sec);
        var wk = root.querySelector(".g5x-weak"), stg = root.querySelector(".g5x-strong");
        if (wk) wk.setAttribute("transform", "translate(0," + (2 * Math.sin(2 * Math.PI * 0.3 * sec)).toFixed(2) + ") rotate(" + (2.5 * Math.sin(2 * Math.PI * 0.22 * sec)).toFixed(2) + " 92 140)");
        if (stg) stg.setAttribute("transform", "translate(0," + (1.2 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(2) + ")");
        var gran = root.querySelector(".g5x-gran");
        if (gran) gran.setAttribute("opacity", (0.55 + 0.35 * Math.sin(2 * Math.PI * 0.35 * sec)).toFixed(2));
        var n = Math.floor(sec * 0.7);
        if (n !== st.g) { st.g = n; try { X.snd.tone(620, 0.08, "sine", 0.014, 760); } catch (e) {} }
      },
      quiz: [
        X.Q("ما الذي يمد النبات بالعناصر الغذائية في هذه التجربة؟", "In this experiment, what supplies the plant with nutrients?",
          "السماد الذي يمتصه النبات مع الماء", "The fertilizer the plant absorbs with water",
          "الظلام حول الجذور", "Darkness around the roots",
          "الهواء الجاف فقط", "Dry air only", 0,
          "السماد مادة تُضاف إلى التربة وتحتوي على عناصر غذائية مهمة يمتصها النبات مع الماء، فينمو أسرع وأكبر وأقوى.",
          "Fertilizer is a substance added to the soil with important nutrients that the plant absorbs with water, so it grows faster, larger and stronger."),
        X.Q("كيف كانت أوراق النبات في الأصيص الذي به سماد؟", "How were the leaves of the plant in the pot with fertilizer?",
          "أكبر وأكثر عددًا وأكثر خضرة", "Larger, more numerous and greener",
          "أصغر وأقل عددًا وأقل خضرة", "Smaller, fewer and less green",
          "صفراء وساقطة", "Yellow and falling", 0,
          "مع السماد تصبح الأوراق أكبر وتزداد عددًا وتزداد خضرة، وتصبح الساق أطول وأقوى.",
          "With fertilizer the leaves grow larger and more numerous and greener, and the stem becomes longer and stronger.")
      ]
    });
  })();
})();
