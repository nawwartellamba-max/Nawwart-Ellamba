/* خامسة ابتدائي — تجارب الفصل الأول: العظام والعضلات والحركة */
(function () {
  var X = window.G5X;
  if (!X) return;
  var esc = X.esc, tx = X.tx, bg = X.bg, sp = X.sp, cl = X.cl, fr = X.fr, FX = X.FX;

  /* ============ f1-1: عضلتا الذراع ============ */
  (function () {
    function build(tab, ar) {
      var s = bg("#eef8f6");
      s += '<line x1="46" y1="112" x2="150" y2="112" stroke="#f3ead8" stroke-width="12" stroke-linecap="round"/>';
      s += '<line x1="46" y1="112" x2="150" y2="112" stroke="#c9b489" stroke-width="4" stroke-linecap="round"/>';
      s += '<circle cx="46" cy="112" r="10" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/>';
      s += '<g class="g5x-fa"><line x1="150" y1="112" x2="238" y2="112" stroke="#f3ead8" stroke-width="12" stroke-linecap="round"/>';
      s += '<line x1="150" y1="112" x2="238" y2="112" stroke="#c9b489" stroke-width="4" stroke-linecap="round"/>';
      s += '<circle cx="248" cy="112" r="10" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/></g>';
      s += '<ellipse class="g5x-in" cx="98" cy="96" rx="34" ry="11" fill="#f0b3b3" stroke="#8e2b20" stroke-width="1.6"/>';
      s += '<ellipse class="g5x-out" cx="98" cy="128" rx="34" ry="11" fill="#f0b3b3" stroke="#8e2b20" stroke-width="1.6"/>';
      s += '<circle class="g5x-joint" cx="150" cy="112" r="5.5" fill="#fff" stroke="#8a7a6a" stroke-width="2"/>';
      s += tx(98, 70, ar ? "العضلة الأمامية" : "inner muscle", 11, "#8e2b20", "middle", "", ar);
      s += '<text class="g5x-st1" x="98" y="82" font-size="10" font-weight="700" text-anchor="middle" fill="#8e2b20">' + (tab === 0 ? (ar ? "منقبضة" : "contracted") : (ar ? "منبسطة" : "relaxed")) + '</text>';
      s += tx(98, 154, ar ? "العضلة الخلفية" : "outer muscle", 11, "#8e2b20", "middle", "", ar);
      s += '<text class="g5x-st2" x="98" y="142" font-size="10" font-weight="700" text-anchor="middle" fill="#8e2b20">' + (tab === 0 ? (ar ? "منبسطة" : "relaxed") : (ar ? "منقبضة" : "contracted")) + '</text>';
      s += '<g class="g5x-arr" opacity="0">' + sp("arrow", 118, 96, 1) + "</g>";
      s += tx(160, 24, ar ? "اضغط: ثني أو فرد" : "Press: bend or stretch", 11, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f1-1", {
      t: ["the two muscles of the arm", "عضلتا الذراع"],
      tabs: [["Bend", "ثني الذراع"], ["Stretch", "فرد الذراع"]],
      build: build,
      caps: function (tab, ar) {
        return tab === 0
          ? [ar ? "عند ثني الذراع: العضلة الأمامية تنقبض فتصبح أقصر وأكثر صلابة وتشد العظم، والعضلة الخلفية تنبسط فتصبح أطول وأكثر لينًا." : "Bending the arm: the inner muscle contracts, becoming shorter and harder, and pulls the bone; the outer muscle relaxes and becomes longer and softer.",
             ar ? "العضلات تعمل في أزواج متعاكسة: عضلة تنقبض والأخرى تنبسط، وبذلك يتحرك العظم." : "Muscles work in opposite pairs: one contracts while the other relaxes, so the bone moves."]
          : [ar ? "عند فرد الذراع: العضلة الخلفية تنقبض فتصبح أقصر وأكثر صلابة، والعضلة الأمامية تنبسط فتصبح أطول وأكثر لينًا." : "Stretching the arm: the outer muscle contracts and becomes shorter and harder, while the inner muscle relaxes.",
             ar ? "العضلات لا تدفع العظم، لكنها تشده عندما تنقبض." : "Muscles do not push the bone; they pull it when they contract."];
      },
      init: function (tab, root, st) { st.tab = tab; st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var fa = root.querySelector(".g5x-fa"), inn = root.querySelector(".g5x-in"), out = root.querySelector(".g5x-out");
        var bend = tab === 0;
        var ang = (bend ? -62 : 0) + 6 * Math.sin(2 * Math.PI * 0.42 * sec);
        if (fa) fa.setAttribute("transform", "rotate(" + ang.toFixed(2) + " 150 112)");
        var p = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.9 * sec);
        if (inn) {
          inn.setAttribute("ry", (bend ? 8.5 + 3.4 * p : 11.5 - 1.6 * p).toFixed(2));
          inn.setAttribute("rx", (bend ? 34 - 4 * p : 34 + 1.5 * p).toFixed(2));
          inn.setAttribute("fill", bend ? "#e08b8b" : "#f5c6c6");
        }
        if (out) {
          out.setAttribute("ry", (bend ? 11.5 - 1.6 * p : 8.5 + 3.4 * p).toFixed(2));
          out.setAttribute("rx", (bend ? 34 + 1.5 * p : 34 - 4 * p).toFixed(2));
          out.setAttribute("fill", bend ? "#f5c6c6" : "#e08b8b");
        }
        var s1 = root.querySelector(".g5x-st1"), s2 = root.querySelector(".g5x-st2");
        if (s1) s1.textContent = ar ? (bend ? "منقبضة" : "منبسطة") : (bend ? "contracted" : "relaxed");
        if (s2) s2.textContent = ar ? (bend ? "منبسطة" : "منقبضة") : (bend ? "relaxed" : "contracted");
        var arr = root.querySelector(".g5x-arr");
        if (arr) {
          arr.setAttribute("opacity", (0.35 + 0.5 * p).toFixed(2));
          var k = bend ? 1 : -1;
          arr.setAttribute("transform", "translate(" + (96 + 14 * p) + ",96) scale(" + k + ",1)");
        }
        var beat = Math.floor(sec * 1.1);
        if (beat !== st.last) { st.last = beat; if (st.beat) { try { X.snd.tone(72, 0.09, "sine", 0.02, 58); } catch (e) {} } st.beat = 1; }
      },
      act: function (tab, root, act, btn, st, ar) {
        if (act === "go") { X.TAB["f1-1"] = (X.TAB["f1-1"] + 1) % 2; FX.whoosh(X.TAB["f1-1"] === 0); }
      },
      tools: function (tab, ar) { return X.tool("go", ar ? "التبديل: ثني / فرد" : "Switch: bend / stretch", true); },
      quiz: [
        X.Q("عند ثني الذراع، ماذا يحدث للعضلة الأمامية؟", "When you bend the arm, what happens to the inner muscle?",
          "تنقبض فتصبح أقصر وأكثر صلابة", "It contracts: shorter and harder",
          "تنبسط فتصبح أطول وأكثر لينًا", "It relaxes: longer and softer",
          "تبقى كما هي بدون تغيير", "It stays exactly the same", 0,
          "عند الثني تنقبض العضلة الأمامية وتشد العظم، وفي نفس الوقت تنبسط العضلة الخلفية.",
          "When bending, the inner muscle contracts and pulls the bone, while the outer muscle relaxes."),
        X.Q("كيف تعمل العضلتان معًا لتحريك العظم؟", "How do the two muscles work together to move the bone?",
          "في أزواج متعاكسة: واحدة تنقبض والأخرى تنبسط", "As opposite pairs: one contracts, the other relaxes",
          "كلتاهما تنقبض في نفس الوقت دائمًا", "Both always contract at the same time",
          "العضلة تدفع العظم دفعًا", "A muscle pushes the bone", 0,
          "العضلات تعمل في أزواج متعاكسة، والعضلة لا تدفع العظم لكنها تشده عندما تنقبض.",
          "Muscles work in opposite pairs; a muscle pulls the bone when it contracts, it does not push it.")
      ]
    });
  })();

  /* ============ f1-2: مفاصل الجسم ============ */
  (function () {
    var TABS = [["Shoulder", "مفصل الكتف"], ["Elbow", "مفصل الكوع"], ["Wrist", "مفصل المعصم"], ["Hip", "مفصل الفخذ"], ["Knee", "مفصل الركبة"], ["Ankle", "مفصل الكاحل"], ["Cartilage", "الغضروف"]];
    function figure(ar) {
      var s = bg("#eef8f6");
      s += '<circle cx="160" cy="34" r="14" fill="#f7d7b0" stroke="#c9a87a" stroke-width="2"/>';
      s += '<line x1="160" y1="48" x2="160" y2="100" stroke="#c9b489" stroke-width="7" stroke-linecap="round"/>';
      s += '<g class="g5x-armR"><line x1="160" y1="60" x2="186" y2="88" stroke="#c9b489" stroke-width="6" stroke-linecap="round"/><g class="g5x-foreR"><line x1="186" y1="88" x2="196" y2="112" stroke="#c9b489" stroke-width="5.5" stroke-linecap="round"/><circle cx="198" cy="118" r="5" fill="#f7d7b0" stroke="#c9a87a" stroke-width="1.6"/></g></g>';
      s += '<g class="g5x-armL"><line x1="160" y1="60" x2="134" y2="88" stroke="#c9b489" stroke-width="6" stroke-linecap="round"/><g class="g5x-foreL"><line x1="134" y1="88" x2="124" y2="112" stroke="#c9b489" stroke-width="5.5" stroke-linecap="round"/><circle cx="122" cy="118" r="5" fill="#f7d7b0" stroke="#c9a87a" stroke-width="1.6"/></g></g>';
      s += '<g class="g5x-legR"><line x1="160" y1="100" x2="172" y2="130" stroke="#c9b489" stroke-width="6.5" stroke-linecap="round"/><g class="g5x-shinR"><line x1="172" y1="130" x2="176" y2="158" stroke="#c9b489" stroke-width="6" stroke-linecap="round"/><g class="g5x-footR"><line x1="176" y1="158" x2="188" y2="162" stroke="#c9b489" stroke-width="5" stroke-linecap="round"/></g></g></g>';
      s += '<g class="g5x-legL"><line x1="160" y1="100" x2="148" y2="130" stroke="#c9b489" stroke-width="6.5" stroke-linecap="round"/><g class="g5x-shinL"><line x1="148" y1="130" x2="144" y2="158" stroke="#c9b489" stroke-width="6" stroke-linecap="round"/><g class="g5x-footL"><line x1="144" y1="158" x2="132" y2="162" stroke="#c9b489" stroke-width="5" stroke-linecap="round"/></g></g></g>';
      s += '<circle class="g5x-ring" cx="160" cy="60" r="10" fill="none" stroke="#ed313e" stroke-width="3" opacity="0"/>';
      s += tx(160, 22, ar ? "المفصل المختار باللون الأحمر" : "the chosen joint in red", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    function cartilage(ar) {
      var s = bg("#eef8f6");
      s += '<path d="M40 34 h70 v40 q0 12 12 12 h8 v40 h-90z" fill="#f3ead8" stroke="#c9b489" stroke-width="2"/>';
      s += '<path d="M280 146 h-70 v-40 q0 -12 -12 -12 h-8 v-40 h90z" fill="#f3ead8" stroke="#c9b489" stroke-width="2"/>';
      s += '<rect class="g5x-cart" x="120" y="86" width="80" height="10" rx="5" fill="#8fd6c4" stroke="#19b5a5" stroke-width="2"/>';
      s += '<circle class="g5x-heat" cx="130" cy="80" r="3" fill="#ed313e" opacity="0"/>';
      s += '<circle class="g5x-heat" cx="160" cy="80" r="3" fill="#ed313e" opacity="0"/>';
      s += '<circle class="g5x-heat" cx="190" cy="80" r="3" fill="#ed313e" opacity="0"/>';
      s += tx(160, 24, ar ? "الغضروف وسادة بين طرفي العظمين" : "cartilage: a cushion between bone ends", 11, "#0f8c80", "middle", "", ar);
      s += tx(160, 160, ar ? "الاحتكاك يقل فتتآكل العظام أقل" : "less rubbing, less wear", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f1-2", {
      t: ["joints in the body", "مفاصل الجسم"],
      tabs: TABS,
      build: function (tab, ar) { return tab === 6 ? cartilage(ar) : figure(ar); },
      caps: function (tab, ar) {
        var c = [
          [ar ? "مفصل الكتف يرفع الذراع ويسمح بالحركة في أكثر من اتجاه: أمامًا وخلفًا وجانبيًا وحركات دائرية." : "The shoulder joint raises the arm and allows movement in more than one direction: forward, backward, sideways and circular.", ar ? "لاحظ أن الذراع تدور دورانًا كاملًا حول الكتف." : "The arm turns a full circle around the shoulder."],
          [ar ? "مفصل الكوع يسمح بحركة في اتجاه واحد فقط: ثني الذراع وفردها." : "The elbow joint allows movement in one direction only: bending and stretching the arm.", ar ? "الكوع لا يدور دورانًا كاملًا مثل الكتف." : "The elbow does not turn a full circle like the shoulder."],
          [ar ? "مفصل المعصم يساعد على تحريك كف اليد في أكثر من اتجاه." : "The wrist joint helps move the palm of the hand.", ar ? "المعصم يسمح بثني الكف وفرده وإمالته." : "The wrist lets the palm bend, stretch and tilt."],
          [ar ? "مفصل الفخذ يساعد على الوقوف والجلوس والمشي والجري، ويسمح بالحركة في أكثر من اتجاه." : "The hip joint helps you stand, sit, walk and run, and allows movement in more than one direction.", ar ? "الساق تدور دورانًا كاملًا حول مفصل الفخذ." : "The leg turns a full circle at the hip."],
          [ar ? "مفصل الركبة يسمح بحركة في اتجاه واحد: ثني الساق وفردها عند المشي والجلوس." : "The knee joint allows movement in one direction: bending and stretching the leg.", ar ? "الركبة تثني الساق وتفردها في اتجاه واحد." : "The knee bends and stretches the leg in one direction."],
          [ar ? "مفصل الكاحل يسمح بتحريك القدم لأعلى ولأسفل عند المشي." : "The ankle joint lets the foot move up and down when you walk.", ar ? "حركة القدم في اتجاه واحد." : "The foot moves in one direction."],
          [ar ? "الغضروف وسادة بين طرفي العظمين تقلل الاحتكاك بينهما، فتحمي العظام من التآكل أثناء الحركة." : "Cartilage is a cushion between the ends of bones that reduces rubbing, protecting bones from wearing out during movement.", ar ? "كلما قل الاحتكاك قل تآكل العظام." : "Less rubbing means less wear."]
        ];
        return c[tab] || [];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var ring = root.querySelector(".g5x-ring");
        var spots = [[160, 60], [134, 88], [122, 112], [160, 100], [148, 130], [144, 158]];
        if (ring) {
          if (tab < 6) { ring.setAttribute("cx", spots[tab][0]); ring.setAttribute("cy", spots[tab][1]); ring.setAttribute("r", (9 + 2.5 * Math.sin(sec * 4)).toFixed(2)); ring.setAttribute("opacity", ".9"); }
          else ring.setAttribute("opacity", "0");
        }
        var aR = root.querySelector(".g5x-armR"), fR = root.querySelector(".g5x-foreR");
        var aL = root.querySelector(".g5x-armL"), fL = root.querySelector(".g5x-foreL");
        var lR = root.querySelector(".g5x-legR"), sR = root.querySelector(".g5x-shinR"), ftR = root.querySelector(".g5x-footR");
        var lL = root.querySelector(".g5x-legL"), sL = root.querySelector(".g5x-shinL"), ftL = root.querySelector(".g5x-footL");
        var o = 2 * Math.PI * 0.22 * sec;
        if (aR) aR.setAttribute("transform", tab === 0 ? "rotate(" + (o * 57.3).toFixed(1) + " 160 60)" : "rotate(" + (6 * Math.sin(o * 2)).toFixed(1) + " 160 60)");
        if (aL) aL.setAttribute("transform", tab === 0 ? "rotate(" + (-o * 57.3).toFixed(1) + " 160 60)" : "rotate(" + (-6 * Math.sin(o * 2)).toFixed(1) + " 160 60)");
        if (fR) fR.setAttribute("transform", tab === 1 ? "rotate(" + (52 + 46 * Math.sin(o * 2)).toFixed(1) + " 186 88)" : "rotate(" + (8 * Math.sin(o * 2)).toFixed(1) + " 186 88)");
        if (fL) fL.setAttribute("transform", tab === 1 ? "rotate(" + (-(52 + 46 * Math.sin(o * 2))).toFixed(1) + " 134 88)" : "rotate(" + (-8 * Math.sin(o * 2)).toFixed(1) + " 134 88)");
        if (lR) lR.setAttribute("transform", tab === 3 ? "rotate(" + (o * 57.3).toFixed(1) + " 160 100)" : "rotate(" + (4 * Math.sin(o * 2)).toFixed(1) + " 160 100)");
        if (lL) lL.setAttribute("transform", tab === 3 ? "rotate(" + (-o * 57.3).toFixed(1) + " 160 100)" : "rotate(" + (-4 * Math.sin(o * 2)).toFixed(1) + " 160 100)");
        if (sR) sR.setAttribute("transform", tab === 4 ? "rotate(" + (-(48 + 42 * Math.sin(o * 2))).toFixed(1) + " 172 130)" : "");
        if (sL) sL.setAttribute("transform", tab === 4 ? "rotate(" + (48 + 42 * Math.sin(o * 2)).toFixed(1) + " 148 130)" : "");
        if (ftR) ftR.setAttribute("transform", tab === 5 ? "rotate(" + (24 * Math.sin(o * 3)).toFixed(1) + " 176 158)" : "");
        if (ftL) ftL.setAttribute("transform", tab === 5 ? "rotate(" + (-24 * Math.sin(o * 3)).toFixed(1) + " 144 158)" : "");
        if (tab === 2) { if (fR) fR.setAttribute("transform", "rotate(" + (28 * Math.sin(o * 3)).toFixed(1) + " 186 88)"); if (fL) fL.setAttribute("transform", "rotate(" + (-28 * Math.sin(o * 3)).toFixed(1) + " 134 88)"); }
        if (tab === 6) {
          var cart = root.querySelector(".g5x-cart"), hs = root.querySelectorAll(".g5x-heat"), i;
          var q = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.7 * sec);
          if (cart) { cart.setAttribute("height", (8 + 6 * q).toFixed(2)); cart.setAttribute("y", (92 - 3 * q).toFixed(2)); }
          for (i = 0; i < hs.length; i++) hs[i].setAttribute("opacity", "0");
          if (q > 0.94 && st.last !== Math.floor(sec * 0.7)) { st.last = Math.floor(sec * 0.7); try { X.snd.noise(0.14, 700, 0.02, "bandpass"); } catch (e) {} }
        }
        if (st.last === -1) st.last = 0;
        if (tab !== 6) {
          var tickN = Math.floor(sec * 0.9);
          if (tickN !== st.tk) { st.tk = tickN; try { X.snd.tone(tab < 3 ? 320 : 240, 0.05, "triangle", 0.012); } catch (e) {} }
        }
      },
      quiz: [
        X.Q("أي المفاصل التالية يسمح بالحركة في أكثر من اتجاه؟", "Which of these joints allows movement in more than one direction?",
          "مفصل الكتف", "The shoulder joint",
          "مفصل الكوع", "The elbow joint",
          "مفصل الركبة", "The knee joint", 0,
          "مفصل الكتف يسمح بالحركة أمامًا وخلفًا وجانبيًا وحركات دائرية، أما الكوع والركبة فيسمحان بحركة في اتجاه واحد.",
          "The shoulder allows forward, backward, sideways and circular movement, while the elbow and knee allow movement in one direction."),
        X.Q("ما وظيفة الغضروف بين طرفي العظمين؟", "What does the cartilage between two bone ends do?",
          "يقلل الاحتكاك بين العظمين فيحميهما من التآكل", "It reduces rubbing between the bones, protecting them from wearing out",
          "يزيد الاحتكاك حتى تثبت العظام", "It increases rubbing so the bones stay fixed",
          "يصنع خلايا الدم الحمراء", "It makes red blood cells", 0,
          "الغضروف وسادة بين طرفي العظمين تقلل الاحتكاك، فتحمي العظام من التآكل أثناء الحركة.",
          "Cartilage is a cushion between bone ends that reduces friction, protecting the bones from wear during movement.")
      ]
    });
  })();

  /* ============ f1-3: أجزاء الهيكل العظمي ============ */
  (function () {
    function build(tab, ar) {
      var s = bg("#eef8f6");
      s += '<circle class="g5x-skull" cx="160" cy="40" r="18" fill="#f3ead8" stroke="#b9a07a" stroke-width="2.5"/>';
      s += '<ellipse class="g5x-brain" cx="160" cy="40" rx="10" ry="8" fill="#f3b0c0"/>';
      s += '<rect x="152" y="56" width="16" height="8" rx="3" fill="#e2d4b8" stroke="#b9a07a" stroke-width="1.6"/>';
      s += '<g class="g5x-ribs">';
      var i;
      for (i = 0; i < 5; i++) s += '<path class="g5x-rib" d="M160 ' + (70 + i * 9) + ' q' + (-26 - i) + ' 2 ' + (-28 - i) + ' 14" fill="none" stroke="#d9c9a6" stroke-width="3.4" stroke-linecap="round"/><path class="g5x-rib" d="M160 ' + (70 + i * 9) + ' q' + (26 + i) + ' 2 ' + (28 + i) + ' 14" fill="none" stroke="#d9c9a6" stroke-width="3.4" stroke-linecap="round"/>';
      s += "</g>";
      s += '<ellipse class="g5x-heart" cx="154" cy="86" rx="7" ry="6" fill="#e8554e"/>';
      s += '<ellipse class="g5x-lung" cx="172" cy="84" rx="8" ry="9" fill="#f6b9c9" opacity=".85"/>';
      s += '<g class="g5x-spine">';
      for (i = 0; i < 7; i++) s += '<rect class="g5x-vert" x="157" y="' + (60 + i * 11) + '" width="6" height="8" rx="2.4" fill="#e2d4b8" stroke="#b9a07a" stroke-width="1.4"/>';
      s += "</g>";
      s += '<line x1="160" y1="137" x2="160" y2="160" stroke="#d9c9a6" stroke-width="5" stroke-linecap="round"/>';
      s += '<g class="g5x-glow" opacity="0"><circle cx="160" cy="40" r="26" fill="none" stroke="#19b5a5" stroke-width="3"/></g>';
      s += '<g class="g5x-glow2" opacity="0"><ellipse cx="160" cy="90" rx="34" ry="28" fill="none" stroke="#19b5a5" stroke-width="3"/></g>';
      s += '<g class="g5x-glow3" opacity="0"><rect x="150" y="56" width="20" height="86" rx="10" fill="none" stroke="#19b5a5" stroke-width="3"/></g>';
      s += tx(160, 174, ar ? "اضغط على الجزء الذي تريد معرفته" : "Tap a part to learn about it", 10, "#0f8c80", "middle", "", ar);
      return s;
    }
    X.reg("f1-3", {
      t: ["parts of the skeleton", "أجزاء الهيكل العظمي"],
      tabs: [["Skull", "الجمجمة"], ["Ribs", "الضلوع"], ["Backbone", "العمود الفقري"]],
      build: build,
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "الجمجمة: توجد في منطقة الرأس، وتتكون من عظام قوية تعمل مثل الخوذة، ووظيفتها حماية المخ وهو عضو لين." : "The skull: found in the head region, made of strong bones that act like a helmet, and it protects the brain, a soft organ."];
        if (tab === 1) return [ar ? "الضلوع: توجد في منطقة الصدر، وهي عظام رقيقة على جانبي الصدر تشكل شبه قفص، ووظيفتها حماية القلب والرئتين." : "The ribs: found in the chest region, thin bones on both sides forming a cage, and they protect the heart and lungs."];
        return [ar ? "العمود الفقري: يوجد في منطقة الظهر، ويتكون من عظام صغيرة بارزة مصطفة رأسيًا، ويعمل كعمود يسند الجسم كله ويمنحه مرونة تساعده على الانحناء والحركة." : "The backbone: found in the back region, made of small bumpy bones in one vertical line; it acts as a pillar supporting the whole body and gives it flexibility."];
      },
      init: function (tab, root, st) { st.last = -1; },
      tick: function (tab, root, sec, st, ar) {
        var g1 = root.querySelector(".g5x-glow"), g2 = root.querySelector(".g5x-glow2"), g3 = root.querySelector(".g5x-glow3");
        var blink = 0.35 + 0.45 * Math.sin(2 * Math.PI * 0.8 * sec);
        if (g1) g1.setAttribute("opacity", tab === 0 ? blink.toFixed(2) : "0");
        if (g2) g2.setAttribute("opacity", tab === 1 ? blink.toFixed(2) : "0");
        if (g3) g3.setAttribute("opacity", tab === 2 ? blink.toFixed(2) : "0");
        var brain = root.querySelector(".g5x-brain"), heart = root.querySelector(".g5x-heart"), lung = root.querySelector(".g5x-lung");
        if (brain) { var bp = 1 + 0.06 * Math.sin(2 * Math.PI * 1.3 * sec); X.pulse(brain, 160, 40, bp); }
        var breath = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.34 * sec);
        var ribs = root.querySelectorAll(".g5x-rib"), i;
        for (i = 0; i < ribs.length; i++) {
          var side = i % 2 ? 1 : -1, k = Math.floor(i / 2);
          ribs[i].setAttribute("transform", "translate(160," + (70 + k * 9) + ") scale(" + (1 + side * 0.05 * breath).toFixed(3) + ",1) translate(-160," + (-(70 + k * 9)) + ")");
        }
        if (heart) { var hp = 1 + 0.16 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * 1.1 * sec)), 6); X.pulse(heart, 154, 86, hp); }
        if (lung) { var lp = 1 + 0.1 * breath; X.pulse(lung, 172, 84, lp); }
        var verts = root.querySelectorAll(".g5x-vert");
        for (i = 0; i < verts.length; i++) {
          var swayA = tab === 2 ? 5 * Math.sin(2 * Math.PI * 0.5 * sec - i * 0.4) : 1.2 * Math.sin(2 * Math.PI * 0.5 * sec - i * 0.4);
          verts[i].setAttribute("transform", "translate(" + (160 + swayA).toFixed(2) + "," + (64 + i * 11) + ") translate(-160,-" + (64 + i * 11) + ")");
        }
        var beat = Math.floor(sec * 1.1);
        if (beat !== st.last) { st.last = beat; try { X.snd.tone(66, 0.1, "sine", 0.022, 52); } catch (e) {} }
      },
      quiz: [
        X.Q("أي جزء من الهيكل العظمي يحمي المخ؟", "Which part of the skeleton protects the brain?",
          "الجمجمة", "The skull",
          "الضلوع", "The ribs",
          "العمود الفقري", "The backbone", 0,
          "الجمجمة في منطقة الرأس وتتكون من عظام قوية تعمل مثل الخوذة فتحمي المخ.",
          "The skull is in the head region and is made of strong bones acting like a helmet that protect the brain."),
        X.Q("ماذا يمنح العمود الفقري الجسم بالإضافة إلى أنه يسنده؟", "Besides supporting the body, what does the backbone give it?",
          "مرونة تساعد الجسم على الانحناء والحركة", "Flexibility that helps the body bend and move",
          "حماية المخ", "Protection for the brain",
          "القدرة على التنفس", "The ability to breathe", 0,
          "العمود الفقري يعمل كعمود يسند الجسم كله، ويمنحه مرونة تساعد على الانحناء والحركة في اتجاهات مختلفة.",
          "The backbone acts as a pillar supporting the whole body and gives it flexibility to bend and move in different directions.")
      ]
    });
  })();

  /* ============ f1-4: حركة الحيوانات ============ */
  (function () {
    function animal(kind, ar) {
      var s = bg("#eef8f6");
      s += X.ground(140, "#dff0d8");
      if (kind === 0) {
        s += '<g class="g5x-body"><ellipse cx="160" cy="112" rx="30" ry="18" fill="#e8d3b8"/><circle cx="192" cy="96" r="13" fill="#e8d3b8"/><path d="M186 84 l-4 -16 l12 8z" fill="#e8d3b8"/><path d="M200 84 l6 -15 l4 14z" fill="#e8d3b8"/><circle cx="197" cy="94" r="2.2" fill="#251f21"/><circle cx="130" cy="112" r="8" fill="#fff" stroke="#d8c3a8" stroke-width="1.6"/></g>';
        s += '<g class="g5x-legB"><path d="M138 124 q-6 14 4 18 q10 2 8 -8" fill="none" stroke="#d8c3a8" stroke-width="7" stroke-linecap="round"/></g>';
        s += '<g class="g5x-legF"><path d="M182 124 q-4 16 6 20 q10 2 8 -8" fill="none" stroke="#d8c3a8" stroke-width="7" stroke-linecap="round"/></g>';
        s += tx(160, 30, ar ? "أرجل خلفية طويلة وقوية للقفز" : "long strong hind legs for jumping", 11, "#0f8c80", "middle", "", ar);
      } else if (kind === 1) {
        s += '<g class="g5x-body"><ellipse cx="160" cy="108" rx="34" ry="16" fill="#c9a26b"/><circle cx="196" cy="94" r="12" fill="#c9a26b"/><path d="M190 84 l-2 -12 l9 6z" fill="#c9a26b"/><circle cx="200" cy="92" r="2" fill="#251f21"/><path d="M126 100 q-12 -6 -16 -14" fill="none" stroke="#c9a26b" stroke-width="5" stroke-linecap="round"/></g>';
        s += '<g class="g5x-l1"><line x1="140" y1="120" x2="138" y2="140" stroke="#a98450" stroke-width="5" stroke-linecap="round"/></g>';
        s += '<g class="g5x-l2"><line x1="152" y1="120" x2="150" y2="140" stroke="#a98450" stroke-width="5" stroke-linecap="round"/></g>';
        s += '<g class="g5x-l3"><line x1="176" y1="120" x2="178" y2="140" stroke="#a98450" stroke-width="5" stroke-linecap="round"/></g>';
        s += '<g class="g5x-l4"><line x1="188" y1="120" x2="190" y2="140" stroke="#a98450" stroke-width="5" stroke-linecap="round"/></g>';
        s += tx(160, 30, ar ? "أربع أرجل تمشي وتجري بثبات" : "four legs for steady walking and running", 11, "#0f8c80", "middle", "", ar);
      } else {
        s += '<g class="g5x-body"><ellipse cx="160" cy="110" rx="30" ry="15" fill="#9aa7b4"/><circle cx="190" cy="96" r="11" fill="#9aa7b4"/><path d="M185 87 l-3 -11 l9 6z" fill="#9aa7b4"/><circle cx="194" cy="94" r="1.8" fill="#251f21"/><path d="M130 106 q-14 -10 -12 -22" fill="none" stroke="#9aa7b4" stroke-width="5" stroke-linecap="round"/></g>';
        s += '<g class="g5x-l1"><line x1="144" y1="122" x2="142" y2="140" stroke="#7f8b97" stroke-width="5" stroke-linecap="round"/></g>';
        s += '<g class="g5x-l2"><line x1="156" y1="122" x2="154" y2="140" stroke="#7f8b97" stroke-width="5" stroke-linecap="round"/></g>';
        s += '<g class="g5x-l3"><line x1="172" y1="122" x2="174" y2="140" stroke="#7f8b97" stroke-width="5" stroke-linecap="round"/></g>';
        s += '<g class="g5x-l4"><line x1="184" y1="122" x2="186" y2="140" stroke="#7f8b97" stroke-width="5" stroke-linecap="round"/></g>';
        s += tx(160, 30, ar ? "عضلات ومفاصل مرنة للقفز والتسلق" : "flexible muscles and joints for jumping and climbing", 11, "#0f8c80", "middle", "", ar);
      }
      s += '<circle class="g5x-j1" cx="138" cy="124" r="4" fill="none" stroke="#ed313e" stroke-width="2.4" opacity="0"/>';
      s += '<circle class="g5x-j2" cx="178" cy="124" r="4" fill="none" stroke="#ed313e" stroke-width="2.4" opacity="0"/>';
      return s;
    }
    X.reg("f1-4", {
      t: ["how animals move", "حركة الحيوانات"],
      tabs: [["Rabbit", "الأرنب"], ["Dog", "الكلب"], ["Cat", "القطة"]],
      build: function (tab, ar) { return animal(tab, ar); },
      caps: function (tab, ar) {
        if (tab === 0) return [ar ? "الأرنب له أرجل خلفية طويلة وقوية تساعده على القفز بسرعة." : "The rabbit has long, strong hind legs that help it jump quickly.", ar ? "مثل الإنسان، للأرنب عظام وعضلات ومفاصل، لكن شكل جسمه وطريقة حركته يختلفان." : "Like humans, a rabbit has bones, muscles and joints, but its body shape and way of moving differ."];
        if (tab === 1) return [ar ? "الكلب له أرجل تساعده على المشي والجري بثبات." : "The dog's limbs help it walk and run steadily.", ar ? "مفاصل الأرجل تعمل مع العضلات فتحرك العظام." : "The leg joints work with the muscles to move the bones."];
        return [ar ? "القطة لها عضلات ومفاصل مرنة تساعدها على القفز والتسلق والحركة بخفة." : "The cat has flexible muscles and joints that help it jump, climb and move lightly.", ar ? "الحيوانات تختلف في شكل الجسم وطريقة الحركة، لكنها تشترك في العظام والعضلات والمفاصل." : "Animals differ in body shape and way of moving, but share bones, muscles and joints."];
      },
      init: function (tab, root, st) { st.tab = tab; },
      tick: function (tab, root, sec, st, ar) {
        var body = root.querySelector(".g5x-body");
        var p = 2 * Math.PI * 0.9 * sec;
        if (body) {
          if (tab === 0) body.setAttribute("transform", "translate(0," + (-Math.abs(Math.sin(p * 0.5)) * 12).toFixed(2) + ")");
          else body.setAttribute("transform", "translate(0," + (-1.6 * Math.sin(p)).toFixed(2) + ")");
        }
        var legs = ["g5x-l1", "g5x-l2", "g5x-l3", "g5x-l4"], i;
        for (i = 0; i < legs.length; i++) {
          var el = root.querySelector("." + legs[i]);
          if (!el) continue;
          var ph = i * Math.PI / 2;
          if (tab === 0) {
            el.setAttribute("transform", "rotate(" + (18 * Math.sin(p * 0.5 + ph)).toFixed(1) + " 150 124)");
          } else el.setAttribute("transform", "rotate(" + (22 * Math.sin(p + ph)).toFixed(1) + " " + (138 + i * 16) + " 122)");
        }
        var lb = root.querySelector(".g5x-legB"), lf = root.querySelector(".g5x-legF");
        if (lb) lb.setAttribute("transform", "rotate(" + (20 * Math.sin(p * 0.5)).toFixed(1) + " 138 124)");
        if (lf) lf.setAttribute("transform", "rotate(" + (20 * Math.sin(p * 0.5 + 1.4)).toFixed(1) + " 182 124)");
        var j1 = root.querySelector(".g5x-j1"), j2 = root.querySelector(".g5x-j2");
        var bl = 0.3 + 0.5 * Math.abs(Math.sin(p * 0.5));
        if (j1) j1.setAttribute("opacity", bl.toFixed(2));
        if (j2) j2.setAttribute("opacity", bl.toFixed(2));
        var step = Math.floor(sec * 2.4);
        if (step !== st.step) { st.step = step; try { X.snd.tone(tab === 0 ? 150 : 210, 0.04, "triangle", 0.012); } catch (e) {} }
      },
      quiz: [
        X.Q("لماذا للأرنب أرجل خلفية طويلة وقوية؟", "Why does a rabbit have long, strong hind legs?",
          "لتساعده على القفز بسرعة", "To help it jump quickly",
          "ليسبح في الماء", "To swim in water",
          "ليتسلق الأشجار ببطء", "To climb trees slowly", 0,
          "الأرنب له أرجل خلفية طويلة وقوية تساعد على القفز السريع، وهذا من اختلافات طريقة الحركة بين الحيوانات.",
          "A rabbit's long, strong hind legs help it jump quickly; this is one of the differences in how animals move."),
        X.Q("في أي شيء تتشابه الحيوانات مثل الكلب والأرنب مع الإنسان؟", "In what way are animals like the dog and the rabbit similar to humans?",
          "في وجود العظام والعضلات والمفاصل", "They have bones, muscles and joints",
          "في وجود الريش على الجسم", "They have feathers on the body",
          "في طريقة السباحة فقط", "Only in the way they swim", 0,
          "أجسام بعض الحيوانات تشبه جسم الإنسان في وجود العظام والعضلات والمفاصل التي تساعدها على الحركة.",
          "Some animals' bodies are like the human body in having bones, muscles and joints that help them move.")
      ]
    });
  })();
})();
