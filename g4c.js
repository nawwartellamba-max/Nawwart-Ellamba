/* رابعة ابتدائي — تجارب: حركة مستمرة + صوت + سؤالين. نسخة g4c */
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

  /* ===== الفصل الرابع: الضوء ===== */
  function ray(x1, y1, x2, y2, c, cls, w) {
    return '<line class="' + (cls || "") + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || "#ffc928") + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/>';
  }
  function sunBox(ar, label, extra) {
    return bg("#fff8e6") + (extra || "") + chip(4) + tx(160, 20, label, 11, "#8a5a10");
  }
  reg("c4-1", "how light travels", "كيف ينتقل الضوء", [["Light sources","مصادر الضوء","lt",0,"0u0 0u1","1p0 1t1"],["Straight lines","خطوط مستقيمة","lt",1,"1p0 5u0","3p0 7p0"],["Reflection","انعكاس الضوء","lt",2,"2p0","4p0"],["Regular reflection","انعكاس منتظم","lt",3,"3u0","5t0"],["Irregular reflection","انعكاس غير منتظم","lt",4,"3u1","5t1"],["Two mirrors","مرآتان","lt",5,"4s2 4s3 5u2 5u3","6s2 7p1"]], [
    Q("كيف ينتقل الضوء من مصدره؟", "How does light travel from its source?",
      "في خطوط مستقيمة", "In straight lines",
      "في خطوط منحنية", "In curved lines",
      "في دوائر مغلقة", "In closed circles", 0,
      "ينتقل الضوء من مصدره في خطوط مستقيمة، وينتقل الضوء المنعكس عن المرآة أيضًا في خطوط مستقيمة.",
      "Light travels from its source in straight lines, and light reflected by a mirror also travels in straight lines."),
    Q("ما الفرق بين الانعكاس المنتظم وغير المنتظم؟", "What is the difference between regular and irregular reflection?",
      "المنتظم من سطح أملس لامع، وغير المنتظم من سطح خشن", "Regular is from a smooth shiny surface; irregular from a rough one",
      "المنتظم من سطح خشن، وغير المنتظم من سطح أملس", "Regular is from a rough surface; irregular from a smooth one",
      "لا يوجد فرق بينهما", "There is no difference", 0,
      "الانعكاس المنتظم: ارتداد الضوء في اتجاه واحد عند سقوطه على سطح أملس لامع. غير المنتظم: ارتداده مشتتًا في اتجاهات مختلفة عند سقوطه على سطح خشن.",
      "Regular reflection bounces light in one direction from a smooth shiny surface; irregular reflection scatters it from a rough surface.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) {
        var s = sunBox(ar, ar ? "مصادر الضوء: طبيعية وصناعية" : "light sources: natural and made",
          sp("sun", 60, 60, 1.3, "g4xsu", "") +
          '<g class="g4xlamp"><rect x="140" y="70" width="44" height="12" rx="5" fill="#8a8a95"/><path d="M148 82 l28 0 l-6 26 l-16 0z" fill="#ffe066"/></g>' +
          '<g class="g4xcnd"><rect x="240" y="88" width="12" height="34" rx="4" fill="#fff3c4"/><ellipse cx="246" cy="84" rx="4" ry="7" fill="#ffb703"/></g>');
        return s;
      }
      if (tab === 1) {
        var s = sunBox(ar, ar ? "الضوء ينتقل في خطوط مستقيمة" : "light travels in straight lines", "");
        s += sp("sun", 40, 60, 1.1, "g4xsu", "");
        s += ray(56, 60, 290, 60, "#ffc928", "g4xbeam", 4);
        s += dots(14, 60, 40, 230, 40, 2.2, "#fff", "g4xdust");
        return s;
      }
      if (tab === 2) {
        var s = sunBox(ar, ar ? "الضوء يرتد عن المرآة" : "light bounces off a mirror", "");
        s += sp("sun", 40, 40, 1, "g4xsu", "") + sp("mirror", 170, 96, 1.4, "", "");
        s += ray(54, 44, 168, 92, "#ffc928", "", 4) + ray(172, 96, 290, 40, "#19b5a5", "g4xrefl", 4);
        return s;
      }
      if (tab === 3) {
        var s = sunBox(ar, ar ? "انعكاس منتظم: سطح أملس" : "regular reflection: a smooth surface", "");
        s += '<rect x="60" y="110" width="200" height="10" rx="4" fill="#dfe9f0" stroke="#9aa8b4" stroke-width="2"/>';
        for (var i = 0; i < 4; i++) { s += ray(80 + i * 45, 40, 100 + i * 45, 108, "#ffc928", "", 3); s += ray(100 + i * 45, 112, 120 + i * 45, 44, "#19b5a5", "", 3); }
        return s;
      }
      if (tab === 4) {
        var s = sunBox(ar, ar ? "انعكاس غير منتظم: سطح خشن" : "irregular reflection: a rough surface", "");
        s += '<path d="M60 112 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0" fill="none" stroke="#9aa8b4" stroke-width="4"/>';
        for (var i = 0; i < 4; i++) {
          s += ray(80 + i * 45, 40, 100 + i * 45, 108, "#ffc928", "", 3);
          s += ray(100 + i * 45, 112, 70 + i * 45, 52, "#19b5a5", "", 3);
          s += ray(100 + i * 45, 112, 130 + i * 45, 56, "#19b5a5", "", 3);
        }
        return s;
      }
      var s = sunBox(ar, ar ? "مرآتان: الضوء يذهب أبعد" : "two mirrors send it further", "");
      s += sp("mirror", 90, 100, 1.2, "", "") + sp("mirror", 230, 70, 1.2, "", "");
      s += ray(40, 60, 88, 96, "#ffc928", "", 4) + ray(92, 100, 228, 66, "#ffc928", "", 4) + ray(232, 70, 300, 40, "#19b5a5", "", 4);
      return s;
    },
    tick: function (tab, root, sec) {
      if (tab === 0) {
        spin(root, sec, 16, ".g4xsu");
        var l = root.querySelector(".g4xlamp"), c = root.querySelector(".g4xcnd");
        if (l) l.setAttribute("opacity", (0.55 + 0.45 * Math.sin(2 * Math.PI * 0.8 * sec)).toFixed(2));
        if (c) c.setAttribute("opacity", (0.6 + 0.4 * Math.sin(2 * Math.PI * 1.1 * sec)).toFixed(2));
      } else if (tab === 1) {
        spin(root, sec, 12, ".g4xsu");
        var n = root.querySelectorAll(".g4xdust"), i;
        for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", (0.25 + 0.75 * Math.abs(Math.sin(sec * 1.3 + i * 0.7))).toFixed(2));
        var b = root.querySelector(".g4xbeam");
        if (b) b.setAttribute("stroke-width", (3.2 + 1.2 * Math.sin(2 * Math.PI * 0.9 * sec)).toFixed(2));
      } else if (tab === 2) {
        var r = root.querySelector(".g4xrefl");
        if (r) r.setAttribute("opacity", (0.45 + 0.55 * Math.abs(Math.sin(sec * 1.6))).toFixed(2));
      } else if (tab === 3 || tab === 4) {
        var n = root.querySelectorAll("line"), i;
        for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", (0.4 + 0.6 * Math.abs(Math.sin(sec * 1.4 + i * 0.4))).toFixed(2));
      }
    }
  });

  reg("c4-2", "gathering sunlight", "تجميع ضوء الشمس", [["Gather light","تجميع الضوء","gl",0,"0p0 0u0 0u1","3p0 3g0 3g1"],["Make the spot small","نقطة أصغر","gl",1,"1s0 1s1","1s0 1s1"],["Result","النتيجة","gl",2,"1s2 2u0 2u1","2p0 2p1"],["Black paper","الورقة السوداء","gl",3,"3p0","4g0"],["Safety","السلامة","gl",4,"4u0 4u1 4u2","5g0 5g1 5g2"]], [
    Q("ماذا يحدث عند تجميع ضوء الشمس بعدسة مكبرة في نقطة صغيرة؟", "What happens when a lens gathers sunlight into one small point?",
      "ترتفع درجة الحرارة في النقطة وتزيد السطوع", "The point gets hotter and brighter",
      "يقل ضوء الشمس وتبرد النقطة", "The sunlight gets weaker and the point cools",
      "لا يحدث أي تغيير", "Nothing changes", 0,
      "تجميع ضوء الشمس في نقطة واحدة صغيرة يؤدي إلى: زيادة السطوع، وارتفاع درجة الحرارة، وقد تحترق الورقة.",
      "Gathering sunlight into one small point makes it brighter and hotter, and the paper may burn."),
    Q("لماذا يفضل استخدام ورقة سوداء عند تجميع الضوء؟", "Why is black paper better for gathering light?",
      "لأن اللون الأسود يمتص ضوء الشمس أفضل من الأبيض", "Because black absorbs sunlight better than white",
      "لأن اللون الأسود يعكس الضوء كله", "Because black reflects all the light",
      "لأن الورقة السوداء لا تسخن", "Because black paper does not get hot", 0,
      "يفضل استخدام ورقة سوداء لأن اللون الأسود يمتص ضوء الشمس بشكل أفضل من اللون الأبيض.",
      "Black paper is better because black absorbs sunlight better than white.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) {
        var s = sunBox(ar, ar ? "تجميع الضوء في نقطة واحدة" : "gathering light into one point", "");
        s += sp("sun", 40, 40, 1, "g4xsu", "") + sp("magnifier", 150, 70, 1.7, "", "");
        for (var i = 0; i < 5; i++) s += ray(56 + i * 12, 46 + i * 3, 150, 84, "#ffc928", "g4xrv", 2.6);
        s += '<circle class="g4xspot" cx="150" cy="112" r="5" fill="#ffe066"/>';
        return s;
      }
      if (tab === 1) {
        var s = sunBox(ar, ar ? "حرّك العدسة حتى تصغر النقطة" : "move the lens until the point is small", "");
        s += sp("sun", 40, 40, 1, "g4xsu", "") + sp("magnifier", 150, 60, 1.7, "g4xmv", "");
        s += '<circle class="g4xspot2" cx="150" cy="116" r="7" fill="#ffe066"/>';
        return s;
      }
      if (tab === 2) {
        var s = sunBox(ar, ar ? "دخان ثم احتراق الورقة" : "smoke, then the paper burns", "");
        s += sp("magnifier", 150, 60, 1.6, "", "");
        s += '<rect x="120" y="118" width="60" height="16" rx="3" fill="#fff"/>';
        s += '<circle class="g4xsm" cx="150" cy="110" r="4" fill="#b9b2a6"/>';
        s += dots(5, 140, 70, 24, 40, 3, "#c9c2b6", "g4xsmk");
        return s;
      }
      if (tab === 3) {
        var s = sunBox(ar, ar ? "الأسود يمتص أفضل من الأبيض" : "black absorbs better than white", "");
        s += '<rect x="50" y="96" width="90" height="40" rx="4" fill="#2b2b2b"/>' + '<rect x="180" y="96" width="90" height="40" rx="4" fill="#fff" stroke="#ccc" stroke-width="2"/>';
        s += tx(95, 122, ar ? "أسود" : "black", 12, "#fff") + tx(225, 122, ar ? "أبيض" : "white", 12, "#333");
        s += dots(4, 60, 50, 70, 20, 2.6, "#ffc928", "g4xabs");
        return s;
      }
      var s = sunBox(ar, ar ? "لا تنظر إلى الشمس بالعدسة" : "never look at the sun through the lens", "");
      s += '<path d="M60 60 L86 108 L34 108 Z" fill="#fff3c4" stroke="#ed313e" stroke-width="3"/>' + tx(60, 102, "!", 22, "#ed313e");
      s += '<path d="M180 60 L206 108 L154 108 Z" fill="#fff3c4" stroke="#ed313e" stroke-width="3"/>' + tx(180, 102, "!", 22, "#ed313e");
      s += tx(120, 132, ar ? "خطر على العين" : "danger to the eye", 12, "#a01b26");
      return s;
    },
    tick: function (tab, root, sec) {
      if (tab === 0) {
        var n = root.querySelectorAll(".g4xrv"), i;
        for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", (0.35 + 0.65 * Math.abs(Math.sin(sec * 1.5 + i * 0.4))).toFixed(2));
        var sp2 = root.querySelector(".g4xspot");
        if (sp2) sp2.setAttribute("r", (4 + 1.6 * Math.abs(Math.sin(2 * Math.PI * 0.9 * sec))).toFixed(2));
      } else if (tab === 1) {
        var g = root.querySelector(".g4xmv");
        if (g) g.setAttribute("transform", "translate(150," + (60 + 10 * Math.sin(2 * Math.PI * 0.35 * sec)).toFixed(1) + ") scale(1.7)");
        var s2 = root.querySelector(".g4xspot2");
        if (s2) s2.setAttribute("r", (5 + 4 * Math.abs(Math.sin(2 * Math.PI * 0.35 * sec))).toFixed(2));
      } else if (tab === 2) {
        dropY(root, sec, 22, 70, 40, ".g4xsmk");
        var n = root.querySelectorAll(".g4xsmk"), i;
        for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", (0.5 * (1 - ((sec * 22 + i * 12) % 40) / 40)).toFixed(2));
      } else if (tab === 3) {
        var n = root.querySelectorAll(".g4xabs"), i;
        for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", (0.3 + 0.7 * Math.abs(Math.sin(sec * 1.2 + i))).toFixed(2));
      }
    }
  });

  reg("c4-3", "shadows", "الظل", [["What is a shadow","ما هو الظل","sh",0,"0p0 0d0","0p0 1d0"],["How it forms","كيف يتكون","sh",1,"1u0 1u1 1u2","1p0 1p1 1p2 1p3"],["Straight line","استقامة واحدة","sh",2,"2u0 2u1","2p0"],["Sun on the right","الشمس على اليمين","sh",3,"4u0 4u1","2p1"],["Sun on the left","الشمس على اليسار","sh",4,"4u1","3g0"]], [
    Q("ما هو الظل؟", "What is a shadow?",
      "مكان مظلم يتكون خلف الجسم الذي يحجب الضوء", "A dark place behind an object that blocks the light",
      "ضوء ساطع خلف الجسم", "Bright light behind an object",
      "انعكاس الضوء على المرآة", "Light reflected by a mirror", 0,
      "الظل: مكان مظلم يتكون خلف الجسم الذي يحجب مرور الضوء.",
      "A shadow is the dark place behind an object that blocks the light."),
    Q("إذا كانت الشمس على اليمين، فأين يتكون الظل؟", "If the sun is on the right, where is the shadow?",
      "في جهة اليسار", "On the left",
      "في جهة اليمين", "On the right",
      "فوق الجسم", "Above the object", 0,
      "مصدر الضوء والجسم والظل على استقامة واحدة دائمًا؛ فإذا كانت الشمس على اليمين يظهر الظل على اليسار.",
      "Light source, object and shadow are always in one straight line: with the sun on the right, the shadow falls on the left.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) {
        var s = bg("#fff8e6") + ground(130, "#c9e6b0");
        s += sp("sun", 250, 34, 1.1, "g4xsu", "");
        s += sp("tree", 120, 130, 1.6, "", "") + '<ellipse class="g4xsh" cx="72" cy="134" rx="34" ry="8" fill="#7a8a5a" opacity=".45"/>';
        return s + chip(4) + tx(160, 20, ar ? "مكان مظلم خلف الجسم" : "a dark place behind the object", 11, "#8a5a10");
      }
      if (tab === 1) {
        var s = bg("#fff8e6") + ground(126, "#c9e6b0");
        s += sp("sun", 260, 30, 1.1, "g4xsu", "") + sp("stick", 150, 126, 1.5, "", "");
        for (var i = 0; i < 4; i++) s += ray(240, 40 + i * 6, 156, 100 + i * 4, "#ffc928", "", 2.4);
        s += '<ellipse class="g4xsh2" cx="104" cy="130" rx="28" ry="7" fill="#5c4a2e" opacity=".4"/>';
        return s + chip(4) + tx(160, 20, ar ? "الجسم يحجب الضوء فيتكون الظل" : "the object blocks the light", 11, "#8a5a10");
      }
      if (tab === 2) {
        var s = bg("#fff8e6") + ground(126, "#c9e6b0");
        s += sp("sun", 268, 40, 1, "g4xsu", "") + sp("stick", 160, 126, 1.5, "", "");
        s += '<line class="g4xln" x1="256" y1="46" x2="96" y2="132" stroke="#19b5a5" stroke-width="2" stroke-dasharray="7 5"/>';
        s += '<ellipse cx="92" cy="132" rx="24" ry="6" fill="#5c4a2e" opacity=".4"/>';
        return s + chip(4) + tx(160, 20, ar ? "مصدر الضوء والجسم والظل على استقامة واحدة" : "source, object and shadow in one line", 11, "#8a5a10");
      }
      if (tab === 3) {
        var s = bg("#fff8e6") + ground(126, "#c9e6b0");
        s += sp("sun", 274, 40, 1.1, "g4xsu", "") + sp("stick", 180, 126, 1.5, "", "");
        s += '<ellipse cx="120" cy="132" rx="36" ry="7" fill="#5c4a2e" opacity=".4"/>';
        return s + chip(4) + tx(160, 20, ar ? "الشمس يمين ← الظل يسار" : "sun right, shadow left", 11, "#8a5a10");
      }
      var s = bg("#fff8e6") + ground(126, "#c9e6b0");
      s += sp("sun", 46, 40, 1.1, "g4xsu", "") + sp("stick", 140, 126, 1.5, "", "");
      s += '<ellipse cx="200" cy="132" rx="36" ry="7" fill="#5c4a2e" opacity=".4"/>';
      return s + chip(4) + tx(160, 20, ar ? "الشمس يسار ← الظل يمين" : "sun left, shadow right", 11, "#8a5a10");
    },
    tick: function (tab, root, sec) {
      if (tab === 0) {
        spin(root, sec, 10, ".g4xsu");
        var e = root.querySelector(".g4xsh");
        if (e) e.setAttribute("rx", (32 + 4 * Math.sin(2 * Math.PI * 0.3 * sec)).toFixed(1));
      } else if (tab === 1) {
        var n = root.querySelectorAll("line"), i;
        for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", (0.3 + 0.7 * Math.abs(Math.sin(sec * 1.5 + i * 0.5))).toFixed(2));
        var e = root.querySelector(".g4xsh2");
        if (e) e.setAttribute("opacity", (0.3 + 0.15 * Math.sin(2 * Math.PI * 0.3 * sec)).toFixed(2));
      } else if (tab === 2) {
        var l = root.querySelector(".g4xln");
        if (l) l.setAttribute("opacity", (0.4 + 0.6 * Math.abs(Math.sin(sec * 1.2))).toFixed(2));
      }
    }
  });

})();
