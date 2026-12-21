/* خامسة ابتدائي — تجارب: الصفات الموروثة والنمو الصحي ونمو القطة والبيض */
(function () {
  var X = window.G5X;
  if (!X) return;
  var esc = X.esc, tx = X.tx, bg = X.bg, sp = X.sp, cl = X.cl, fr = X.fr, FX = X.FX;

  /* ============ f6-2: الصفات الموروثة ============ */
  (function () {
    var TABS = [["Eye color", "لون العين"], ["Hair color", "لون الشعر"], ["Skin color", "لون البشرة"], ["Shape", "الشكل"]];
    function face(x, y, s, eye, hair, skin, ar, cls) {
      var out = '<g class="' + (cls || "") + '" transform="translate(' + x + "," + y + ') scale(' + s + ')">';
      out += '<circle cx="0" cy="0" r="24" fill="' + skin + '" stroke="#c9a87a" stroke-width="1.6"/>';
      out += '<path d="M-24 -6 q4 -24 24 -24 q20 0 24 24 q-8 -12 -24 -12 q-16 0 -24 12z" fill="' + hair + '"/>';
      out += '<ellipse class="g5x-eye" cx="-9" cy="2" rx="4.6" ry="5" fill="#fff" stroke="#8a7a6a" stroke-width="1"/>';
      out += '<ellipse class="g5x-eye" cx="9" cy="2" rx="4.6" ry="5" fill="#fff" stroke="#8a7a6a" stroke-width="1"/>';
      out += '<circle cx="-9" cy="2" r="2.6" fill="' + eye + '"/><circle cx="9" cy="2" r="2.6" fill="' + eye + '"/>';
      out += '<path d="M-6 14 q6 5 12 0" fill="none" stroke="#a06a4a" stroke-width="1.6" stroke-linecap="round"/>';
      return out + "</g>";
    }
    function scene(tab, ar) {
      var s = bg("#eef8f6");
      var fatherEye = "#3a5a8a", motherEye = "#6b4a2a", childEye = "#4a5a6a";
      var fHair = "#2b1b12", mHair = "#6b4a2a", cHair = "#4a3020";
      var fSkin = "#e8c39a", mSkin = "#f2d3b0", cSkin = "#edcba4";
      if (tab === 0) { fatherEye = "#3a5a8a"; motherEye = "#3d7a3a"; childEye = "#3d6a5a"; }
      if (tab === 1) { fHair = "#2b1b12"; mHair = "#a8642a"; cHair = "#6b4526"; }
      if (tab === 2) { fSkin = "#d9a877"; mSkin = "#f6dcc0"; cSkin = "#e6c39c"; }
      s += face(70, 70, 1.15, fatherEye, fHair, fSkin, ar, "g5x-fa");
      s += face(250, 70, 1.15, motherEye, mHair, mSkin, ar, "g5x-mo");
      s += face(160, 128, 0.95, childEye, cHair, cSkin, ar, "g5x-ch");
      if (tab === 3) {
        s += '<ellipse class="g5x-shape" cx="160" cy="132" rx="30" ry="26" fill="none" stroke="#19b5a5" stroke-width="3" stroke-dasharray="5 4"/>';
      }
      s += tx(70, 118, ar ? "الأب" : "father", 10, "#0f6b60", "middle", "", ar);
      s += tx(250, 118, ar ? "الأم" : "mother", 10, "#0f6b60", "middle", "", ar);
      s += tx(160, 174, ar ? "الطفل يشبه أبويه" : "the child looks like the parents", 10, "#0f8c80", "middle", "", ar);
      s += '<path class="g5x-ln" d="M96 84 q32 20 44 34" fill="none" stroke="#19b5a5" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/>';
      s += '<path class="g5x-ln" d="M224 84 q-32 20 -44 34" fill="none" stroke="#19b5a5" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/>';
      return s;
    }
    X.reg("f6-2", {
      t: ["inherited features", "الصفات الموروثة"],
      tabs: TABS,
      build: scene,
      caps: function (tab, ar) {
        var what = [ar ? "لون العين" : "eye colour", ar ? "لون الشعر" : "hair colour", ar ? "لون البشرة" : "skin colour", ar ? "الشكل" : "shape"][tab];
        return [ar ? "الصفات الموروثة هي صفات يرثها الأبناء من الآباء، ومن أمثلتها: لون العين، ولون الشعر، ولون البشرة، والشكل." : "Inherited features are the features children inherit from their parents; examples are eye colour, hair colour, skin colour and shape.",
          ar ? "كل إنسان تبدأ حياته من أب وأم، والأبناء يشبهون آباءهم لأنهم يرثون بعض الصفات من الأب والأم، مثل " + what + "." : "Every human life begins from a father and a mother, and children look like their parents because they inherit features such as " + what + "."];
      },
      init: function (tab, root, st) { st.k = 0; },
      tick: function (tab, root, sec, st, ar) {
        var ch = root.querySelector(".g5x-ch"), fa = root.querySelector(".g5x-fa"), mo = root.querySelector(".g5x-mo");
        var b = 1.2 * Math.sin(2 * Math.PI * 0.6 * sec);
        if (ch) ch.setAttribute("transform", "translate(160,128) scale(" + (0.95 + 0.012 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(3) + ") translate(0," + b.toFixed(2) + ")");
        if (fa) fa.setAttribute("transform", "translate(70,70) scale(1.15) translate(0," + (0.8 * Math.sin(2 * Math.PI * 0.45 * sec)).toFixed(2) + ")");
        if (mo) mo.setAttribute("transform", "translate(250,70) scale(1.15) translate(0," + (0.8 * Math.sin(2 * Math.PI * 0.45 * sec + 1)).toFixed(2) + ")");
        var eyes = root.querySelectorAll(".g5x-eye"), i;
        var blink = (sec % 4.2) > 4.0 ? 0.25 : 1;
        for (i = 0; i < eyes.length; i++) eyes[i].setAttribute("ry", (5 * blink).toFixed(2));
        var sh = root.querySelector(".g5x-shape");
        if (sh) sh.setAttribute("transform", "translate(160,132) scale(" + (1 + 0.05 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(3) + ") translate(-160,-132)");
        var lns = root.querySelectorAll(".g5x-ln"), j;
        for (j = 0; j < lns.length; j++) lns[j].setAttribute("opacity", (0.35 + 0.4 * Math.abs(Math.sin(sec * 1.2 + j))).toFixed(2));
      },
      quiz: [
        X.Q("لماذا يشبه الأبناء آباءهم؟", "Why do children look like their parents?",
          "لأنهم يرثون بعض الصفات من الأب والأم", "Because they inherit some features from the father and mother",
          "لأنهم يعيشون في نفس البيت", "Because they live in the same house",
          "لأنهم يأكلون نفس الطعام", "Because they eat the same food", 0,
          "كل إنسان تبدأ حياته من أب وأم، والأبناء يشبهون آباءهم لأنهم يرثون بعض الصفات من الأب والأم.",
          "Every human life begins from a father and a mother, and children look like their parents because they inherit some features from them."),
        X.Q("أي مما يلي مثال على الصفات الموروثة؟", "Which of these is an example of an inherited feature?",
          "لون العين", "Eye colour",
          "اللغة التي يتعلمها الطفل", "The language a child learns",
          "اسم المدرسة", "The school's name", 0,
          "الصفات الموروثة هي التي يرثها الأبناء من الآباء، ومن أمثلتها لون العين ولون الشعر ولون البشرة والشكل.",
          "Inherited features are the ones children get from their parents; examples are eye colour, hair colour, skin colour and shape.")
      ]
    });
  })();

  /* ============ f6-3: شروط النمو الصحي ============ */
  (function () {
    var TABS = [["Healthy diet", "غذاء صحي"], ["Enough sleep", "نوم كافٍ"], ["Physical exercise", "تمارين رياضية"]];
    function scene(tab, ar) {
      var s = bg("#eef8f6");
      if (tab === 0) {
        s += '<rect y="140" width="320" height="40" fill="#e8dfd0"/>';
        s += '<rect x="96" y="120" width="128" height="10" rx="4" fill="#c98a5a"/>';
        s += '<g class="g5x-child"><circle cx="160" cy="72" r="16" fill="#f7d7b0" stroke="#c9a87a" stroke-width="1.6"/><path d="M144 68 q16 -18 32 0 q-8 -12 -16 -12 q-8 0 -16 12z" fill="#3b2a20"/><circle cx="154" cy="72" r="2" fill="#251f21"/><circle cx="166" cy="72" r="2" fill="#251f21"/><path class="g5x-mouth" d="M155 80 q5 5 10 0" fill="none" stroke="#a06a4a" stroke-width="2" stroke-linecap="round"/></g>';
        s += '<g class="g5x-plate"><ellipse cx="160" cy="122" rx="34" ry="8" fill="#fff" stroke="#d8d4d4" stroke-width="2"/></g>';
        s += '<g class="g5x-food">';
        s += '<circle cx="142" cy="118" r="5" fill="#e8554e"/><circle cx="154" cy="120" r="4.4" fill="#4cc06a"/><circle cx="166" cy="118" r="5" fill="#f0a91a"/><circle cx="178" cy="120" r="4.4" fill="#4cc06a"/>';
        s += "</g>";
        s += '<g class="g5x-milk"><rect x="222" y="100" width="18" height="26" rx="3" fill="#fff" stroke="#8fb6c9" stroke-width="2"/><rect x="222" y="112" width="18" height="14" rx="3" fill="#eaf6ff"/></g>';
        s += '<g class="g5x-fruit2"><circle cx="262" cy="118" r="9" fill="#e8554e"/><path d="M262 109 q4 -6 8 -6" stroke="#3a8a44" stroke-width="2" fill="none"/></g>';
        s += tx(160, 24, ar ? "غذاء به العناصر الغذائية التي يحتاجها الجسم" : "food with the nutrients the body needs", 10, "#0f8c80", "middle", "", ar);
      } else if (tab === 1) {
        s += '<rect y="120" width="320" height="60" fill="#dfe9f4"/>';
        s += '<circle cx="270" cy="34" r="16" fill="#f2e8b8"/><circle cx="262" cy="30" r="14" fill="#dfe9f4"/>';
        s += '<rect x="60" y="104" width="200" height="30" rx="8" fill="#8fa6b4"/><rect x="60" y="96" width="200" height="12" rx="6" fill="#cfe0e8"/>';
        s += '<g class="g5x-sleeper"><circle cx="120" cy="84" r="14" fill="#f7d7b0" stroke="#c9a87a" stroke-width="1.6"/><path d="M106 80 q14 -14 28 0 q-7 -10 -14 -10 q-7 0 -14 10z" fill="#3b2a20"/><path d="M112 86 q4 3 8 0" fill="none" stroke="#a06a4a" stroke-width="1.8"/><path d="M134 96 q40 -6 66 4" fill="none" stroke="#19b5a5" stroke-width="10" stroke-linecap="round" opacity=".35"/></g>';
        s += '<g class="g5x-z"><text x="150" y="66" font-size="15" font-weight="800" fill="#4a6fa5">z</text><text x="166" y="50" font-size="19" font-weight="800" fill="#4a6fa5">z</text><text x="186" y="34" font-size="23" font-weight="800" fill="#4a6fa5">z</text></g>';
        s += tx(160, 174, ar ? "النوم الكافي يعطي الجسم راحة" : "enough sleep gives the body rest", 10, "#0f8c80", "middle", "", ar);
      } else {
        s += '<rect y="140" width="320" height="40" fill="#dff0d8"/>';
        s += '<g class="g5x-runner"><circle cx="150" cy="70" r="14" fill="#f7d7b0" stroke="#c9a87a" stroke-width="1.6"/><path d="M136 66 q14 -14 28 0 q-7 -10 -14 -10 q-7 0 -14 10z" fill="#3b2a20"/><circle cx="145" cy="70" r="1.8" fill="#251f21"/><circle cx="155" cy="70" r="1.8" fill="#251f21"/>';
        s += '<line x1="150" y1="84" x2="150" y2="112" stroke="#19b5a5" stroke-width="5" stroke-linecap="round"/>';
        s += '<g class="g5x-ra1"><line x1="150" y1="90" x2="132" y2="100" stroke="#19b5a5" stroke-width="3.6" stroke-linecap="round"/></g>';
        s += '<g class="g5x-ra2"><line x1="150" y1="90" x2="170" y2="80" stroke="#19b5a5" stroke-width="3.6" stroke-linecap="round"/></g>';
        s += '<g class="g5x-rl1"><line x1="150" y1="112" x2="132" y2="138" stroke="#19b5a5" stroke-width="4" stroke-linecap="round"/></g>';
        s += '<g class="g5x-rl2"><line x1="150" y1="112" x2="170" y2="136" stroke="#19b5a5" stroke-width="4" stroke-linecap="round"/></g></g>';
        s += '<circle class="g5x-ball" cx="236" cy="120" r="11" fill="#f08a24" stroke="#c46a10" stroke-width="2"/>';
        s += tx(160, 168, ar ? "التمارين الرياضية تقوّي الجسم" : "exercise makes the body stronger", 10, "#0f8c80", "middle", "", ar);
      }
      return s;
    }
    X.reg("f6-3", {
      t: ["healthy growth", "النمو الصحي"],
      tabs: TABS,
      build: scene,
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "الغذاء الصحي يحتوي على العناصر الغذائية التي يحتاجها الجسم، مثل تناول الخضراوات والفواكه وشرب اللبن." : "A healthy diet contains the nutrients the body needs, such as eating vegetables and fruits and drinking milk."];
        if (tab === 1) return [ar ? "الحصول على نوم كافٍ من شروط النمو الصحي، لأن الجسم يحتاج إلى الراحة." : "Getting enough sleep is one of the conditions for healthy growth, because the body needs rest."];
        return [ar ? "ممارسة التمارين الرياضية من شروط النمو الصحي، لأنها تقوّي الجسم." : "Doing physical exercise is one of the conditions for healthy growth, because it makes the body stronger."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        if (tab === 0) {
          var child = root.querySelector(".g5x-child"), food = root.querySelector(".g5x-food");
          if (child) child.setAttribute("transform", "translate(0," + (1.6 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(2) + ")");
          if (food) {
            var ph = (sec % 2.2) / 2.2;
            var k = ph < 0.5 ? ph * 2 : (1 - ph) * 2;
            food.setAttribute("transform", "translate(" + (-4 * k).toFixed(2) + "," + (-26 * k).toFixed(2) + ") scale(" + (1 - 0.25 * k).toFixed(3) + ")");
            food.setAttribute("opacity", ph > 0.92 ? "0" : "1");
          }
          var m = root.querySelector(".g5x-mouth");
          if (m) m.setAttribute("d", "M155 80 q5 " + (3 + 3 * Math.abs(Math.sin(sec * 3))).toFixed(1) + " 10 0");
          var fr2 = root.querySelector(".g5x-fruit2");
          if (fr2) fr2.setAttribute("transform", "translate(0," + (1.2 * Math.sin(2 * Math.PI * 0.6 * sec)).toFixed(2) + ")");
        } else if (tab === 1) {
          var z = root.querySelector(".g5x-z");
          if (z) z.setAttribute("transform", "translate(0," + (-6 * ((sec % 3) / 3)).toFixed(2) + ")");
          if (z) z.setAttribute("opacity", (1 - (sec % 3) / 3.4).toFixed(2));
          var sl = root.querySelector(".g5x-sleeper");
          if (sl) sl.setAttribute("transform", "translate(0," + (0.9 * Math.sin(2 * Math.PI * 0.28 * sec)).toFixed(2) + ")");
        } else {
          var rn = root.querySelector(".g5x-runner");
          var p = 2 * Math.PI * 1.1 * sec;
          if (rn) rn.setAttribute("transform", "translate(0," + (-Math.abs(Math.sin(p)) * 5).toFixed(2) + ")");
          var a1 = root.querySelector(".g5x-ra1"), a2 = root.querySelector(".g5x-ra2"), l1 = root.querySelector(".g5x-rl1"), l2 = root.querySelector(".g5x-rl2");
          if (a1) a1.setAttribute("transform", "rotate(" + (26 * Math.sin(p)).toFixed(1) + " 150 90)");
          if (a2) a2.setAttribute("transform", "rotate(" + (-26 * Math.sin(p)).toFixed(1) + " 150 90)");
          if (l1) l1.setAttribute("transform", "rotate(" + (30 * Math.sin(p)).toFixed(1) + " 150 112)");
          if (l2) l2.setAttribute("transform", "rotate(" + (-30 * Math.sin(p)).toFixed(1) + " 150 112)");
          var ball = root.querySelector(".g5x-ball");
          if (ball) ball.setAttribute("transform", "translate(0," + (-Math.abs(Math.sin(p * 0.9)) * 34).toFixed(2) + ")");
        }
        var n = Math.floor(sec * (tab === 2 ? 2.2 : 0.7));
        if (n !== st.last) { st.last = n; try { X.snd.tone(tab === 2 ? 180 : 640, 0.05, tab === 2 ? "triangle" : "sine", 0.012); } catch (e) {} }
      },
      quiz: [
        X.Q("أي مما يلي يعتبر من شروط النمو الصحي؟", "Which of these is a condition for healthy growth?",
          "تناول غذاء صحي به خضراوات وفواكه ولبن", "Eating a healthy diet with vegetables, fruits and milk",
          "السهر معظم الليل", "Staying up most of the night",
          "عدم ممارسة أي حركة", "Avoiding all movement", 0,
          "الغذاء الصحي والحصول على نوم كافٍ وممارسة التمارين الرياضية من شروط النمو الصحي.",
          "A healthy diet, getting enough sleep and doing physical exercise are all conditions for healthy growth."),
        X.Q("بجانب الغذاء الصحي، ما الذي يحتاجه الجسم لينمو نموًا صحيًا؟", "Besides a healthy diet, what does the body need for healthy growth?",
          "نوم كافٍ وتمارين رياضية", "Enough sleep and physical exercise",
          "أكل الحلوى فقط", "Eating sweets only",
          "الجلوس أمام الشاشة طوال اليوم", "Sitting in front of a screen all day", 0,
          "الجسم يحتاج إلى غذاء صحي ونوم كافٍ وتمارين رياضية، وهذه هي الشروط الثلاثة للنمو الصحي.",
          "The body needs a healthy diet, enough sleep and physical exercise: these are the three conditions for healthy growth.")
      ]
    });
  })();

  /* ============ f7-1: مراحل نمو القطة ============ */
  (function () {
    var TABS = [["Newborn kitten", "قطة حديثة الولادة"], ["Small cat", "قطة صغيرة"], ["Adult cat", "قطة بالغة"]];
    function cat(x, y, s, ar, cls) {
      var out = '<g class="' + (cls || "") + '" transform="translate(' + x + "," + y + ') scale(' + s + ')">';
      out += '<ellipse cx="0" cy="0" rx="20" ry="12" fill="#c9a26b"/><circle cx="17" cy="-8" r="9" fill="#c9a26b"/>';
      out += '<path d="M12 -15 l-2 -8 l7 5z" fill="#c9a26b"/><path d="M22 -15 l4 -8 l2 7z" fill="#c9a26b"/>';
      out += '<circle cx="19" cy="-9" r="1.7" fill="#251f21"/><circle cx="23" cy="-6" r="1.2" fill="#e08b8b"/>';
      out += '<path class="g5x-tail" d="M-20 -2 q-14 -8 -10 -18" fill="none" stroke="#c9a26b" stroke-width="4" stroke-linecap="round"/>';
      out += '<g class="g5x-cl1"><line x1="-10" y1="10" x2="-10" y2="20" stroke="#a98450" stroke-width="3.4" stroke-linecap="round"/></g>';
      out += '<g class="g5x-cl2"><line x1="8" y1="10" x2="8" y2="20" stroke="#a98450" stroke-width="3.4" stroke-linecap="round"/></g>';
      return out + "</g>";
    }
    function scene(tab, ar) {
      var s = bg("#eef8f6");
      s += '<rect y="146" width="320" height="34" fill="#e8dfd0"/>';
      s += cat(104, 122, tab === 0 ? 1.15 : 1.25, ar, "g5x-mother");
      var sc = [0.62, 0.95, 1.35][tab];
      s += cat(tab === 2 ? 236 : 216, 136, sc, ar, "g5x-kit");
      s += '<line x1="40" y1="146" x2="40" y2="56" stroke="#c9b489" stroke-width="2"/>';
      var hh = [22, 46, 68][tab];
      s += '<rect class="g5x-bar" x="36" y="' + (146 - hh) + '" width="8" height="' + hh + '" rx="3" fill="#19b5a5" opacity=".65"/>';
      s += tx(104, 172, ar ? "الأم" : "mother", 9, "#8a6a3a", "middle", "", ar);
      s += tx(236, 172, ar ? TABS[tab][1] : TABS[tab][0], 9, "#0f6b60", "middle", "", ar);
      s += tx(160, 22, ar ? "حجم القطة الصغيرة يزداد مع الوقت" : "the kitten gets bigger over time", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f7-1", {
      t: ["stages of cat growth", "مراحل نمو القطة"],
      tabs: TABS,
      build: scene,
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "القطة حديثة الولادة: حجمها صغير، وتعتمد اعتمادًا كاملًا على الأم في الغذاء والرعاية." : "The newborn kitten is small and depends completely on its mother for food and care."];
        if (tab === 1) return [ar ? "القطة الصغيرة: حجمها متوسط، وتعتمد على الأم اعتمادًا جزئيًا في الغذاء والرعاية." : "The small cat has a medium size and depends partly on its mother for food and care."];
        return [ar ? "القطة البالغة: حجمها كبير، ولا تعتمد على الأم وتعيش مستقلة." : "The adult cat is large, does not depend on its mother and lives independently."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var kit = root.querySelector(".g5x-kit"), mo = root.querySelector(".g5x-mother");
        var p = 2 * Math.PI * 0.9 * sec;
        if (kit) kit.setAttribute("transform", "translate(" + (tab === 2 ? 236 : 216) + ",136) scale(" + [0.62, 0.95, 1.35][tab] + ") translate(0," + (-1.4 * Math.abs(Math.sin(p))).toFixed(2) + ")");
        if (mo) mo.setAttribute("transform", "translate(104,122) scale(" + (tab === 0 ? 1.15 : 1.25) + ") translate(0," + (0.8 * Math.sin(p * 0.5)).toFixed(2) + ")");
        var tails = root.querySelectorAll(".g5x-tail"), i;
        for (i = 0; i < tails.length; i++) {
          var bx = i === 0 ? -20 : -20;
          tails[i].setAttribute("transform", "rotate(" + (12 * Math.sin(2 * Math.PI * 0.7 * sec + i)).toFixed(1) + " -20 -2)");
        }
        var legs = root.querySelectorAll(".g5x-cl1, .g5x-cl2");
        for (i = 0; i < legs.length; i++) legs[i].setAttribute("transform", "rotate(" + (10 * Math.sin(p + i * 1.6)).toFixed(1) + " " + (i ? 8 : -10) + " 10)");
        var n = Math.floor(sec * 0.9);
        if (n !== st.last) { st.last = n; try { X.snd.tone(620, 0.12, "sine", 0.02, 880); } catch (e) {} }
      },
      quiz: [
        X.Q("كيف تعتمد القطة حديثة الولادة على أمها؟", "How does a newborn kitten depend on its mother?",
          "اعتمادًا كاملًا في الغذاء والرعاية", "Completely, for food and care",
          "اعتمادًا جزئيًا فقط", "Only partly",
          "لا تعتمد عليها إطلاقًا", "Not at all", 0,
          "القطة حديثة الولادة حجمها صغير وتعتمد اعتمادًا كاملًا على الأم في الغذاء والرعاية، ثم يقل هذا الاعتماد تدريجيًا مع النمو.",
          "A newborn kitten is small and depends completely on its mother for food and care; this dependence gradually decreases as it grows."),
        X.Q("ما صفة القطة البالغة؟", "What is true of the adult cat?",
          "لا تعتمد على الأم وتعيش مستقلة", "It does not depend on its mother and lives independently",
          "تعتمد على الأم في كل شيء", "It depends on its mother for everything",
          "حجمها أصغر من القطة حديثة الولادة", "It is smaller than a newborn kitten", 0,
          "القطة البالغة حجمها كبير، ولا تعتمد على الأم وتعيش مستقلة، أما حديثة الولادة فتعتمد عليها اعتمادًا كاملًا.",
          "The adult cat is large, does not depend on its mother and lives independently, while a newborn depends on her completely.")
      ]
    });
  })();

  /* ============ f7-2: حيوانات تبيض ============ */
  (function () {
    function scene(tab, ar) {
      var s = bg(tab === 2 ? "#eef8f6" : "#e6f4fb");
      if (tab !== 2) {
        s += '<rect y="120" width="320" height="60" fill="#9fd6ec" opacity=".55"/>';
        s += '<path d="M0 118 q30 -8 60 0 q30 8 60 0 q30 -8 60 0 q30 8 60 0 q30 -8 60 0" fill="none" stroke="#7fc4de" stroke-width="3"/>';
        s += '<g class="g5x-fishM">' + sp("fish", 96, 84, 1.8) + "</g>";
        for (var i = 0; i < 12; i++) s += '<ellipse class="g5x-egg" data-x="' + (100 + (i * 13) % 90) + '" data-y="' + (90 + (i * 11) % 40) + '" cx="' + (100 + (i * 13) % 90) + '" cy="' + (90 + (i * 11) % 40) + '" rx="3.4" ry="4.4" fill="#fff8e6" stroke="#e8d9a8" stroke-width="1"/>';
        if (tab === 1) {
          for (var j = 0; j < 4; j++) s += '<g class="g5x-fry" data-x="' + (200 + j * 22) + '" data-y="' + (100 + (j % 2) * 26) + '">' + sp("fry", 200 + j * 22, 100 + (j % 2) * 26, 1.2) + "</g>";
        }
        s += tx(160, 22, ar ? (tab === 0 ? "السمكة الأم تطلق عددًا كبيرًا من البيض" : "بعد فترة يفقس البيض وتخرج صغار تسبح") : (tab === 0 ? "the mother fish releases a huge amount of eggs" : "after a while the eggs hatch and the fry swim"), 10, "#0f8c80", "middle", "", ar);
        s += tx(96, 168, ar ? "السمكة الأم" : "mother fish", 9, "#0f6b60", "middle", "", ar);
      } else {
        s += '<rect y="120" width="320" height="60" fill="#e8dfd0"/>';
        s += sp("fish", 82, 96, 1.4);
        s += '<g class="g5x-cat2"><ellipse cx="230" cy="104" rx="22" ry="13" fill="#c9a26b"/><circle cx="248" cy="96" r="10" fill="#c9a26b"/><path d="M242 88 l-2 -8 l7 5z" fill="#c9a26b"/><path d="M252 88 l4 -8 l2 7z" fill="#c9a26b"/><circle cx="250" cy="95" r="1.7" fill="#251f21"/></g>';
        s += tx(82, 168, ar ? "السمكة: تبيض عددًا كبيرًا ولا تحمل صغارها" : "fish: lays many eggs, carries no young", 9, "#0f6b60", "middle", "", ar);
        s += tx(236, 168, ar ? "القطة: تلد وتعتني بصغارها" : "cat: gives birth and cares for its young", 9, "#8a6a3a", "middle", "", ar);
        s += tx(160, 22, ar ? "مقارنة بين القطة والسمكة" : "comparing the cat and the fish", 10, "#0f8c80", "middle", "", ar);
      }
      return s;
    }
    X.reg("f7-2", {
      t: ["animals that lay eggs", "حيوانات تبيض"],
      tabs: [["Mother fish", "السمكة الأم"], ["Hatching", "الفقس"], ["Cat and fish", "القطة والسمكة"]],
      build: scene,
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "الحيوانات التي تبيض لا تحمل صغارها داخل جسمها، ومن أمثلتها: الدجاجة والسلحفاة والبط والسمك." : "Animals that lay eggs do not carry their young inside their bodies; examples are the chicken, turtle, duck and fish.",
          ar ? "السمكة الأم تطلق عددًا كبيرًا جدًا من البيض في الماء." : "The mother fish releases a huge amount of eggs into the water."];
        if (tab === 1) return [ar ? "بعد فترة من الوقت يفقس البيض، أي تخرج صغار الأسماك من البيض وتُطلق في الماء وتبدأ في السباحة." : "After some time the eggs hatch: the young fish come out of the eggs, are released into the water and start to swim.",
          ar ? "الفقس هو عملية خروج صغار الحيوانات من البيض." : "Hatching is the process in which young animals come out of eggs."];
        return [ar ? "القطة تلد صغارًا مكتملة النمو وتحملهم داخل جسمها وتعتني بهم، أما السمكة فتضع عددًا كبيرًا من البيض في الماء ولا تحمل صغارها." : "The cat gives birth to fully grown young, carries them inside her body and cares for them, while the fish lays many eggs in the water and does not carry its young."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var fm = root.querySelector(".g5x-fishM");
        if (fm) fm.setAttribute("transform", "translate(" + (6 * Math.sin(2 * Math.PI * 0.3 * sec)).toFixed(1) + "," + (3 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(1) + ")");
        var eggs = root.querySelectorAll(".g5x-egg"), i;
        for (i = 0; i < eggs.length; i++) {
          var bx = +eggs[i].getAttribute("data-x"), by = +eggs[i].getAttribute("data-y");
          eggs[i].setAttribute("cy", (by + 4 * Math.sin(2 * Math.PI * 0.4 * sec + i)).toFixed(1));
          eggs[i].setAttribute("cx", (bx + 6 * Math.sin(2 * Math.PI * 0.25 * sec + i * 0.6)).toFixed(1));
        }
        var fry = root.querySelectorAll(".g5x-fry"), j;
        for (j = 0; j < fry.length; j++) {
          var fx = +(fry[j].getAttribute("data-x") || 0), fy = +(fry[j].getAttribute("data-y") || 0);
          fry[j].setAttribute("transform", "translate(" + (fx + 10 * Math.sin(2 * Math.PI * 0.4 * sec + j)).toFixed(1) + "," + (fy + 3 * Math.cos(2 * Math.PI * 0.6 * sec + j)).toFixed(1) + ")");
        }
        var c2 = root.querySelector(".g5x-cat2");
        if (c2) c2.setAttribute("transform", "translate(0," + (1.2 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(2) + ")");
        var n = Math.floor(sec * 0.8);
        if (n !== st.last) { st.last = n; try { X.snd.tone(1000, 0.06, "sine", 0.012, 1400); } catch (e) {} }
      },
      quiz: [
        X.Q("ما الفقس؟", "What is hatching?",
          "عملية خروج صغار الحيوانات من البيض", "The process in which young animals come out of eggs",
          "عملية وضع البيض في الماء", "The process of laying eggs in water",
          "عملية تغير لون البيض", "The eggs changing colour", 0,
          "الفقس هو العملية التي تخرج فيها صغار الحيوانات من البيض، كما يحدث في بيض السمكة بعد فترة من الوقت.",
          "Hatching is the process in which young animals come out of the eggs, as happens with fish eggs after some time."),
        X.Q("كم عدد البيض الذي تطلقه السمكة الأم في الماء؟", "How many eggs does the mother fish release into the water?",
          "عددًا كبيرًا جدًا", "A huge number",
          "بيضة واحدة فقط", "Only one egg",
          "ثلاث بيضات", "Three eggs", 0,
          "السمكة الأم تطلق عددًا كبيرًا جدًا من البيض في الماء، وبعد فترة يفقس البيض وتخرج صغار تبدأ في السباحة.",
          "The mother fish releases a huge number of eggs into the water; after a while they hatch and the young swim away.")
      ]
    });
  })();
})();
