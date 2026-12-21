/* خامسة ابتدائي — تجارب: الزهرة والميكروسكوب والتلقيح ونمو الإنسان */
(function () {
  var X = window.G5X;
  if (!X) return;
  var esc = X.esc, tx = X.tx, bg = X.bg, sp = X.sp, cl = X.cl, fr = X.fr, FX = X.FX;

  /* ============ f5-1: زهرة اللوف ============ */
  (function () {
    function petals(cx, cy, r, ar) {
      var s = "";
      for (var i = 0; i < 5; i++) {
        var a = -90 + i * 72;
        s += '<ellipse class="g5x-pet" data-a="' + a + '" cx="' + cx + '" cy="' + cy + '" rx="13" ry="24" fill="#ffd34d" stroke="#f0a91a" stroke-width="1.6" transform="rotate(' + a + " " + cx + " " + cy + ') translate(0,-18)" opacity=".95"/>';
      }
      return s;
    }
    function flower(female, ar) {
      var s = bg("#eef8f6");
      s += '<rect y="150" width="320" height="30" fill="#dff0d8"/>';
      s += '<path d="M160 150 V96" stroke="#3a8a44" stroke-width="5" stroke-linecap="round"/>';
      s += '<ellipse cx="132" cy="120" rx="16" ry="8" fill="#4cc06a" transform="rotate(-25 132 120)"/>';
      s += '<ellipse cx="188" cy="128" rx="16" ry="8" fill="#3aa655" transform="rotate(25 188 128)"/>';
      s += '<g class="g5x-flower">';
      s += petals(160, 96, 0, ar);
      s += '<circle cx="160" cy="96" r="14" fill="#f7e08a" stroke="#e0b020" stroke-width="1.6"/>';
      if (!female) {
        for (var i = 0; i < 6; i++) s += '<line class="g5x-stam" x1="160" y1="96" x2="' + (160 + 9 * Math.cos(i)) + '" y2="' + (96 + 9 * Math.sin(i)) + '" stroke="#e8b020" stroke-width="2"/>';
        for (var j = 0; j < 7; j++) s += '<circle class="g5x-pol" data-x="' + (150 + (j * 7) % 22) + '" data-y="' + (88 + (j * 5) % 18) + '" cx="' + (150 + (j * 7) % 22) + '" cy="' + (88 + (j * 5) % 18) + '" r="2" fill="#e8c020"/>';
        s += '<ellipse cx="160" cy="150" rx="7" ry="5" fill="#4caf50" opacity=".8"/>';
        s += tx(160, 168, ar ? "قاعدة الزهرة عادية بدون انتفاخ" : "the base is normal, with no swelling", 9, "#0f6b60", "middle", "", ar);
      } else {
        s += '<path class="g5x-sw" d="M160 112 q-16 8 0 34 q16 -26 0 -34z" fill="#4caf50" stroke="#2f7a3a" stroke-width="1.6"/>';
        s += '<line x1="160" y1="96" x2="160" y2="112" stroke="#2f7a3a" stroke-width="2.4"/>';
        s += tx(160, 168, ar ? "قاعدة الزهرة بها انتفاخ صغير يشبه الثمرة" : "the base has a small swelling like a fruit", 9, "#0f6b60", "middle", "", ar);
      }
      s += "</g>";
      s += tx(160, 22, ar ? (female ? "الزهرة المؤنثة" : "الزهرة المذكرة") : (female ? "the female flower" : "the male flower"), 11, "#0f8c80", "middle", "", ar);
      s += tx(36, 96, ar ? "بتلات" : "petals", 9, "#b8791a", "middle", "", ar);
      s += tx(36, 112, ar ? "سبلات" : "sepals", 9, "#2f7a3a", "middle", "", ar);
      return s;
    }
    function pollenScene(ar) {
      var s = bg("#eef8f6");
      s += '<rect y="150" width="320" height="30" fill="#dff0d8"/>';
      s += '<path d="M84 150 V110" stroke="#3a8a44" stroke-width="4"/><circle cx="84" cy="98" r="12" fill="#f7e08a" stroke="#e0b020" stroke-width="1.4"/>';
      s += '<path d="M236 150 V104" stroke="#3a8a44" stroke-width="4"/><circle cx="236" cy="92" r="12" fill="#f7e08a" stroke="#e0b020" stroke-width="1.4"/><path class="g5x-sw" d="M236 104 q-14 8 0 32 q14 -24 0 -32z" fill="#4caf50" stroke="#2f7a3a" stroke-width="1.4"/>';
      s += '<g class="g5x-bee">' + sp("bee", 150, 70, 1.5) + "</g>";
      for (var i = 0; i < 8; i++) s += '<circle class="g5x-grain" data-x="' + (100 + i * 14) + '" data-y="' + (60 + (i * 13) % 30) + '" cx="' + (100 + i * 14) + '" cy="' + (60 + (i * 13) % 30) + '" r="2.2" fill="#e8c020"/>';
      s += tx(84, 170, ar ? "زهرة مذكرة: حبوب لقاح" : "male flower: pollen", 9, "#b8791a", "middle", "", ar);
      s += tx(236, 170, ar ? "زهرة مؤنثة: يصلها اللقاح" : "female flower: pollen arrives", 9, "#0f6b60", "middle", "", ar);
      s += tx(160, 22, ar ? "حبوب اللقاح تنتقل من المذكرة إلى المؤنثة" : "pollen travels from male to female", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f5-1", {
      t: ["the luffa flower", "زهرة اللوف"],
      tabs: [["Male flower", "الزهرة المذكرة"], ["Female flower", "الزهرة المؤنثة"], ["Pollen grains", "حبوب اللقاح"]],
      build: function (tab, ar) { return tab === 2 ? pollenScene(ar) : flower(tab === 1, ar); },
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "الزهرة المذكرة: وسط الزهرة يحتوي على الأسدية التي تنتج حبوب اللقاح (مسحوق أصفر)، وقاعدة الزهرة عادية بدون انتفاخ." : "The male flower: its centre holds the stamens that produce pollen grains (a yellow powder), and the base is normal with no swelling.",
          ar ? "السبلات هي الجزء الأخضر الخارجي وتحمي الزهرة قبل تفتحها، والبتلات هي الجزء الملون الذي يجذب الحشرات." : "Sepals are the outer green part that protect the flower before it opens, and petals are the coloured part that attracts insects."];
        if (tab === 1) return [ar ? "الزهرة المؤنثة: وسط الزهرة يحتوي على المدقة التي تستقبل حبوب اللقاح، وقاعدة الزهرة بها انتفاخ صغير يكبر ليصبح ثمرة." : "The female flower: its centre holds the pistil that receives pollen, and its base has a small swelling that grows into a fruit.",
          ar ? "ترتيب أجزاء الزهرة من الخارج إلى الداخل: السبلات، ثم البتلات، ثم الأسدية في الزهرة المذكرة أو المدقة في الزهرة المؤنثة." : "Order from outside in: sepals, then petals, then stamens in the male flower or the pistil in the female flower."];
        return [ar ? "حبوب اللقاح حبيبات صغيرة توجد في أسدية الزهرة المذكرة، وتنتقل إلى الزهرة المؤنثة لتساعدها على تكوين الثمرة." : "Pollen grains are small grains in the stamens of the male flower that travel to the female flower to help it form the fruit.",
          ar ? "في نبات اللوف تظهر حبوب اللقاح في صورة مسحوق أصفر." : "In the luffa plant the pollen appears as a yellow powder."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var pets = root.querySelectorAll(".g5x-pet"), i;
        for (i = 0; i < pets.length; i++) {
          var a = +pets[i].getAttribute("data-a"), open = 1 + 0.06 * Math.sin(2 * Math.PI * 0.4 * sec + i * 0.7);
          pets[i].setAttribute("transform", "rotate(" + a + " 160 96) translate(0," + (-18 * open).toFixed(2) + ")");
        }
        var fl = root.querySelector(".g5x-flower");
        if (fl) fl.setAttribute("transform", "translate(0," + (1.4 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(2) + ")");
        var pol = root.querySelectorAll(".g5x-pol"), j;
        for (j = 0; j < pol.length; j++) {
          var bx = +pol[j].getAttribute("data-x"), by = +pol[j].getAttribute("data-y");
          pol[j].setAttribute("cx", (bx + 2.2 * Math.sin(2 * Math.PI * 0.5 * sec + j)).toFixed(2));
          pol[j].setAttribute("cy", (by - ((sec * 6 + j * 3) % 16)).toFixed(2));
          pol[j].setAttribute("opacity", (0.35 + 0.6 * Math.abs(Math.sin(sec + j))).toFixed(2));
        }
        if (tab === 2) {
          var bee = root.querySelector(".g5x-bee");
          if (bee) {
            var t2 = (sec % 6) / 6;
            var bx2 = 96 + 140 * t2, by2 = 84 - 26 * Math.sin(Math.PI * t2);
            bee.setAttribute("transform", "translate(" + bx2.toFixed(1) + "," + by2.toFixed(1) + ") rotate(" + (18 * Math.cos(Math.PI * t2)).toFixed(1) + ")");
          }
          var gr = root.querySelectorAll(".g5x-grain"), k;
          for (k = 0; k < gr.length; k++) {
            var gx = +gr[k].getAttribute("data-x");
            gr[k].setAttribute("cy", (66 + 10 * Math.sin(2 * Math.PI * 0.6 * sec + k)).toFixed(2));
            gr[k].setAttribute("opacity", (0.4 + 0.5 * Math.abs(Math.sin(sec * 1.3 + k))).toFixed(2));
          }
          var sw = root.querySelector(".g5x-sw");
          if (sw) X.pulse(sw, 236, 104, 1 + 0.05 * Math.sin(2 * Math.PI * 0.7 * sec));
          var n = Math.floor(sec * 1.2);
          if (n !== st.last) { st.last = n; try { X.snd.buzz(160); } catch (e) {} }
        }
      },
      amb: function (tab) { if (tab === 2) X.snd.amb("noise", 1300, 0.008, "f5-1"); },
      quiz: [
        X.Q("ماذا يوجد في قاعدة الزهرة المؤنثة؟", "What is there at the base of the female flower?",
          "انتفاخ صغير يكبر ليصبح ثمرة", "A small swelling that grows into a fruit",
          "لا يوجد أي انتفاخ", "No swelling at all",
          "حبوب لقاح", "Pollen grains", 0,
          "قاعدة الزهرة المؤنثة بها انتفاخ صغير، وبعد وصول حبوب اللقاح يكبر هذا الانتفاخ تدريجيًا ليصبح ثمرة بها بذور.",
          "The female flower's base has a small swelling; after pollen reaches it, the swelling grows into a fruit with seeds."),
        X.Q("ماذا ينتج وسط الزهرة المذكرة؟", "What does the centre of the male flower produce?",
          "حبوب اللقاح", "Pollen grains",
          "الثمار", "Fruits",
          "البذور", "Seeds", 0,
          "وسط الزهرة المذكرة يحتوي على الأسدية التي تنتج حبوب اللقاح، وتظهر في نبات اللوف في صورة مسحوق أصفر.",
          "The centre of the male flower holds the stamens that produce pollen, which appears as a yellow powder in luffa.")
      ]
    });
  })();

  /* ============ f5-2: الميكروسكوب ============ */
  (function () {
    function scope(zoom, ar) {
      var s = bg("#eef8f6");
      s += '<path d="M96 150 q0 -10 10 -10 h30 q10 0 10 10z" fill="#5c6b76"/>';
      s += '<rect x="112" y="120" width="18" height="22" rx="3" fill="#7d8b96"/>';
      s += '<rect x="104" y="112" width="34" height="9" rx="3" fill="#9aa8b4"/>';
      s += '<path d="M121 112 q-26 -6 -22 -40" fill="none" stroke="#5c6b76" stroke-width="9" stroke-linecap="round"/>';
      s += '<rect x="92" y="52" width="16" height="34" rx="5" fill="#7d8b96"/>';
      s += '<rect x="88" y="44" width="24" height="10" rx="4" fill="#5c6b76"/>';
      s += '<g class="g5x-knob"><circle cx="121" cy="100" r="7" fill="#9aa8b4" stroke="#5c6b76" stroke-width="2"/><line x1="116" y1="100" x2="126" y2="100" stroke="#3a4a55" stroke-width="2"/></g>';
      s += '<ellipse cx="121" cy="126" rx="16" ry="4" fill="#cfe0e8" stroke="#8fa6b4" stroke-width="1.6"/>';
      s += '<g class="g5x-mirror"><ellipse cx="121" cy="146" rx="12" ry="5" fill="#dff1f7" stroke="#8fa6b4" stroke-width="1.6"/></g>';
      s += '<g class="g5x-beam" opacity=".5"><path d="M121 142 L186 96" stroke="#ffe98a" stroke-width="10" stroke-linecap="round"/></g>';
      s += '<circle cx="238" cy="86" r="48" fill="#0f1b22"/>';
      s += '<circle cx="238" cy="86" r="44" fill="' + (zoom ? "#1b3a44" : "#4c8f9e") + '"/>';
      var n = zoom ? 5 : 13, r = zoom ? 7 : 3.2;
      for (var i = 0; i < n; i++) {
        var a = i * 2.4, rad = 6 + (i * 11) % 30;
        s += '<ellipse class="g5x-pg" data-x="' + (238 + rad * Math.cos(a)).toFixed(1) + '" data-y="' + (86 + rad * Math.sin(a)).toFixed(1) + '" cx="' + (238 + rad * Math.cos(a)).toFixed(1) + '" cy="' + (86 + rad * Math.sin(a)).toFixed(1) + '" rx="' + r + '" ry="' + (r * 0.7).toFixed(1) + '" fill="#e8c020"/>';
      }
      s += tx(238, 150, ar ? (zoom ? "تكبير كبير: مجال ضيق وصورة داكنة" : "تكبير صغير: مجال واسع وصورة مضيئة") : (zoom ? "high: narrow field, darker image" : "low: wide field, bright image"), 9, "#0f6b60", "middle", "", ar);
      s += tx(60, 24, ar ? "الميكروسكوب" : "the microscope", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    function look(ar) {
      var s = bg("#eef8f6");
      s += '<rect x="18" y="60" width="120" height="80" rx="8" fill="#fff8e6" stroke="#e0c98a" stroke-width="2"/>';
      s += '<path d="M40 120 q20 -34 60 -20 q22 8 14 20z" fill="#e8c020" opacity=".85"/>';
      s += tx(78, 52, ar ? "بالعين: مسحوق أصفر" : "by eye: yellow powder", 9, "#b8791a", "middle", "", ar);
      s += '<rect x="176" y="52" width="126" height="96" rx="8" fill="#1b3a44" stroke="#0f1b22" stroke-width="3"/>';
      for (var i = 0; i < 6; i++) s += '<ellipse class="g5x-pg" data-x="' + (196 + (i * 23) % 90) + '" data-y="' + (72 + (i * 17) % 56) + '" cx="' + (196 + (i * 23) % 90) + '" cy="' + (72 + (i * 17) % 56) + '" rx="8" ry="5.6" fill="#e8c020"/>';
      s += tx(239, 164, ar ? "بالميكروسكوب: حبيبات بيضاوية واضحة" : "under the microscope: clear oval grains", 9, "#0f6b60", "middle", "", ar);
      s += tx(78, 164, ar ? "تظهر صغيرة جدًا بلا تفاصيل" : "they look tiny, with no detail", 9, "#b8791a", "middle", "", ar);
      return s;
    }
    X.reg("f5-2", {
      t: ["looking through the microscope", "النظر في الميكروسكوب"],
      tabs: [["Low magnification", "تكبير صغير"], ["High magnification", "تكبير كبير"], ["How things look", "شكل الأشياء"]],
      build: function (tab, ar) { return tab === 2 ? look(ar) : scope(tab === 1, ar); },
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "التكبير الصغير: مجال الرؤية واسع والصورة مضيئة، وهذا يسهّل إيجاد الشيء الذي تريد ملاحظته." : "Low magnification: the field of view is wide and the image bright, making it easier to find what you want to observe."];
        if (tab === 1) return [ar ? "التكبير الكبير: بعد أن تجد ما تبحث عنه، انتقل إلى عدسة تكبير كبير، فيصبح مجال الرؤية ضيقًا والصورة داكنة، لكنك ترى تفاصيل أدق." : "High magnification: once you find your object, switch to a high-power lens; the field becomes narrow and darker, but you see finer details."];
        return [ar ? "حبوب اللقاح بالعين المجردة: مسحوق أصفر صغير جدًا بلا تفاصيل واضحة، وبالميكروسكوب: حبيبات بيضاوية أكبر وتفاصيلها واضحة، ولونها أصفر في الحالتين." : "By eye the pollen looks like a very fine yellow powder with no clear detail; under the microscope the grains look larger and oval with clear details, yellow in both cases."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var kn = root.querySelector(".g5x-knob");
        if (kn) kn.setAttribute("transform", "rotate(" + (18 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(1) + " 121 100)");
        var beam = root.querySelector(".g5x-beam");
        if (beam) beam.setAttribute("opacity", (0.25 + 0.35 * (0.5 + 0.5 * Math.sin(sec * 1.8))).toFixed(2));
        var pg = root.querySelectorAll(".g5x-pg"), i;
        for (i = 0; i < pg.length; i++) {
          var bx = +pg[i].getAttribute("data-x"), by = +pg[i].getAttribute("data-y");
          pg[i].setAttribute("cx", (bx + 2.2 * Math.sin(2 * Math.PI * 0.4 * sec + i)).toFixed(2));
          pg[i].setAttribute("cy", (by + 1.8 * Math.cos(2 * Math.PI * 0.35 * sec + i)).toFixed(2));
        }
        var n = Math.floor(sec * 0.6);
        if (n !== st.last) { st.last = n; try { X.snd.tone(880, 0.05, "square", 0.008); } catch (e) {} }
      },
      quiz: [
        X.Q("كيف يكون مجال الرؤية عند التكبير الصغير؟", "What is the field of view like at low magnification?",
          "واسعًا والصورة مضيئة", "Wide, with a bright image",
          "ضيقًا والصورة داكنة", "Narrow, with a dark image",
          "مغلقًا تمامًا", "Completely closed", 0,
          "في التكبير الصغير يكون مجال الرؤية واسعًا والصورة مضيئة، فيسهل إيجاد الشيء الذي تريد ملاحظته.",
          "At low magnification the field is wide and the image bright, so it is easy to find what you want to observe."),
        X.Q("كيف تظهر حبوب اللقاح بالعين المجردة؟", "How do pollen grains look to the naked eye?",
          "مسحوق أصفر بلا تفاصيل واضحة", "A yellow powder with no clear detail",
          "حبيبات بيضاوية كبيرة", "Large oval grains",
          "خطوطًا سوداء طويلة", "Long black lines", 0,
          "بالعين المجردة تظهر حبوب اللقاح في صورة مسحوق أصفر صغير جدًا، وبالميكروسكوب تصبح حبيبات بيضاوية واضحة التفاصيل.",
          "To the naked eye pollen looks like a very fine yellow powder; under the microscope it becomes clear oval grains.")
      ]
    });
  })();

  /* ============ f5-3: هل التلقيح ضروري لتكوين الثمرة؟ ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#eef8f6");
      s += '<rect y="150" width="320" height="30" fill="#dff0d8"/>';
      s += '<g><path d="M88 150 V100" stroke="#3a8a44" stroke-width="4"/><circle cx="88" cy="90" r="11" fill="#f7e08a" stroke="#e0b020" stroke-width="1.4"/>';
      s += '<path class="g5x-frA" d="M88 102 q-15 9 0 34 q15 -25 0 -34z" fill="#7fd07f" stroke="#2f7a3a" stroke-width="1.4"/></g>';
      s += '<g><path d="M236 150 V100" stroke="#3a8a44" stroke-width="4"/><circle cx="236" cy="90" r="11" fill="#f7e08a" stroke="#e0b020" stroke-width="1.4"/>';
      s += '<path class="g5x-frB" d="M236 102 q-13 8 0 30 q13 -22 0 -30z" fill="#7fd07f" stroke="#2f7a3a" stroke-width="1.4"/></g>';
      s += '<g class="g5x-bag"><path d="M212 84 q24 -12 48 0 v40 q-24 10 -48 0z" fill="#e8f2ff" fill-opacity=".55" stroke="#8fb0c9" stroke-width="2"/><line x1="212" y1="84" x2="260" y2="84" stroke="#8fb0c9" stroke-width="2.4"/></g>';
      s += '<g class="g5x-bee2">' + sp("bee", 150, 60, 1.3) + "</g>";
      s += tx(88, 172, ar ? "زهرة (أ): يصلها اللقاح" : "flower (A): pollen arrives", 9, "#0f6b60", "middle", "", ar);
      s += tx(236, 172, ar ? "زهرة (ب): مغطاة بكيس" : "flower (B): covered with a bag", 9, "#3a6a90", "middle", "", ar);
      s += tx(160, 22, ar ? "مقارنة بين زهرتين" : "comparing two flowers", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f5-3", {
      t: ["is pollination necessary to form the fruit?", "هل التلقيح ضروري لتكوين الثمرة؟"],
      build: scene,
      caps: function (tab, ar) {
        return [ar ? "زهرة (أ): يصلها اللقاح، فيبدأ الانتفاخ أسفل قاعدة الزهرة في النمو تدريجيًا، وتتكون ثمرة خضراء أسطوانية بها بذور." : "Flower (A) receives pollen, so the swelling below its base starts to grow gradually and a green cylindrical fruit with seeds forms.",
          ar ? "زهرة (ب): مغطاة بكيس فلا يصلها أي لقاح، فلا يحدث تغير في الانتفاخ ولا تتكون ثمرة ولا بذور، فالتلقيح ضروري لتكوين الثمرة." : "Flower (B) is covered with a bag so no pollen reaches it: the swelling does not change, and no fruit or seeds form. Pollination is necessary to form the fruit."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var a = root.querySelector(".g5x-frA"), b = root.querySelector(".g5x-frB");
        var g = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.12 * sec);
        if (a) { a.setAttribute("transform", "translate(88,102) scale(" + (1 + 0.14 * g).toFixed(3) + ") translate(-88,-102)"); a.setAttribute("fill", "#5fbf5f"); }
        if (b) b.setAttribute("transform", "translate(236,102) scale(1) translate(-236,-102)");
        var bee = root.querySelector(".g5x-bee2");
        if (bee) {
          var t2 = (sec % 5) / 5;
          bee.setAttribute("transform", "translate(" + (96 + 40 * Math.sin(Math.PI * t2)).toFixed(1) + "," + (66 - 18 * Math.sin(Math.PI * t2)).toFixed(1) + ")");
        }
        var bag = root.querySelector(".g5x-bag");
        if (bag) bag.setAttribute("transform", "translate(0," + (0.7 * Math.sin(2 * Math.PI * 0.6 * sec)).toFixed(2) + ")");
        var n = Math.floor(sec * 0.8);
        if (n !== st.last) { st.last = n; try { X.snd.buzz(140); } catch (e) {} }
      },
      quiz: [
        X.Q("ما التلقيح؟", "What is pollination?",
          "انتقال حبوب اللقاح من الزهرة المذكرة إلى الزهرة المؤنثة", "The transfer of pollen from the male flower to the female flower",
          "سقوط البتلات من الزهرة", "The petals falling off the flower",
          "تحول الثمرة إلى بذور", "The fruit turning into seeds", 0,
          "التلقيح هو انتقال حبوب اللقاح من الزهرة المذكرة إلى طرف المدقة في الزهرة المؤنثة، وهو خطوة مهمة لبدء تكوين الثمرة.",
          "Pollination is the transfer of pollen from the male flower to the tip of the pistil of the female flower; it is an important step for the fruit to start forming."),
        X.Q("ماذا حدث للزهرة التي غُطيت بكيس ولم يصلها اللقاح؟", "What happened to the flower covered with a bag that received no pollen?",
          "لم يتغير انتفاخها ولم تتكون ثمرة", "Its swelling did not change and no fruit formed",
          "تكونت ثمرة كبيرة بها بذور", "A large fruit with seeds formed",
          "تحولت إلى زهرة مذكرة", "It turned into a male flower", 0,
          "الزهرة التي لم يصلها اللقاح لا يحدث تغير في انتفاخها ولا تتكون ثمرة ولا بذور، فالتلقيح ضروري لتكوين الثمرة.",
          "Without pollen the swelling does not change and no fruit or seeds form, so pollination is necessary for the fruit to form.")
      ]
    });
  })();

  /* ============ f6-1: مراحل نمو الإنسان ============ */
  (function () {
    var TABS = [["Infancy", "الرضاعة"], ["Childhood", "الطفولة"], ["Youth", "الشباب"], ["Adulthood", "سن البلوغ"], ["Old age", "الشيخوخة"]];
    function person(tab, ar) {
      var s = bg("#eef8f6");
      s += '<rect y="152" width="320" height="28" fill="#e6eee9"/>';
      var h = [62, 80, 100, 112, 106][tab];
      var scale = h / 80;
      var hair = tab === 4 ? "#cfcfcf" : tab === 0 ? "#6b4a2a" : "#3b2a20";
      var y0 = 152;
      s += '<g class="g5x-fig">';
      s += '<g transform="translate(160,' + y0 + ') scale(' + scale.toFixed(3) + ')">';
      s += '<circle class="g5x-head" cx="0" cy="-70" r="10" fill="#f7d7b0" stroke="#c9a87a" stroke-width="1.6"/>';
      s += '<path d="M-10 -74 q10 -12 20 0 q-4 -8 -10 -8 q-6 0 -10 8z" fill="' + hair + '"/>';
      s += '<line x1="0" y1="-60" x2="0" y2="-26" stroke="#8fa0b0" stroke-width="5" stroke-linecap="round"/>';
      s += '<g class="g5x-a1"><line x1="0" y1="-56" x2="-9" y2="-40" stroke="#8fa0b0" stroke-width="3.4" stroke-linecap="round"/></g>';
      s += '<g class="g5x-a2"><line x1="0" y1="-56" x2="9" y2="-40" stroke="#8fa0b0" stroke-width="3.4" stroke-linecap="round"/></g>';
      s += '<g class="g5x-l1"><line x1="0" y1="-26" x2="-6" y2="0" stroke="#8fa0b0" stroke-width="3.8" stroke-linecap="round"/></g>';
      s += '<g class="g5x-l2"><line x1="0" y1="-26" x2="6" y2="0" stroke="#8fa0b0" stroke-width="3.8" stroke-linecap="round"/></g>';
      s += "</g></g>";
      if (tab === 4) s += '<g class="g5x-cane"><line x1="196" y1="60" x2="196" y2="152" stroke="#8a5a2b" stroke-width="3.4" stroke-linecap="round"/><path d="M196 60 q8 0 8 8" fill="none" stroke="#8a5a2b" stroke-width="3.4" stroke-linecap="round"/></g>';
      if (tab === 0) s += '<g class="g5x-zz" opacity=".85"><text x="196" y="72" font-size="16" font-weight="800" fill="#19b5a5">z</text><text x="210" y="56" font-size="13" font-weight="800" fill="#19b5a5">z</text></g>';
      s += '<line x1="60" y1="152" x2="60" y2="60" stroke="#c9b489" stroke-width="2"/>';
      for (var i = 0; i < 5; i++) s += '<line x1="56" y1="' + (60 + i * 23) + '" x2="64" y2="' + (60 + i * 23) + '" stroke="#c9b489" stroke-width="2"/>';
      s += '<rect class="g5x-bar" x="52" y="' + (152 - h) + '" width="9" height="' + h + '" rx="3" fill="#19b5a5" opacity=".65"/>';
      s += tx(160, 22, ar ? TABS[tab][1] : TABS[tab][0], 11, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f6-1", {
      t: ["stages of human growth", "مراحل نمو الإنسان"],
      tabs: TABS,
      build: function (tab, ar) { return person(tab, ar); },
      caps: function (tab, ar) {
        var c = [
          [ar ? "الرضاعة: تبدأ من الولادة بعد أن يقضي الإنسان 9 أشهر داخل جسم الأم، وحجم جسم الرضيع صغير، ويعتمد اعتمادًا كاملًا على أمه في الغذاء والرعاية والحماية." : "Infancy starts at birth after 9 months inside the mother's body: the baby's body is small and depends completely on its mother for food, care and protection."],
          [ar ? "الطفولة: يبدأ الإنسان فيها المشي والكلام واللعب والذهاب إلى المدرسة، ويزيد حجم جسمه، وتزداد قوة عظامه وعضلاته تدريجيًا." : "Childhood: the child starts walking, talking, playing and going to school; the body grows and the bones and muscles get gradually stronger."],
          [ar ? "الشباب: يستطيع الإنسان فيها أن يتعلم ويعمل ويمارس أنشطة مختلفة، ويزيد حجم جسمه أكثر، ويصبح أقوى وأكثر نشاطًا." : "Youth: a person can learn, work and practise different activities; the body grows more and becomes stronger and more active."],
          [ar ? "سن البلوغ: يستطيع الإنسان تحمل المسؤوليات ورعاية أسرة ومجتمع، ويكتمل نمو جسمه في هذه المرحلة." : "Adulthood: a person takes on responsibilities and cares for a family and community, and the body's growth is completed."],
          [ar ? "الشيخوخة: يحتاج الإنسان فيها إلى راحة أكثر ورعاية لصحته، ويصبح جسمه أضعف." : "Old age: a person needs more rest and care for health, and the body becomes weaker."]
        ];
        return c[tab] || [];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var fig = root.querySelector(".g5x-fig");
        if (fig) fig.setAttribute("transform", "translate(0," + (1.2 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(2) + ")");
        var a1 = root.querySelector(".g5x-a1"), a2 = root.querySelector(".g5x-a2"), l1 = root.querySelector(".g5x-l1"), l2 = root.querySelector(".g5x-l2");
        var sw = tab === 1 || tab === 2 ? 18 : tab === 4 ? 6 : 8;
        var sp2 = tab === 4 ? 0.6 : 1.4;
        if (a1) a1.setAttribute("transform", "rotate(" + (sw * Math.sin(2 * Math.PI * sp2 * sec)).toFixed(1) + " 0 -56)");
        if (a2) a2.setAttribute("transform", "rotate(" + (-sw * Math.sin(2 * Math.PI * sp2 * sec)).toFixed(1) + " 0 -56)");
        if (l1) l1.setAttribute("transform", "rotate(" + (sw * 0.7 * Math.sin(2 * Math.PI * sp2 * sec + 1)).toFixed(1) + " 0 -26)");
        if (l2) l2.setAttribute("transform", "rotate(" + (-sw * 0.7 * Math.sin(2 * Math.PI * sp2 * sec + 1)).toFixed(1) + " 0 -26)");
        var zz = root.querySelector(".g5x-zz");
        if (zz) zz.setAttribute("opacity", (0.3 + 0.6 * Math.abs(Math.sin(sec))).toFixed(2));
        var n = Math.floor(sec * 1.1);
        if (n !== st.last) { st.last = n; try { X.snd.tone(72, 0.09, "sine", 0.018, 56); } catch (e) {} }
      },
      quiz: [
        X.Q("في أي مرحلة يكتمل نمو جسم الإنسان؟", "In which stage is the growth of the human body completed?",
          "سن البلوغ", "Adulthood",
          "الطفولة", "Childhood",
          "الرضاعة", "Infancy", 0,
          "في سن البلوغ يستطيع الإنسان تحمل المسؤوليات ورعاية أسرة ومجتمع، ويكتمل نمو جسمه.",
          "In adulthood a person takes on responsibilities and cares for a family and community, and the body's growth is completed."),
        X.Q("في أي مرحلة يعتمد الإنسان اعتمادًا كاملًا على أمه في الغذاء والرعاية؟", "In which stage does a human depend completely on the mother for food and care?",
          "الرضاعة", "Infancy",
          "الشباب", "Youth",
          "الشيخوخة", "Old age", 0,
          "الرضاعة تبدأ من الولادة، وحجم جسم الرضيع صغير، ويعتمد اعتمادًا كاملًا على أمه في الغذاء والرعاية والحماية.",
          "Infancy starts at birth: the baby's body is small and depends completely on the mother for food, care and protection.")
      ]
    });
  })();
})();
