/* رابعة ابتدائي — تجارب: حركة مستمرة + صوت + سؤالين. نسخة g4c3 */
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

  /* ===== الفصل الخامس: الصوت ===== */
  function throatScene(ar) {
    var s = bg("#e8f6fb");
    s += '<rect x="141" y="104" width="38" height="71" rx="15" fill="#eec39a"/>';
    s += '<ellipse cx="160" cy="70" rx="37" ry="39" fill="#f2cba4"/>';
    s += '<path d="M123 66 q-1 -43 37 -43 q38 0 37 43 q-7 -19 -20 -25 q-17 -8 -34 0 q-13 6 -20 25z" fill="#3b2a20"/>';
    s += '<circle cx="147" cy="70" r="3" fill="#3b2a20"/><circle cx="173" cy="70" r="3" fill="#3b2a20"/>';
    s += '<ellipse cx="122" cy="78" rx="7" ry="9" fill="#e9bd93"/><ellipse cx="198" cy="78" rx="7" ry="9" fill="#e9bd93"/>';
    s += '<path class="g4xmouth" d="M152 92 q8 6 16 0" fill="none" stroke="#b03a2e" stroke-width="3" stroke-linecap="round"/>';
    s += '<rect x="132" y="112" width="56" height="17" rx="8.5" fill="#e8b98c"/>';
    s += '<rect x="132" y="116" width="10" height="9" rx="4" fill="#e8b98c"/>';
    s += '<ellipse class="g4xthr" cx="160" cy="140" rx="11" ry="6" fill="#ed313e" opacity=".3"/>';
    s += '<g fill="none" stroke="#19b5a5" stroke-width="3.2" stroke-linecap="round">';
    s += '<path class="g4xarc" d="M180 112 q16 18 0 36" opacity="0"/>';
    s += '<path class="g4xarc" d="M196 102 q24 28 0 56" opacity="0"/>';
    s += '<path class="g4xarc" d="M212 92 q32 38 0 76" opacity="0"/>';
    s += "</g>";
    s += tx(160, 18, ar ? "اضغط: تكلّم" : "Press: speak", 12, "#0f8c80", "middle", "g4xst");
    return s;
  }
  function rulerScene(ar, withWave) {
    var s = bg("#e8f6fb");
    s += '<path d="M0 74 H112 V175 H13 Q0 175 0 162 Z" fill="#c9a26b"/>';
    s += '<rect x="0" y="70" width="112" height="6" fill="#b08a54"/>';
    s += '<rect x="28" y="48" width="78" height="22" rx="4" fill="#4a6fa5"/>';
    s += tx(67, 63, ar ? "كتاب" : "book", 10, "#fff");
    var mk = function (cls, op) {
      var t2 = '<g class="' + cls + '" transform="translate(112,70)" opacity="' + op + '">';
      t2 += '<rect x="-92" y="-5" width="200" height="10" rx="4" fill="#f2d27a" stroke="#d9b45a" stroke-width="1"/>';
      for (var i = 0; i < 13; i++) t2 += '<line x1="' + (-78 + i * 15) + '" y1="-5" x2="' + (-78 + i * 15) + '" y2="0" stroke="#b99a4a" stroke-width="1.4"/>';
      return t2 + "</g>";
    };
    s += mk("g4xgh2", ".16") + mk("g4xgh1", ".3") + mk("g4xruler", "1");
    s += '<circle cx="112" cy="70" r="4" fill="#6b4a2a"/>';
    if (withWave) {
      s += '<rect x="120" y="122" width="190" height="42" rx="9" fill="#fff" stroke="#cfe9e5" stroke-width="2"/>';
      s += '<line x1="124" y1="143" x2="306" y2="143" stroke="#e3f1ef" stroke-width="2"/>';
      s += '<polyline class="g4xwave" fill="none" stroke="#19b5a5" stroke-width="3" stroke-linejoin="round" points=""/>';
    }
    s += chip(4) + tx(160, 20, ar ? "اضغط: انقر على المسطرة" : "Press: flick the ruler", 12, "#0f8c80", "middle", "g4xst");
    return s;
  }
  function earScene(ar) {
    var s = bg("#e8f6fb");
    s += '<rect x="12" y="64" width="36" height="48" rx="9" fill="#f08a24"/>';
    s += '<path d="M48 72 L64 60 L64 116 L48 104Z" fill="#f08a24" opacity=".85"/>';
    s += '<path class="g4xear" d="M270 50 q22 0 22 32 q0 27 -21 27 q-10 0 -10 -11" fill="none" stroke="#e3b58a" stroke-width="9" stroke-linecap="round"/>';
    s += '<path d="M259 60 q-9 9 -5 20" fill="none" stroke="#c99a6d" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M272 68 q-8 7 -5 18" fill="none" stroke="#c99a6d" stroke-width="3.5" stroke-linecap="round"/>';
    for (var c = 0; c < 3; c++) s += '<rect class="g4xband" x="0" y="28" width="20" height="112" rx="10" fill="#19b5a5" opacity=".12"/>';
    var xs = [70, 100, 130, 160, 190, 220, 248], ys = [34, 64, 94, 124], i, j;
    for (i = 0; i < xs.length; i++) for (j = 0; j < ys.length; j++) s += '<circle class="g4xd g4xmol" data-x="' + xs[i] + '" data-y="' + ys[j] + '" cx="' + xs[i] + '" cy="' + ys[j] + '" r="3.4" fill="#5aa9c9"/>';
    s += tx(64, 165, ar ? "١ اهتزاز الجسم" : "1 vibration", 11, "#251f21", "middle", "g4xlab");
    s += tx(160, 165, ar ? "٢ اهتزاز الهواء" : "2 through air", 11, "#251f21", "middle", "g4xlab");
    s += tx(256, 165, ar ? "٣ الأذن تسمع" : "3 the ear", 11, "#251f21", "middle", "g4xlab");
    return s;
  }
  reg("c5-1", "sound and vibration", "الصوت والاهتزاز", [["Your throat","حلقك","vb",0,"1s0","2s0"],["A ruler","مسطرة","vb",1,"1s2","2s1"],["It stops","يتوقف","vb",2,"2u1","1p0"],["Sound reaches the ear","الصوت يصل للأذن","vb",3,"3s0 3s1 3s2","3s0 3s1 3s2"]], [
    Q("ماذا يحدث للصوت عندما يتوقف اهتزاز الجسم؟", "What happens to the sound when the vibration stops?",
      "يتوقف الصوت فورًا", "The sound stops at once",
      "يستمر الصوت كما هو", "The sound carries on",
      "يزداد الصوت عُلُوًّا", "The sound gets louder", 0,
      "الصوت ينتج من اهتزاز الأجسام، وعندما يتوقف الاهتزاز يتوقف الصوت معه.",
      "Sound comes from vibration: when the vibration stops, the sound stops with it."),
    Q("كيف يصل اهتزاز الجسم إلى أذنك؟", "How does the vibration reach your ear?",
      "عبر اهتزاز الهواء المحيط بالجسم", "Through the air around the object",
      "عبر الضوء المنعكس من الجسم", "Through light reflected by the object",
      "بدون أي وسط بين الجسم والأذن", "With nothing in between", 0,
      "عندما يهتز جسم يهتز الهواء المحيط به، وتنتقل الاهتزازات عبر الهواء حتى تصل إلى الأذن فنسمع الصوت.",
      "A vibrating object shakes the air around it; the shaking travels through the air to the ear and we hear the sound.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) return throatScene(ar);
      if (tab === 1) return rulerScene(ar, false);
      if (tab === 2) return rulerScene(ar, true);
      return earScene(ar);
    },
    tools: function (tab, ar) {
      if (tab === 0) return tool("speak", ar ? "تكلّم" : "Speak");
      if (tab === 1) return tool("pluck", ar ? "انقر على المسطرة" : "Flick the ruler");
      if (tab === 2) return tool("run", ar ? "شغّل الاهتزاز" : "Start the vibration");
      return tool("hear", ar ? "اسمع الصوت" : "Hear the sound");
    },
    init: function (tab, root, st) { st.on = false; st.amp = 0; st.tp = -99; st.done = true; },
    tick: function (tab, root, sec, st) {
      st.sec = sec;
      if (tab === 0) {
        var th = root.querySelector(".g4xthr"), mo = root.querySelector(".g4xmouth"), arcs = root.querySelectorAll(".g4xarc"), i;
        var pulse = st.on ? Math.sin(sec * 2 * Math.PI * 3.1) : 0;
        if (th) { th.setAttribute("ry", (5 + 2.4 * pulse).toFixed(2)); th.setAttribute("opacity", st.on ? (0.5 + 0.35 * pulse).toFixed(2) : "0.25"); }
        if (mo) mo.setAttribute("stroke-width", (st.on ? 3 + 1.6 * pulse : 3).toFixed(2));
        for (i = 0; i < arcs.length; i++) {
          var ph = (sec * 1.1 + i * 0.33) % 1, sc = 1 + 0.55 * ph;
          arcs[i].setAttribute("transform", "translate(180,130) scale(" + sc.toFixed(3) + ") translate(-180,-130)");
          arcs[i].setAttribute("opacity", st.on ? (0.95 * (1 - ph)).toFixed(2) : "0");
        }
      } else if (tab === 1) {
        var rl = root.querySelector(".g4xruler"), g1 = root.querySelector(".g4xgh1"), g2 = root.querySelector(".g4xgh2"), stx = root.querySelector(".g4xst");
        if (!st.done) {
          st.amp = 13 * Math.exp(-(sec - st.tp) / 0.9);
          if (st.amp < 0.35) { st.amp = 0; st.done = true; humStop(); if (stx) stx.textContent = "سكنت المسطرة… فسكت الصوت"; }
          else humLevel(0.004 + 0.06 * (st.amp / 13));
        }
        var put2 = function (el, ang) { if (el) el.setAttribute("transform", "translate(112,70) rotate(" + ang.toFixed(2) + ")"); };
        put2(rl, st.amp * Math.sin(2 * Math.PI * 4.2 * sec));
        put2(g1, st.amp * Math.sin(2 * Math.PI * 4.2 * (sec - 0.022)));
        put2(g2, st.amp * Math.sin(2 * Math.PI * 4.2 * (sec - 0.045)));
      } else if (tab === 2) {
        var rl2 = root.querySelector(".g4xruler"), h1 = root.querySelector(".g4xgh1"), h2 = root.querySelector(".g4xgh2"), wv = root.querySelector(".g4xwave");
        var ang2 = st.on ? 9 * Math.sin(2 * Math.PI * 4.2 * sec) : 0;
        var put3 = function (el, a) { if (el) el.setAttribute("transform", "translate(112,70) rotate(" + a.toFixed(2) + ")"); };
        put3(rl2, ang2);
        put3(h1, st.on ? 9 * Math.sin(2 * Math.PI * 4.2 * (sec - 0.022)) : 0);
        put3(h2, st.on ? 9 * Math.sin(2 * Math.PI * 4.2 * (sec - 0.045)) : 0);
        if (wv) {
          var pts = [], i2;
          for (i2 = 0; i2 < 31; i2++) {
            var xx = 126 + i2 * 5.8;
            var yy = 143 - (st.on ? 13 * Math.sin(2 * Math.PI * 4.2 * sec - i2 * 0.5) : 0);
            pts.push(xx.toFixed(1) + "," + yy.toFixed(1));
          }
          wv.setAttribute("points", pts.join(" "));
        }
      } else {
        var mols = root.querySelectorAll(".g4xmol"), bands = root.querySelectorAll(".g4xband"), labs = root.querySelectorAll(".g4xlab"), i3, j, bxs = [];
        for (i3 = 0; i3 < mols.length; i3++) {
          var bx = +mols[i3].getAttribute("data-x");
          mols[i3].setAttribute("cx", (bx + 4.2 * Math.sin(2 * Math.PI * 1.7 * sec - bx * 0.075)).toFixed(2));
        }
        for (j = 0; j < bands.length; j++) { bxs[j] = (sec * 78 + j * 118) % 340 - 24; bands[j].setAttribute("x", bxs[j].toFixed(1)); }
        for (j = 0; j < labs.length; j++) {
          var lx = +labs[j].getAttribute("x"), best = 0;
          for (i3 = 0; i3 < bxs.length; i3++) { var dd = Math.abs(bxs[i3] + 10 - lx), g2v = Math.exp(-(dd * dd) / 900); if (g2v > best) best = g2v; }
          labs[j].setAttribute("opacity", (0.45 + 0.55 * best).toFixed(2));
        }
        var ear = root.querySelector(".g4xear");
        if (ear) ear.setAttribute("stroke-width", (9 + 1.2 * Math.sin(sec * 2 * Math.PI * 1.7)).toFixed(2));
      }
    },
    act: function (tab, root, a, el, st, ar) {
      var stx = root.querySelector(".g4xst");
      if (tab === 0 && a === "speak") {
        st.on = !st.on;
        if (el) { el.textContent = st.on ? (ar ? "اسكت" : "Stop") : (ar ? "تكلّم" : "Speak"); el.className = "btn " + (st.on ? "secondary" : "primary"); }
        if (stx) stx.textContent = st.on ? (ar ? "الحلق يهتز… فالصوت موجود" : "The throat vibrates, so there is sound") : (ar ? "اضغط: تكلّم" : "Press: speak");
        if (st.on) hum(155, 0.05); else humStop();
      } else if (tab === 1 && a === "pluck") {
        st.tp = st.sec || 0; st.done = false; st.amp = 13;
        if (stx) stx.textContent = ar ? "المسطرة تهتز… والصوت مستمر" : "The ruler vibrates, so there is sound";
        hum(310, 0.05);
      } else if (tab === 2 && a === "run") {
        st.on = !st.on;
        if (el) { el.textContent = st.on ? (ar ? "أوقف الاهتزاز" : "Stop the vibration") : (ar ? "شغّل الاهتزاز" : "Start the vibration"); el.className = "btn " + (st.on ? "secondary" : "primary"); }
        if (stx) stx.textContent = st.on ? (ar ? "اهتزاز + صوت" : "vibration and sound") : (ar ? "وقف الاهتزاز ← وقف الصوت فورًا" : "no vibration, no sound");
        if (st.on) hum(310, 0.05); else humStop();
      } else if (tab === 3 && a === "hear") {
        beep(330, 0.45, "sine", 0.05);
        setTimeout(function () { beep(440, 0.3, "sine", 0.03); }, 260);
      }
    },
    stop: function () { humStop(); }
  });

  /* ===== c5-2 شدة الصوت ===== */
  function band(ar, amp, label) {
    var s = bg("#eef7fb");
    s += '<rect x="30" y="60" width="12" height="40" rx="4" fill="#8a8a95"/><rect x="278" y="60" width="12" height="40" rx="4" fill="#8a8a95"/>';
    s += '<path class="g4xstr" d="M42 80 Q160 80 278 80" fill="none" stroke="#e8554e" stroke-width="4" stroke-linecap="round"/>';
    s += '<ellipse class="g4xpick" cx="160" cy="' + (80 - amp) + '" rx="6" ry="4" fill="#f08a24"/>';
    s += chip(4) + tx(160, 20, label, 11, "#0f8c80");
    return s;
  }
  reg("c5-2", "volume of sound", "شدة الصوت", [["Flick gently","نقرة خفيفة","rb",0,"0u0","1s0"],["Flick strongly","نقرة قوية","rb",1,"0u1","1s1"],["Triangle","المثلث","rb",2,"1s1","2p0 2p1 2g0 2g1"],["Conclusion","الاستنتاج","rb",3,"2u0","3p0"]], [
    Q("ماذا يحدث للصوت عند النقر على الشريط المطاطي برفق؟", "What happens when the rubber band is flicked gently?",
      "يكون مقدار الاهتزاز صغيرًا فيصدر صوت منخفض", "The vibration is small, so the sound is quiet",
      "يكون الاهتزاز كبيرًا فيصدر صوت عالٍ", "The vibration is large, so the sound is loud",
      "لا يصدر صوت", "No sound at all", 0,
      "عند النقر برفق: يكون مقدار الاهتزاز صغيرًا فيصدر صوت منخفض.",
      "A gentle flick gives a small vibration, so the sound is quiet."),
    Q("ما العلاقة بين مقدار الاهتزاز وشدة الصوت؟", "What is the link between the size of the vibration and the loudness?",
      "كلما زاد مقدار الاهتزاز زادت شدة الصوت", "The bigger the vibration, the louder the sound",
      "كلما زاد الاهتزاز قلّ الصوت", "The bigger the vibration, the quieter the sound",
      "لا توجد علاقة", "There is no link", 0,
      "كلما زاد مقدار الاهتزاز زادت شدة الصوت، وأصبح الصوت أعلى.",
      "The bigger the vibration, the louder the sound.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) return band(ar, 6, ar ? "نقرة خفيفة: اهتزاز صغير" : "gentle: a small vibration");
      if (tab === 1) return band(ar, 26, ar ? "نقرة قوية: اهتزاز كبير" : "strong: a large vibration");
      if (tab === 2) {
        var s = bg("#eef7fb");
        s += '<path d="M130 140 L160 40 L190 140" fill="none" stroke="#8a99a5" stroke-width="5" stroke-linecap="round"/>';
        s += '<rect class="g4xpp" x="150" y="76" width="20" height="16" rx="3" fill="#ffe066"/>';
        return s + chip(4) + tx(160, 20, ar ? "ورقة لاصقة على مثلث" : "a sticky note on a triangle", 11, "#0f8c80");
      }
      var s = bg("#eef7fb");
      s += '<rect x="30" y="60" width="110" height="46" rx="8" fill="#fff" stroke="#cfe9e5" stroke-width="2"/>';
      s += '<rect x="180" y="60" width="110" height="46" rx="8" fill="#fff" stroke="#cfe9e5" stroke-width="2"/>';
      s += tx(85, 90, ar ? "اهتزاز صغير" : "small", 12, "#0f8c80") + tx(235, 90, ar ? "اهتزاز كبير" : "large", 12, "#0f8c80");
      s += '<path class="g4xs1" d="M50 122 q22 -10 44 0 q22 10 44 0" fill="none" stroke="#19b5a5" stroke-width="3"/>';
      s += '<path class="g4xs2" d="M190 122 q22 -22 44 0 q22 22 44 0" fill="none" stroke="#ed313e" stroke-width="3"/>';
      return s + chip(4) + tx(160, 20, ar ? "اهتزاز أكبر ← صوت أعلى" : "bigger vibration, louder sound", 11, "#0f8c80");
    },
    tools: function (tab, ar) {
      if (tab === 2) return tool("tap", ar ? "اضرب المثلث" : "Tap the triangle");
      return tool("tap", ar ? "انقر على الشريط" : "Flick the band");
    },
    init: function (tab, root, st) { st.amp = 0; st.t0 = -9; },
    tick: function (tab, root, sec, st) {
      st.sec = sec;
      if (tab === 0 || tab === 1) {
        var maxA = tab === 0 ? 6 : 26, str = root.querySelector(".g4xstr"), pk = root.querySelector(".g4xpick");
        var amp = st.amp ? maxA * Math.exp(-(sec - st.t0) / 0.7) : 0;
        if (amp < 0.2) amp = 0;
        if (str) str.setAttribute("d", "M42 80 Q160 " + (80 - amp * Math.sin(2 * Math.PI * 5 * sec)) + " 278 80");
        if (pk) pk.setAttribute("cy", (80 - amp).toFixed(1));
      } else if (tab === 2) {
        var pp = root.querySelector(".g4xpp");
        if (pp) pp.setAttribute("transform", "rotate(" + (10 * Math.sin(2 * Math.PI * 5 * sec)).toFixed(1) + " 160 84)");
      } else {
        var s1 = root.querySelector(".g4xs1"), s2 = root.querySelector(".g4xs2");
        if (s1) s1.setAttribute("d", "M50 122 q22 " + (-5 * Math.sin(2 * Math.PI * 4 * sec)).toFixed(1) + " 44 0 q22 " + (5 * Math.sin(2 * Math.PI * 4 * sec)).toFixed(1) + " 44 0");
        if (s2) s2.setAttribute("d", "M190 122 q22 " + (-20 * Math.sin(2 * Math.PI * 4 * sec)).toFixed(1) + " 44 0 q22 " + (20 * Math.sin(2 * Math.PI * 4 * sec)).toFixed(1) + " 44 0");
      }
    },
    act: function (tab, root, a, el, st, ar) {
      if (a !== "tap") return;
      st.t0 = st.sec || 0;
      st.amp = 1;
      if (tab === 0) { beep(320, 0.25, "triangle", 0.025); }
      else if (tab === 1) { beep(320, 0.3, "triangle", 0.07); }
      else if (tab === 2) { beep(620, 0.35, "sine", 0.05); }
      else { beep(300, 0.2, "triangle", 0.03); setTimeout(function () { beep(300, 0.2, "triangle", 0.075); }, 500); }
    }
  });

  /* ===== c5-3 كيف ينتقل الصوت ===== */
  function cups(ar, kind, label) {
    var s = bg("#eef7fb");
    if (kind === "table") {
      s += '<rect x="0" y="104" width="320" height="18" fill="#c9a26b"/>';
      s += sp("ear", 200, 70, 1.4, "", "") + sp("hand", 90, 70, 1.3, "", "");
      s += dots(8, 110, 108, 90, 10, 2.6, "#19b5a5", "g4xcp");
    } else {
      s += '<path class="g4xstring" d="M80 92 Q160 ' + (kind === "taut" || kind === "wire" ? 108 : 130) + ' 240 92" fill="none" stroke="#8a6a3a" stroke-width="' + (kind === "yarn" ? 4 : 2.6) + '"/>';
      s += '<path d="M56 92 h48 l-8 40 h-32z" fill="#fff" stroke="#9ab" stroke-width="2.5"/>';
      s += '<path d="M216 92 h48 l-8 40 h-32z" fill="#fff" stroke="#9ab" stroke-width="2.5"/>';
      s += dots(8, 84, 96, 152, 10, 2.4, "#19b5a5", "g4xcp");
    }
    s += chip(4) + tx(160, 20, label, 11, "#0f8c80");
    return s;
  }
  reg("c5-3", "how sound travels", "كيف ينتقل الصوت", [["Solid table","الطاولة","ct",0,"0p0","0p0"],["String telephone","هاتف الخيط","ct",1,"1s0","3s0"],["Taut string","خيط مشدود","ct",2,"1s1","1s0 1s1"],["Metal wire","سلك معدني","ct",3,"1s2","1s3"],["Yarn","خيط صوف","ct",4,"1s3","2t1"]], [
    Q("عندما يكون الخيط مرتخيًا، ماذا يحدث للصوت؟", "When the string is slack, what happens to the sound?",
      "ينتقل الصوت بصعوبة وقد لا ينتقل", "The sound travels with difficulty or not at all",
      "ينتقل الصوت بسهولة ووضوح", "The sound travels easily and clearly",
      "يزداد الصوت عُلُوًّا", "The sound gets louder", 0,
      "عندما يكون الخيط مرتخيًا ينتقل الصوت بصعوبة وقد لا ينتقل، وعندما يكون مشدودًا ينتقل بسهولة ونسمعه.",
      "With a slack string the sound barely travels; with a taut one it travels easily and we hear it."),
    Q("هل ينتقل الصوت عبر الأجسام الصلبة؟", "Does sound travel through solids?",
      "نعم، عبر أجسام صلبة مثل الخيط والسلك المعدني والطاولة", "Yes, through solids such as string, metal wire and a table",
      "لا، ينتقل عبر الهواء فقط", "No, only through air",
      "ينتقل عبر الضوء فقط", "Only through light", 0,
      "لا تنتقل اهتزازات الصوت عبر الهواء فقط، بل تنتقل أيضًا عبر الأجسام الصلبة مثل الخيط والسلك المعدني.",
      "Sound does not travel only through air; it also travels through solids such as string and metal wire.")
  ], {
    build: function (tab, ar) {
      if (tab === 0) return cups(ar, "table", ar ? "الطاولة: الصوت ينتقل في الصلب" : "the table: sound travels in a solid");
      if (tab === 1) return cups(ar, "loose", ar ? "هاتف بالخيط" : "the string telephone");
      if (tab === 2) return cups(ar, "taut", ar ? "خيط مشدود: الصوت ينتقل" : "taut string: sound travels");
      if (tab === 3) return cups(ar, "wire", ar ? "سلك معدني: أوضح صوت" : "metal wire: clearer sound");
      return cups(ar, "yarn", ar ? "خيط صوف: أقل وضوحًا" : "yarn: less clear");
    },
    tools: function (tab, ar) { return tool("ping", ar ? "اضرب / تكلّم" : "Tap or speak"); },
    init: function (tab, root, st) { st.boost = 0; },
    tick: function (tab, root, sec, st) {
      var sp2 = tab === 0 ? 0 : tab === 4 ? 0.35 : tab === 1 ? 0.5 : 1;
      flow(root, sec, 30 * sp2 + 6, 90, 240, ".g4xcp");
      var n = root.querySelectorAll(".g4xcp"), i;
      for (i = 0; i < n.length; i++) n[i].setAttribute("opacity", (0.25 + 0.6 * sp2).toFixed(2));
      var str = root.querySelector(".g4xstring");
      if (str && (tab === 2 || tab === 3)) str.setAttribute("stroke-dasharray", "0");
    },
    act: function (tab, root, a, el, st, ar) {
      if (a !== "ping") return;
      if (tab === 4) beep(240, 0.25, "triangle", 0.02);
      else if (tab === 1) beep(300, 0.25, "sine", 0.028);
      else if (tab === 0) beep(200, 0.3, "triangle", 0.045);
      else beep(420, 0.3, "sine", 0.05);
    }
  });

})();
