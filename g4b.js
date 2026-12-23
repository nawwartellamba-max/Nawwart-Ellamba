/* رابعة ابتدائي — تجارب: حركة مستمرة + صوت + سؤالين. نسخة g4b */
(function () {
  /* ================= مشترك: صوت + حركة + أسئلة ================= */
  var G = window.G4;
  if (!G) return;
  var S = G.S, XS = G.XS || (G.XS = {}), ANS = {}, SC = {};
  var AC = window.AudioContext || window.webkitAudioContext;
  var SND = { ctx: null, master: null, hum: null, muted: false };
  try { SND.muted = localStorage.getItem("g4x-snd") === "0"; } catch (e) {}
  function esc(s) { return (window.G5H && window.G5H.e) ? window.G5H.e(s) : String(s); }
  function isAr() { return document.documentElement.lang === "ar" || window.lang === "ar"; }
  var RM = false;
  try { RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) {}
  function ctx() {
    if (SND.ctx || !AC) return SND.ctx;
    try { SND.ctx = new AC(); SND.master = SND.ctx.createGain(); SND.master.gain.value = 0.85; SND.master.connect(SND.ctx.destination); } catch (e) { SND.ctx = null; }
    return SND.ctx;
  }
  function wake() { var c = ctx(); if (c && c.state === "suspended" && c.resume) { try { c.resume(); } catch (e) {} } return c; }
  function beep(freq, dur, type, gain, to) {
    if (SND.muted) return;
    var c = wake(); if (!c) return;
    var t0 = c.currentTime + 0.012, os = c.createOscillator(), gg = c.createGain();
    os.type = type || "sine";
    os.frequency.setValueAtTime(freq, t0);
    if (to) os.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    gg.gain.setValueAtTime(0.0001, t0);
    gg.gain.exponentialRampToValueAtTime(gain || 0.055, t0 + 0.02);
    gg.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    os.connect(gg); gg.connect(SND.master);
    os.start(t0); os.stop(t0 + dur + 0.06);
  }
  var FX = {
    ok: function () { beep(659, 0.12, "sine", 0.05); setTimeout(function () { beep(988, 0.17, "sine", 0.045); }, 110); },
    no: function () { beep(233, 0.22, "triangle", 0.04, 175); },
    tap: function () { beep(523, 0.07, "sine", 0.03); }
  };
  function hum(freq, gain) {
    if (SND.muted) return;
    var c = wake(); if (!c) return;
    humStop();
    var os = c.createOscillator(), gg = c.createGain();
    os.type = "triangle"; os.frequency.value = freq || 300;
    gg.gain.value = 0.0001;
    os.connect(gg); gg.connect(SND.master);
    os.start();
    gg.gain.linearRampToValueAtTime(gain || 0.05, c.currentTime + 0.05);
    SND.hum = { o: os, g: gg };
  }
  function humLevel(lv) { if (!SND.hum || !SND.ctx) return; try { SND.hum.g.gain.setTargetAtTime(Math.max(0.0001, lv), SND.ctx.currentTime, 0.03); } catch (e) {} }
  function humStop() {
    if (!SND.hum) return;
    var hh = SND.hum, c = SND.ctx;
    SND.hum = null;
    try { hh.g.gain.setTargetAtTime(0.0001, c.currentTime, 0.012); hh.o.stop(c.currentTime + 0.1); } catch (e) {}
  }
  function muteIcon(off) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3L11 6v12l-4-3.5H4z"/>' + (off ? '<line x1="16" y1="9" x2="21" y2="15"/><line x1="21" y1="9" x2="16" y2="15"/>' : '<path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.2 6a8.6 8.6 0 0 1 0 12"/>') + '</svg>';
  }
  if (!document.getElementById("g4x-css")) {
    var st0 = document.createElement("style");
    st0.id = "g4x-css";
    st0.textContent =
      ".g4x-bar{display:flex;align-items:center;gap:10px}.g4x-bar .simtitle{flex:1 1 auto;margin:0}" +
      ".g4x-mute{min-height:44px;min-width:46px;font-size:19px;padding:0 10px;border-radius:22px;border:2px solid #d8d4d4;background:#fff;font:inherit;font-weight:800;cursor:pointer;color:#251f21;white-space:nowrap}" +
      ".g4x-mute[aria-pressed='true']{background:#fdeaec;border-color:#ed313e}" +
      ".g4x-quiz{margin-top:8px;border-top:3px dashed #cfe9e5;padding-top:12px;display:grid;gap:12px}" +
      ".g4x-qh{margin:0;font-weight:800;color:#0f8c80;font-size:17px}" +
      ".g4x-qq{margin:0 0 8px;font-weight:700;line-height:1.6}" +
      ".g4x-fb{margin-top:9px;padding:10px 12px;border-radius:14px;background:#fff3c4;border:2px solid #ffd34d;line-height:1.6}" +
      ".g4x-fb.ok{background:#d9f6f1;border-color:#19b5a5}" +
      ".g4x-fb.no{background:#fdeaec;border-color:#ed313e}" +
      ".g4x-fb b{display:block;margin-bottom:2px}.g4x-fb.ok b{color:#0f6b60}.g4x-fb.no b{color:#a01b26}" +
      ".stage svg text{font-family:inherit}";
    document.head.appendChild(st0);
  }
  /* ---------- svg helpers ---------- */
  function wrap(inner) { return '<svg viewBox="0 0 320 175" role="img" aria-hidden="true">' + inner + '</svg>'; }
  function tx(x, y, s, size, fill, anchor, cls) {
    return '<text class="' + (cls || "") + '" x="' + x + '" y="' + y + '" font-size="' + (size || 12) + '" font-weight="700" fill="' + (fill || "#251f21") + '" text-anchor="' + (anchor || "middle") + '">' + esc(s) + "</text>";
  }
  function chip(y, w) { var ww = w || 228; return '<rect x="' + (160 - ww / 2) + '" y="' + y + '" width="' + ww + '" height="22" rx="11" fill="#fff" opacity=".92"/>'; }
  function bg(c, rx) { return '<rect width="320" height="175" rx="' + (rx == null ? 12 : rx) + '" fill="' + (c || "#e8f6fb") + '"/>'; }
  function ground(y, c) { return '<rect y="' + y + '" width="320" height="' + (175 - y) + '" fill="' + c + '"/>'; }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function fr(n, seed) { var v = Math.sin(n * 12.9898 + (seed || 0) * 78.233) * 43758.5453; return v - Math.floor(v); }
  /* ---------- مكتبة الرسومات ---------- */
  var SPR = {
    tree: '<rect x="-3" y="-15" width="6" height="16" rx="2" fill="#8a5a2b"/><circle cx="0" cy="-22" r="13" fill="#3aa655"/><circle cx="-9" cy="-18" r="8" fill="#43b45c"/><circle cx="9" cy="-18" r="8" fill="#43b45c"/>',
    bush: '<ellipse cx="0" cy="-6" rx="16" ry="9" fill="#3aa655"/><ellipse cx="-8" cy="-10" rx="9" ry="7" fill="#4cc06a"/>',
    grass: '<g stroke="#2d8a3d" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M-7 0 q1 -10 4 -14"/><path d="M0 0 q0 -12 1 -16"/><path d="M7 0 q-1 -9 -4 -13"/></g>',
    flower: '<path d="M0 0 V-12" stroke="#2d8a3d" stroke-width="2.4"/><circle cy="-14" r="4" fill="#f2b705"/><g fill="#ed5a8a"><circle cx="0" cy="-20" r="3.4"/><circle cx="-6" cy="-16" r="3.4"/><circle cx="6" cy="-16" r="3.4"/><circle cx="-4" cy="-10" r="3.4"/><circle cx="4" cy="-10" r="3.4"/></g>',
    sun: '<circle r="11" fill="#ffd34d"/><g stroke="#ffc928" stroke-width="2.6" stroke-linecap="round"><line x1="0" y1="-15" x2="0" y2="-19"/><line x1="0" y1="15" x2="0" y2="19"/><line x1="-15" y1="0" x2="-19" y2="0"/><line x1="15" y1="0" x2="19" y2="0"/><line x1="-11" y1="-11" x2="-14" y2="-14"/><line x1="11" y1="11" x2="14" y2="14"/><line x1="11" y1="-11" x2="14" y2="-14"/><line x1="-11" y1="11" x2="-14" y2="14"/></g>',
    cloud: '<path d="M-16 4 q-6 0 -6 -6 q0 -6 7 -6 q2 -8 10 -8 q7 0 9 7 q7 1 7 7 q0 6 -7 6z" fill="#fff" stroke="#cfe6f2" stroke-width="2"/>',
    bird: '<path d="M-9 1 l-7 -4 l2 7z" fill="#2c6ea8"/><ellipse rx="9" ry="6" fill="#4a90d9"/><circle cx="8" cy="-4" r="4.8" fill="#4a90d9"/><circle cx="9.5" cy="-5" r="1.1" fill="#1b3f63"/><path d="M12 -3 l6 1 l-6 2z" fill="#f08a24"/><path d="M-3 -1 q7 -7 10 -1 q-6 3 -10 1z" fill="#2c6ea8"/>',
    bug: '<ellipse rx="7" ry="4.6" fill="#7a5232"/><circle cx="7" cy="-1" r="3.4" fill="#5c3d24"/><g stroke="#5c3d24" stroke-width="1.6" stroke-linecap="round"><line x1="-3" y1="4" x2="-6" y2="9"/><line x1="1" y1="4" x2="1" y2="9"/><line x1="5" y1="4" x2="7" y2="9"/><line x1="-3" y1="-4" x2="-6" y2="-9"/><line x1="1" y1="-4" x2="1" y2="-9"/><line x1="5" y1="-4" x2="7" y2="-9"/></g>',
    ant: '<ellipse rx="5" ry="3.6" fill="#3a2b22"/><circle cx="6" cy="-1" r="2.6" fill="#3a2b22"/><g stroke="#3a2b22" stroke-width="1.4"><line x1="-2" y1="3" x2="-4" y2="7"/><line x1="2" y1="3" x2="3" y2="7"/></g>',
    spider: '<ellipse rx="6" ry="5" fill="#2b2b2b"/><g stroke="#2b2b2b" stroke-width="1.8" stroke-linecap="round"><path d="M-4 -3 l-7 -6"/><path d="M-5 0 l-9 0"/><path d="M-4 3 l-7 6"/><path d="M4 -3 l7 -6"/><path d="M5 0 l9 0"/><path d="M4 3 l7 6"/></g>',
    lizard: '<path d="M-14 2 q8 -8 16 -2 q6 4 10 0" fill="none" stroke="#6b8e3a" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="0" r="4" fill="#6b8e3a"/><circle cx="14" cy="-1" r="1.2" fill="#222"/>',
    worm: '<path d="M-12 2 q6 -8 12 0 q6 8 12 0" fill="none" stroke="#d98a8a" stroke-width="5" stroke-linecap="round"/>',
    butterfly: '<path d="M0 -2 q-12 -12 -14 0 q-2 10 14 2z" fill="#c06cff"/><path d="M0 -2 q12 -12 14 0 q2 10 -14 2z" fill="#ed5a8a"/><path d="M0 -2 q-8 10 -10 2 q-1 -6 10 -2z" fill="#ffd34d"/><path d="M0 -2 q8 10 10 2 q1 -6 -10 -2z" fill="#ffd34d"/><rect x="-1" y="-8" width="2" height="14" rx="1" fill="#3a2b22"/>',
    fox: '<path d="M-12 0 q0 -12 12 -12 q12 0 12 12z" fill="#e0a45e"/><path d="M-12 -4 l-2 -12 l8 6z" fill="#e0a45e"/><path d="M12 -4 l2 -12 l-8 6z" fill="#e0a45e"/><circle cx="-4" cy="-6" r="1.6" fill="#222"/><circle cx="4" cy="-6" r="1.6" fill="#222"/><path d="M-3 0 h6" stroke="#8a5a2b" stroke-width="1.6"/>',
    camel: '<path d="M-14 4 q2 -14 10 -14 q4 0 6 4 q4 -2 6 2 q4 2 2 8z" fill="#d9b06a"/><circle cx="10" cy="-8" r="5" fill="#d9b06a"/><g stroke="#b98b4a" stroke-width="2.4"><line x1="-10" y1="4" x2="-10" y2="14"/><line x1="-4" y1="4" x2="-4" y2="14"/><line x1="6" y1="4" x2="6" y2="14"/><line x1="11" y1="2" x2="11" y2="14"/></g>',
    jerboa: '<ellipse cx="-2" cy="0" rx="9" ry="7" fill="#c9a26b"/><circle cx="7" cy="-5" r="5" fill="#c9a26b"/><path d="M-11 2 q-10 6 -14 -2" fill="none" stroke="#c9a26b" stroke-width="3"/><path d="M-2 7 l-6 8" stroke="#a98450" stroke-width="3"/><circle cx="9" cy="-6" r="1.4" fill="#222"/>',
    seed: '<ellipse rx="6" ry="4.4" fill="#a9703c"/><path d="M-4 -1 q4 -3 8 0" stroke="#8a5a2b" stroke-width="1.4" fill="none"/>',
    sprout: '<path d="M0 0 V-14" stroke="#3aa655" stroke-width="2.6"/><path d="M0 -14 q-9 -2 -10 -9 q9 1 10 9z" fill="#4cc06a"/><path d="M0 -10 q9 -2 10 -9 q-9 1 -10 9z" fill="#3aa655"/>',
    plant: '<path d="M0 0 V-30" stroke="#3a8a44" stroke-width="3"/><g fill="#4cc06a"><path d="M0 -12 q-13 -2 -14 -12 q13 2 14 12z"/><path d="M0 -20 q13 -2 14 -12 q-13 2 -14 12z"/><path d="M0 -28 q-11 -2 -12 -10 q11 2 12 10z"/></g>',
    fruit: '<circle cy="-3" r="7" fill="#ed5a3e"/><path d="M0 -10 q2 -6 6 -7" stroke="#3a8a44" stroke-width="2" fill="none"/>',
    rock: '<path d="M-14 0 q2 -12 12 -12 q12 0 14 12z" fill="#9a9aa6"/><path d="M-14 0 q2 -6 8 -8" stroke="#b6b6c0" stroke-width="2" fill="none"/>',
    dune: '<path d="M-40 0 q20 -18 40 0 q20 12 40 0 v14 h-80z" fill="#e8c98a"/>',
    drop: '<path d="M0 -8 q6 8 6 11 a6 6 0 0 1 -12 0 q0 -3 6 -11z" fill="#4aa8e8"/>',
    magnifier: '<circle r="11" fill="#bfe8ff" fill-opacity=".55" stroke="#555" stroke-width="4"/><line x1="8" y1="8" x2="18" y2="18" stroke="#555" stroke-width="5" stroke-linecap="round"/>',
    card: '<rect x="-18" y="-12" width="36" height="26" rx="3" fill="#fff" stroke="#c9b98a" stroke-width="2"/><g stroke="#d9d2bd" stroke-width="1.6"><line x1="-13" y1="-5" x2="12" y2="-5"/><line x1="-13" y1="1" x2="12" y2="1"/><line x1="-13" y1="7" x2="6" y2="7"/></g>',
    thermo: '<rect x="-3" y="-22" width="6" height="34" rx="3" fill="#fff" stroke="#8a8a95" stroke-width="2"/><circle cy="14" r="7" fill="#ed313e"/><rect x="-1.4" y="2" width="2.8" height="14" fill="#ed313e"/>',
    compass: '<circle r="13" fill="#fff" stroke="#555" stroke-width="3"/><path d="M0 -9 L4 0 L0 9 L-4 0 Z" fill="#ed313e"/><circle r="2" fill="#555"/>',
    stick: '<rect x="-1.6" y="-34" width="3.2" height="34" rx="1.6" fill="#8a5a2b"/>',
    car: '<path d="M-20 4 h40 v-6 q0 -4 -4 -4 h-8 l-4 -6 h-12 l-4 6 h-4 q-4 0 -4 4z" fill="#f08a24"/><circle cx="-11" cy="6" r="5" fill="#333"/><circle cx="11" cy="6" r="5" fill="#333"/>',
    boat: '<path d="M-20 2 h40 l-6 8 h-28z" fill="#8a5a2b"/><rect x="-1" y="-26" width="2" height="28" fill="#5c3d24"/><path d="M1 -25 l14 16 h-14z" fill="#fff" stroke="#cfe6f2" stroke-width="1.6"/>',
    fan: '<circle r="9" fill="#dfe9f0" stroke="#8a99a5" stroke-width="2"/><g fill="#a9bcc9"><path d="M0 -2 q-3 -9 4 -8 q5 1 1 8z"/><path d="M0 -2 q9 -3 8 4 q-1 5 -8 1z"/><path d="M0 -2 q3 9 -4 8 q-5 -1 -1 -8z"/></g>',
    statue: '<rect x="-7" y="-22" width="14" height="22" rx="4" fill="#b9b2a6"/><circle cy="-26" r="5" fill="#b9b2a6"/><rect x="-14" y="0" width="28" height="5" rx="2" fill="#8a5a2b"/>',
    mirror: '<rect x="-3" y="-16" width="6" height="32" rx="2" fill="#dfe9f0" stroke="#9aa8b4" stroke-width="2"/>',
    ear: '<path d="M0 -12 q11 0 11 16 q0 13 -10 13 q-5 0 -5 -5" fill="none" stroke="#e3b58a" stroke-width="6" stroke-linecap="round"/><path d="M1 -4 q-4 4 -2 9" fill="none" stroke="#c99a6d" stroke-width="2.6" stroke-linecap="round"/>',
    eye: '<ellipse rx="12" ry="7" fill="#fff" stroke="#555" stroke-width="2"/><circle r="4" fill="#2b2b2b"/>',
    jar: '<path d="M-9 -14 h18 v26 q0 4 -4 4 h-10 q-4 0 -4 -4z" fill="#eaf6ff" fill-opacity=".7" stroke="#9ab" stroke-width="2"/>',
    hand: '<rect x="-11" y="-4" width="22" height="12" rx="6" fill="#e8b98c"/><rect x="-15" y="-2" width="6" height="8" rx="3" fill="#e8b98c"/>',
    leaf: '<path d="M0 0 q-10 -6 -4 -14 q10 2 4 14z" fill="#4cc06a"/>',
    frog: '<ellipse cy="0" rx="11" ry="7.5" fill="#4fae4a"/><circle cx="9" cy="-4" r="4" fill="#4fae4a"/><circle cx="10.6" cy="-5" r="1.2" fill="#1b3f1f"/><path d="M-8 5 l-5 5 M-3 6 l-3 6 M4 6 l2 6 M9 4 l5 5" stroke="#3a8a3a" stroke-width="2.4" stroke-linecap="round"/>',
    house: '<path d="M-14 0 v-12 l14 -10 l14 10 v12z" fill="#f0d6b0" stroke="#b99a6a" stroke-width="2"/><rect x="-4" y="-8" width="8" height="8" fill="#8a5a2b"/>'
  };
  function sp(n, x, y, s, cls, extra) {
    var t = 'translate(' + x + ',' + y + ')' + (s && s !== 1 ? ' scale(' + s + ')' : '');
    return '<g class="' + (cls || "") + '" data-x="' + x + '" data-y="' + y + '" transform="' + t + '"' + (extra || "") + '>' + (SPR[n] || "") + '</g>';
  }
  /* ---------- حركات ---------- */
  function dots(n, x0, y0, w, h, r, fill, cls) {
    var out = "", i;
    for (i = 0; i < n; i++) {
      var px = x0 + fr(i, 1) * w, py = y0 + fr(i, 2) * h;
      out += '<circle class="g4xd ' + (cls || "") + '" data-x="' + px.toFixed(1) + '" data-y="' + py.toFixed(1) + '" cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + r + '" fill="' + fill + '"/>';
    }
    return out;
  }
  function nodes(root, sel) { return root.querySelectorAll(sel || ".g4xd"); }
  function wave(root, sec, amp, freq, k, sel) {
    var n = nodes(root, sel), i;
    for (i = 0; i < n.length; i++) {
      var bx = +n[i].getAttribute("data-x");
      n[i].setAttribute("cx", (bx + amp * Math.sin(2 * Math.PI * freq * sec - bx * (k || 0))).toFixed(2));
    }
  }
  function fall(root, sec, speed, y0, y1, sel) {
    var n = nodes(root, sel), i, span = y1 - y0;
    for (i = 0; i < n.length; i++) {
      var by = +n[i].getAttribute("data-y"), ph = fr(i, 3);
      var y = y0 + (((by - y0) + speed * sec * (0.6 + ph * 0.8)) % span + span) % span;
      n[i].setAttribute("cy", y.toFixed(2));
    }
  }
  function flow(root, sec, speed, x0, x1, sel) {
    var n = nodes(root, sel), i, span = x1 - x0;
    for (i = 0; i < n.length; i++) {
      var bx = +n[i].getAttribute("data-x"), ph = fr(i, 4);
      var x = x0 + (((bx - x0) + speed * sec * (0.7 + ph * 0.6)) % span + span) % span;
      n[i].setAttribute("cx", x.toFixed(2));
    }
  }
  function sway(root, sec, amp, freq, sel) {
    var n = nodes(root, sel), i;
    for (i = 0; i < n.length; i++) {
      var bx = +(n[i].getAttribute("data-x") || 0), by = +(n[i].getAttribute("data-y") || 0);
      var a = amp * Math.sin(2 * Math.PI * freq * sec + fr(i, 5) * 6.28);
      n[i].setAttribute("transform", "translate(" + bx + "," + by + ") rotate(" + a.toFixed(2) + ")");
    }
  }

  function put(el, x, y) {
    if ((el.tagName || "").toLowerCase() === "circle") { el.setAttribute("cx", x); el.setAttribute("cy", y); }
    else el.setAttribute("transform", "translate(" + x + "," + y + ")");
  }
  function bob(root, sec, amp, freq, sel) {
    var n = nodes(root, sel), i;
    for (i = 0; i < n.length; i++) {
      var bx = +(n[i].getAttribute("data-x") || 0), by = +(n[i].getAttribute("data-y") || 0), ph = fr(i, 6) * 6.28;
      put(n[i], bx, (by + amp * Math.sin(2 * Math.PI * freq * sec + ph)).toFixed(2));
    }
  }
  function slide(root, sec, x0, x1, freq, sel) {
    var n = nodes(root, sel), i;
    for (i = 0; i < n.length; i++) {
      var by = +(n[i].getAttribute("data-y") || 0), ph = fr(i, 7) * 1.2;
      var x = x0 + (x1 - x0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * freq * sec + ph));
      put(n[i], x.toFixed(2), by);
    }
  }
  function spin(root, sec, deg, sel) {
    var n = nodes(root, sel), i;
    for (i = 0; i < n.length; i++) {
      var cx = n[i].getAttribute("data-x") || 0, cy = n[i].getAttribute("data-y") || 0;
      n[i].setAttribute("transform", "translate(" + cx + "," + cy + ") rotate(" + (deg * sec).toFixed(1) + ")");
    }
  }
  function movX(root, sec, speed, x0, x1, sel) {
    var n = nodes(root, sel), i, span = x1 - x0;
    for (i = 0; i < n.length; i++) {
      var bx = +(n[i].getAttribute("data-x") || 0), by = +(n[i].getAttribute("data-y") || 0), ph = fr(i, 8);
      var x = x0 + (((bx - x0) + speed * sec * (0.7 + ph * 0.6)) % span + span) % span;
      put(n[i], x.toFixed(2), by);
    }
  }
  function dropY(root, sec, speed, y0, y1, sel) {
    var n = nodes(root, sel), i, span = y1 - y0;
    for (i = 0; i < n.length; i++) {
      var bx = +(n[i].getAttribute("data-x") || 0), by = +(n[i].getAttribute("data-y") || 0), ph = fr(i, 9);
      var y = y0 + (((by - y0) + speed * sec * (0.6 + ph * 0.8)) % span + span) % span;
      put(n[i], bx, y.toFixed(2));
    }
  }
  function alpha(root, sel, v) {
    var n = nodes(root, sel), i;
    for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", v);
  }
  /* ---------- الأسئلة + تركيب البلوك ---------- */
  function quizHtml(id, ar) {
    var qs = XS[id] && XS[id].quiz;
    if (!qs || !qs.length) return "";
    var out = '<div class="g4x-quiz"><p class="g4x-qh">' + (ar ? "أسئلة التجربة" : "Questions about the experiment") + "</p>";
    qs.forEach(function (q, qi) {
      var key = id + "#" + qi, pick = ANS[key], done = pick !== undefined && pick !== null;
      out += '<div class="g4x-q"><p class="g4x-qq">' + (ar ? (qi + 1) + ") " : "Q" + (qi + 1) + ". ") + esc(q.q[ar ? 0 : 1]) + "</p><div class=\"opts\">";
      q.o.forEach(function (op, oi) {
        var cls = "qopt";
        if (done) { if (oi === q.r) cls += " right"; else if (oi === pick) cls += " wrong"; }
        out += '<button type="button" class="' + cls + '" data-g4x="a" data-q="' + qi + '" data-o="' + oi + '"' + (done ? " disabled" : "") + ">" + esc(op[ar ? 0 : 1]) + "</button>";
      });
      out += "</div>";
      if (done) {
        var ok = pick === q.r;
        out += '<div class="g4x-fb ' + (ok ? "ok" : "no") + '" role="status" aria-live="polite"><b>' + (ok ? (ar ? "إجابة صحيحة" : "Correct") : (ar ? "إجابة غير صحيحة" : "Not quite")) + "</b>" + esc(q.e[ar ? 0 : 1]) + "</div>";
      } else out += '<div class="g4x-fb" role="status" aria-live="polite" hidden></div>';
      out += "</div>";
    });
    return out + "</div>";
  }
  var base = G.html;
  G.html = function (id, ar) {
    var x = XS[id];
    if (!x || typeof base !== "function") return base ? base(id, ar) : "";
    var ex = S[id], tabs = ex.tabs, cur = Math.min(G.st[id] || 0, tabs.length - 1), q = "";
    q += '<div class="sim" data-g4="' + id + '" data-g4x-tab="' + cur + '">';
    q += '<div class="g4x-bar"><p class="simtitle">' + (ar ? "جرّب: " : "Try it: ") + esc(ex.t[ar ? 1 : 0]) + "</p>";
    q += '<button type="button" class="g4x-mute" data-g4x="mute" aria-pressed="' + (SND.muted ? "true" : "false") + '" aria-label="' + (ar ? (SND.muted ? "تشغيل الصوت" : "كتم الصوت") : (SND.muted ? "Sound on" : "Mute")) + '">' + muteIcon(SND.muted) + "</button></div>";
    q += '<div class="crow" role="group">';
    tabs.forEach(function (tb, i) {
      q += '<button type="button" class="opt' + (i === cur ? " on" : "") + '" data-act="g4m:' + id + ":" + i + '">' + esc(tb[ar ? 1 : 0]) + "</button>";
    });
    q += '</div><div class="stage" dir="ltr">' + x.svg(cur, ar) + "</div>";
    if (x.tools) { var tl = ""; try { tl = x.tools(cur, ar) || ""; } catch (e) {} if (tl) q += '<div class="btns">' + tl + "</div>"; }
    var caps = [];
    try { caps = G.cap(id, ar, cur) || []; } catch (e) {}
    caps = caps.filter(function (v) { return v && String(v).replace(/\s/g, ""); });
    if (caps.length) {
      q += '<div class="result" role="status" dir="' + (ar ? "rtl" : "ltr") + '">';
      caps.forEach(function (s2) { q += "<p>" + esc(s2) + "</p>"; });
      q += "</div>";
    }
    if (cur + 1 < tabs.length) q += '<div class="btns"><button type="button" class="btn primary" data-act="g4m:' + id + ":" + (cur + 1) + '">' + (ar ? "التالي" : "Next") + "</button></div>";
    return q + quizHtml(id, ar) + "</div>";
  };
  function answer(id, btn, ar) {
    var qi = +btn.getAttribute("data-q"), oi = +btn.getAttribute("data-o"), key = id + "#" + qi;
    if (ANS[key] !== undefined && ANS[key] !== null) return;
    var spec = XS[id].quiz[qi];
    ANS[key] = oi;
    var wrap2 = btn.parentNode;
    while (wrap2 && !String(wrap2.className || "").match(/g4x-q(\s|$)/)) wrap2 = wrap2.parentNode;
    if (!wrap2) return;
    var btns = wrap2.querySelectorAll(".qopt"), i;
    for (i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      var oo = +btns[i].getAttribute("data-o");
      if (oo === spec.r) btns[i].className = "qopt right";
      else if (oo === oi) btns[i].className = "qopt wrong";
    }
    var fb = wrap2.querySelector(".g4x-fb"), ok = oi === spec.r;
    if (fb) {
      fb.className = "g4x-fb " + (ok ? "ok" : "no");
      fb.removeAttribute("hidden");
      fb.innerHTML = "<b>" + (ok ? (ar ? "إجابة صحيحة" : "Correct") : (ar ? "إجابة غير صحيحة" : "Not quite")) + "</b>" + esc(spec.e[ar ? 0 : 1]);
    }
    if (ok) FX.ok(); else FX.no();
  }
  function mount(sim) {
    var id = sim.getAttribute("data-g4"), x = XS[id];
    if (!x || sim.getAttribute("data-g4x-m")) return;
    sim.setAttribute("data-g4x-m", "1");
    var ar = isAr(), stage = sim.querySelector(".stage"), tab = +(sim.getAttribute("data-g4x-tab") || 0), ctrl = null;
    try { ctrl = x.scene(tab, stage, ar); } catch (e) { ctrl = null; }
    var live = true, t0 = 0;
    function frame(ts) {
      if (!live) return;
      if (!document.documentElement.contains(sim)) { live = false; if (ctrl && ctrl.stop) { try { ctrl.stop(); } catch (e) {} } return; }
      if (!t0) t0 = ts;
      if (ctrl && ctrl.tick) { try { ctrl.tick((ts - t0) / 1000); } catch (e) {} }
      requestAnimationFrame(frame);
    }
    if (RM) { if (ctrl && ctrl.tick) { try { ctrl.tick(0.34); } catch (e) {} } } else requestAnimationFrame(frame);
    sim.addEventListener("click", function (ev) {
      var el = ev.target, btn = null;
      while (el && el !== sim) { if (el.getAttribute && el.getAttribute("data-g4x")) { btn = el; break; } el = el.parentNode; }
      if (!btn) return;
      var act = btn.getAttribute("data-g4x");
      if (act === "mute") {
        SND.muted = !SND.muted;
        try { localStorage.setItem("g4x-snd", SND.muted ? "0" : "1"); } catch (e) {}
        if (SND.muted) humStop();
        var all = document.querySelectorAll(".g4x-mute");
        for (var i = 0; i < all.length; i++) { all[i].setAttribute("aria-pressed", SND.muted ? "true" : "false"); all[i].innerHTML = muteIcon(SND.muted); }
        if (!SND.muted) FX.tap();
        ev.preventDefault();
        return;
      }
      if (act === "a") { answer(id, btn, ar); return; }
      if (ctrl && ctrl.act) {
        try { ctrl.act(act, btn); } catch (e) {}
        if (RM && ctrl.tick) { try { ctrl.tick(0.26); } catch (e) {} }
      }
    });
  }
  function mountAll() {
    var n = document.querySelectorAll(".sim[data-g4]");
    for (var i = 0; i < n.length; i++) if (XS[n[i].getAttribute("data-g4")]) mount(n[i]);
  }
  if (window.MutationObserver) { try { new MutationObserver(function () { mountAll(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  setTimeout(mountAll, 60);
  setTimeout(mountAll, 600);
  /* ---------- تسجيل تجربة ---------- */
  function reg(id, tEn, tAr, tabs, quiz, o) {
    S[id] = { t: [tEn, tAr], tabs: tabs };
    XS[id] = {
      svg: function (tab, ar) { return wrap(o.build(tab, ar)); },
      tools: function (tab, ar) { return o.tools ? o.tools(tab, ar) : ""; },
      scene: function (tab, stage, ar) {
        var root = stage.querySelector("svg"), st2 = {};
        if (o.init) { try { o.init(tab, root, st2, ar); } catch (e) {} }
        return {
          tick: function (sec) { if (o.tick) { try { o.tick(tab, root, sec, st2, ar); } catch (e) {} } },
          act: function (a, el) { if (o.act) { try { o.act(tab, root, a, el, st2, ar); } catch (e) {} } },
          stop: function () { if (o.stop) { try { o.stop(st2); } catch (e) {} } }
        };
      },
      quiz: quiz
    };
  }
  G.L = {
    esc: esc, tx: tx, chip: chip, bg: bg, ground: ground, sp: sp, dots: dots, wave: wave, fall: fall,
    flow: flow, sway: sway, cl: cl, fr: fr, bob: bob, slide: slide, spin: spin, movX: movX, dropY: dropY, alpha: alpha, beep: beep, hum: hum, humLevel: humLevel, humStop: humStop,
    FX: FX, isAr: isAr, RM: RM, nodes: nodes, muteIcon: muteIcon, wrap: wrap
  };
  G.reg = reg;
  G.__snd = function () { return { ctx: !!SND.ctx, state: SND.ctx ? SND.ctx.state : null, hum: !!SND.hum, muted: SND.muted }; };
  var QN = 0;
  function Q(qAr, qEn, a1, e1, a2, e2, a3, e3, r, exAr, exEn) {
    var o = [[a1, e1], [a2, e2], [a3, e3]], t = (QN++ + 1) % 3;
    if (r >= 0 && r < 3 && r !== t) { var tmp = o[t]; o[t] = o[r]; o[r] = tmp; }
    return { q: [qAr, qEn], o: o, r: (r >= 0 && r < 3 ? t : r), e: [exAr, exEn] };
  }
  G.L.Q = Q;

  /* ===== الفصل الثالث: النباتات ===== */
  function soil(ar, label, extra, top) {
    var y = top || 112;
    var s = bg("#eef7e8") + ground(y, "#a9743f") + '<rect y="' + (y - 4) + '" width="320" height="6" fill="#8a5a2b"/>';
    s += extra || "";
    s += chip(4) + tx(160, 20, label, 11, "#6b4a10");
    return s;
  }
  reg("c3-1", "planting a seed", "زراعة البذرة", [["Seeds","البذور","sow",0,"0d0 0u2","0p0 1p0"],["When to plant","متى نزرع","sow",1,"1u0 1u1 1u2","4t0 4t1"],["Step 1","الخطوة ١","sow",2,"2s0","5s0"],["Step 2","الخطوة ٢","sow",3,"2s1","5s1"],["Step 3","الخطوة ٣","sow",4,"2s2","5s2"]], [
    Q("كم عمق الحفرة المناسبة لوضع البذرة؟", "How deep should the hole for the seed be?",
      "حوالي ١ سم", "About 1 cm",
      "حوالي ١٠ سم", "About 10 cm",
      "بدون حفرة على سطح التربة", "No hole, just on the surface", 0,
      "اصنع حفرة في التربة بعمق حوالي ١ سم باستخدام إصبعك، لتجهيز المكان المناسب لوضع البذرة.",
      "Make a hole about 1 cm deep with your finger, to prepare the right place for the seed."),
    Q("ماذا نفعل بعد وضع البذرة في الحفرة؟", "What do we do after putting the seed in the hole?",
      "نغطيها بالتربة برفق ثم نسقيها بالماء", "Cover it gently with soil, then water it",
      "نتركها مكشوفة في الشمس", "Leave it uncovered in the sun",
      "نضغط عليها بقوة حتى تتكسر", "Press it hard until it breaks", 0,
      "ضع البذرة داخل الحفرة ثم غطها بالتربة برفق، واسقها بكمية كافية من الماء لكي تنبت.",
      "Put the seed in the hole, cover it gently with soil, then water it well so it can germinate.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) {
        var s = soil(ar, ar ? "بذور مختلفة الشكل والحجم" : "seeds differ in shape and size", "");
        s += sp("seed", 90, 108, 1.6, "g4xsd", "") + sp("seed", 160, 110, 1, "g4xsd", "") + sp("seed", 230, 108, 1.3, "g4xsd", "");
        return s;
      }
      if (tab === 1) {
        var s = bg("#eef7e8");
        s += '<rect x="30" y="60" width="260" height="60" rx="10" fill="#fff" stroke="#19b5a5" stroke-width="2.5"/>';
        ["مارس", "إبريل", "أكتوبر", "نوفمبر"].forEach(function (m, i) { s += tx(62 + i * 66, 96, m, 12, "#0f8c80"); });
        s += '<circle class="g4xmon" cx="62" cy="80" r="7" fill="#f2b705"/><circle class="g4xmon2" cx="194" cy="80" r="7" fill="#4aa8e8"/>';
        s += sp("sun", 276, 36, 0.9, "", "") + sp("flower", 60, 152, 1.2, "", "");
        return s + chip(4) + tx(160, 20, ar ? "لكل نبات وقت زراعة مفضل" : "each plant has its best planting time", 11, "#0f8c80");
      }
      if (tab === 2) {
        var s = soil(ar, ar ? "حفرة بعمق ١ سم" : "a hole about 1 cm deep", "");
        s += '<ellipse class="g4xhole" cx="160" cy="112" rx="14" ry="5" fill="#6b4a2a"/>';
        s += '<g class="g4xfing"><rect x="152" y="60" width="16" height="46" rx="8" fill="#e8b98c"/><rect x="150" y="100" width="20" height="12" rx="6" fill="#e8b98c"/></g>';
        return s;
      }
      if (tab === 3) {
        var s = soil(ar, ar ? "غطّ البذرة بالتربة" : "cover the seed with soil", "");
        s += '<ellipse cx="160" cy="112" rx="14" ry="5" fill="#6b4a2a"/>';
        s += sp("seed", 160, 96, 1.3, "g4xfall", "");
        return s;
      }
      var s = soil(ar, ar ? "اسقِ البذرة بالماء" : "water the seed", "");
      s += '<ellipse cx="160" cy="112" rx="16" ry="6" fill="#6b4a2a"/>';
      s += '<g class="g4xcan"><rect x="120" y="40" width="46" height="26" rx="6" fill="#8ec8e8"/><path d="M166 52 l22 -8 l4 8 l-22 8z" fill="#8ec8e8"/></g>';
      s += dots(10, 176, 58, 26, 10, 2.6, "#4aa8e8", "g4xdr");
      return s;
    },
    tick: function (tab, root, sec) {
      if (tab === 0) bob(root, sec, 1.6, 0.8, ".g4xsd");
      else if (tab === 1) {
        var a = root.querySelector(".g4xmon"), b = root.querySelector(".g4xmon2");
        if (a) a.setAttribute("cx", (62 + 132 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 0.2 * sec))).toFixed(1));
        if (b) b.setAttribute("opacity", (0.5 + 0.5 * Math.sin(2 * Math.PI * 0.5 * sec)).toFixed(2));
      } else if (tab === 2) {
        var g = root.querySelector(".g4xfing");
        if (g) g.setAttribute("transform", "translate(0," + (6 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 0.45 * sec))).toFixed(1) + ")");
      } else if (tab === 3) {
        dropY(root, sec, 40, 70, 108, ".g4xfall");
      } else {
        slide(root, sec, 120, 150, 0.2, ".g4xcan");
        dropY(root, sec, 70, 58, 116, ".g4xdr");
      }
    }
  });

  reg("c3-2", "after sprouting", "النمو بعد الإنبات", [["Germination","الإنبات","seedl",0,"0u0","0p0"],["Seed leaves","الأوراق البذرية","seedl",1,"0u1","1d0 1p0 1p1"],["True leaves","الأوراق الحقيقية","seedl",2,"0u2","2p0 2d0 2g0 2g1"],["Plant height","ارتفاع النبات","seedl",3,"1u0 1d0","4d0 4p0"]], [
    Q("ما الأوراق البذرية؟", "What are the seed leaves?",
      "أول أوراق تتكون للنبتة عند إنبات البذرة", "The first leaves that form when the seed germinates",
      "الأوراق التي تظهر في آخر عمر النبات", "The leaves that appear at the end of the plant's life",
      "أوراق الزهرة فقط", "Only the flower's leaves", 0,
      "الأوراق البذرية: أول أوراق تتكون للنبتة عند إنبات البذرة، شكلها مستدير أو بيضاوي وملمسها أملس ولونها أصفر مخضر.",
      "Seed leaves are the first leaves the seedling makes; they are round or oval, smooth and yellow-green."),
    Q("كيف نقيس ارتفاع النبات؟", "How do we measure the plant's height?",
      "من سطح التربة إلى أعلى نقطة في النبات", "From the soil surface to the highest point of the plant",
      "من الجذور إلى أسفل الساق", "From the roots to the bottom of the stem",
      "من أول ورقة إلى آخر ورقة", "From the first leaf to the last leaf", 0,
      "ارتفاع النبات: المسافة من سطح التربة إلى أعلى نقطة في النبات، ونقيسه بمسطرة أو بشريط ورقي.",
      "Plant height is the distance from the soil surface to the plant's highest point; we measure it with a ruler or a paper strip.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) return soil(ar, ar ? "تنبت البذرة وتظهر نبتة صغيرة" : "the seed germinates", '<g class="g4xgr"><path d="M160 112 V84" stroke="#3aa655" stroke-width="3"/><path d="M160 96 q-14 -2 -16 -14 q14 2 16 14z" fill="#4cc06a"/><path d="M160 90 q14 -2 16 -14 q-14 2 -16 14z" fill="#3aa655"/></g>', 112);
      if (tab === 1) return soil(ar, ar ? "الأوراق البذرية المستديرة" : "round seed leaves", '<g class="g4xgr"><path d="M160 112 V78" stroke="#3aa655" stroke-width="3"/><ellipse cx="140" cy="74" rx="18" ry="10" fill="#9ccf7a"/><ellipse cx="180" cy="74" rx="18" ry="10" fill="#9ccf7a"/></g>', 112);
      if (tab === 2) return soil(ar, ar ? "تظهر الأوراق الحقيقية المسننة" : "true serrated leaves appear", '<g class="g4xgr"><path d="M160 112 V70" stroke="#3aa655" stroke-width="3"/><path d="M160 84 q-20 -4 -24 -18 q20 2 24 18z" fill="#3aa655"/><path d="M160 78 q20 -4 24 -18 q-20 2 -24 18z" fill="#3aa655"/><path d="M160 66 q-16 -4 -18 -16 q16 2 18 16z" fill="#4cc06a"/></g>', 112);
      var s = soil(ar, ar ? "نقيس ارتفاع النبات بالمسطرة" : "measure the height with a ruler", '<g class="g4xgr"><path d="M150 112 V64" stroke="#3aa655" stroke-width="3"/><path d="M150 92 q-16 -4 -20 -16 q16 2 20 16z" fill="#3aa655"/><path d="M150 84 q16 -4 20 -16 q-16 2 -20 16z" fill="#3aa655"/></g>', 112);
      s += '<rect x="196" y="40" width="14" height="72" rx="3" fill="#fff" stroke="#8a8a95" stroke-width="2"/>';
      for (var i = 0; i < 8; i++) s += '<line x1="196" y1="' + (48 + i * 8) + '" x2="' + (i % 2 ? 202 : 205) + '" y2="' + (48 + i * 8) + '" stroke="#8a8a95" stroke-width="1.4"/>';
      s += '<line class="g4xms" x1="150" y1="64" x2="196" y2="64" stroke="#ed313e" stroke-width="2.4" stroke-dasharray="5 3"/>';
      return s;
    },
    tick: function (tab, root, sec) {
      var g = root.querySelector(".g4xgr");
      if (!g) return;
      var p = (sec * 0.35) % 1.6, k = cl(p / 1, 0.2, 1);
      if (tab === 3) k = 1;
      g.setAttribute("transform", "translate(160,112) scale(" + (0.85 + 0.2 * k).toFixed(3) + "," + k.toFixed(3) + ") translate(-160,-112)");
      if (tab === 3) {
        var ms = root.querySelector(".g4xms");
        if (ms) ms.setAttribute("y1", (112 - 48 * k).toFixed(1));
      }
    }
  });

  reg("c3-3", "flowers and fruits", "الأزهار والثمار", [["Buds bloom","تفتح البراعم","fl",0,"0u0 0u1","1p0 1p1"],["Fruit forms","تكون الثمرة","fl",1,"1u0 1u1","2s0 2s1 2s2"],["New seeds","بذور جديدة","fl",2,"1u2","3p0 3p1"],["Seeds fall","سقوط البذور","fl",3,"1u3","4s0 4s1 4s2 4p0"]], [
    Q("ماذا يحدث للزهرة قبل تكون الثمرة؟", "What happens to the flower before the fruit forms?",
      "تذبل الزهرة وتجف ثم ينتفخ الجزء السفلي منها", "The flower wilts and dries, then its lower part swells",
      "تكبر الزهرة وتصبح ثمرة كما هي", "The flower simply grows into a fruit",
      "تسقط الأوراق فقط", "Only the leaves fall", 0,
      "تذبل الزهرة (تجف تمامًا)، ثم ينتفخ الجزء السفلي (القاعدي) من الزهرة، ويتحول الجزء المنتفخ إلى ثمرة.",
      "The flower wilts and dries, its lower part swells, and the swollen part becomes the fruit."),
    Q("من أين تأتي البذور الجديدة؟", "Where do the new seeds come from?",
      "تتكون داخل الثمرة أثناء نضجها", "They form inside the fruit as it ripens",
      "تتكون في الأوراق", "They form in the leaves",
      "تتكون في الجذور", "They form in the roots", 0,
      "أثناء نضج الثمرة تتكون بداخلها بذور جديدة، ويختلف عدد البذور باختلاف نوع النبات.",
      "As the fruit ripens, new seeds form inside it; the number of seeds differs from plant to plant.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) {
        var s = bg("#eef7e8") + ground(120, "#a9743f");
        s += '<path d="M160 120 V70" stroke="#3aa655" stroke-width="4"/>';
        s += '<g class="g4xbud"><circle cx="160" cy="62" r="9" fill="#ed5a8a"/><circle cx="150" cy="66" r="7" fill="#f08aa8"/><circle cx="170" cy="66" r="7" fill="#f08aa8"/></g>';
        return s + chip(4) + tx(160, 20, ar ? "البراعم تتفتح لتصبح أزهارًا" : "buds open into flowers", 11, "#2f7a3d");
      }
      if (tab === 1) {
        var s = bg("#eef7e8") + ground(120, "#a9743f");
        s += '<path d="M160 120 V74" stroke="#3aa655" stroke-width="4"/>';
        s += '<g class="g4xwilt" opacity=".6"><circle cx="146" cy="64" r="6" fill="#c98a8a"/><circle cx="174" cy="64" r="6" fill="#c98a8a"/><circle cx="160" cy="58" r="5" fill="#c98a8a"/></g>';
        s += '<circle class="g4xfr" cx="160" cy="80" r="6" fill="#ed5a3e"/>';
        return s + chip(4) + tx(160, 20, ar ? "الزهرة تذبل والجزء السفلي ينتفخ" : "the flower dries, the base swells", 11, "#2f7a3d");
      }
      if (tab === 2) {
        var s = bg("#eef7e8") + ground(120, "#a9743f");
        s += '<path d="M160 120 V88" stroke="#3aa655" stroke-width="4"/>';
        s += '<circle cx="160" cy="74" r="18" fill="#ed5a3e"/>';
        s += '<g class="g4xse"><circle cx="152" cy="70" r="2.6" fill="#8a3b1e"/><circle cx="162" cy="78" r="2.6" fill="#8a3b1e"/><circle cx="168" cy="68" r="2.6" fill="#8a3b1e"/></g>';
        return s + chip(4) + tx(160, 20, ar ? "بذور جديدة داخل الثمرة" : "new seeds inside the fruit", 11, "#2f7a3d");
      }
      var s = bg("#eef7e8") + ground(140, "#a9743f");
      s += '<path d="M60 140 V70" stroke="#3aa655" stroke-width="4"/><circle cx="60" cy="58" r="16" fill="#ed5a3e"/>';
      s += dots(6, 70, 60, 60, 10, 2.8, "#8a3b1e", "g4xsdf");
      s += sp("sprout", 60, 140, 1.2, "", "");
      return s + chip(4) + tx(160, 20, ar ? "تسقط البذور فتنبت من جديد" : "seeds fall and new plants grow", 11, "#2f7a3d");
    },
    tick: function (tab, root, sec) {
      if (tab === 0) {
        var g = root.querySelector(".g4xbud"), k = 0.7 + 0.35 * Math.sin(2 * Math.PI * 0.45 * sec);
        if (g) g.setAttribute("transform", "translate(160,62) scale(" + k.toFixed(2) + ") translate(-160,-62)");
      } else if (tab === 1) {
        var f = root.querySelector(".g4xfr"), k = 6 + 8 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 0.35 * sec));
        if (f) f.setAttribute("r", k.toFixed(1));
      } else if (tab === 2) {
        var n = root.querySelectorAll(".g4xse circle"), i;
        for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 0.7 * sec - i))).toFixed(2));
      } else {
        dropY(root, sec, 30, 64, 140, ".g4xsdf");
      }
    }
  });

  reg("c3-4", "parts of a plant", "أجزاء النبات", [["Leaves","الأوراق","pp",0,"1u0 1u1","3g0 3g1 3g2"],["Stem","الساق","pp",1,"2u0 2u1 2u2","2g0 2g1 2g2"],["Roots","الجذور","pp",2,"3u0 3u1 3u2","1g0 1g1 1g2"],["Look at a whole plant","النبات كاملاً","pp",3,"4s0 4s1","5s0 5s1"]], [
    Q("ما وظيفة الأوراق؟", "What is the job of the leaves?",
      "صنع غذاء النبات", "Making the plant's food",
      "تثبيت النبات في التربة", "Holding the plant in the soil",
      "امتصاص الماء من التربة", "Taking water from the soil", 0,
      "الأوراق: تنمو وتتفرع من الساق معرضة للهواء والضوء، ووظيفتها صنع غذاء النبات.",
      "Leaves grow out of the stem, open to air and light, and their job is making the plant's food."),
    Q("ما وظيفة الجذور؟", "What is the job of the roots?",
      "تثبيت النبات في التربة وامتصاص الماء", "Holding the plant in the soil and taking up water",
      "صنع الغذاء", "Making food",
      "حمل الأزهار فقط", "Only carrying the flowers", 0,
      "الجذور: تمتد وتنتشر تحت سطح التربة، وتثبت النبات بإحكام وتمتص الماء من التربة.",
      "Roots spread under the soil, hold the plant firmly and take water from the soil.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) {
        var s = bg("#eef7e8") + ground(120, "#a9743f") + '<path d="M160 120 V64" stroke="#3a8a44" stroke-width="4"/>';
        s += '<g class="g4xlv2"><path d="M160 84 q-26 -6 -30 -24 q26 2 30 24z" fill="#4cc06a"/><path d="M160 74 q26 -6 30 -24 q-26 2 -30 24z" fill="#3aa655"/></g>';
        s += sp("sun", 274, 34, 1, "g4xsu", "") + dots(5, 220, 40, 60, 40, 2.4, "#ffe066", "g4xray");
        return s + chip(4) + tx(160, 20, ar ? "الأوراق تصنع الغذاء" : "leaves make the food", 11, "#2f7a3d");
      }
      if (tab === 1) {
        var s = bg("#eef7e8") + ground(130, "#a9743f");
        s += '<rect x="156" y="46" width="9" height="86" rx="4" fill="#4caf50"/>';
        s += dots(6, 150, 50, 20, 70, 2.6, "#4aa8e8", "g4xup");
        return s + chip(4) + tx(160, 20, ar ? "الساق تنقل الماء إلى الأوراق" : "the stem carries water up", 11, "#2f7a3d");
      }
      if (tab === 2) {
        var s = bg("#eef7e8") + ground(90, "#a9743f") + '<path d="M160 90 V40" stroke="#3a8a44" stroke-width="4"/>';
        s += '<g class="g4xrt2" stroke="#8a5a2b" stroke-width="3" fill="none" stroke-linecap="round"><path d="M160 90 V150"/><path d="M160 104 l-20 22"/><path d="M160 104 l20 22"/><path d="M160 124 l-14 18"/><path d="M160 124 l14 18"/></g>';
        s += dots(7, 110, 130, 100, 26, 2.6, "#4aa8e8", "g4xab");
        return s + chip(4) + tx(160, 20, ar ? "الجذور تمتص الماء وتثبت النبات" : "roots absorb water and hold the plant", 11, "#2f7a3d");
      }
      var s = bg("#eef7e8") + ground(126, "#a9743f");
      s += '<g class="g4xplant"><path d="M160 126 V50" stroke="#3a8a44" stroke-width="4"/><path d="M160 84 q-26 -6 -30 -24 q26 2 30 24z" fill="#4cc06a"/><path d="M160 72 q26 -6 30 -24 q-26 2 -30 24z" fill="#3aa655"/><path d="M160 126 l-18 22 M160 126 l18 22 M160 140 l-10 14" stroke="#8a5a2b" stroke-width="3" fill="none"/></g>';
      s += '<circle class="g4xp1" cx="196" cy="60" r="9" fill="none" stroke="#f08a24" stroke-width="2.5"/>';
      s += '<circle class="g4xp2" cx="160" cy="100" r="9" fill="none" stroke="#f08a24" stroke-width="2.5"/>';
      s += '<circle class="g4xp3" cx="176" cy="150" r="9" fill="none" stroke="#f08a24" stroke-width="2.5"/>';
      return s + chip(4) + tx(160, 20, ar ? "ورقة - ساق - جذور" : "leaf, stem, roots", 11, "#2f7a3d");
    },
    tick: function (tab, root, sec) {
      if (tab === 0) {
        spin(root, sec, 12, ".g4xsu");
        var n = root.querySelectorAll(".g4xray"), i;
        for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", (0.35 + 0.65 * Math.abs(Math.sin(sec * 1.4 + i))).toFixed(2));
        var g = root.querySelector(".g4xlv2");
        if (g) g.setAttribute("transform", "translate(160,80) scale(" + (1 + 0.05 * Math.sin(2 * Math.PI * 0.8 * sec)).toFixed(3) + ") translate(-160,-80)");
      } else if (tab === 1) {
        var n = root.querySelectorAll(".g4xup"), i;
        for (i = 0; i < n.length; i++) {
          var p = (sec * 0.4 + i * 0.16) % 1;
          n[i].setAttribute("cy", (128 - 78 * p).toFixed(1));
          n[i].setAttribute("opacity", (1 - p).toFixed(2));
        }
      } else if (tab === 2) {
        var n = root.querySelectorAll(".g4xab"), i;
        for (i = 0; i < n.length; i++) {
          var p = (sec * 0.4 + i * 0.14) % 1;
          n[i].setAttribute("cy", (158 - 34 * p).toFixed(1));
          n[i].setAttribute("opacity", (1 - p).toFixed(2));
        }
      } else {
        var sels = [".g4xp1", ".g4xp2", ".g4xp3"], i;
        for (i = 0; i < 3; i++) {
          var e2 = root.querySelector(sels[i]);
          if (e2) e2.setAttribute("opacity", (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 0.5 * sec - i * 1.1))).toFixed(2));
        }
      }
    }
  });

})();
