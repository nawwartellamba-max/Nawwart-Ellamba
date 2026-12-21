/* خامسة ابتدائي — تجارب: الفصل الثاني (حرارة الفصول) والفصل الثالث (الإنبات) */
(function () {
  var X = window.G5X;
  if (!X) return;
  var esc = X.esc, tx = X.tx, bg = X.bg, sp = X.sp, cl = X.cl, fr = X.fr, FX = X.FX;

  /* ============ f2-1: دورة حياة النبات على مدار السنة ============ */
  (function () {
    var TABS = [["Spring", "الربيع"], ["Summer", "الصيف"], ["Autumn", "الخريف"], ["Winter", "الشتاء"], ["Tomato", "الطماطم"]];
    function sky(c) { return '<rect width="320" height="180" rx="12" fill="' + c + '"/>'; }
    function plantScene(season, ar) {
      var cols = ["#e9f7ff", "#fff7d9", "#fdeedd", "#e7eef6"];
      var s = sky(cols[season]);
      s += '<rect y="140" width="320" height="40" fill="' + (season === 3 ? "#eef3f7" : "#c9a26b") + '"/>';
      s += '<g class="g5x-sun">' + sp("sun", season === 1 ? 288 : 262, season === 3 ? 40 : 34, season === 1 ? 1.2 : 0.9) + "</g>";
      if (season === 3) for (var k = 0; k < 10; k++) s += '<circle class="g5x-snow" data-x="' + (16 + k * 32) + '" data-y="' + (10 + (k * 17) % 60) + '" cx="' + (16 + k * 32) + '" cy="' + (10 + (k * 17) % 60) + '" r="2.6" fill="#fff"/>';
      var h = [26, 96, 92, 88][season];
      s += '<g class="g5x-plant">';
      s += '<path d="M160 140 C' + (156) + ' ' + (140 - h * 0.4) + ' ' + (166) + ' ' + (140 - h * 0.7) + ' 160 ' + (140 - h) + '" fill="none" stroke="' + (season === 2 ? "#8a7a3a" : season === 3 ? "#8a6a45" : "#3a8a44") + '" stroke-width="4" stroke-linecap="round"/>';
      var lc = [["#7ccf6a", "#4cc06a"], ["#2f9e44", "#3aa655"], ["#c9a227", "#b98b2b"], ["#a08a5a", "#8a6a45"]][season];
      var leaves = [2, 7, 6, 3][season];
      for (var i = 0; i < leaves; i++) {
        var ly = 140 - h * (0.25 + 0.68 * i / Math.max(1, leaves - 1)), lx = 160 + (i % 2 ? 1 : -1) * (10 + (i % 3) * 3);
        s += '<ellipse class="g5x-leaf" data-x="' + lx + '" data-y="' + ly.toFixed(1) + '" cx="' + lx + '" cy="' + ly.toFixed(1) + '" rx="' + (13 + (i % 2) * 3) + '" ry="' + (7 + (i % 2) * 2) + '" fill="' + (i % 2 ? lc[0] : lc[1]) + '" transform="rotate(' + (i % 2 ? -18 : 18) + ' ' + lx + ' ' + ly.toFixed(1) + ')"/>';
      }
      if (season === 1) {
        for (var f2 = 0; f2 < 3; f2++) s += '<circle class="g5x-flower" data-x="' + (140 + f2 * 20) + '" data-y="' + (140 - h + 4 + f2 * 5) + '" cx="' + (140 + f2 * 20) + '" cy="' + (140 - h + 4 + f2 * 5) + '" r="5" fill="#ffd34d" stroke="#f08a24" stroke-width="1.6"/>';
        for (var fr2 = 0; fr2 < 2; fr2++) s += '<rect class="g5x-fruit" data-x="' + (168 + fr2 * 18) + '" data-y="' + (140 - h + 26 + fr2 * 14) + '" x="' + (164 + fr2 * 18) + '" y="' + (140 - h + 26 + fr2 * 14) + '" width="9" height="26" rx="4.5" fill="#4caf50"/>';
      }
      if (season === 2) {
        for (var fr3 = 0; fr3 < 2; fr3++) s += '<rect class="g5x-fruit" data-x="' + (168 + fr3 * 18) + '" data-y="' + (140 - h + 22 + fr3 * 12) + '" x="' + (164 + fr3 * 18) + '" y="' + (140 - h + 22 + fr3 * 12) + '" width="9" height="26" rx="4.5" fill="#a9762f"/>';
      }
      if (season === 3) {
        s += '<rect class="g5x-fruit" data-x="170" data-y="' + (140 - h + 30) + '" x="166" y="' + (140 - h + 30) + '" width="8" height="22" rx="4" fill="#6b4a2a"/>';
        s += '<g class="g5x-seed" opacity="0"><circle cx="170" cy="' + (140 - h + 34) + '" r="3" fill="#3a2b22"/></g>';
      }
      s += "</g>";
      s += tx(160, 20, ar ? ["الربيع: بذور تنبت ونمو", "الصيف: أزهار وثمار", "الخريف: أوراق تذبل وثمار تجف", "الشتاء: ثمار جافة وبذور كامنة"][season] : ["Spring: seeds sprout and grow", "Summer: flowers and fruits", "Autumn: leaves wither, fruits dry", "Winter: dry fruits, dormant seeds"][season], 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    function tomatoScene(stage, ar) {
      var s = sky("#fff7d9");
      s += '<rect y="140" width="320" height="40" fill="#c9a26b"/>';
      s += '<g class="g5x-sun">' + sp("sun", 282, 34, 0.95) + "</g>";
      var h = [0, 34, 62, 74, 78, 60][stage];
      if (h > 0) {
        s += '<path d="M160 140 C156 ' + (140 - h * 0.4) + ' 166 ' + (140 - h * 0.7) + ' 160 ' + (140 - h) + '" fill="none" stroke="' + (stage === 5 ? "#8a6a45" : "#3a8a44") + '" stroke-width="4" stroke-linecap="round"/>';
        var n = [0, 3, 6, 7, 7, 2][stage];
        for (var i = 0; i < n; i++) {
          var ly = 140 - h * (0.3 + 0.66 * i / Math.max(1, n - 1)), lx = 160 + (i % 2 ? 1 : -1) * (11 + (i % 3) * 3);
          s += '<ellipse class="g5x-leaf" data-x="' + lx + '" data-y="' + ly.toFixed(1) + '" cx="' + lx + '" cy="' + ly.toFixed(1) + '" rx="12" ry="7" fill="' + (stage === 5 ? "#a08a5a" : i % 2 ? "#4cc06a" : "#3aa655") + '" transform="rotate(' + (i % 2 ? -18 : 18) + ' ' + lx + ' ' + ly.toFixed(1) + ')"/>';
        }
      }
      if (stage === 0) s += '<ellipse cx="160" cy="136" rx="7" ry="5" fill="#a9703c"/>';
      if (stage === 2) for (var f = 0; f < 3; f++) s += '<circle cx="' + (146 + f * 14) + '" cy="' + (140 - h + 6 + f * 3) + '" r="5" fill="#ffd34d" stroke="#f08a24" stroke-width="1.6"/>';
      if (stage === 3 || stage === 4) for (var t2 = 0; t2 < 3; t2++) s += '<circle cx="' + (146 + t2 * 15) + '" cy="' + (140 - h + 16 + t2 * 8) + '" r="8" fill="' + (stage === 3 ? "#5cb85c" : "#e8554e") + '"/>';
      s += tx(160, 20, ar ? ["١ البذرة تنبت في الصيف", "٢ النبات ينمو", "٣ الأزهار تتفتح", "٤ الثمار الخضراء تنمو", "٥ ثمار حمراء بها بذور", "٦ النبات يذبل ويموت في الشتاء"][stage] : ["1 the seed sprouts in summer", "2 the plant grows", "3 flowers bloom", "4 green fruits grow", "5 red fruits with seeds", "6 the plant withers and dies in winter"][stage], 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f2-1", {
      t: ["a plant's yearly cycle", "دورة حياة النبات في السنة"],
      tabs: TABS,
      build: function (tab, ar) { return tab < 4 ? plantScene(tab, ar) : tomatoScene(0, ar); },
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "في الربيع: الجو دافئ، فتُزرع بذور اللوفة الداكنة وتبدأ في الإنبات." : "In spring the weather is warm, so luffa's dark seeds are planted and start to sprout."];
        if (tab === 1) return [ar ? "في الصيف: الحرارة عالية، فيزداد نمو نبات اللوفة ويكبر ويصبح نباتًا متسلقًا أخضر كبيرًا، وتظهر الأزهار ثم الثمار الخضراء التي تحتوي على بذور جديدة." : "In summer the heat is high: the luffa grows into a large green climbing plant, flowers appear, then green fruits with new seeds."];
        if (tab === 2) return [ar ? "في الخريف: الجو قليل البرودة، فتذبل أوراق اللوفة وتبدأ الثمار في الجفاف ويتحول لونها إلى البني." : "In autumn, when it turns slightly cold, luffa leaves wither and the fruits start to dry out and turn brown."];
        if (tab === 3) return [ar ? "في الشتاء: الجو شديد البرودة، فتجف الثمار تمامًا وتبقى البذور الداكنة كامنة وآمنة في انتظار عودة الدفء لتنبت في الربيع التالي." : "In winter, with very cold weather, the fruits dry out completely and the dark seeds stay dormant and safe, waiting for warmth to return."];
        return [ar ? "دورة حياة نبات الطماطم تكتمل في سنة واحدة: البذرة تنبت في الصيف، ثم ينمو النبات، فتتفتح الأزهار، فتنمو الثمار الخضراء، ثم تصبح حمراء وبها بذور، وأخيرًا يذبل النبات ويموت في الشتاء." : "The tomato's yearly cycle is completed within one year: the seed sprouts in summer, the plant grows, flowers bloom, green fruits grow, they turn red with seeds, then the plant withers and dies in winter."];
      },
      init: function (tab, root, st) { st.last = -1; st.stage = 0; },
      tick: function (tab, root, sec, st, ar) {
        var sun = root.querySelector(".g5x-sun");
        if (sun) sun.setAttribute("transform", "translate(" + (3 * Math.sin(sec * 0.8)).toFixed(2) + "," + (2 * Math.sin(sec * 1.1)).toFixed(2) + ")");
        var leaves = root.querySelectorAll(".g5x-leaf"), i;
        for (i = 0; i < leaves.length; i++) {
          var bx = +leaves[i].getAttribute("data-x"), by = +leaves[i].getAttribute("data-y");
          var a = (i % 2 ? -18 : 18) + 7 * Math.sin(2 * Math.PI * 0.5 * sec + i);
          leaves[i].setAttribute("transform", "rotate(" + a.toFixed(2) + " " + bx + " " + by + ")");
        }
        var snow = root.querySelectorAll(".g5x-snow");
        if (snow.length) {
          for (i = 0; i < snow.length; i++) {
            var sy = 10 + (((+snow[i].getAttribute("data-y") - 10) + 34 * sec * (0.6 + fr(i, 2))) % 130);
            snow[i].setAttribute("cy", sy.toFixed(1));
            snow[i].setAttribute("cx", (+snow[i].getAttribute("data-x") + 4 * Math.sin(sec + i)).toFixed(1));
          }
        }
        var fruits = root.querySelectorAll(".g5x-fruit");
        for (i = 0; i < fruits.length; i++) {
          var fx = +fruits[i].getAttribute("data-x"), fy = +fruits[i].getAttribute("data-y");
          fruits[i].setAttribute("transform", "rotate(" + (4 * Math.sin(2 * Math.PI * 0.6 * sec + i)).toFixed(2) + " " + fx + " " + fy + ")");
        }
        var sd = root.querySelector(".g5x-seed");
        if (sd) sd.setAttribute("opacity", (0.35 + 0.5 * Math.abs(Math.sin(2 * Math.PI * 0.4 * sec))).toFixed(2));
        if (tab === 4) {
          var stg = Math.floor(sec / 2.4) % 6;
          if (stg !== st.stage) {
            st.stage = stg;
            var stage2 = root.parentNode;
            var svg = root;
            svg.innerHTML = tomatoScene(stg, ar);
            try { X.snd.tone(440 + stg * 70, 0.1, "sine", 0.03); } catch (e) {}
          }
        }
        var wind = Math.floor(sec * 0.5);
        if (wind !== st.last) {
          st.last = wind;
          try { X.snd.noise(0.6, tab === 3 ? 900 : 500, 0.012, "bandpass"); } catch (e) {}
        }
      },
      amb: function (tab) { X.snd.amb("noise", tab === 3 ? 900 : 420, 0.014, "f2-1"); },
      quiz: [
        X.Q("في أي فصل تذبل أوراق اللوفة وتبدأ الثمار في الجفاف وتتحول إلى اللون البني؟", "In which season do luffa leaves wither and the fruits start to dry out and turn brown?",
          "الخريف", "Autumn",
          "الصيف", "Summer",
          "الربيع", "Spring", 0,
          "في الخريف يصبح الجو قليل البرودة، فتذبل الأوراق وتتحول الثمار إلى اللون البني، ثم تجف تمامًا في الشتاء.",
          "In autumn the weather turns slightly cold, so the leaves wither and the fruits turn brown, then dry out completely in winter."),
        X.Q("ماذا تفعل البذور في الشتاء؟", "What do the seeds do in winter?",
          "تبقى كامنة وآمنة في انتظار عودة الدفء", "They stay dormant and safe, waiting for warmth to return",
          "تنبت فورًا في البرد", "They sprout at once in the cold",
          "تتحول إلى أزهار", "They turn into flowers", 0,
          "في الشتاء تجف الثمار تمامًا وتبقى البذور كامنة وآمنة تنتظر عودة الدفء لتنبت في الربيع التالي.",
          "In winter the fruits dry out completely and the seeds stay dormant and safe until warmth returns in the next spring.")
      ]
    });
  })();

  /* ============ f2-2: سلوك السحلية في الصيف والشتاء ============ */
  (function () {
    function desert(winter, ar) {
      var s = bg(winter ? "#e7eef6" : "#fdf3d8");
      s += '<rect y="132" width="320" height="48" fill="' + (winter ? "#cfd8e0" : "#e0c48a") + '"/>';
      if (!winter) s += sp("sun", 280, 34, 1.1);
      else s += '<g class="g5x-flake"><circle cx="60" cy="24" r="2.4" fill="#fff"/><circle cx="140" cy="14" r="2" fill="#fff"/><circle cx="210" cy="30" r="2.2" fill="#fff"/></g>';
      s += sp("rock", 96, 138, 1.5);
      s += sp("rock", 232, 140, 1.2);
      s += '<path d="M96 132 q-4 -10 6 -12 q10 -2 12 10z" fill="#b6b6c0" opacity=".55"/>';
      if (winter) {
        s += '<path d="M60 132 q8 -14 20 -10 q10 4 8 12z" fill="#9a9aa6"/>';
        s += '<g class="g5x-hide"><path d="M70 128 q10 -4 16 2 q-6 6 -16 2z" fill="#6b8e3a"/><circle cx="86" cy="129" r="1.6" fill="#251f21"/></g>';
      } else {
        s += '<g class="g5x-liz"><path d="M0 2 q12 -10 24 -2 q8 6 16 0" fill="none" stroke="#6b8e3a" stroke-width="6" stroke-linecap="round"/><circle cx="18" cy="0" r="5" fill="#6b8e3a"/><circle cx="20" cy="-1" r="1.5" fill="#251f21"/><path d="M-2 2 q-8 -2 -10 4" fill="none" stroke="#6b8e3a" stroke-width="4" stroke-linecap="round"/></g>';
      }
      for (var i = 0; i < 4; i++) s += '<path class="g5x-heat" data-x="' + (40 + i * 70) + '" d="M' + (40 + i * 70) + ' 120 q6 -8 0 -16 q-6 -8 0 -16" fill="none" stroke="#f08a24" stroke-width="2" opacity="0"/>';
      s += tx(160, 22, ar ? (winter ? "أيام الشتاء الباردة" : "أيام الصيف الحارة") : (winter ? "cold winter days" : "hot summer days"), 11, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f2-2", {
      t: ["how a lizard behaves in summer and winter", "سلوك السحلية في الصيف والشتاء"],
      tabs: [["Hot summer days", "أيام الصيف الحارة"], ["Cold winter days", "أيام الشتاء الباردة"]],
      build: function (tab, ar) { return desert(tab === 1, ar); },
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "في أيام الصيف الحارة نرى السحلية تتشمس في ضوء الشمس المباشر، وتفضل البقاء على الصخور الدافئة لتدفئ جسمها." : "On hot summer days we see the lizard basking in direct sunlight, preferring to stay on warm rocks to warm its body.",
          ar ? "كلما ارتفعت درجة الحرارة صارت أكثر نشاطًا وتتحرك بسرعة." : "As the temperature rises it becomes more active and moves quickly."];
        return [ar ? "في أيام الشتاء الباردة لا نرى السحلية ولا أي أثر لها في الحديقة ولا في الصحراء، لأنها تختبئ في التربة أو في شقوق الصخور." : "On cold winter days we do not see the lizard or any trace of it, because it hides in the soil or in rock crevices.",
          ar ? "تختبئ لتحافظ على طاقتها حتى يتحسن الطقس، وكلما انخفضت درجة الحرارة تباطأت حركتها أو توقفت تمامًا." : "It hides to conserve energy until the weather improves; as the temperature falls its movement slows or stops completely."];
      },
      init: function (tab, root, st) { st.ph = 0; },
      tick: function (tab, root, sec, st, ar) {
        var lz = root.querySelector(".g5x-liz");
        if (lz) {
          var x = 118 + 52 * Math.sin(2 * Math.PI * 0.22 * sec);
          lz.setAttribute("transform", "translate(" + x.toFixed(1) + "," + (118 + 3 * Math.sin(2 * Math.PI * 0.44 * sec)).toFixed(1) + ")");
        }
        var hide = root.querySelector(".g5x-hide");
        if (hide) hide.setAttribute("transform", "translate(0," + (0.8 * Math.sin(2 * Math.PI * 0.25 * sec)).toFixed(2) + ")");
        var heat = root.querySelectorAll(".g5x-heat"), i;
        for (i = 0; i < heat.length; i++) {
          heat[i].setAttribute("opacity", (tab === 0 ? (0.15 + 0.25 * (0.5 + 0.5 * Math.sin(sec * 2 + i))) : 0).toFixed(2));
          heat[i].setAttribute("transform", "translate(0," + (3 * Math.sin(sec * 2 + i)).toFixed(2) + ")");
        }
        var fl = root.querySelector(".g5x-flake");
        if (fl) fl.setAttribute("transform", "translate(0," + (6 * Math.sin(sec * 0.7)).toFixed(2) + ")");
        if (tab === 1) {
          var h = root.querySelector(".g5x-hide");
          if (h) h.setAttribute("opacity", (0.45 + 0.25 * Math.sin(2 * Math.PI * 0.3 * sec)).toFixed(2));
        }
      },
      amb: function (tab) { X.snd.amb("noise", tab ? 1100 : 520, tab ? 0.02 : 0.012, "f2-2"); },
      quiz: [
        X.Q("أين نرى السحلية في أيام الصيف الحارة؟", "Where do we see the lizard on hot summer days?",
          "تتشمس في ضوء الشمس المباشر على الصخور الدافئة", "Basking in direct sunlight on warm rocks",
          "مختبئة داخل التربة", "Hidden inside the soil",
          "لا نراها ولا نرى أي أثر لها", "We do not see it or any trace of it", 0,
          "في الحر تتشمس السحلية على الصخور الدافئة لتُدفئ جسمها، وكلما ارتفعت الحرارة زاد نشاطها وسرعة حركتها.",
          "In hot weather the lizard basks on warm rocks to warm its body, and as the temperature rises it becomes more active."),
        X.Q("ماذا يحدث لحركة السحلية عندما تنخفض درجة الحرارة؟", "What happens to the lizard's movement when the temperature falls?",
          "تبطأ أو قد تتوقف تمامًا", "It slows down or may stop completely",
          "تزداد سرعة ونشاطًا", "It becomes faster and more active",
          "لا تتأثر درجة الحرارة بحركتها", "Temperature has no effect on it", 0,
          "السحلية تعتمد على درجة حرارة المكان حولها: في البرد تختبئ في التربة أو شقوق الصخور، وتبطأ حركتها أو تتوقف.",
          "A lizard depends on the temperature around it: in the cold it hides in soil or rock crevices and its movement slows or stops.")
      ]
    });
  })();

  /* ============ f3-1: بذرة الفاصوليا ============ */
  (function () {
    var TABS = [["Seed coat", "غلاف البذرة"], ["Embryo", "الجنين"], ["Two cotyledons", "الفلقتان"], ["Iodine: not germinated", "يود: بذرة غير منبتة"], ["Iodine: germinated", "يود: بذرة منبتة"]];
    function seed(tab, ar) {
      var s = bg("#eef8f6");
      var brown = tab === 3 ? "#1b2a5e" : tab === 4 ? "#6b6a5a" : "#a9703c";
      var dark = tab === 3 ? "#101a3d" : tab === 4 ? "#4d4c40" : "#7a4d24";
      s += '<g class="g5x-seedg">';
      s += '<path class="g5x-half" d="M152 52 a46 40 0 0 0 0 80 z" fill="' + brown + '" stroke="' + dark + '" stroke-width="2"/>';
      s += '<path class="g5x-half2" d="M168 52 a46 40 0 0 1 0 80 z" fill="' + brown + '" stroke="' + dark + '" stroke-width="2"/>';
      s += '<ellipse cx="160" cy="92" rx="7" ry="30" fill="#f7e6b0" opacity=".9"/>';
      if (tab === 0) s += '<path d="M152 52 a46 40 0 0 0 0 80" fill="none" stroke="#19b5a5" stroke-width="5" stroke-dasharray="6 5"/>';
      if (tab === 1) s += '<g class="g5x-emb"><path d="M160 108 q-9 -14 -1 -26 q7 -10 12 2" fill="none" stroke="#7a4d24" stroke-width="4" stroke-linecap="round"/><circle cx="170" cy="84" r="4.5" fill="#7a4d24"/></g>';
      if (tab === 2) s += '<g class="g5x-cots"><path d="M150 56 a42 36 0 0 0 0 72 z" fill="#c98a4a" opacity=".9"/><path d="M170 56 a42 36 0 0 1 0 72 z" fill="#c98a4a" opacity=".9"/></g>';
      s += "</g>";
      if (tab >= 3) {
        s += '<g class="g5x-dropg"><path class="g5x-drop" d="M160 14 q7 10 7 14 a7 7 0 0 1 -14 0 q0 -4 7 -14z" fill="#c9a227"/></g>';
        s += '<circle class="g5x-blue" cx="160" cy="92" r="50" fill="#1b2a5e" opacity="0"/>';
      }
      s += tx(160, 168, ar ? "بذرة الفاصوليا مفتوحة إلى نصفين" : "a kidney bean seed split into two halves", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f3-1", {
      t: ["open the kidney bean seed", "افتح بذرة الفاصوليا"],
      tabs: TABS,
      build: seed,
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "غلاف البذرة هو الجزء الخارجي الذي يحمي أجزاء البذرة من الداخل." : "The seed coat is the outer part that protects the parts inside the seed."];
        if (tab === 1) return [ar ? "الجنين جزء صغير يشبه النبات الصغير، وفي الظروف المناسبة ينمو ويكوّن جذورًا وسيقانًا وأوراقًا فيصبح نباتًا جديدًا." : "The embryo is a small part that looks like a small plant; in suitable conditions it grows roots, stems and leaves to become a new plant."];
        if (tab === 2) return [ar ? "الفلقتان أكبر جزء في البذرة، وهما مخزن الغذاء (النشا) الذي يحتاجه الجنين في بداية نموه قبل أن تصنع الأوراق غذاءها." : "The two cotyledons are the largest part of the seed and the store of food (starch) the embryo needs at the start of growth."];
        if (tab === 3) return [ar ? "عند إضافة محلول اليود إلى البذرة غير المنبتة يتحول لونه إلى الأزرق الداكن، لأن الفلقتين تحتويان على نشا مخزون يتفاعل مع اليود." : "Adding iodine to an ungerminated seed turns it dark blue, because the cotyledons contain stored starch that reacts with iodine."];
        return [ar ? "عند إضافة اليود إلى البذرة المنبتة لا يظهر اللون الأزرق الداكن أو يكون باهتًا جدًا، لأن الجنين استهلك النشا المخزون في الفلقتين أثناء الإنبات." : "With a germinated seed the dark blue does not appear, or is very faint, because the embryo used the stored starch during germination."];
      },
      init: function (tab, root, st) { st.y = 0; st.blue = 0; },
      tick: function (tab, root, sec, st, ar) {
        var g = root.querySelector(".g5x-seedg");
        if (g) g.setAttribute("transform", "translate(0," + (1.6 * Math.sin(2 * Math.PI * 0.6 * sec)).toFixed(2) + ")");
        var emb = root.querySelector(".g5x-emb");
        if (emb) X.pulse(emb, 186, 96, 1 + 0.07 * Math.sin(2 * Math.PI * 1.4 * sec));
        var cots = root.querySelector(".g5x-cots");
        if (cots) cots.setAttribute("opacity", (0.7 + 0.2 * Math.sin(2 * Math.PI * 0.7 * sec)).toFixed(2));
        if (tab >= 3) {
          var drop = root.querySelector(".g5x-drop"), blue = root.querySelector(".g5x-blue");
          var cyc = (sec % 2.6) / 2.6;
          if (drop) {
            drop.setAttribute("transform", "translate(0," + (cyc < 0.55 ? (cyc / 0.55) * 62 : 62).toFixed(1) + ")");
            drop.setAttribute("opacity", cyc < 0.6 ? "1" : "0");
          }
          var target = tab === 3 ? 1 : 0.35;
          var k = cyc < 0.55 ? 0 : Math.min(1, (cyc - 0.55) / 0.35);
          if (blue) blue.setAttribute("opacity", (target * k * 0.85).toFixed(2));
          if (cyc > 0.55 && !st.hit) { st.hit = 1; try { X.snd.tone(900, 0.1, "sine", 0.035, 500); } catch (e) {} }
          if (cyc < 0.1) st.hit = 0;
        }
      },
      quiz: [
        X.Q("أي جزء في البذرة يخزّن الغذاء الذي يحتاجه الجنين في بداية نموه؟", "Which part of the seed stores the food the embryo needs at the start of growth?",
          "الفلقتان", "The two cotyledons",
          "غلاف البذرة", "The seed coat",
          "الجذور", "The roots", 0,
          "الفلقتان أكبر جزء في البذرة، وفيهما مخزن الغذاء (النشا) الذي يستخدمه الجنين قبل أن تصنع الأوراق غذاءها.",
          "The cotyledons are the largest part of the seed and hold the stored food (starch) the embryo uses before leaves can make food."),
        X.Q("لماذا يتحول لون اليود إلى الأزرق الداكن عند إضافته إلى بذرة غير منبتة؟", "Why does iodine turn dark blue on an ungerminated seed?",
          "لأن الفلقتين تحتويان على نشا مخزون يتفاعل مع اليود", "Because the cotyledons hold stored starch that reacts with iodine",
          "لأن غلاف البذرة لونه بني داكن", "Because the seed coat is dark brown",
          "لأن الجنين استهلك كل النشا", "Because the embryo has used up all the starch", 0,
          "محلول اليود يتحول من البني إلى الأزرق الداكن عند وجود النشا، وفلقتا البذرة غير المنبتة مليئتان بالنشا المخزون.",
          "Iodine solution turns from brown to dark blue in the presence of starch, and an ungerminated seed's cotyledons are full of stored starch.")
      ]
    });
  })();

  /* ============ f3-2: هل تحتاج البذور إلى الماء؟ ============ */
  (function () {
    function cups(tab, ar) {
      var s = bg("#eef8f6");
      s += '<rect y="150" width="320" height="30" fill="#e8dfd0"/>';
      s += '<g>' + sp("cup", 90, 150, 1.7) + '<rect x="64" y="118" width="52" height="18" fill="#dfe9f0"/><rect x="66" y="122" width="48" height="14" fill="#eaf6ff"/></g>';
      s += '<g>' + sp("cup", 230, 150, 1.7) + '<rect x="204" y="118" width="52" height="18" fill="#e8e2d6"/><rect x="206" y="122" width="48" height="14" fill="#f6f1e4"/></g>';
      s += '<ellipse class="g5x-wet" cx="90" cy="122" rx="24" ry="7" fill="#bcdff0"/>';
      s += '<g class="g5x-seedsA"><ellipse cx="82" cy="118" rx="6" ry="4.4" fill="#a9703c"/><ellipse cx="98" cy="120" rx="6" ry="4.4" fill="#8f5c2e"/></g>';
      s += '<g class="g5x-seedsB"><ellipse cx="222" cy="118" rx="6" ry="4.4" fill="#a9703c"/><ellipse cx="238" cy="120" rx="6" ry="4.4" fill="#8f5c2e"/></g>';
      s += '<g class="g5x-sproutA" opacity="0"><path d="M90 116 v-16" stroke="#3aa655" stroke-width="2.6"/><path d="M90 100 q-9 -2 -10 -9 q9 1 10 9z" fill="#4cc06a"/><path d="M90 106 q9 -2 10 -9 q-9 1 -10 9z" fill="#3aa655"/></g>';
      s += '<g class="g5x-drops">';
      for (var i = 0; i < 5; i++) s += '<circle class="g5x-dp" data-x="' + (74 + i * 8) + '" data-y="' + (70 + i * 8) + '" cx="' + (74 + i * 8) + '" cy="' + (70 + i * 8) + '" r="2.4" fill="#4aa8e8"/>';
      s += "</g>";
      s += tx(90, 172, ar ? "كأس (أ) بها ماء" : "cup (A) with water", 10, "#0f6b60", "middle", "", ar);
      s += tx(230, 172, ar ? "كأس (ب) جافة" : "cup (B) dry", 10, "#8a6a3a", "middle", "", ar);
      s += tx(160, 20, ar ? "شروط متساوية إلا الماء" : "same conditions except water", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f3-2", {
      t: ["do seeds need water to germinate?", "هل تحتاج البذور إلى الماء لتنبت؟"],
      build: cups,
      caps: function (tab, ar) {
        return [ar ? "في كأس (أ): يوجد ماء، وباقي الشروط متساوية (هواء، درجة حرارة، ضوء)، فتنبت البذور." : "In cup (A) water is present and the other conditions are the same (air, temperature, light), so the seeds germinate.",
          ar ? "في كأس (ب): لا يوجد ماء، والبذور لا تنبت، فالنتيجة أن البذور تحتاج الماء لتبدأ الإنبات." : "In cup (B) there is no water and the seeds do not germinate, so seeds need water to begin germination."];
      },
      init: function (tab, root, st) { st.g = 0; },
      tick: function (tab, root, sec, st, ar) {
        var spr = root.querySelector(".g5x-sproutA");
        var cyc = (sec % 7) / 7;
        var g = cyc < 0.25 ? cyc / 0.25 : cyc < 0.85 ? 1 : 1 - (cyc - 0.85) / 0.15;
        if (spr) {
          spr.setAttribute("opacity", g > 0.02 ? "1" : "0");
          spr.setAttribute("transform", "translate(90,116) scale(" + (0.25 + 0.75 * g).toFixed(3) + ") translate(-90,-116)");
        }
        var dp = root.querySelectorAll(".g5x-dp"), i;
        for (i = 0; i < dp.length; i++) {
          var by = +dp[i].getAttribute("data-y");
          var y = 60 + (((by - 60) + 70 * sec * (0.35 + fr(i, 2) * 0.4)) % 58);
          dp[i].setAttribute("cy", y.toFixed(1));
          dp[i].setAttribute("opacity", y > 110 ? "0" : ".85");
        }
        var wet = root.querySelector(".g5x-wet");
        if (wet) wet.setAttribute("ry", (6 + 1.4 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(2));
        var sa = root.querySelector(".g5x-seedsA");
        if (sa) X.pulse(sa, 90, 119, 1 + 0.04 * Math.sin(2 * Math.PI * 0.8 * sec));
        var dripN = Math.floor(sec * 1.6);
        if (dripN !== st.g) { st.g = dripN; if (dripN % 3 === 0) { try { X.snd.tone(1200, 0.07, "sine", 0.03, 600); } catch (e) {} } }
      },
      quiz: [
        X.Q("في هذه التجربة، في أي كأس نبتت البذور؟", "In this experiment, in which cup did the seeds germinate?",
          "كأس (أ) التي بها ماء", "Cup (A), the one with water",
          "كأس (ب) الجافة", "Cup (B), the dry one",
          "في الكأسين معًا", "In both cups", 0,
          "البذور في الكأس التي بها ماء انتفخت ونبتت، أما في الكأس الجافة فلم تنبت، فالماء شرط لازم للإنبات.",
          "The seeds in the cup with water swelled and germinated, while the dry cup's seeds did not: water is necessary for germination."),
        X.Q("ما الشرط الذي تغيّر في هذه التجربة وباقي الشروط بقيت كما هي؟", "Which condition was changed while the others stayed the same?",
          "وجود الماء أو عدمه", "Whether water is present or not",
          "درجة الحرارة", "The temperature",
          "وجود الضوء", "The light", 0,
          "في المقارنة تحت نفس الشروط نغيّر شرطًا واحدًا فقط (الماء) ونثبّت باقي الشروط مثل الهواء ودرجة الحرارة والضوء.",
          "In a fair comparison we change only one condition (water) and keep the others, such as air, temperature and light, the same.")
      ]
    });
  })();
})();
