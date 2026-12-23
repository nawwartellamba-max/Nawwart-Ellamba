/* رابعة ابتدائي — تجارب: حركة مستمرة + صوت + سؤالين. نسخة g4a */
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

  /* ===== الفصل الأول والثاني ===== */

  reg("c1-1", "where living organisms live", "أماكن معيشة الكائنات الحية", [["Near grass or trees","بالقرب من الحشائش أو الأشجار","hab",0,"3g0","3s0"],["Under stones","أسفل الأحجار","hab",1,"3g1","3s1"],["In the desert","في الصحراء","hab",2,"4p0 4g0","4p0 4g0"],["Explorer steps","خطوات المستكشف","hab",3,"5s0 5s1 5s2","6s0 6s1 6s2"]], [
    Q("لماذا تختبئ الحيوانات تحت الأحجار أو في ظلال الصخور؟", "Why do animals hide under stones or in the shade of rocks?",
      "لأنها أماكن رطبة أو باردة بعيدة عن أشعة الشمس", "Because they are damp or cool, away from the sun",
      "لأنها أماكن مشمسة وجافة", "Because they are sunny and dry",
      "لأنها أماكن مرتفعة عن الأرض", "Because they are high above the ground", 0,
      "تحت الأحجار أو في ظلال الصخور توجد أماكن رطبة يتوفر فيها الماء، أو باردة بعيدة عن أشعة الشمس.",
      "Under stones or in the shade of rocks the place is damp with water, or cool and away from the sun."),
    Q("كيف تستطيع الكائنات الحية العيش في الصحراء رغم الحرارة الشديدة؟", "How can living things live in the desert despite the great heat?",
      "تعيش تحت سطح الأرض لتتجنب الحرارة", "They live under the ground to avoid the heat",
      "تعيش فوق الرمل في الشمس طول النهار", "They stay on the sand in the sun all day",
      "تنتقل إلى الأشجار العالية", "They move to tall trees", 0,
      "في الصحراء الجو حار وجاف، وتستطيع الكائنات الحية العيش تحت سطح الأرض لتتجنب الحرارة الشديدة.",
      "The desert is hot and dry; living things can live under the ground to avoid the great heat.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) {
        var s = bg("#dff3ff") + ground(126, "#c9e6b0");
        s += sp("sun", 278, 30, 1, "g4xsu", " data-x='278' data-y='30'");
        s += sp("tree", 40, 128, 1.5, "g4xsw", " data-x='40' data-y='128'");
        s += sp("tree", 92, 130, 1.1, "g4xsw", " data-x='92' data-y='130'");
        s += sp("tree", 264, 126, 1.3, "g4xsw", " data-x='264' data-y='126'");
        [16, 66, 118, 176, 232, 296].forEach(function (x) { s += sp("grass", x, 132, 1, "g4xsw", " data-x='" + x + "' data-y='132'"); });
        s += sp("bush", 20, 130, 1.2, "g4xsw", " data-x='20' data-y='130'");
        s += sp("bush", 296, 132, 1.1, "g4xsw", " data-x='296' data-y='132'");
        s += sp("bird", 150, 100, 1.6, "g4xb", " data-x='150' data-y='100'");
        s += sp("butterfly", 210, 92, 1.5, "g4xb2", " data-x='210' data-y='92'");
        s += sp("bird", 236, 118, 1.2, "g4xb", " data-x='236' data-y='118'");
        s += chip(4) + tx(160, 20, ar ? "فيها الغذاء ويسهل الاختباء" : "food, and easy cover", 11, "#0f8c80");
        
        return s;
      }
      if (tab === 1) {
        var s = bg("#eef4f2") + ground(124, "#c8b48a");
        s += '<ellipse cx="128" cy="130" rx="74" ry="15" fill="#5c4a2e" opacity=".28"/>';
        s += sp("rock", 128, 126, 2.2, "", "");
        s += sp("ant", 40, 148, 1, "g4xf", " data-x='40' data-y='148'");
        s += sp("ant", 104, 158, 1, "g4xf", " data-x='104' data-y='158'");
        s += sp("ant", 196, 152, 1, "g4xf", " data-x='196' data-y='152'");
        s += sp("worm", 248, 158, 1, "g4xw", " data-x='248' data-y='158'");
        s += dots(6, 168, 16, 130, 52, 2.6, "#4aa8e8", "g4xdr");
        s += chip(4) + tx(160, 20, ar ? "مكان رطب وبارد بعيد عن الشمس" : "damp and cool, away from the sun", 11, "#0f8c80");
        
        return s;
      }
      if (tab === 2) {
        var s = bg("#fff6dc") + ground(122, "#f0d79a");
        s += '<path d="M0 124 q40 -14 80 0 q40 14 80 0 q40 -14 80 0 q40 14 80 0 v51 H0z" fill="#e8c98a"/>';
        s += sp("sun", 54, 32, 1, "g4xsu", " data-x='54' data-y='32'");
        s += sp("camel", 60, 148, 1.35, "g4xc", " data-x='60' data-y='148'");
        s += '<ellipse cx="252" cy="158" rx="17" ry="6" fill="#8a6a3a" opacity=".5"/>';
        s += sp("jerboa", 252, 142, 1, "g4xj", " data-x='252' data-y='142'");
        s += dots(12, 16, 128, 288, 26, 1.7, "#d9b06a", "g4xsd");
        s += chip(4) + tx(160, 20, ar ? "حار وجاف: تعيش تحت سطح الأرض" : "hot and dry: they live underground", 11, "#8a5a10");
        
        return s;
      }
      var s = bg("#eaf6ea") + ground(126, "#cfe8bd");
      s += sp("bug", 152, 142, 1.3, "g4xbug", " data-x='152' data-y='142'");
      s += sp("magnifier", 90, 96, 1.35, "g4xsc", " data-x='90' data-y='96'");
      s += sp("card", 262, 96, 1.15, "", "");
      s += chip(4) + tx(160, 20, ar ? "١ التخمين   ٢ البحث   ٣ التسجيل" : "1 guess   2 search   3 record", 11, "#0f8c80");
      
      return s;
    },
    tick: function (tab, root, sec) {
      if (tab === 0) {
        sway(root, sec, 3.2, 0.45, ".g4xsw");
        spin(root, sec, 22, ".g4xsu");
        bob(root, sec, 3, 1.4, ".g4xb");
        bob(root, sec, 5.5, 1.1, ".g4xb2");
      } else if (tab === 1) {
        flow(root, sec, 16, 20, 300, ".g4xf");
        dropY(root, sec, 26, 18, 120, ".g4xdr");
        bob(root, sec, 2, 2.2, ".g4xw");
      } else if (tab === 2) {
        movX(root, sec, 12, 30, 290, ".g4xc");
        bob(root, sec, 6, 0.8, ".g4xj");
        flow(root, sec, 22, 10, 310, ".g4xsd");
        spin(root, sec, 14, ".g4xsu");
      } else {
        slide(root, sec, 90, 232, 0.28, ".g4xsc");
        var x = 90 + 142 * (0.5 - 0.5 * Math.cos(2 * Math.PI * 0.28 * sec));
        alpha(root, ".g4xbug", Math.abs(x - 152) < 34 ? 1 : 0.35);
      }
    }
  });

  reg("c1-2", "observing with a magnifying glass", "الملاحظة بالعدسة المكبرة", [["Object can move","الجسم يتحرك","lens",0,"1s0","2s1"],["Object cannot move","الجسم لا يتحرك","lens",1,"1s1","2s0"],["Be careful","تنبيه","lens",2,"1n0","2n0"],["Record card","بطاقة التسجيل","lens",3,"2s0 2s1 2s2 2s3","3s0 3s1 3s2 3s3"],["Look closely","لاحظ بدقة","lens",4,"3s0","6p0 6p1"]], [
    Q("إذا كان الجسم لا يمكن تحريكه، كيف تحصل على صورة واضحة بالعدسة؟", "If the object cannot move, how do you get a clear view with the lens?",
      "تحرك وجهك والعدسة للأمام والخلف", "You move your face and the lens forward and back",
      "تحرك الجسم للأمام والخلف", "You move the object forward and back",
      "تقرب العدسة من الشمس", "You bring the lens near the sun", 0,
      "إذا كان الجسم لا يتحرك: أمسك العدسة قريبًا من عينك، ثم حرك وجهك ومعها العدسة للأمام والخلف حتى تحصل على صورة واضحة.",
      "If the object cannot move, hold the lens near your eye and move your face and the lens forward and back until the picture is clear."),
    Q("لماذا لا ننظر إلى الشمس مباشرة باستخدام العدسة المكبرة؟", "Why must we never look at the sun through a magnifying glass?",
      "لأن العدسة تجعل ضوء الشمس أقوى فيؤذي العين", "Because the lens makes sunlight stronger and harms the eye",
      "لأن العدسة تصغّر الشمس", "Because the lens makes the sun look smaller",
      "لأن الشمس تختفي خلف العدسة", "Because the sun hides behind the lens", 0,
      "العدسة المكبرة تجعل ضوء الشمس أقوى، وبالتالي يكون خطيرًا جدًا على العين.",
      "A magnifying glass makes sunlight stronger, so it is very dangerous for the eye.")
  ], {
    build: function (tab, ar) {
      var s = bg("#eef7f2") + ground(132, "#cfe8bd");
      if (tab === 0) {
        s += sp("leaf", 140, 150, 1.4, "g4xobj", " data-x='140' data-y='150'");
        s += sp("magnifier", 140, 88, 1.7, "", "");
        s += chip(4) + tx(160, 20, ar ? "حرّك الجسم للأمام والخلف" : "move the object back and forth", 11, "#0f8c80");
      } else if (tab === 1) {
        s += sp("bug", 160, 148, 1.5, "", "");
        s += sp("magnifier", 120, 88, 1.7, "g4xmg", " data-x='120' data-y='88'");
        s += chip(4) + tx(160, 20, ar ? "حرّك وجهك والعدسة" : "move your face and the lens", 11, "#0f8c80");
      } else if (tab === 2) {
        s += sp("sun", 264, 40, 1.2, "g4xsu", " data-x='264' data-y='40'");
        s += sp("magnifier", 150, 92, 1.7, "", "");
        s += '<path d="M232 56 L166 88" stroke="#ffc928" stroke-width="3" stroke-dasharray="6 4"/>';
        s += '<circle cx="150" cy="96" r="4" fill="#ed313e"><animate attributeName="r" values="3;6;3" dur="1s" repeatCount="indefinite"/></circle>';
        s += '<path d="M60 60 L84 104 L36 104 Z" fill="#fff3c4" stroke="#ed313e" stroke-width="3"/>';
        s += tx(60, 98, "!", 22, "#ed313e");
        s += chip(4) + tx(160, 20, ar ? "لا تنظر إلى الشمس بالعدسة" : "never look at the sun through the lens", 11, "#a01b26");
      } else if (tab === 3) {
        s += sp("card", 160, 88, 2.1, "", "");
        s += '<g class="g4xwr" stroke="#0f8c80" stroke-width="2.4" stroke-linecap="round"><line x1="110" y1="70" x2="150" y2="70"/><line x1="110" y1="84" x2="176" y2="84"/><line x1="110" y1="98" x2="164" y2="98"/></g>';
        s += chip(4) + tx(160, 20, ar ? "العنوان - البيانات - ما وجدته - ما تعلمته" : "title, data, what you found, what you learnt", 11, "#0f8c80");
      } else {
        s += sp("magnifier", 160, 88, 2.4, "g4xmg2", " data-x='160' data-y='88'");
        s += '<g class="g4xh" stroke="#5c3d24" stroke-width="1.8" stroke-linecap="round" opacity=".9"><line x1="120" y1="96" x2="200" y2="96"/><line x1="126" y1="90" x2="126" y2="84"/><line x1="140" y1="90" x2="140" y2="84"/><line x1="154" y1="90" x2="154" y2="84"/><line x1="168" y1="90" x2="168" y2="84"/><line x1="182" y1="90" x2="182" y2="84"/></g>';
        s += chip(4) + tx(160, 20, ar ? "شعيرات دقيقة كثيرة على أرجل الحشرات" : "many tiny hairs on an insect's legs", 11, "#0f8c80");
      }
      
      return s;
    },
    tick: function (tab, root, sec) {
      if (tab === 0) {
        slide(root, sec, 118, 178, 0.25, ".g4xobj");
        var d = Math.abs(140 + 30 * Math.cos(2 * Math.PI * 0.25 * sec) - 140);
        alpha(root, ".g4xobj", d < 12 ? 1 : 0.55);
      } else if (tab === 1) {
        slide(root, sec, 118, 200, 0.3, ".g4xmg");
      } else if (tab === 2) {
        spin(root, sec, 16, ".g4xsu");
      } else if (tab === 3) {
        var n = root.querySelectorAll(".g4xwr line"), i;
        for (i = 0; i < n.length; i++) {
          var ph = (sec * 0.5 + i * 0.3) % 1.6;
          var w = cl((ph / 0.5), 0, 1);
          var x1 = +n[i].getAttribute("x1"), x2 = +n[i].getAttribute("x2");
          n[i].setAttribute("x2", (x1 + (x2 - x1) * w).toFixed(1));
        }
      } else {
        var sc = 2.4 + 0.12 * Math.sin(2 * Math.PI * 0.6 * sec);
        var g = root.querySelector(".g4xmg2");
        if (g) g.setAttribute("transform", "translate(160,88) scale(" + sc.toFixed(3) + ")");
      }
    }
  });

  function sorter(items, ar, labels) {
    var s = bg("#eef7fb"), i;
    for (i = 0; i < labels.length; i++) {
      var w = 300 / labels.length, x = 10 + i * w;
      s += '<rect x="' + (x + 3) + '" y="112" width="' + (w - 6) + '" height="46" rx="10" fill="#fff" stroke="#19b5a5" stroke-width="2.5"/>';
      s += tx(x + w / 2, 104, labels[i], 11, "#0f8c80");
    }
    for (i = 0; i < items.length; i++) {
      var it = items[i], bw = 300 / labels.length, bx = 10 + it[3] * bw + bw / 2;
      s += '<g class="g4xi" data-x0="' + it[1] + '" data-y0="' + it[2] + '" data-x1="' + bx + '" data-y1="130" data-d="' + (i * 0.13) + '">' + sp(it[0], 0, 0, 1.1, "", "") + "</g>";
    }
    return s + chip(4) + tx(160, 20, ar ? "اسحب كل كائن إلى مجموعته" : "drag each one to its group", 11, "#0f8c80");
  }
  function sortTick(root, sec) {
    var n = root.querySelectorAll(".g4xi"), i;
    for (i = 0; i < n.length; i++) {
      var x0 = +n[i].getAttribute("data-x0"), y0 = +n[i].getAttribute("data-y0"),
        x1 = +n[i].getAttribute("data-x1"), y1 = +n[i].getAttribute("data-y1"), d = +n[i].getAttribute("data-d");
      var p = (sec * 0.2 + d) % 1, e = p * p * (3 - 2 * p);
      n[i].setAttribute("transform", "translate(" + (x0 + (x1 - x0) * e).toFixed(1) + "," + (y0 + (y1 - y0) * e).toFixed(1) + ")");
      n[i].setAttribute("opacity", p > 0.94 ? ((1 - p) / 0.06).toFixed(2) : "1");
    }
  }
  reg("c1-3", "classify living organisms", "تصنيف الكائنات الحية", [["By color","حسب اللون","cls",0,"2t0 2t1","1c0.0 1c0.1 1c1.0 1c1.1 1c2.0 1c2.1"],["By shape","حسب الشكل","cls",1,"2t2 2t3 2t4 2t5 2t6","2c0.0 2c0.1 2c1.0 2c1.1 2c2.0 2c2.1"],["By size","حسب الحجم","cls",2,"2t7 2t8","3c0.0 3c0.1 3c1.0 3c1.1"]], [
    Q("الجراد والنسر والعنكبوت والسحلية: إلى أي مجموعة ينتمون حسب اللون؟", "Locust, eagle, spider and lizard: which colour group do they belong to?",
      "المجموعة البنية اللون", "The brown group",
      "المجموعة الخضراء اللون", "The green group",
      "المجموعة عديدة الألوان", "The many-coloured group", 0,
      "المجموعة البنية اللون: الجراد - النسر - العنكبوت - السحلية - الكوبرا المصرية.",
      "The brown group: locust, eagle, spider, lizard, Egyptian cobra."),
    Q("العنكبوت له ٨ أرجل وليس له أجنحة، فهو ينتمي إلى أي مجموعة حسب الشكل؟", "A spider has 8 legs and no wings: which shape group is it in?",
      "مجموعة لها أرجل فقط", "The legs-only group",
      "مجموعة لها أرجل وأجنحة", "The legs-and-wings group",
      "مجموعة ليس لها أرجل ولا أجنحة", "The group with no legs and no wings", 0,
      "مجموعة لها أرجل فقط: العنكبوت له ٨ أرجل، والسحلية لها ٤ أرجل.",
      "The legs-only group: the spider has 8 legs and the lizard has 4.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) return sorter([["plant", 150, 42, 0], ["bug", 176, 42, 1], ["butterfly", 124, 42, 2], ["flower", 196, 42, 2]], ar, ar ? ["أخضر", "بني", "عديد الألوان"] : ["green", "brown", "many"]);
      if (tab === 1) return sorter([["spider", 150, 42, 0], ["butterfly", 176, 42, 1], ["lizard", 124, 42, 0], ["worm", 196, 42, 2]], ar, ar ? ["أرجل فقط", "أرجل وأجنحة", "بلا أرجل"] : ["legs", "legs+wings", "none"]);
      return sorter([["bird", 150, 42, 0], ["ant", 176, 42, 1], ["lizard", 124, 42, 0], ["bug", 196, 42, 1]], ar, ar ? ["متوسط أو كبير", "صغير"] : ["medium/large", "small"]);
    },
    tick: function (tab, root, sec) { sortTick(root, sec); }
  });

})();
