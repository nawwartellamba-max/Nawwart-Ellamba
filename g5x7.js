/* خامسة ابتدائي — تجارب: التبخر والتكاثف ودورة الماء */
(function () {
  var X = window.G5X;
  if (!X) return;
  var esc = X.esc, tx = X.tx, bg = X.bg, sp = X.sp, cl = X.cl, fr = X.fr, FX = X.FX;

  /* ============ f9-1: أين ذهب الماء؟ ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#fdf6e8");
      s += '<rect y="152" width="320" height="28" fill="#e8dfd0"/>';
      s += sp("sun", 286, 28, 0.9);
      s += '<g class="g5x-cupA"><path d="M46 106 h56 l-6 44 q-1 4 -5 4 h-34 q-4 0 -5 -4z" fill="#eaf6ff" fill-opacity=".55" stroke="#8fb6c9" stroke-width="2"/><rect class="g5x-wA" x="48" y="118" width="52" height="34" rx="3" fill="#4aa8e8" opacity=".75"/></g>';
      s += '<g class="g5x-cupB"><path d="M216 106 h56 l-6 44 q-1 4 -5 4 h-34 q-4 0 -5 -4z" fill="#eaf6ff" fill-opacity=".55" stroke="#8fb6c9" stroke-width="2"/><rect class="g5x-wB" x="218" y="118" width="52" height="34" rx="3" fill="#4aa8e8" opacity=".75"/><path class="g5x-wrap" d="M212 106 q28 -12 64 0" fill="#dff1f7" fill-opacity=".6" stroke="#8fb6c9" stroke-width="2"/>';
      for (var i = 0; i < 4; i++) s += '<circle class="g5x-bd" data-i="' + i + '" cx="' + (224 + i * 14) + '" cy="110" r="2.2" fill="#8fd6e8" opacity="0"/>';
      s += "</g>";
      for (var v = 0; v < 7; v++) s += '<circle class="g5x-vp" data-x="' + (54 + v * 7) + '" data-y="' + (96 + (v * 9) % 24) + '" cx="' + (54 + v * 7) + '" cy="' + (96 + (v * 9) % 24) + '" r="2.4" fill="#bcdff0"/>';
      s += tx(74, 172, ar ? "كأس مفتوحة" : "open cup", 9, "#0f6b60", "middle", "", ar);
      s += tx(244, 172, ar ? "كأس مغطاة ببلاستيك" : "covered cup", 9, "#0f6b60", "middle", "", ar);
      s += tx(160, 20, ar ? "الشمس تسبب التبخر" : "the Sun causes evaporation", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f9-1", {
      t: ["where did the water go?", "أين ذهب الماء؟"],
      build: scene,
      caps: function (tab, ar) {
        return [ar ? "في الكأس المفتوحة: تبخر جزء من الماء وتحول إلى بخار ماء انتشر في الهواء، لذلك قلّ مقدار الماء في الكأس." : "In the open cup some water evaporated into water vapour that spread into the air, so the amount of water in the cup decreased.",
          ar ? "في الكأس المغطاة: تكاثف بخار الماء على السطح الداخلي للبلاستيك وعاد إلى الكأس، فاحتفظت الكأس بنفس مقدار الماء تقريبًا." : "In the covered cup the vapour condensed on the inside of the plastic wrap and returned to the cup, so it kept almost the same amount of water."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var wA = root.querySelector(".g5x-wA"), wB = root.querySelector(".g5x-wB");
        var cyc = (sec % 9) / 9;
        if (wA) { var hA = 34 - 22 * cyc; wA.setAttribute("y", (152 - hA).toFixed(1)); wA.setAttribute("height", hA.toFixed(1)); }
        if (wB) { var hB = 34 - 2 * Math.sin(2 * Math.PI * cyc); wB.setAttribute("height", hB.toFixed(1)); wB.setAttribute("y", (152 - hB).toFixed(1)); }
        var vp = root.querySelectorAll(".g5x-vp"), i;
        for (i = 0; i < vp.length; i++) {
          var bx = +vp[i].getAttribute("data-x"), by = +vp[i].getAttribute("data-y");
          var y = 100 - ((sec * 16 + i * 11) % 70);
          vp[i].setAttribute("cy", y.toFixed(1));
          vp[i].setAttribute("cx", (bx + 3 * Math.sin(sec + i)).toFixed(1));
          vp[i].setAttribute("opacity", (0.15 + 0.55 * Math.min(1, (100 - y) / 60)).toFixed(2));
        }
        var bd = root.querySelectorAll(".g5x-bd"), j;
        for (j = 0; j < bd.length; j++) {
          var ph = (sec * 0.5 + j * 0.25) % 1;
          bd[j].setAttribute("opacity", (0.25 + 0.6 * Math.min(1, ph * 3)).toFixed(2));
          bd[j].setAttribute("r", (1.6 + 1.4 * ph).toFixed(2));
        }
        var n = Math.floor(sec * 1.2);
        if (n !== st.last) { st.last = n; try { X.snd.tone(1100, 0.07, "sine", 0.014, 700); } catch (e) {} }
      },
      quiz: [
        X.Q("ما التبخر؟", "What is evaporation?",
          "تحول الماء السائل إلى بخار ماء", "Liquid water changing into water vapour",
          "تحول بخار الماء إلى ماء سائل", "Water vapour changing into liquid water",
          "تحول الماء إلى ثلج", "Water changing into ice", 0,
          "التبخر هو العملية التي يتحول فيها الماء السائل إلى بخار ماء، ويحدث أسرع في الجو الحار وعند وجود الرياح.",
          "Evaporation is the process in which liquid water changes into water vapour; it happens faster in hot weather and when there is wind."),
        X.Q("لماذا نقص مقدار الماء في الكأس المفتوحة؟", "Why did the amount of water in the open cup decrease?",
          "لأن بخار الماء تبخر وانتشر في الهواء", "Because water vapour evaporated and spread into the air",
          "لأن الماء تسرب من الكأس", "Because water leaked out of the cup",
          "لأن الشمس شربت الماء", "Because the Sun drank the water", 0,
          "في الكأس المفتوحة تبخر جزء من الماء وتحول إلى بخار ماء انتشر في الهواء، لذلك قلّ مقدار الماء.",
          "In the open cup some water evaporated into vapour that spread into the air, so the amount of water decreased.")
      ]
    });
  })();

  /* ============ f9-2: من أين جاءت القطرات؟ ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#eef6fb");
      s += '<rect y="152" width="320" height="28" fill="#e8dfd0"/>';
      s += '<path d="M120 70 h80 l-8 78 q-1 4 -5 4 h-54 q-4 0 -5 -4z" fill="#eaf6ff" fill-opacity=".5" stroke="#8fb6c9" stroke-width="2"/>';
      s += '<rect x="122" y="86" width="76" height="62" rx="3" fill="#8fd6e8" opacity=".65"/>';
      s += '<g class="g5x-ice"><rect x="132" y="72" width="16" height="14" rx="3" fill="#dff1f7" stroke="#8fb6c9" stroke-width="1.6" transform="rotate(-12 140 79)"/><rect x="154" y="70" width="16" height="14" rx="3" fill="#dff1f7" stroke="#8fb6c9" stroke-width="1.6" transform="rotate(8 162 77)"/><rect x="172" y="74" width="14" height="12" rx="3" fill="#dff1f7" stroke="#8fb6c9" stroke-width="1.6" transform="rotate(-6 179 80)"/></g>';
      for (var i = 0; i < 6; i++) s += '<circle class="g5x-d" data-i="' + i + '" cx="' + (114 + (i % 2) * 92) + '" cy="' + (92 + i * 11) + '" r="2.6" fill="#4aa8e8" opacity="0"/>';
      for (var v = 0; v < 8; v++) s += '<circle class="g5x-vap" data-x="' + (60 + v * 26) + '" data-y="' + (50 + (v * 13) % 40) + '" cx="' + (60 + v * 26) + '" cy="' + (50 + (v * 13) % 40) + '" r="2.2" fill="#bcdff0" opacity=".5"/>';
      s += tx(160, 24, ar ? "بخار الماء في الهواء يلامس السطح البارد" : "water vapour in the air meets the cold surface", 10, "#0f8c80", "middle", "", ar);
      s += tx(160, 172, ar ? "قطرات على السطح الخارجي للكأس" : "droplets on the outside of the cup", 10, "#0f6b60", "middle", "", ar);
      return s;
    }
    X.reg("f9-2", {
      t: ["where did the water droplets come from?", "من أين جاءت قطرات الماء؟"],
      build: scene,
      caps: function (tab, ar) {
        return [ar ? "التكاثف هو العملية التي يتحول فيها بخار الماء إلى ماء سائل." : "Condensation is the process in which water vapour changes into liquid water.",
          ar ? "قطرات الماء على السطح الخارجي للكأس جاءت من بخار الماء الموجود في الهواء، عندما لامس سطح الكأس البارد تكاثف وتحول إلى قطرات، ومستوى الماء داخل الكأس لم يتغير." : "The droplets on the outside of the cup come from water vapour in the air: when it touches the cold surface of the cup it condenses into droplets, and the water level inside the cup does not change."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var ice = root.querySelector(".g5x-ice");
        if (ice) ice.setAttribute("transform", "translate(0," + (1.2 * Math.sin(2 * Math.PI * 0.35 * sec)).toFixed(2) + ")");
        var d = root.querySelectorAll(".g5x-d"), i;
        for (i = 0; i < d.length; i++) {
          var ph = (sec * 0.35 + i * 0.17) % 1;
          d[i].setAttribute("cy", (92 + i * 11 + ph * 14).toFixed(1));
          d[i].setAttribute("opacity", (0.25 + 0.65 * Math.sin(Math.PI * ph)).toFixed(2));
          d[i].setAttribute("r", (1.8 + 1.6 * ph).toFixed(2));
        }
        var vap = root.querySelectorAll(".g5x-vap"), j;
        for (j = 0; j < vap.length; j++) {
          var bx = +vap[j].getAttribute("data-x"), by = +vap[j].getAttribute("data-y");
          var x = bx + 14 * Math.sin(2 * Math.PI * 0.25 * sec + j);
          var y = by + 8 * Math.sin(2 * Math.PI * 0.35 * sec + j * 0.7);
          vap[j].setAttribute("cx", x.toFixed(1));
          vap[j].setAttribute("cy", y.toFixed(1));
          vap[j].setAttribute("opacity", (0.2 + 0.4 * Math.abs(Math.sin(sec * 0.8 + j))).toFixed(2));
        }
        var n = Math.floor(sec * 1.4);
        if (n !== st.last) { st.last = n; try { X.snd.tone(1300, 0.06, "sine", 0.012, 800); } catch (e) {} }
      },
      quiz: [
        X.Q("ما التكاثف؟", "What is condensation?",
          "تحول بخار الماء إلى ماء سائل", "Water vapour changing into liquid water",
          "تحول الماء السائل إلى بخار ماء", "Liquid water changing into water vapour",
          "تحول الماء إلى بخار بسرعة", "Water turning into vapour quickly", 0,
          "التكاثف هو العملية التي يتحول فيها بخار الماء إلى ماء سائل، ويحدث عند ملامسة بخار الماء لسطح بارد.",
          "Condensation is the process in which water vapour changes into liquid water, and it happens when vapour meets a cold surface."),
        X.Q("من أين جاءت القطرات على السطح الخارجي للكأس؟", "Where did the droplets on the outside of the cup come from?",
          "من بخار الماء في الهواء عندما لامس الكأس البارد", "From water vapour in the air that met the cold cup",
          "من الماء داخل الكأس بعد تسربه", "From water leaking out of the cup",
          "من الثلج الذائب", "From the melting ice", 0,
          "بخار الماء في الهواء لامس السطح البارد للكأس فتكاثف وتحول إلى قطرات، ولهذا لم يتغير مستوى الماء داخل الكأس.",
          "Water vapour in the air met the cup's cold surface and condensed into droplets, which is why the water level inside did not change.")
      ]
    });
  })();

  /* ============ f9-3: دورة الماء ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg("#e9f6ff");
      s += sp("sun", 40, 34, 1.05);
      s += '<rect y="132" width="320" height="48" fill="#4aa8e8" opacity=".75"/>';
      s += '<path d="M0 132 q24 -6 48 0 q24 6 48 0 q24 -6 48 0 q24 6 48 0 q24 -6 48 0 q24 6 48 0 q24 -6 32 0 v48 h-320z" fill="#5fb6ea"/>';
      s += '<path d="M204 132 l26 -34 l18 22 l16 -16 l30 28z" fill="#8f9aa3"/>';
      s += '<path d="M204 132 l26 -34 l10 13 l-8 21z" fill="#cfd8e0"/>';
      s += '<g class="g5x-cloud2">' + sp("cloud", 150, 62, 1.35) + "</g>";
      for (var i = 0; i < 8; i++) s += '<circle class="g5x-vp2" data-x="' + (40 + i * 20) + '" data-y="' + (120 - (i * 7) % 30) + '" cx="' + (40 + i * 20) + '" cy="' + (120 - (i * 7) % 30) + '" r="2.4" fill="#dff1f7" opacity=".7"/>';
      for (var r = 0; r < 6; r++) s += '<line class="g5x-rain" data-x="' + (120 + r * 9) + '" x1="' + (120 + r * 9) + '" y1="70" x2="' + (120 + r * 9) + '" y2="82" stroke="#4aa8e8" stroke-width="2.4" stroke-linecap="round" opacity="0"/>';
      s += '<path class="g5x-river" d="M226 140 q-30 8 -60 14 q-40 8 -80 4" fill="none" stroke="#7fc4de" stroke-width="6" stroke-linecap="round"/>';
      s += '<g class="g5x-lbl1">' + tx(58, 118, ar ? "١ تبخر" : "1 evaporation", 9, "#0f6b60", "middle", "", ar) + "</g>";
      s += '<g class="g5x-lbl2">' + tx(150, 40, ar ? "٢ تكوّن السحب" : "2 cloud formation", 9, "#0f6b60", "middle", "", ar) + "</g>";
      s += '<g class="g5x-lbl3">' + tx(160, 96, ar ? "٣ سقوط المطر" : "3 rainfall", 9, "#3a6a90", "middle", "", ar) + "</g>";
      s += '<g class="g5x-lbl4">' + tx(206, 166, ar ? "٤ عودة الماء" : "4 water returns", 9, "#0f6b60", "middle", "", ar) + "</g>";
      return s;
    }
    X.reg("f9-3", {
      t: ["the water cycle", "دورة الماء"],
      build: scene,
      caps: function (tab, ar) {
        return [ar ? "دورة الماء هي الحركة الدائرية المستمرة للماء على سطح كوكب الأرض." : "The water cycle is the continuous circular movement of water on the planet Earth.",
          ar ? "خطواتها: يتبخر الماء بفعل حرارة الشمس، فيصعد بخار الماء ويتكون السحب، ثم يسقط المطر، ثم يعود الماء إلى البحار والأنهار، وتتكرر الدورة." : "Its steps: the Sun's heat evaporates water, the vapour rises and clouds form, rain falls, then the water returns to the seas and rivers, and the cycle repeats."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var vp = root.querySelectorAll(".g5x-vp2"), i;
        for (i = 0; i < vp.length; i++) {
          var bx = +vp[i].getAttribute("data-x");
          var y = 128 - ((sec * 14 + i * 9) % 66);
          vp[i].setAttribute("cy", y.toFixed(1));
          vp[i].setAttribute("cx", (bx + 6 * Math.sin(sec * 0.8 + i)).toFixed(1));
          vp[i].setAttribute("opacity", (0.15 + 0.6 * Math.min(1, (128 - y) / 50)).toFixed(2));
        }
        var cl2 = root.querySelector(".g5x-cloud2");
        if (cl2) cl2.setAttribute("transform", "translate(" + (4 * Math.sin(2 * Math.PI * 0.2 * sec)).toFixed(1) + "," + (1.6 * Math.sin(2 * Math.PI * 0.4 * sec)).toFixed(1) + ")");
        var rain = root.querySelectorAll(".g5x-rain"), j;
        var cyc = (sec % 8) / 8;
        for (j = 0; j < rain.length; j++) {
          var on = cyc > 0.35 && cyc < 0.7;
          var y2 = 70 + (((sec * 90 + j * 12) % 66));
          rain[j].setAttribute("y1", y2.toFixed(1));
          rain[j].setAttribute("y2", (y2 + 11).toFixed(1));
          rain[j].setAttribute("opacity", on && y2 < 128 ? ".9" : "0");
        }
        var river = root.querySelector(".g5x-river");
        if (river) river.setAttribute("opacity", (0.35 + 0.4 * Math.abs(Math.sin(sec * 0.9))).toFixed(2));
        var labels = [".g5x-lbl1", ".g5x-lbl2", ".g5x-lbl3", ".g5x-lbl4"], k;
        for (k = 0; k < labels.length; k++) {
          var el = root.querySelector(labels[k]);
          if (el) el.setAttribute("opacity", (cyc > k * 0.25 && cyc < k * 0.25 + 0.35 ? "1" : ".45"));
        }
        var n = Math.floor(sec * 0.9);
        if (n !== st.last) { st.last = n; try { X.snd.noise(0.5, 800, 0.008, "bandpass"); } catch (e) {} }
      },
      amb: function () { X.snd.amb("noise", 480, 0.01, "f9-3"); },
      quiz: [
        X.Q("ما دورة الماء؟", "What is the water cycle?",
          "الحركة الدائرية المستمرة للماء على سطح الأرض", "The continuous circular movement of water on Earth",
          "تحول الماء إلى ثلج فقط", "Water turning into ice only",
          "سقوط المطر مرة واحدة", "Rain falling once", 0,
          "دورة الماء هي الحركة الدائرية المستمرة للماء على سطح كوكب الأرض، من البحر إلى السحاب إلى المطر وعودة إلى البحر.",
          "The water cycle is the continuous circular movement of water on Earth, from the sea to the clouds to rain and back to the sea."),
        X.Q("ما الترتيب الصحيح لخطوات دورة الماء؟", "What is the correct order of the water cycle steps?",
          "التبخر ← تكوّن السحب ← سقوط المطر ← عودة الماء", "Evaporation → cloud formation → rainfall → water returns",
          "سقوط المطر ← التبخر ← عودة الماء ← تكوّن السحب", "Rainfall → evaporation → water returns → cloud formation",
          "تكوّن السحب ← عودة الماء ← التبخر ← سقوط المطر", "Cloud formation → water returns → evaporation → rainfall", 0,
          "يتبخر الماء بحرارة الشمس، فيتكون السحاب، ثم يسقط المطر، ثم يعود الماء إلى البحار والأنهار وتتكرر الدورة.",
          "The Sun's heat evaporates water, clouds form, rain falls, then the water returns to seas and rivers and the cycle repeats.")
      ]
    });
  })();
})();
