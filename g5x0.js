/* خامسة ابتدائي — محرّك التجارب: حركة مستمرة + صوت + سؤالين بعد كل تجربة.
   الملف ده محرّك مشترك بس. التجارب نفسها في g5x1.js و g5x2.js و g5x3.js. */
(function () {
  var X = window.G5X = window.G5X || {};
  if (X.__engine) return;
  X.__engine = 1;
  X.S = X.S || {};
  X.ANS = X.ANS || {};
  X.TAB = X.TAB || {};
  X.RM = false;
  try { X.RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) {}

  /* ================= أدوات نصية ================= */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  X.esc = esc;
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  X.cl = cl;
  function fr(n, seed) { var v = Math.sin(n * 12.9898 + (seed || 0) * 78.233) * 43758.5453; return v - Math.floor(v); }
  X.fr = fr;
  function tx(x, y, s, size, fill, anchor, cls, ar) {
    return '<text class="' + (cls || "") + '" x="' + x + '" y="' + y + '" font-size="' + (size || 11) + '" font-weight="700" fill="' + (fill || "#251f21") + '" text-anchor="' + (anchor || "middle") + '"' + (ar ? ' direction="rtl"' : "") + '>' + esc(s) + "</text>";
  }
  X.tx = tx;
  function wrap(inner, vb) { return '<svg viewBox="0 0 ' + (vb || "320 180") + '" role="img" aria-hidden="true">' + inner + "</svg>"; }
  X.wrap = wrap;
  function bg(c) { return '<rect width="320" height="180" rx="12" fill="' + (c || "#eef8f6") + '"/>'; }
  X.bg = bg;
  function ground(y, c) { return '<rect y="' + y + '" width="320" height="' + (180 - y) + '" fill="' + c + '"/>'; }
  X.ground = ground;

  /* ================= رسومات متكررة ================= */
  var SPR = {
    sun: '<g><circle r="13" fill="#ffd34d"/><g stroke="#ffc928" stroke-width="2.6" stroke-linecap="round"><line x1="0" y1="-18" x2="0" y2="-23"/><line x1="0" y1="18" x2="0" y2="23"/><line x1="-18" y1="0" x2="-23" y2="0"/><line x1="18" y1="0" x2="23" y2="0"/><line x1="-13" y1="-13" x2="-17" y2="-17"/><line x1="13" y1="13" x2="17" y2="17"/><line x1="13" y1="-13" x2="17" y2="-17"/><line x1="-13" y1="13" x2="-17" y2="17"/></g></g>',
    cloud: '<path d="M-20 6 q-8 0 -8 -7 q0 -7 8 -7 q2 -10 12 -10 q9 0 11 8 q9 1 9 9 q0 7 -9 7z" fill="#fff" stroke="#cfe6f2" stroke-width="2"/>',
    darkCloud: '<path d="M-20 6 q-8 0 -8 -7 q0 -7 8 -7 q2 -10 12 -10 q9 0 11 8 q9 1 9 9 q0 7 -9 7z" fill="#8d9aa6" stroke="#6f7d89" stroke-width="2"/>',
    drop: '<path d="M0 -9 q6 8 6 11 a6 6 0 0 1 -12 0 q0 -3 6 -11z" fill="#4aa8e8"/>',
    seed: '<ellipse rx="7" ry="5" fill="#a9703c"/><path d="M-5 -1 q5 -3 10 0" stroke="#8a5a2b" stroke-width="1.4" fill="none"/>',
    sprout: '<path d="M0 0 V-16" stroke="#3aa655" stroke-width="2.6"/><path d="M0 -16 q-10 -2 -11 -10 q10 1 11 10z" fill="#4cc06a"/><path d="M0 -11 q10 -2 11 -10 q-10 1 -11 10z" fill="#3aa655"/>',
    plant: '<path d="M0 0 V-34" stroke="#3a8a44" stroke-width="3"/><g fill="#4cc06a"><path d="M0 -13 q-14 -2 -15 -13 q14 2 15 13z"/><path d="M0 -22 q14 -2 15 -13 q-14 2 -15 13z"/><path d="M0 -31 q-12 -2 -13 -11 q12 2 13 11z"/></g>',
    weakPlant: '<path d="M0 0 V-20" stroke="#9aa84a" stroke-width="2.4"/><g fill="#c8d46a"><path d="M0 -9 q-11 -2 -12 -9 q11 1 12 9z"/><path d="M0 -16 q11 -2 12 -9 q-11 1 -12 9z"/></g>',
    leaf: '<path d="M0 0 q-12 -7 -5 -16 q12 3 5 16z" fill="#4cc06a"/>',
    bee: '<ellipse rx="7" ry="5" fill="#f2c33c" stroke="#8a6a1a" stroke-width="1.2"/><path d="M-2 -5 v10 M2 -5 v10" stroke="#3a2b22" stroke-width="1.6"/><ellipse cx="-6" cy="-4" rx="4" ry="2.6" fill="#dff1f7" opacity=".85"/><ellipse cx="-6" cy="4" rx="4" ry="2.6" fill="#dff1f7" opacity=".85"/><circle cx="7" cy="-1" r="2.6" fill="#3a2b22"/>',
    fish: '<ellipse rx="11" ry="7" fill="#f08a24"/><path d="M-11 0 l-8 -6 v12z" fill="#e0741a"/><circle cx="6" cy="-2" r="1.6" fill="#251f21"/>',
    fry: '<ellipse rx="5" ry="3.2" fill="#f0a95a"/><path d="M-5 0 l-4 -3 v6z" fill="#e0741a"/>',
    egg: '<ellipse rx="4.6" ry="6" fill="#fff8e6" stroke="#e8d9a8" stroke-width="1.2"/>',
    tree: '<rect x="-3" y="-16" width="6" height="17" rx="2" fill="#8a5a2b"/><circle cy="-24" r="13" fill="#3aa655"/><circle cx="-9" cy="-19" r="8" fill="#43b45c"/><circle cx="9" cy="-19" r="8" fill="#43b45c"/>',
    rock: '<path d="M-13 0 q2 -11 11 -11 q11 0 13 11z" fill="#9a9aa6"/><path d="M-13 0 q2 -6 7 -8" stroke="#b6b6c0" stroke-width="2" fill="none"/>',
    cup: '<path d="M-13 -22 h26 l-3 22 q-1 4 -5 4 h-10 q-4 0 -5 -4z" fill="#eaf6ff" fill-opacity=".55" stroke="#8fb6c9" stroke-width="2"/>',
    pot: '<path d="M-15 -2 h30 l-4 14 q-1 3 -4 3 h-14 q-3 0 -4 -3z" fill="#c98a5a" stroke="#a06a3f" stroke-width="2"/>',
    flame: '<path d="M0 -12 q7 7 7 11 a7 7 0 0 1 -14 0 q0 -4 7 -11z" fill="#f08a24"/>',
    arrow: '<path d="M-10 0 h18 M4 -5 l6 5 l-6 5" fill="none" stroke="#19b5a5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    magnifier: '<circle r="12" fill="#bfe8ff" fill-opacity=".5" stroke="#6b7c88" stroke-width="3.4"/><line x1="9" y1="9" x2="19" y2="19" stroke="#6b7c88" stroke-width="4.6" stroke-linecap="round"/>',
    pollen: '<circle r="2.6" fill="#e8c020"/>'
  };
  function sp(n, x, y, s, cls, extra) {
    var t = "translate(" + x + "," + y + ")" + (s && s !== 1 ? " scale(" + s + ")" : "");
    return '<g class="' + (cls || "") + '" data-x="' + x + '" data-y="' + y + '" transform="' + t + '"' + (extra || "") + ">" + (SPR[n] || "") + "</g>";
  }
  X.SPR = SPR;
  X.sp = sp;

  /* ================= حركات ================= */
  function nodes(root, sel) { return root ? root.querySelectorAll(sel || "[data-x]") : []; }
  X.nodes = nodes;
  function put(el, x, y) {
    if ((el.tagName || "").toLowerCase() === "circle" || (el.tagName || "").toLowerCase() === "ellipse") { el.setAttribute("cx", x); el.setAttribute("cy", y); }
    else el.setAttribute("transform", "translate(" + x + "," + y + ")");
  }
  X.put = put;
  function bob(root, sec, amp, freq, sel) {
    var n = nodes(root, sel), i;
    for (i = 0; i < n.length; i++) {
      var bx = +(n[i].getAttribute("data-x") || 0), by = +(n[i].getAttribute("data-y") || 0), ph = fr(i, 6) * 6.28;
      put(n[i], bx, (by + amp * Math.sin(2 * Math.PI * freq * sec + ph)).toFixed(2));
    }
  }
  X.bob = bob;
  function sway(root, sec, amp, freq, sel) {
    var n = nodes(root, sel), i;
    for (i = 0; i < n.length; i++) {
      var bx = +(n[i].getAttribute("data-x") || 0), by = +(n[i].getAttribute("data-y") || 0);
      var a = amp * Math.sin(2 * Math.PI * freq * sec + fr(i, 5) * 6.28);
      n[i].setAttribute("transform", "translate(" + bx + "," + by + ") rotate(" + a.toFixed(2) + ")");
    }
  }
  X.sway = sway;
  function fall(root, sec, speed, y0, y1, sel) {
    var n = nodes(root, sel), i, span = y1 - y0;
    for (i = 0; i < n.length; i++) {
      var by = +(n[i].getAttribute("data-y") || 0), ph = fr(i, 3);
      var y = y0 + ((((by - y0) + speed * sec * (0.6 + ph * 0.8)) % span) + span) % span;
      n[i].setAttribute("cy", y.toFixed(2));
      if ((n[i].tagName || "").toLowerCase() !== "circle") put(n[i], +(n[i].getAttribute("data-x") || 0), y.toFixed(2));
    }
  }
  X.fall = fall;
  function movX(root, sec, speed, x0, x1, sel) {
    var n = nodes(root, sel), i, span = x1 - x0;
    for (i = 0; i < n.length; i++) {
      var bx = +(n[i].getAttribute("data-x") || 0), by = +(n[i].getAttribute("data-y") || 0), ph = fr(i, 8);
      var x = x0 + ((((bx - x0) + speed * sec * (0.7 + ph * 0.6)) % span) + span) % span;
      put(n[i], x.toFixed(2), by);
    }
  }
  X.movX = movX;
  function spin(root, sec, deg, sel) {
    var n = nodes(root, sel), i;
    for (i = 0; i < n.length; i++) {
      var cx = +(n[i].getAttribute("data-x") || 0), cy = +(n[i].getAttribute("data-y") || 0);
      n[i].setAttribute("transform", "translate(" + cx + "," + cy + ") rotate(" + (deg * sec).toFixed(1) + ")");
    }
  }
  X.spin = spin;
  function alpha(root, sel, v) {
    var n = nodes(root, sel), i;
    for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", v);
  }
  X.alpha = alpha;
  /* نبض: يكبّر/يصغّر مجموعة حوالين نقطة */
  function pulse(el, cx, cy, k) {
    if (!el) return;
    el.setAttribute("transform", "translate(" + cx + "," + cy + ") scale(" + k.toFixed(3) + ") translate(" + (-cx) + "," + (-cy) + ")");
  }
  X.pulse = pulse;

  /* ================= الصوت ================= */
  var AC = window.AudioContext || window.webkitAudioContext;
  var SND = { ctx: null, master: null, amb: null, muted: false, live: false };
  try { SND.muted = localStorage.getItem("g5x-snd") === "0"; } catch (e) {}
  function ctx() {
    if (SND.ctx || !AC) return SND.ctx;
    try {
      SND.ctx = new AC();
      SND.master = SND.ctx.createGain();
      SND.master.gain.value = 0.9;
      SND.master.connect(SND.ctx.destination);
    } catch (e) { SND.ctx = null; }
    return SND.ctx;
  }
  function wake() {
    var c = ctx();
    if (c && c.state === "suspended" && c.resume) { try { c.resume(); } catch (e) {} }
    if (c) SND.live = true;
    return c;
  }
  function tone(f, dur, type, gain, to) {
    if (SND.muted) return;
    var c = wake(); if (!c) return;
    var t0 = c.currentTime + 0.012, os = c.createOscillator(), gg = c.createGain();
    os.type = type || "sine";
    os.frequency.setValueAtTime(f, t0);
    if (to) os.frequency.exponentialRampToValueAtTime(Math.max(30, to), t0 + dur);
    gg.gain.setValueAtTime(0.0001, t0);
    gg.gain.exponentialRampToValueAtTime(gain || 0.05, t0 + 0.02);
    gg.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    os.connect(gg); gg.connect(SND.master);
    os.start(t0); os.stop(t0 + dur + 0.06);
  }
  var NOISE = null;
  function noiseBuf(c) {
    if (NOISE) return NOISE;
    var len = Math.floor(c.sampleRate * 2), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0), i;
    for (i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.7;
    NOISE = b;
    return b;
  }
  function noise(dur, freq, gain, type, sweepTo) {
    if (SND.muted) return;
    var c = wake(); if (!c) return;
    var t0 = c.currentTime + 0.01, src = c.createBufferSource(), fl = c.createBiquadFilter(), gg = c.createGain();
    src.buffer = noiseBuf(c); src.loop = true;
    fl.type = type || "bandpass"; fl.frequency.setValueAtTime(freq || 900, t0); fl.Q.value = 0.9;
    if (sweepTo) fl.frequency.exponentialRampToValueAtTime(Math.max(60, sweepTo), t0 + dur);
    gg.gain.setValueAtTime(0.0001, t0);
    gg.gain.exponentialRampToValueAtTime(gain || 0.05, t0 + Math.min(0.08, dur * 0.3));
    gg.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(fl); fl.connect(gg); gg.connect(SND.master);
    src.start(t0); src.stop(t0 + dur + 0.05);
  }
  var FX = {
    ok: function () { tone(659, 0.12, "sine", 0.05); setTimeout(function () { tone(988, 0.17, "sine", 0.045); }, 110); },
    no: function () { tone(233, 0.22, "triangle", 0.04, 175); },
    tap: function () { tone(523, 0.07, "sine", 0.03); },
    drip: function () { tone(1100, 0.09, "sine", 0.045, 420); },
    thump: function () { tone(120, 0.16, "sine", 0.07, 70); },
    pop: function () { tone(420, 0.07, "sine", 0.05, 780); },
    chime: function () { tone(784, 0.18, "sine", 0.04); setTimeout(function () { tone(1175, 0.24, "sine", 0.032); }, 130); },
    tick: function () { tone(1400, 0.03, "square", 0.014); },
    buzz: function (ms) {
      if (SND.muted) return;
      var c = wake(); if (!c) return;
      var t0 = c.currentTime + 0.01, dur = (ms || 420) / 1000;
      var os = c.createOscillator(), gg = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
      os.type = "sawtooth"; os.frequency.value = 172;
      lfo.type = "sine"; lfo.frequency.value = 23; lg.gain.value = 26;
      lfo.connect(lg); lg.connect(os.frequency);
      gg.gain.setValueAtTime(0.0001, t0);
      gg.gain.exponentialRampToValueAtTime(0.035, t0 + 0.05);
      gg.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      os.connect(gg); gg.connect(SND.master);
      os.start(t0); lfo.start(t0); os.stop(t0 + dur + 0.05); lfo.stop(t0 + dur + 0.05);
    },
    whoosh: function (up) { noise(0.5, up ? 400 : 1500, 0.05, "bandpass", up ? 1600 : 350); }
  };
  X.FX = FX;
  /* صوت مستمر خفيف للجو (رياح/ماء/طنين) */
  function ambStop() {
    var a = SND.amb;
    SND.amb = null;
    if (!a) return;
    var c = SND.ctx;
    try {
      a.g.gain.setTargetAtTime(0.0001, c.currentTime, 0.05);
      a.src.stop(c.currentTime + 0.3);
    } catch (e) {}
  }
  function amb(kind, freq, gain, owner) {
    if (SND.muted) return;
    var c = wake(); if (!c) return;
    if (SND.amb && SND.amb.key === kind + ":" + freq + ":" + owner) return;
    ambStop();
    var src, fl, gg = c.createGain();
    gg.gain.value = 0.0001;
    if (kind === "noise") {
      src = c.createBufferSource(); src.buffer = noiseBuf(c); src.loop = true;
      fl = c.createBiquadFilter(); fl.type = "bandpass"; fl.frequency.value = freq || 700; fl.Q.value = 0.6;
      src.connect(fl); fl.connect(gg);
    } else {
      src = c.createOscillator(); src.type = kind === "buzz" ? "sawtooth" : "triangle";
      src.frequency.value = freq || 300;
      src.connect(gg);
    }
    gg.connect(SND.master);
    try { src.start(); } catch (e) {}
    gg.gain.linearRampToValueAtTime(gain || 0.02, c.currentTime + 0.4);
    SND.amb = { src: src, g: gg, key: kind + ":" + freq + ":" + owner, owner: owner };
  }
  function ambLevel(v) {
    if (!SND.amb || !SND.ctx) return;
    try { SND.amb.g.gain.setTargetAtTime(Math.max(0.0001, v), SND.ctx.currentTime, 0.06); } catch (e) {}
  }
  X.snd = {
    tone: tone, noise: noise, amb: amb, ambStop: ambStop, ambLevel: ambLevel,
    get muted() { return SND.muted; }, get live() { return SND.live; },
    state: function () { return { ctx: !!SND.ctx, state: SND.ctx ? SND.ctx.state : null, amb: SND.amb ? SND.amb.key : null, muted: SND.muted }; }
  };

  function muteIcon(off) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3L11 6v12l-4-3.5H4z"/>' + (off ? '<line x1="16" y1="9" x2="21" y2="15"/><line x1="21" y1="9" x2="16" y2="15"/>' : '<path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.2 6a8.6 8.6 0 0 1 0 12"/>') + "</svg>";
  }
  X.muteIcon = muteIcon;

  /* ================= ستايل ================= */
  if (!document.getElementById("g5x-css")) {
    var st0 = document.createElement("style");
    st0.id = "g5x-css";
    st0.textContent =
      ".g5x-bar{display:flex;align-items:center;gap:10px}" +
      ".g5x-bar .simtitle{flex:1 1 auto;margin:0}" +
      ".g5x-mute{min-height:44px;min-width:46px;font-size:19px;padding:0 10px;border-radius:22px;border:2px solid #d8d4d4;background:#fff;font:inherit;font-weight:800;cursor:pointer;color:#251f21;white-space:nowrap}" +
      ".g5x-mute[aria-pressed='true']{background:#fdeaec;border-color:#ed313e}" +
      ".g5x-quiz{margin-top:6px;border-top:3px dashed #cfe9e5;padding-top:12px;display:grid;gap:12px}" +
      ".g5x-qh{margin:0;font-weight:800;color:#0f8c80;font-size:17px}" +
      ".g5x-qq{margin:0 0 8px;font-weight:700;line-height:1.6}" +
      ".g5x-fb{margin-top:9px;padding:10px 12px;border-radius:14px;background:#fff3c4;border:2px solid #ffd34d;line-height:1.6}" +
      ".g5x-fb.ok{background:#d9f6f1;border-color:#19b5a5}" +
      ".g5x-fb.no{background:#fdeaec;border-color:#ed313e}" +
      ".g5x-fb b{display:block;margin-bottom:2px}.g5x-fb.ok b{color:#0f6b60}.g5x-fb.no b{color:#a01b26}" +
      ".g5x-hint{margin:0;font-size:15px;color:#0f8c80;font-weight:700}" +
      ".stage svg text{font-family:inherit}";
    document.head.appendChild(st0);
  }

  /* ================= بناء بلوك التجربة ================= */
  function qs(id) { return X.S[id] || null; }
  X.qs = qs;
  function tabOf(id, spec) { var n = spec.tabs ? spec.tabs.length : 1; return cl(X.TAB[id] || 0, 0, n - 1); }

  function quizHtml(id, ar) {
    var spec = X.S[id], qs2 = spec.quiz || [];
    if (!qs2.length) return "";
    var out = '<div class="g5x-quiz"><p class="g5x-qh">' + (ar ? "أسئلة بعد التجربة" : "Questions after the experiment") + "</p>";
    qs2.forEach(function (q, qi) {
      var key = id + "#" + qi, pick = X.ANS[key], done = pick !== undefined && pick !== null;
      out += '<div class="g5x-q"><p class="g5x-qq">' + (ar ? (qi + 1) + ") " : "Q" + (qi + 1) + ". ") + esc(q.q[ar ? 0 : 1]) + '</p><div class="opts">';
      q.o.forEach(function (op, oi) {
        var cls = "qopt";
        if (done) { if (oi === q.r) cls += " right"; else if (oi === pick) cls += " wrong"; }
        out += '<button type="button" class="' + cls + '" data-g5x="a" data-q="' + qi + '" data-o="' + oi + '"' + (done ? " disabled" : "") + ">" + esc(op[ar ? 0 : 1]) + "</button>";
      });
      out += "</div>";
      if (done) {
        var ok = pick === q.r;
        out += '<div class="g5x-fb ' + (ok ? "ok" : "no") + '" role="status" aria-live="polite"><b>' + (ok ? (ar ? "إجابة صحيحة" : "Correct") : (ar ? "إجابة غير صحيحة" : "Not quite")) + "</b>" + esc(q.e[ar ? 0 : 1]) + "</div>";
      } else out += '<div class="g5x-fb" role="status" aria-live="polite" hidden></div>';
      out += "</div>";
    });
    return out + "</div>";
  }
  X.quizHtml = quizHtml;

  function html(id, ar) {
    var spec = X.S[id];
    if (!spec) return "";
    var tab = tabOf(id, spec);
    var out = '<div class="sim" data-g5x="' + id + '" data-g5x-tab="' + tab + '">';
    out += '<div class="g5x-bar"><p class="simtitle">' + (ar ? "جرّب: " : "Try it: ") + esc(spec.t[ar ? 1 : 0]) + "</p>";
    out += '<button type="button" class="g5x-mute" data-g5x="mute" aria-pressed="' + (SND.muted ? "true" : "false") + '" aria-label="' + (ar ? (SND.muted ? "تشغيل الصوت" : "كتم الصوت") : (SND.muted ? "Sound on" : "Mute")) + '">' + muteIcon(SND.muted) + "</button></div>";
    if (spec.tabs && spec.tabs.length > 1) {
      out += '<div class="crow" role="group">';
      spec.tabs.forEach(function (tb, i) {
        out += '<button type="button" class="opt' + (i === tab ? " on" : "") + '" data-g5x="tab" data-v="' + i + '">' + esc(tb[ar ? 1 : 0]) + "</button>";
      });
      out += "</div>";
    }
    out += '<div class="stage" dir="ltr">' + wrap(spec.build(tab, ar)) + "</div>";
    out += '<div class="g5x-tools btns">' + (spec.tools ? spec.tools(tab, ar) : "") + "</div>";
    var caps = [];
    try { caps = spec.caps(tab, ar) || []; } catch (e) { caps = []; }
    caps = caps.filter(function (v) { return v && String(v).replace(/\s/g, ""); });
    out += '<div class="result" role="status"' + (ar ? ' dir="rtl"' : "") + ">";
    caps.forEach(function (s2) { out += "<p>" + esc(s2) + "</p>"; });
    out += "</div>";
    return out + quizHtml(id, ar) + "</div>";
  }
  X.html = html;

  /* ================= التشغيل والحركة ================= */
  var SC = [];
  var LOOP = 0;
  function stopScene(sc) {
    if (!sc) return;
    sc.dead = true;
    if (sc.spec.stop) { try { sc.spec.stop(sc.st); } catch (e) {} }
    if (SND.amb && SND.amb.owner === sc.id) ambStop();
  }
  function frame(ts) {
    LOOP = 0;
    var i, alive = [];
    for (i = 0; i < SC.length; i++) {
      var sc = SC[i];
      if (sc.dead) continue;
      if (!document.documentElement.contains(sc.sim)) { stopScene(sc); continue; }
      if (!sc.t0) sc.t0 = ts;
      var sec = (ts - sc.t0) / 1000;
      try { sc.spec.tick(sc.tab, sc.root, sec, sc.st, sc.ar); } catch (e) {}
      alive.push(sc);
    }
    SC = alive;
    if (SC.length && !X.RM) LOOP = requestAnimationFrame(frame);
  }
  function kick() { if (!LOOP && SC.length && !X.RM) LOOP = requestAnimationFrame(frame); }

  function startScene(sim, id, ar) {
    var spec = X.S[id], stage = sim.querySelector(".stage"), root = stage ? stage.querySelector("svg") : null;
    if (!spec || !root) return;
    var tab = tabOf(id, spec), st = {};
    if (spec.init) { try { spec.init(tab, root, st, ar); } catch (e) {} }
    var sc = { id: id, sim: sim, root: root, spec: spec, tab: tab, st: st, ar: ar, t0: 0, dead: false };
    SC.push(sc);
    if (X.RM) { try { spec.tick(tab, root, 0.35, st, ar); } catch (e) {} }
    else kick();
    if (SND.live && !SND.muted && spec.amb) {
      try { spec.amb(tab, st, ar); } catch (e) {}
    }
    return sc;
  }
  function sceneFor(sim) {
    for (var i = 0; i < SC.length; i++) if (SC[i].sim === sim) return SC[i];
    return null;
  }
  function redraw(sim, id, ar) {
    var spec = X.S[id];
    if (!spec) return;
    var tab = tabOf(id, spec);
    sim.setAttribute("data-g5x-tab", tab);
    var tabs = sim.querySelectorAll('[data-g5x="tab"]'), i;
    for (i = 0; i < tabs.length; i++) tabs[i].className = "opt" + (+tabs[i].getAttribute("data-v") === tab ? " on" : "");
    var stage = sim.querySelector(".stage");
    if (stage) stage.innerHTML = wrap(spec.build(tab, ar));
    var tools = sim.querySelector(".g5x-tools");
    if (tools) tools.innerHTML = spec.tools ? spec.tools(tab, ar) : "";
    var res = sim.querySelector(".result");
    if (res) {
      var caps = [];
      try { caps = spec.caps(tab, ar) || []; } catch (e) { caps = []; }
      caps = caps.filter(function (v) { return v && String(v).replace(/\s/g, ""); });
      res.innerHTML = caps.map(function (s2) { return "<p>" + esc(s2) + "</p>"; }).join("");
    }
    var old = sceneFor(sim);
    if (old) stopScene(old);
    startScene(sim, id, ar);
  }
  X.redraw = redraw;

  function answer(id, btn, ar) {
    var qi = +btn.getAttribute("data-q"), oi = +btn.getAttribute("data-o"), key = id + "#" + qi;
    if (X.ANS[key] !== undefined && X.ANS[key] !== null) return;
    var spec = X.S[id], q = spec.quiz[qi];
    X.ANS[key] = oi;
    var box = btn;
    while (box && !(box.className || "").match(/g5x-q(\s|$)/)) box = box.parentNode;
    if (!box) return;
    var btns = box.querySelectorAll(".qopt"), i;
    for (i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      var oo = +btns[i].getAttribute("data-o");
      if (oo === q.r) btns[i].className = "qopt right";
      else if (oo === oi) btns[i].className = "qopt wrong";
    }
    var fb = box.querySelector(".g5x-fb"), ok = oi === q.r;
    if (fb) {
      fb.className = "g5x-fb " + (ok ? "ok" : "no");
      fb.removeAttribute("hidden");
      fb.innerHTML = "<b>" + (ok ? (ar ? "إجابة صحيحة" : "Correct") : (ar ? "إجابة غير صحيحة" : "Not quite")) + "</b>" + esc(q.e[ar ? 0 : 1]);
    }
    if (ok) FX.ok(); else FX.no();
  }

  function mount(sim) {
    var id = sim.getAttribute("data-g5x");
    if (!id || !X.S[id] || sim.getAttribute("data-g5xm")) return;
    sim.setAttribute("data-g5xm", "1");
    var ar = document.documentElement.lang === "ar" || window.lang === "ar";
    startScene(sim, id, ar);
    sim.addEventListener("click", function (ev) {
      var el = ev.target, btn = null;
      while (el && el !== sim) {
        if (el.getAttribute && el.getAttribute("data-g5x")) { btn = el; break; }
        el = el.parentNode;
      }
      if (!btn) return;
      var act = btn.getAttribute("data-g5x");
      if (act === "mute") {
        ev.preventDefault();
        SND.muted = !SND.muted;
        try { localStorage.setItem("g5x-snd", SND.muted ? "0" : "1"); } catch (e) {}
        if (SND.muted) ambStop();
        var all = document.querySelectorAll(".g5x-mute"), i;
        for (i = 0; i < all.length; i++) {
          all[i].setAttribute("aria-pressed", SND.muted ? "true" : "false");
          all[i].innerHTML = muteIcon(SND.muted);
        }
        if (!SND.muted) { FX.tap(); var sc0 = sceneFor(sim); if (sc0 && sc0.spec.amb) { try { sc0.spec.amb(sc0.tab, sc0.st, ar); } catch (e) {} } }
        return;
      }
      if (!SND.live && !SND.muted) wake();
      if (act === "tab") { X.TAB[id] = +btn.getAttribute("data-v"); FX.tap(); redraw(sim, id, ar); return; }
      if (act === "a") { answer(id, btn, ar); return; }
      var sc = sceneFor(sim);
      if (sc && sc.spec.act) {
        try { sc.spec.act(sc.tab, sc.root, act, btn, sc.st, ar); } catch (e) {}
        if (X.RM && sc.spec.tick) { try { sc.spec.tick(sc.tab, sc.root, 0.3, sc.st, ar); } catch (e) {} }
      }
    });
  }
  function mountAll() {
    var n = document.querySelectorAll(".sim[data-g5x]"), i;
    for (i = 0; i < n.length; i++) mount(n[i]);
  }
  X.mountAll = mountAll;
  var PEND = 0;
  function schedule() {
    if (PEND) return;
    PEND = setTimeout(function () { PEND = 0; mountAll(); }, 40);
  }
  if (window.MutationObserver) {
    try { new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  setTimeout(mountAll, 80);
  setTimeout(mountAll, 700);

  /* ================= تسجيل تجربة ================= */
  function reg(id, spec) {
    X.S[id] = spec;
    window.G5SIM = window.G5SIM || {};
    window.G5SIM[id] = function (state, isAr) {
      var ar = typeof isAr === "boolean" ? isAr : (document.documentElement.lang === "ar");
      return html(id, ar);
    };
  }
  X.reg = reg;
  /* سؤال: نص عربي، نص إنجليزي، 3 اختيارات (عربي/إنجليزي)، الصح، التفسير عربي/إنجليزي */
  X.Q = function (qAr, qEn, a1, e1, a2, e2, a3, e3, r, exAr, exEn) {
    return { q: [qAr, qEn], o: [[a1, e1], [a2, e2], [a3, e3]], r: r, e: [exAr, exEn] };
  };
  X.tool = function (act, label, primary, extra) {
    return '<button type="button" class="btn ' + (primary ? "primary" : "secondary") + '" data-g5x="' + act + '"' + (extra || "") + ">" + esc(label) + "</button>";
  };
})();
