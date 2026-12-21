/* خامسة ابتدائي — تجارب: المحميات الطبيعية والطقس والسحب */
(function () {
  var X = window.G5X;
  if (!X) return;
  var esc = X.esc, tx = X.tx, bg = X.bg, sp = X.sp, cl = X.cl, fr = X.fr, FX = X.FX;

  /* ============ f7-3: المحميات الطبيعية ============ */
  (function () {
    function animal(x, y, c, cls) {
      return '<g class="' + cls + '" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + "," + y + ')"><ellipse rx="9" ry="6" fill="' + c + '"/><circle cx="8" cy="-4" r="4.4" fill="' + c + '"/><circle cx="9.5" cy="-5" r="1.2" fill="#251f21"/><path d="M-9 -1 q-6 -1 -7 4" stroke="' + c + '" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>';
    }
    function scene(tab, ar) {
      var s = bg(tab === 0 ? "#fdecec" : "#eef8f6");
      s += '<rect y="132" width="320" height="48" fill="' + (tab === 0 ? "#e0d3c3" : "#dff0d8") + '"/>';
      if (tab === 0) {
        s += animal(90, 120, "#a08a6a", "g5x-a1") + animal(160, 126, "#9a8a6a", "g5x-a2") + animal(230, 118, "#a08a6a", "g5x-a3");
        s += '<g class="g5x-warn"><path d="M160 40 l30 52 h-60z" fill="#f7d34d" stroke="#c9a227" stroke-width="2"/><text x="160" y="80" font-size="20" font-weight="800" text-anchor="middle" fill="#8a5a1a">!</text></g>';
        s += '<text class="g5x-down" x="270" y="60" font-size="22" font-weight="800" fill="#e8554e">↓</text>';
        s += tx(160, 168, ar ? "أخطار تهدد بعض الأنواع وتقلل أعدادها" : "dangers reduce the numbers of some species", 10, "#a01b26", "middle", "", ar);
      } else if (tab === 1) {
        for (var i = 0; i < 9; i++) s += '<line x1="' + (20 + i * 35) + '" y1="104" x2="' + (20 + i * 35) + '" y2="132" stroke="#8a6a3a" stroke-width="3"/><line x1="20" y1="' + (106 + (i % 2) * 6) + '" x2="300" y2="' + (106 + (i % 2) * 6) + '" stroke="#8a6a3a" stroke-width="1.6" opacity=".6"/>';
        s += '<line x1="18" y1="104" x2="302" y2="104" stroke="#8a6a3a" stroke-width="3"/>';
        s += animal(80, 122, "#6b8e3a", "g5x-a1") + animal(150, 126, "#8a6a3a", "g5x-a2") + animal(220, 120, "#5c8a9a", "g5x-a3");
        s += '<g class="g5x-heart2"><path d="M260 50 a7 7 0 0 1 14 0 a7 7 0 0 1 -14 0z" fill="#e8554e"/></g>';
        s += tx(160, 168, ar ? "محمية طبيعية: الحيوانات تتكاثر بأمان" : "a nature reserve: animals reproduce safely", 10, "#0f6b60", "middle", "", ar);
      } else if (tab === 2) {
        s += '<rect x="40" y="40" width="240" height="90" rx="10" fill="#fff" stroke="#cfe9e5" stroke-width="2"/>';
        var bars = [22, 34, 48, 62, 78];
        for (var b = 0; b < bars.length; b++) s += '<rect class="g5x-bar2" data-h="' + bars[b] + '" x="' + (60 + b * 42) + '" y="' + (124 - bars[b]) + '" width="26" height="' + bars[b] + '" rx="4" fill="#19b5a5" opacity=".8"/>';
        s += '<line x1="52" y1="126" x2="268" y2="126" stroke="#8a7a6a" stroke-width="2"/>';
        s += '<text class="g5x-count" x="160" y="60" font-size="20" font-weight="800" text-anchor="middle" fill="#0f6b60">0</text>';
        s += tx(160, 168, ar ? "في المحمية تتكاثر الحيوانات فتزداد أعدادها" : "in a reserve animals reproduce, so their numbers increase", 10, "#0f6b60", "middle", "", ar);
      } else {
        s += '<rect x="26" y="42" width="126" height="76" rx="10" fill="#fff8e6" stroke="#e0c98a" stroke-width="2"/>';
        s += '<path d="M46 106 l20 -26 l18 16 l14 -20 l22 30z" fill="#e8d3a8"/>';
        s += tx(89, 36, ar ? "الصحراء البيضاء" : "White Desert", 10, "#8a6a3a", "middle", "", ar);
        s += '<rect x="168" y="42" width="126" height="76" rx="10" fill="#e6f4fb" stroke="#8fb6c9" stroke-width="2"/>';
        s += '<path d="M180 112 q20 -18 40 -4 q18 12 34 -2 q16 -12 26 4z" fill="#7fc4de" opacity=".7"/>';
        s += '<path d="M196 96 q10 -14 22 -2" stroke="#3a8a44" stroke-width="3" fill="none"/>';
        s += tx(231, 36, ar ? "رأس محمد" : "Ras Mohammed", 10, "#3a6a90", "middle", "", ar);
        s += tx(160, 168, ar ? "من محميات مصر الطبيعية" : "nature reserves in Egypt", 10, "#0f6b60", "middle", "", ar);
      }
      return s;
    }
    X.reg("f7-3", {
      t: ["nature reserves", "المحميات الطبيعية"],
      tabs: [["Dangers", "الأخطار"], ["Nature reserve", "محمية طبيعية"], ["Numbers increase", "زيادة الأعداد"], ["In Egypt", "في مصر"]],
      build: scene,
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "التكاثر يساعد الكائنات الحية على البقاء على الأرض، لكن هناك أخطار كثيرة قد تؤثر في حياة بعض الأنواع وتجعلها تختفي، لذلك تنشئ الدول محميات طبيعية." : "Reproduction helps living things stay on Earth, but many dangers can affect some species and make them disappear, so countries set up nature reserves."];
        if (tab === 1) return [ar ? "المحميات الطبيعية هي مناطق طبيعية تنشئها الدول لحماية الحيوانات، فتحافظ على أنواعها." : "Nature reserves are natural areas countries set up to protect animals, preserving their species."];
        if (tab === 2) return [ar ? "داخل المحمية تتكاثر الحيوانات بأمان، فتزداد أعدادها، وتمنع المحميات تناقص أعداد الحيوانات المهمة على الأرض." : "Inside a reserve animals reproduce safely, so their numbers increase, and reserves prevent the decrease of important animals on Earth."];
        return [ar ? "من أمثلة المحميات الطبيعية في مصر: محمية الصحراء البيضاء، ومحمية رأس محمد." : "Examples of nature reserves in Egypt are the White Desert National Park and Ras Mohammed National Park."];
      },
      init: function (tab, root, st) { st.t0 = -1; st.cnt = 0; },
      tick: function (tab, root, sec, st, ar) {
        var an = root.querySelectorAll('[class^="g5x-a"]'), i;
        for (i = 0; i < an.length; i++) {
          var bx = +an[i].getAttribute("data-x"), by = +an[i].getAttribute("data-y");
          an[i].setAttribute("transform", "translate(" + (bx + 14 * Math.sin(2 * Math.PI * 0.22 * sec + i * 2)).toFixed(1) + "," + (by - 1.4 * Math.abs(Math.sin(2 * Math.PI * 0.6 * sec + i))).toFixed(1) + ")");
        }
        var warn = root.querySelector(".g5x-warn");
        if (warn) warn.setAttribute("transform", "translate(0," + (1.6 * Math.sin(2 * Math.PI * 0.6 * sec)).toFixed(2) + ")");
        var dn = root.querySelector(".g5x-down");
        if (dn) dn.setAttribute("opacity", (0.35 + 0.55 * Math.abs(Math.sin(sec * 1.4))).toFixed(2));
        var ht = root.querySelector(".g5x-heart2");
        if (ht) X.pulse(ht, 267, 52, 1 + 0.18 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * 1.1 * sec)), 6));
        var bars = root.querySelectorAll(".g5x-bar2"), j;
        for (j = 0; j < bars.length; j++) {
          var h = +bars[j].getAttribute("data-h");
          var grow = cl((sec - j * 0.35) / 0.6, 0, 1);
          bars[j].setAttribute("height", (h * grow).toFixed(1));
          bars[j].setAttribute("y", (124 - h * grow).toFixed(1));
        }
        var cn = root.querySelector(".g5x-count");
        if (cn) {
          var total = Math.round(70 * cl(sec / 2.4, 0, 1));
          if (total !== st.cnt) { st.cnt = total; cn.textContent = String(total); }
        }
      },
      quiz: [
        X.Q("ما المحمية الطبيعية؟", "What is a nature reserve?",
          "مناطق طبيعية تنشئها الدول لحماية الحيوانات والحفاظ على أنواعها", "Natural areas countries set up to protect animals and preserve their species",
          "حدائق للترفيه فقط", "Parks for entertainment only",
          "أماكن لبناء المصانع", "Places for building factories", 0,
          "المحميات الطبيعية مناطق طبيعية تنشئها الدول لحماية الحيوانات، فتحافظ على أنواعها وتمنع تناقص أعدادها.",
          "Nature reserves are natural areas set up by countries to protect animals, preserving their species and preventing their numbers from falling."),
        X.Q("أي مما يلي من محميات مصر الطبيعية؟", "Which of these are nature reserves in Egypt?",
          "الصحراء البيضاء ورأس محمد", "The White Desert and Ras Mohammed",
          "الأهرامات والمتحف", "The pyramids and the museum",
          "المدارس والجامعات", "Schools and universities", 0,
          "من أمثلة المحميات الطبيعية في مصر: محمية الصحراء البيضاء ومحمية رأس محمد.",
          "Examples of nature reserves in Egypt are the White Desert National Park and Ras Mohammed National Park.")
      ]
    });
  })();

  /* ============ f8-1: غطاء السحب والطقس ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#e9f6ff");
      s += '<rect y="150" width="320" height="30" fill="#cfe8b0"/>';
      s += '<g class="g5x-sun2">' + sp("sun", 268, 34, 1) + "</g>";
      s += '<g class="g5x-house"><rect x="40" y="118" width="30" height="32" fill="#f0d6b0" stroke="#b99a6a" stroke-width="2"/><path d="M36 118 l19 -14 l19 14z" fill="#c96a4a"/></g>';
      for (var i = 0; i < 8; i++) {
        var bx = 16 + (i % 4) * 74, by = 16 + Math.floor(i / 4) * 62;
        s += '<rect class="g5x-blk" data-i="' + i + '" x="' + bx + '" y="' + by + '" width="66" height="54" rx="8" fill="none" stroke="#9fd0e8" stroke-width="2" stroke-dasharray="5 4"/>';
        var on = !!(X.SET && X.SET[i]);
        s += '<g class="g5x-cl' + i + '" opacity="' + (on ? 1 : 0) + '">' + sp("cloud", bx + 33, by + 30, 1.35, "g5x-cw") + "</g>";
        s += '<text x="' + (bx + 8) + '" y="' + (by + 50) + '" font-size="10" font-weight="700" fill="#7fb0c8">' + (i + 1) + "</text>";
      }
      s += tx(160, 176, ar ? "اضغط رقم المربع لتغطيته بالسحب" : "tap a block number to cover it with clouds", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f8-1", {
      t: ["cloud cover and weather", "غطاء السحب والطقس"],
      build: scene,
      tools: function (tab, ar) {
        var out = "", i;
        for (i = 0; i < 8; i++) out += X.tool("b" + i, String(i + 1), false);
        out += X.tool("all", ar ? "تغطية الكل" : "Cover all", true);
        out += X.tool("clear", ar ? "مسح" : "Clear", false);
        return out;
      },
      caps: function (tab, ar) {
        var n = X.COV || 0;
        var line = n <= 6 ? (ar ? "غطاء السحب من 0 إلى 6 مربعات: الطقس مشمس أو صافٍ، لأن الشمس ما زالت ظاهرة وأشعتها تصل إلينا رغم وجود بعض السحب." : "Cloud cover of 0 to 6 blocks: the weather is sunny or clear, because the Sun is still visible and its rays reach us despite some clouds.")
          : (ar ? "غطاء السحب من 7 إلى 8 مربعات: الطقس غائم، لأن السحب تغطي جزءًا كبيرًا من السماء." : "Cloud cover of 7 to 8 blocks: the weather is cloudy, because clouds cover a large part of the sky.");
        return [(ar ? "غطاء السحب الآن: " : "cloud cover now: ") + n + (ar ? " من 8" : " of 8"), line];
      },
      init: function (tab, root, st) { st.k = 0; },
      tick: function (tab, root, sec, st, ar) {
        var sun = root.querySelector(".g5x-sun2");
        if (sun) sun.setAttribute("transform", "translate(" + (2 * Math.sin(sec)).toFixed(2) + "," + (2 * Math.cos(sec)).toFixed(2) + ")");
        var cw = root.querySelectorAll(".g5x-cw"), i;
        for (i = 0; i < cw.length; i++) {
          var bx = +cw[i].getAttribute("data-x"), by = +cw[i].getAttribute("data-y");
          cw[i].setAttribute("transform", "translate(" + (bx + 5 * Math.sin(2 * Math.PI * 0.25 * sec + i)).toFixed(1) + "," + (by + 1.6 * Math.sin(2 * Math.PI * 0.5 * sec + i)).toFixed(1) + ")");
        }
      },
      act: function (tab, root, act, btn, st, ar) {
        X.COV = X.COV || 0;
        var i;
        if (act === "all") { X.COV = 8; X.SET = [1, 1, 1, 1, 1, 1, 1, 1]; }
        else if (act === "clear") { X.COV = 0; X.SET = [0, 0, 0, 0, 0, 0, 0, 0]; }
        else if (act.charAt(0) === "b") {
          X.SET = X.SET || [];
          i = +act.slice(1);
          X.SET[i] = X.SET[i] ? 0 : 1;
          X.COV = X.SET.reduce(function (a, b) { return a + (b ? 1 : 0); }, 0);
        }
        for (i = 0; i < 8; i++) {
          var g = root.querySelector(".g5x-cl" + i);
          if (g) {
            g.setAttribute("opacity", X.SET && X.SET[i] ? "1" : "0");
            var c = g.querySelector("path");
            if (c) c.setAttribute("fill", X.COV >= 7 ? "#8d9aa6" : "#fff");
          }
        }
        var sim = root.parentNode.parentNode;
        var res = sim ? sim.querySelector(".result") : null;
        if (res) {
          var caps = this.caps(tab, ar);
          res.innerHTML = caps.map(function (s2) { return "<p>" + esc(s2) + "</p>"; }).join("");
        }
        try { FX.tap(); } catch (e) {}
      },
      quiz: [
        X.Q("عندما يكون غطاء السحب من 0 إلى 6 مربعات، يكون الطقس ...", "When cloud cover is 0 to 6 blocks, the weather is ...",
          "مشمسًا أو صافيًا", "sunny or clear",
          "غائمًا تمامًا", "completely cloudy",
          "ممطرًا دائمًا", "always rainy", 0,
          "من 0 إلى 6 مربعات يكون الطقس مشمسًا أو صافيًا، لأن الشمس ما زالت ظاهرة وأشعتها تصل إلينا رغم بعض السحب.",
          "With 0 to 6 blocks the weather is sunny or clear, because the Sun is still visible and its rays reach us despite some clouds."),
        X.Q("لماذا تظهر السحب داكنة في يوم مطير؟", "Why do clouds look dark on a rainy day?",
          "لأنها تمتلئ بكمية كبيرة من قطرات الماء فيمر ضوء أقل", "Because they fill with a lot of water droplets, so less sunlight passes through",
          "لأنها ترتفع عاليًا في السماء", "Because they rise high in the sky",
          "لأن الرياح تدفعها بسرعة", "Because the wind pushes them fast", 0,
          "في اليوم المطير تمتلئ السحب بكمية كبيرة من قطرات الماء فتصبح أكثر كثافة، فيمر منها ضوء أقل وتظهر داكنة.",
          "On a rainy day the clouds fill with many water droplets and become denser, so less sunlight passes through and they look dark.")
      ]
    });
  })();

  /* ============ f8-2: تابع السحب ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#e9f6ff");
      s += '<rect y="140" width="320" height="40" fill="#cfe8b0"/>';
      s += '<g class="g5x-tree">' + sp("tree", 140, 148, 1.5) + "</g>";
      s += '<g class="g5x-cloud"><path d="M-22 6 q-9 0 -9 -8 q0 -8 9 -8 q2 -11 13 -11 q10 0 12 9 q10 1 10 10 q0 8 -10 8z" fill="#fff" stroke="#cfe6f2" stroke-width="2"/></g>';
      s += '<g class="g5x-compass"><circle cx="270" cy="60" r="20" fill="#fff" stroke="#6b7c88" stroke-width="2.4"/>';
      s += '<g class="g5x-needle"><path d="M270 44 L275 60 L270 76 L265 60Z" fill="#e8554e"/></g>';
      s += '<text x="270" y="40" font-size="9" font-weight="700" text-anchor="middle" fill="#6b7c88">N</text>';
      s += '<text x="294" y="63" font-size="9" font-weight="700" text-anchor="middle" fill="#6b7c88">E</text>';
      s += "</g>";
      s += '<g class="g5x-arrow2"><path d="M60 108 h60 m-8 -6 l8 6 l-8 6" fill="none" stroke="#19b5a5" stroke-width="3" stroke-linecap="round"/></g>';
      s += tx(90, 96, ar ? "اتجاه الرياح" : "wind direction", 9, "#0f6b60", "middle", "", ar);
      s += tx(160, 22, ar ? (tab === 0 ? "الآن: السحابة غرب الشجرة" : tab === 1 ? "بعد 15 دقيقة: السحابة شرق الشجرة" : "الاستنتاج: السحابة تحركت شرقًا") : (tab === 0 ? "now: the cloud is west of the tree" : tab === 1 ? "after 15 minutes: the cloud is east of the tree" : "conclusion: the cloud moved east"), 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f8-2", {
      t: ["follow the clouds", "تابع السحب"],
      tabs: [["Now", "الآن"], ["After 15 minutes", "بعد 15 دقيقة"], ["Conclusion", "الاستنتاج"]],
      build: scene,
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "نختار نقطة ثابتة (الشجرة)، ونستخدم البوصلة لمعرفة الاتجاهات، ثم نختار سحابة واضحة ونسجل موضعها بالنسبة للشجرة." : "We choose a fixed reference point (the tree), use the compass to find the directions, then pick a distinct cloud and record its position relative to the tree."];
        if (tab === 1) return [ar ? "بعد 15 دقيقة: تغيّر موضع السحابة بالنسبة للشجرة، فأصبحت شرق الشجرة." : "After 15 minutes the cloud's position relative to the tree has changed: it is now east of the tree."];
        return [ar ? "الاستنتاج: السحابة تحركت شرقًا، لأن الرياح في مصر تهب عادة من الغرب إلى الشرق." : "Conclusion: the cloud moved east, because winds in Egypt usually blow from west to east."];
      },
      init: function (tab, root, st) {},
      tick: function (tab, root, sec, st, ar) {
        var c = root.querySelector(".g5x-cloud");
        if (c) {
          var t2 = 0.5 - 0.5 * Math.cos(2 * Math.PI * 0.12 * sec);
          var x = 70 + 150 * (tab === 0 ? 0 : tab === 1 ? 1 : t2);
          c.setAttribute("transform", "translate(" + x.toFixed(1) + "," + (54 + 4 * Math.sin(2 * Math.PI * 0.3 * sec)).toFixed(1) + ")");
        }
        var nd = root.querySelector(".g5x-needle");
        if (nd) nd.setAttribute("transform", "rotate(" + (6 * Math.sin(2 * Math.PI * 0.4 * sec)).toFixed(1) + " 270 60)");
        var ar2 = root.querySelector(".g5x-arrow2");
        if (ar2) ar2.setAttribute("opacity", (0.5 + 0.4 * Math.abs(Math.sin(sec * 1.1))).toFixed(2));
        var tr = root.querySelector(".g5x-tree");
        if (tr) tr.setAttribute("transform", "translate(140,148) scale(1.5) rotate(" + (1.5 * Math.sin(sec * 1.6)).toFixed(2) + ")");
      },
      quiz: [
        X.Q("في مصر، من أين تهب الرياح عادة؟", "In Egypt, which way do winds usually blow?",
          "من الغرب إلى الشرق", "From west to east",
          "من الشرق إلى الغرب", "From east to west",
          "من الشمال إلى الجنوب", "From north to south", 0,
          "في مصر تهب الرياح عادة من الغرب إلى الشرق، ولهذا تتحرك السحب في هذا الاتجاه.",
          "Winds in Egypt usually blow from west to east, which is why clouds move in that direction."),
        X.Q("إلى أين تحركت السحابة بعد 15 دقيقة؟", "Where did the cloud move after 15 minutes?",
          "إلى الشرق", "To the east",
          "إلى الغرب", "To the west",
          "لم تتحرك", "It did not move", 0,
          "تغيّر موضع السحابة بالنسبة للشجرة بعد 15 دقيقة، فأصبحت شرق الشجرة، أي أنها تحركت من الغرب إلى الشرق.",
          "After 15 minutes the cloud's position changed relative to the tree: it moved east, from west to east.")
      ]
    });
  })();

  /* ============ f8-3: توقع الطقس ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#e9f6ff");
      if (tab === 0) {
        s += '<circle cx="160" cy="150" r="66" fill="#7fc4de"/><path d="M96 132 q30 -14 64 -2 q34 12 64 -2 v56 h-128z" fill="#5aa9c9"/>';
        s += '<g class="g5x-sat"><rect x="146" y="24" width="28" height="16" rx="3" fill="#cfe0e8" stroke="#6b7c88" stroke-width="1.6"/><rect x="120" y="27" width="24" height="10" rx="2" fill="#8fa6b4"/><rect x="176" y="27" width="24" height="10" rx="2" fill="#8fa6b4"/><circle cx="160" cy="32" r="4" fill="#f08a24"/></g>';
        for (var i = 0; i < 5; i++) s += '<g class="g5x-c' + i + '"><ellipse cx="' + (120 + i * 22) + '" cy="' + (70 + (i % 2) * 18) + '" rx="14" ry="7" fill="#fff" opacity=".9"/></g>';
        s += tx(160, 172, ar ? "المناطق البيضاء في صور القمر الصناعي تمثل السحب" : "white areas in satellite images are clouds", 9, "#0f6b60", "middle", "", ar);
      } else if (tab === 3) {
        s += '<rect x="30" y="40" width="260" height="100" rx="10" fill="#0f2a33"/>';
        s += '<circle cx="160" cy="90" r="46" fill="none" stroke="#19b5a5" stroke-width="2" opacity=".7"/>';
        s += '<circle cx="160" cy="90" r="30" fill="none" stroke="#19b5a5" stroke-width="2" opacity=".5"/>';
        s += '<g class="g5x-sweep"><path d="M160 90 L206 90" stroke="#19b5a5" stroke-width="2.4" stroke-linecap="round"/></g>';
        for (var k = 0; k < 5; k++) s += '<circle class="g5x-blip" data-i="' + k + '" cx="' + (130 + k * 16) + '" cy="' + (72 + (k * 13) % 40) + '" r="3" fill="#7cf2c8"/>';
        s += tx(160, 172, ar ? "الرادار يرصد السحب واتجاه حركتها" : "radar tracks clouds and their direction", 9, "#0f6b60", "middle", "", ar);
      } else {
        s += '<rect y="130" width="320" height="50" fill="#cfe8b0"/>';
        s += '<rect x="40" y="50" width="120" height="70" rx="8" fill="#dbeafe" stroke="#8fb6c9" stroke-width="2"/>';
        s += '<g class="g5x-wc">' + sp("cloud", 100, 78, 1.2) + sp("cloud", 118, 96, 1) + "</g>";
        s += tx(100, 140, ar ? "غرب: سحب متجمعة" : "west: gathered clouds", 9, "#3a6a90", "middle", "", ar);
        s += '<rect x="180" y="50" width="110" height="70" rx="8" fill="#fff8e6" stroke="#e0c98a" stroke-width="2"/>';
        s += '<g class="g5x-wc2">' + sp("cloud", 236, 78, 1.1) + "</g>";
        s += tx(236, 140, ar ? "مدينتنا: توقع غائم" : "our city: forecast cloudy", 9, "#8a6a3a", "middle", "", ar);
        s += '<g class="g5x-move"><path d="M150 84 h26 m-7 -5 l7 5 l-7 5" fill="none" stroke="#19b5a5" stroke-width="3" stroke-linecap="round"/></g>';
        s += tx(160, 22, ar ? (tab === 1 ? "سحب في الغرب: نتوقع تغير الطقس" : "لا سحب في الغرب: نتوقع استمرار الصحو") : (tab === 1 ? "clouds in the west: expect a change" : "no clouds in the west: expect clear weather to continue"), 10, "#0f8c80", "middle", "", ar);
      }
      return s;
    }
    X.reg("f8-3", {
      t: ["predict the weather", "توقّع الطقس"],
      tabs: [["Satellite", "القمر الصناعي"], ["Clouds in the west", "سحب في الغرب"], ["No clouds in the west", "لا سحب في الغرب"], ["Radar", "الرادار"]],
      build: scene,
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "أقمار الطقس الصناعية تعمل مثل كاميرات ضخمة تطفو في الفضاء، والمناطق البيضاء في صورها تمثل السحب." : "Weather satellites work like giant cameras floating in space, and the white areas in their images are clouds.",
          ar ? "القمر الصناعي Meteosat يراقب طقس أوروبا وأفريقيا ويجمع بيانات عن الهواء والمحيط من ارتفاع نحو 35,800 كم فوق خط الاستواء." : "The Meteosat satellite watches the weather of Europe and Africa and collects data about the air and ocean from about 35,800 km above the equator."];
        if (tab === 1) return [ar ? "إذا اقتربت السحب الموجودة في الغرب، نتوقع أن يتغير الطقس، لأن الرياح تدفع السحب من الغرب إلى الشرق نحو مدينتنا." : "If the clouds in the west come closer, we expect the weather to change, because the wind pushes clouds from west to east toward our city."];
        if (tab === 2) return [ar ? "إذا لم توجد سحب في الغرب، نتوقع أن يستمر الطقس الصحو لفترة." : "If there are no clouds in the west, we expect sunny weather to continue for a while."];
        return [ar ? "الرادار يرصد السحب واتجاه حركتها، فيساعد على توقع وصول السحب إلينا ووصول المطر." : "Radar tracks clouds and the direction they move, which helps predict when clouds and rain will reach us."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var sat = root.querySelector(".g5x-sat");
        if (sat) sat.setAttribute("transform", "translate(" + (6 * Math.sin(2 * Math.PI * 0.25 * sec)).toFixed(1) + "," + (2 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(1) + ")");
        var i;
        for (i = 0; i < 5; i++) {
          var c = root.querySelector(".g5x-c" + i);
          if (c) {
            var bx = 120 + i * 22, by = 70 + (i % 2) * 18;
            c.setAttribute("transform", "translate(" + (bx + 8 * Math.sin(2 * Math.PI * 0.3 * sec + i)).toFixed(1) + "," + (by + 3 * Math.sin(2 * Math.PI * 0.5 * sec + i)).toFixed(1) + ") translate(" + (-bx) + "," + (-by) + ")");
          }
        }
        var sweep = root.querySelector(".g5x-sweep");
        if (sweep) sweep.setAttribute("transform", "rotate(" + (sec * 120 % 360).toFixed(1) + " 160 90)");
        var blips = root.querySelectorAll(".g5x-blip"), j;
        for (j = 0; j < blips.length; j++) blips[j].setAttribute("opacity", (0.25 + 0.6 * Math.abs(Math.sin(sec * 1.6 + j))).toFixed(2));
        var wc = root.querySelector(".g5x-wc");
        if (wc) wc.setAttribute("transform", "translate(" + (6 * Math.sin(2 * Math.PI * 0.3 * sec)).toFixed(1) + ",0)");
        var mv = root.querySelector(".g5x-move");
        if (mv) mv.setAttribute("opacity", (0.4 + 0.5 * Math.abs(Math.sin(sec * 1.2))).toFixed(2));
        var n = Math.floor(sec * 0.6);
        if (n !== st.last) { st.last = n; try { X.snd.tone(1200, 0.04, "sine", 0.008); } catch (e) {} }
      },
      quiz: [
        X.Q("إذا كانت السحب متجمعة في الغرب، فماذا نتوقع؟", "If clouds are gathered in the west, what do we expect?",
          "أن تتغير حالة الطقس بعد اقترابها", "That the weather will change as they come closer",
          "أن يستمر الطقس الصحو طويلًا", "That clear weather will last a long time",
          "أن تختفي السحب في الحال", "That the clouds will vanish at once", 0,
          "إذا اقتربت السحب من الغرب نتوقع تغير الطقس، لأن الرياح تدفع السحب من الغرب إلى الشرق نحو مدينتنا.",
          "If clouds in the west come closer we expect the weather to change, because the wind drives clouds from west to east toward our city."),
        X.Q("ماذا تمثل المناطق البيضاء في صور القمر الصناعي؟", "What do the white areas in satellite images represent?",
          "السحب", "Clouds",
          "الجبال", "Mountains",
          "المدن", "Cities", 0,
          "أقمار الطقس الصناعية تعمل مثل كاميرات ضخمة في الفضاء، والمناطق البيضاء في صورها تمثل السحب.",
          "Weather satellites work like giant cameras in space, and the white areas in their images represent clouds.")
      ]
    });
  })();
})();
