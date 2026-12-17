/* تحدي السرعة — نوّرت اللمبة
   لعبة أسئلة سريعة لرابعة ابتدائي (عربي وإنجليزي).
   ملف مستقل تمامًا: مش بيلمس أي حاجة في التطبيق الأساسي. */
(function () {
  "use strict";

  var ROUND = 10;   /* عدد أسئلة الجولة */
  var SECS = 10;    /* ثواني السؤال */

  var RAW = window.SPD || { ar: [], en: [] };

  /* أيقونات صغيرة بدل الإيموجي عشان تطلع زي ما هي على كل الأجهزة */
  var I_BOLT =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.6 1.8 4 14.2h5.6L8.4 22.2 20 9.4h-6.2z" fill="#ffc83d" stroke="#251f21" stroke-width="1.7" stroke-linejoin="round"/></svg>';
  var I_CLOCK =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" fill="#e8f9f6" stroke="#19b5a5" stroke-width="2"/><path d="M12 7v5.4l3.4 2" fill="none" stroke="#0f8c80" stroke-width="2.2" stroke-linecap="round"/></svg>';
  var I_CHECK =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="#19b5a5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- نصوص الواجهة ---------- */
  var TXT = {
    ar: {
      title: "تحدي السرعة",
      tag: "رابعة ابتدائي",
      lead: "جاوب بسرعة قبل ما الوقت يخلص",
      time: "الوقت",
      r1: "أسئلة من منهج رابعة ابتدائي",
      r2: "10 ثواني لكل سؤال",
      r3: "لو الوقت خلص، الإجابة الصح بتظهر",
      start: "يلا نبدأ",
      home: "الرئيسية",
      qn: "سؤال {i} من {n}",
      sc: "صح: {s}",
      secs: "ثانية",
      correct: "صح!",
      wrong: "مش صح",
      timeup: "الوقت خلص!",
      answer: "الإجابة الصح: {a}",
      next: "السؤال اللي بعده",
      done: "خلصت التحدي!",
      best: "أفضل نتيجة: {b} من {n}",
      newbest: "رقم قياسي جديد!",
      again: "العب تاني",
      say10: "أسطورة السرعة!",
      say8: "ممتاز جدًا!",
      say6: "كويس، تقدر أحسن",
      say4: "محتاج تدريب شوية",
      say0: "يلا نجرب تاني",
      foot: "الأسئلة من منهج العلوم — رابعة ابتدائي • نوّرت اللمبة",
      bname: "نوّرت اللمبة",
      bteach: "أ/إيمان فؤاد",
      btag: "العلوم حولك في كل مكان!",
      ttl: "تحدي السرعة | نوّرت اللمبة"
    },
    en: {
      title: "Speed Challenge",
      tag: "Grade 4",
      lead: "Answer fast before the time runs out",
      time: "Time",
      r1: "Questions from the Grade 4 curriculum",
      r2: "10 seconds for every question",
      r3: "If time runs out, the right answer shows",
      start: "Let's go",
      home: "Home",
      qn: "Question {i} of {n}",
      sc: "Correct: {s}",
      secs: "sec",
      correct: "Correct!",
      wrong: "Not right",
      timeup: "Time's up!",
      answer: "Right answer: {a}",
      next: "Next question",
      done: "Challenge finished!",
      best: "Best score: {b} of {n}",
      newbest: "New record!",
      again: "Play again",
      say10: "Speed legend!",
      say8: "Excellent!",
      say6: "Good, you can do better",
      say4: "Needs a little practice",
      say0: "Let's try again",
      foot: "Questions from the Grade 4 science curriculum • Nawwart El-Lamba",
      bname: "Nawwart El-Lamba",
      bteach: "Ms/Eman Fouad",
      btag: "Science is all around you!",
      ttl: "Speed Challenge | Nawwart El-Lamba"
    }
  };

  var lang = "ar";
  try {
    var sv = localStorage.getItem("sci-lang");
    if (sv === "ar" || sv === "en") lang = sv;
  } catch (e) {}

  var game = document.getElementById("game");

  /* ---------- تحويل البيانات ---------- */
  function parse(list) {
    var out = [];
    var lines = (list || []).join("\n").split("\n");
    lines.forEach(function (line) {
      if (typeof line !== "string" || line.indexOf("|") < 0) return;
      var p = line.split("|");
      var r = parseInt(p[p.length - 1], 10);
      var opts = p.slice(1, p.length - 1);
      if (!p[0] || opts.length < 2 || !(r >= 0 && r < opts.length)) return;
      out.push({ q: p[0], o: opts, r: r });
    });
    return out;
  }
  var DB = { ar: parse(RAW.ar), en: parse(RAW.en) };

  /* ---------- حالة اللعبة ---------- */
  var state = "start";
  var round = [];
  var idx = 0;
  var score = 0;
  var picked = -1;
  var locked = false;
  var timedOut = false;
  var raf = 0;
  var t0 = 0;
  var autoNext = 0;

  function t(key, vars) {
    var s = (TXT[lang] && TXT[lang][key]) || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace("{" + k + "}", vars[k]);
      });
    }
    return s;
  }
  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = a[i];
      a[i] = a[j];
      a[j] = x;
    }
    return a;
  }

  /* ---------- الجولة ---------- */
  function newRound() {
    var pool = shuffle(DB[lang].slice());
    var n = Math.min(ROUND, pool.length);
    round = pool.slice(0, n).map(function (item) {
      var opts = item.o.map(function (txt, i) {
        return { t: txt, ok: i === item.r };
      });
      shuffle(opts);
      var right = 0;
      opts.forEach(function (o, i) {
        if (o.ok) right = i;
      });
      return { q: item.q, o: opts, r: right };
    });
    idx = 0;
    score = 0;
    state = "play";
  }

  /* ---------- الشاشات ---------- */
  function headHtml() {
    return (
      '<div class="spdhead"><span class="bolt">' +
      I_BOLT +
      "</span><h1>" +
      esc(t("title")) +
      '</h1><span class="stage-tag">' +
      esc(t("tag")) +
      "</span></div>"
    );
  }

  function startHtml() {
    return (
      headHtml() +
      '<p class="intro" style="text-align:center;margin:10px 0 4px">' +
      esc(t("lead")) +
      "</p>" +
      '<div class="rules pop">' +
      '<div class="rule"><b>10</b><span>' +
      esc(t("r1")) +
      "</span></div>" +
      '<div class="rule"><b class="ic">' +
      I_CLOCK +
      "</b><span>" +
      esc(t("r2")) +
      "</span></div>" +
      '<div class="rule"><b class="ic">' +
      I_CHECK +
      "</b><span>" +
      esc(t("r3")) +
      "</span></div>" +
      "</div>" +
      '<button type="button" class="startbtn" data-act="start">' +
      esc(t("start")) +
      '<span class="bb">' +
      I_BOLT +
      "</span></button>" +
      '<a class="homelink" href="index.html">' +
      esc(t("home")) +
      "</a>"
    );
  }

  function playHtml() {
    var q = round[idx];
    var html =
      '<div class="topbar"><span class="qnum">' +
      esc(t("qn", { i: idx + 1, n: round.length })) +
      '</span><span class="sc">' +
      esc(t("sc", { s: score })) +
      "</span></div>" +
      '<div class="timer" id="timer"><i id="bar"></i></div>' +
      '<div class="timerline"><span>' +
      esc(t("time")) +
      '</span><span class="secs"><span id="left">' +
      SECS +
      "</span> " +
      esc(t("secs")) +
      "</span></div>" +
      '<div class="qcard pop" id="qcard"><img class="qbulb" id="bulb" src="nl-bulb-think.png" alt="">' +
      '<p class="qtext">' +
      esc(q.q) +
      "</p></div>" +
      '<div class="opts2" id="opts">';
    q.o.forEach(function (o, i) {
      html +=
        '<button type="button" class="choice2" data-act="pick" data-v="' +
        i +
        '"><span class="k">' +
        (i + 1) +
        "</span><span>" +
        esc(o.t) +
        "</span></button>";
    });
    html += '</div><div class="fb" id="fb" aria-live="polite"></div>';
    return html;
  }

  function resultHtml() {
    var n = round.length;
    var pct = n ? score / n : 0;
    var stars = pct === 1 ? 5 : pct >= 0.8 ? 4 : pct >= 0.6 ? 3 : pct >= 0.4 ? 2 : 1;
    var say = pct === 1 ? "say10" : pct >= 0.8 ? "say8" : pct >= 0.6 ? "say6" : pct >= 0.4 ? "say4" : "say0";
    var best = bestScore();
    var isNew = score > best && score > 0;
    if (isNew) saveBest(score);
    best = Math.max(best, score);
    return (
      '<div class="finish pop">' +
      '<div class="brandline"><img src="' +
      (pct >= 0.8 ? "nl-bulb-happy.png" : pct >= 0.4 ? "nl-bulb-think.png" : "nl-bulb-sad.png") +
      '" alt=""></div>' +
      '<h2 style="margin:0">' +
      esc(t("done")) +
      "</h2>" +
      '<p class="big" dir="ltr">' +
      score +
      " / " +
      n +
      "</p>" +
      '<div class="stars">' +
      new Array(stars + 1).join("\u2605") +
      "</div>" +
      '<p class="say">' +
      esc(t(say)) +
      "</p>" +
      (isNew ? '<p class="say" style="color:#f08a24">' + esc(t("newbest")) + "</p>" : "") +
      '<div><span class="best">' +
      esc(t("best", { b: best, n: n })) +
      "</span></div>" +
      '<div class="btns2">' +
      '<button type="button" class="startbtn" data-act="start">' +
      esc(t("again")) +
      '<span class="bb">' +
      I_BOLT +
      "</span></button>" +
      '<a class="again2" href="index.html">' +
      esc(t("home")) +
      "</a></div></div>"
    );
  }

  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t("ttl");
    document.getElementById("bname").textContent = t("bname");
    document.getElementById("bteach").textContent = t("bteach");
    document.getElementById("btag").textContent = t("btag");
    document.getElementById("foot").textContent = t("foot");
    Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) {
      b.className = b.getAttribute("data-lang") === lang ? "on" : "";
    });
    if (state === "start") game.innerHTML = startHtml();
    else if (state === "play") {
      game.innerHTML = playHtml();
      startTimer();
    } else game.innerHTML = resultHtml();
  }

  /* ---------- المؤقت ---------- */
  function startTimer() {
    cancelAnimationFrame(raf);
    t0 = performance.now();
    locked = false;
    picked = -1;
    timedOut = false;
    tick();
  }
  function tick() {
    if (state !== "play") return;
    var el = performance.now() - t0;
    var left = Math.max(0, SECS * 1000 - el);
    var bar = document.getElementById("bar");
    var box = document.getElementById("timer");
    var num = document.getElementById("left");
    if (bar) bar.style.width = (left / (SECS * 1000)) * 100 + "%";
    if (num) num.textContent = Math.ceil(left / 1000);
    if (box) box.className = "timer" + (left <= 3000 ? " danger" : left <= 6000 ? " warn" : "");
    if (left <= 0) {
      answer(-1);
      return;
    }
    raf = requestAnimationFrame(tick);
  }
  function stopTimer() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  /* ---------- الإجابة ---------- */
  function answer(i) {
    if (locked || state !== "play") return;
    locked = true;
    stopTimer();
    picked = i;
    timedOut = i < 0;
    var q = round[idx];
    var good = i === q.r;
    if (good) score++;

    var timerBox = document.getElementById("timer");
    if (timerBox) timerBox.classList.add("frozen");

    var buttons = document.querySelectorAll("#opts .choice2");
    Array.prototype.forEach.call(buttons, function (b, k) {
      b.disabled = true;
      if (k === q.r) b.classList.add("ok");
      else if (k === i) b.classList.add("no");
      else b.classList.add("dim");
    });

    var bulb = document.getElementById("bulb");
    if (bulb) bulb.src = good ? "nl-bulb-happy.png" : "nl-bulb-sad.png";

    var fb = document.getElementById("fb");
    var msg = good ? t("correct") : timedOut ? t("timeup") : t("wrong");
    if (fb) {
      fb.className = "fb " + (good ? "good" : "bad");
      fb.innerHTML =
        '<div class="msg"><span>' +
        (good ? "\u2714" : "\u2716") +
        "</span><span>" +
        esc(msg) +
        "</span></div>" +
        (good
          ? ""
          : '<p class="ans">' + esc(t("answer", { a: q.o[q.r].t })) + "</p>") +
        '<button type="button" class="nextbtn" data-act="next">' +
        esc(t("next")) +
        ' <span class="narrow">' +
        (lang === "ar" ? "\u2190" : "\u2192") +
        "</span></button>";
    }

    var sc = document.querySelector(".topbar .sc");
    if (sc) sc.textContent = t("sc", { s: score });

    clearTimeout(autoNext);
    autoNext = setTimeout(nextQuestion, good ? 1100 : 2600);
  }

  function nextQuestion() {
    clearTimeout(autoNext);
    if (state !== "play") return;
    idx++;
    if (idx >= round.length) {
      state = "done";
      render();
      if (round.length && score / round.length >= 0.8) confetti();
      return;
    }
    game.innerHTML = playHtml();
    startTimer();
  }

  /* ---------- أفضل نتيجة ---------- */
  function bestKey() {
    return "spd-best-" + lang;
  }
  function bestScore() {
    try {
      return parseInt(localStorage.getItem(bestKey()), 10) || 0;
    } catch (e) {
      return 0;
    }
  }
  function saveBest(v) {
    try {
      localStorage.setItem(bestKey(), v);
    } catch (e) {}
  }

  /* ---------- قصاصات الاحتفال ---------- */
  function confetti() {
    var colors = ["#19b5a5", "#ffc83d", "#f08a24", "#7c5cff", "#e8554e"];
    for (var i = 0; i < 28; i++) {
      var e = document.createElement("i");
      e.className = "cf";
      e.style.cssText =
        "left:" + Math.random() * 100 + "vw;background:" + colors[i % 5] +
        ";animation-delay:" + Math.random() * 0.4 + "s;transform:rotate(" + Math.random() * 360 + "deg)";
      document.body.appendChild(e);
      (function (node) {
        setTimeout(function () {
          node.remove();
        }, 2200);
      })(e);
    }
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener("click", function (ev) {
    var target = ev.target;
    if (!target || !target.closest) return;
    var el = target.closest("[data-act]");
    if (el && !el.disabled) {
      var act = el.getAttribute("data-act");
      if (act === "start") {
        newRound();
        render();
        return;
      }
      if (act === "pick") {
        answer(parseInt(el.getAttribute("data-v"), 10));
        return;
      }
      if (act === "next") {
        nextQuestion();
        return;
      }
    }
    var lb = target.closest("#lang button");
    if (lb) {
      var l = lb.getAttribute("data-lang");
      if (l !== lang) {
        lang = l;
        try {
          localStorage.setItem("sci-lang", lang);
        } catch (e) {}
        clearTimeout(autoNext);
        stopTimer();
        state = "start";
        render();
      }
    }
  });

  document.addEventListener("keydown", function (ev) {
    if (state !== "play") return;
    var k = ev.key;
    if (/^[1-4]$/.test(k)) {
      var i = parseInt(k, 10) - 1;
      var q = round[idx];
      if (q && i < q.o.length) answer(i);
    } else if (k === "Enter" || k === " ") {
      if (locked) {
        ev.preventDefault();
        nextQuestion();
      }
    }
  });

  render();
})();
