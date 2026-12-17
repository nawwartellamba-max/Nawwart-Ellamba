/* سوبر يحيي — محرك اللعب
   المحتوى كله من content.js (كتب الوزارة). الشغل هنا على التفاعل والشكل بس. */

/* ---------- أدوات ---------- */
var AR = '٠١٢٣٤٥٦٧٨٩';
function toAr(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
function arToNum(s) { return Number(String(s).replace(/[٠-٩]/g, function (d) { return String(AR.indexOf(d)); })); }
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function eq(html) {
  return html.replace(/([\u0660-\u06690-9]+(?:[ \u00A0]*[\u00D7\u00F7+\-\u2212=<>%\u066A][ \u00A0]*[\u0660-\u06690-9]+)+)/g,
    '<bdi class="eq" dir="ltr">$1</bdi>');
}
function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function clean(w) { return String(w).replace(/[«»"'؟?،,.!:؛;()\[\]]/g, '').trim(); }

var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.1l2.7 5.6 6.1.8-4.5 4.2 1.2 6-5.5-3-5.5 3 1.2-6L3.2 9.5l6.1-.8Z" fill="#FFC53D" stroke="#F0A81E" stroke-width="1.5" stroke-linejoin="round"/></svg>';
var BALL_SVG = '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="ballClip"><circle cx="50" cy="50" r="45"/></clipPath></defs><circle cx="50" cy="50" r="45" fill="#FFFFFF"/><g clip-path="url(#ballClip)"><g fill="#1B1B1B"><polygon points="50.0,35.0 64.3,45.4 58.8,62.1 41.2,62.1 35.7,45.4"/><polygon points="50.0,7.0 58.6,13.2 55.3,23.3 44.7,23.3 41.4,13.2"/><polygon points="82.3,30.5 90.9,36.7 87.6,46.8 77.0,46.8 73.8,36.7"/><polygon points="70.0,68.5 78.5,74.7 75.3,84.8 64.7,84.8 61.4,74.7"/><polygon points="30.0,68.5 38.6,74.7 35.3,84.8 24.7,84.8 21.5,74.7"/><polygon points="17.7,30.5 26.2,36.7 23.0,46.8 12.4,46.8 9.1,36.7"/></g><path d="M50.0,35.0 L50.0,25.0M64.3,45.4 L73.8,42.3M58.8,62.1 L64.7,70.2M41.2,62.1 L35.3,70.2M35.7,45.4 L26.2,42.3" stroke="#1B1B1B" stroke-width="2.6" fill="none" stroke-linecap="round"/></g><circle cx="50" cy="50" r="45" fill="none" stroke="#1B1B1B" stroke-width="4"/></svg>';

/* ---------- صوت (من غير ملفات) ---------- */
var AC = null;
function actx() {
  if (!AC) {
    var C = window.AudioContext || window.webkitAudioContext;
    if (C) { try { AC = new C(); } catch (e) { AC = null; } }
  }
  return AC;
}
function beep(freq, start, dur, type, vol) {
  try {
    var c = actx(); if (!c) return;
    if (c.state === 'suspended') { try { c.resume(); } catch (e) {} }
    var t0 = c.currentTime + (start || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol == null ? 0.15 : vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  } catch (e) {}
}
var sfx = {
  tap: function () { beep(520, 0, 0.07, 'triangle', 0.10); },
  ok: function () { beep(659, 0, 0.12, 'sine', 0.16); beep(880, 0.09, 0.13, 'sine', 0.16); beep(1175, 0.19, 0.2, 'sine', 0.13); },
  no: function () { beep(233, 0, 0.16, 'sawtooth', 0.09); beep(165, 0.13, 0.24, 'sawtooth', 0.09); },
  star: function () { beep(1046, 0, 0.08, 'sine', 0.09); beep(1568, 0.07, 0.1, 'sine', 0.07); },
  win: function () { [523, 659, 784, 1047].forEach(function (f, i) { beep(f, i * 0.11, 0.24, 'sine', 0.14); }); }
};

/* ---------- التقدّم والنجوم ---------- */
var PKEY = 'super-yahia-progress-v2';
var prog = { stars: 0, unlocked: {} };
try { var rawProg = localStorage.getItem(PKEY); if (rawProg) { var p = JSON.parse(rawProg); if (p && typeof p.stars === 'number') prog = { stars: p.stars, unlocked: p.unlocked || {} }; } } catch (e) {}
function saveProg() { try { localStorage.setItem(PKEY, JSON.stringify(prog)); } catch (e) {} }

var REWARDS = [
  { id: 'sticker-star', at: 3, name: 'ستيكر نجمة', icon: 'star' },
  { id: 'gold-ball', at: 6, name: 'كورة ذهبية', icon: 'ball' },
  { id: 'sticker-cup', at: 10, name: 'ستيكر كأس', icon: 'cup' },
  { id: 'sticker-rocket', at: 16, name: 'ستيكر صاروخ', icon: 'rocket' }
];
function rewardIcon(r) {
  if (r.icon === 'star') return STAR_SVG;
  if (r.icon === 'ball') return BALL_SVG;
  if (r.icon === 'cup') return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v3a5 5 0 0 1-10 0Z" fill="#FFC53D" stroke="#F0A81E" stroke-width="1.4"/><path d="M7 5H4.4v1.6A3.4 3.4 0 0 0 7.8 10M17 5h2.6v1.6A3.4 3.4 0 0 1 16.2 10" fill="none" stroke="#F0A81E" stroke-width="1.4" stroke-linecap="round"/><path d="M10.6 12.4h2.8l.5 3.2h-3.8Z" fill="#F0A81E"/><rect x="8.2" y="15.6" width="7.6" height="2.6" rx="1.2" fill="#FFC53D" stroke="#F0A81E" stroke-width="1.2"/><rect x="6.8" y="18.2" width="10.4" height="2.6" rx="1.3" fill="#FFC53D" stroke="#F0A81E" stroke-width="1.2"/></svg>';
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6c3.4 1.4 5.6 4.5 5.6 8.3 0 3-1.8 5.5-3.2 7.1H9.6C8.2 16.4 6.4 13.9 6.4 10.9c0-3.8 2.2-6.9 5.6-8.3Z" fill="#EAF3FA" stroke="#2C6E8F" stroke-width="1.4"/><circle cx="12" cy="9.6" r="2.1" fill="#8FD3FF" stroke="#2C6E8F" stroke-width="1.2"/><path d="M9.6 18.4 8 22l4-1.6 4 1.6-1.6-3.6" fill="#FFC53D" stroke="#F0A81E" stroke-width="1.2" stroke-linejoin="round"/></svg>';
}
var pendingUnlocks = [];
function refreshStars() {
  var fresh = checkUnlocks();
  if (fresh.length) pendingUnlocks = pendingUnlocks.concat(fresh);
  var nodes = document.querySelectorAll('.star-count');
  for (var i = 0; i < nodes.length; i++) nodes[i].textContent = toAr(prog.stars);
  applySkins();
}
function checkUnlocks() {
  var fresh = [];
  REWARDS.forEach(function (r) {
    if (!prog.unlocked[r.id] && prog.stars >= r.at) { prog.unlocked[r.id] = true; fresh.push(r); }
  });
  if (fresh.length) saveProg();
  return fresh;
}
function applySkins() {
  var gold = !!prog.unlocked['gold-ball'];
  var balls = document.querySelectorAll('.ball');
  for (var i = 0; i < balls.length; i++) balls[i].classList.toggle('gold', gold);
}

/* ---------- البطاقات ---------- */
var DECKS = {
  science: { id: 'science', prefix: 'sci', label: 'علوم تمهيدي', sub: 'الفصل الأول: الطبيعة من حولنا', cards: SCIENCE.cards },
  english: { id: 'english', prefix: 'eng', label: 'إنجليزي', sub: 'الوحدة الأولى', cards: ENGLISH.cards, ltr: true },
  arabic: { id: 'arabic', prefix: 'ara', label: 'اللغة العربية', sub: 'الوحدة الأولى: قراية وكتابة', cards: ARABIC.cards },
  math: { id: 'math', prefix: 'mth', label: 'الرياضيات', sub: 'الفصل الأول: قواعد الضرب', cards: MATH.cards },
  religion: { id: 'religion', prefix: 'rel', label: 'التربية الدينية', sub: 'الوحدة الأولى: الإيمان', cards: RELIGION.cards }
};
var ORDER = ['science', 'english', 'arabic', 'math', 'religion'];
var state = {};
var timerIds = {};
var speedDeck = null;

function deckState(deck) {
  if (!state[deck.id]) state[deck.id] = { i: 0, score: 0 };
  return state[deck.id];
}

/* ---------- اختيار نوع السؤال ---------- */
function typeFor(deck, idx, card) {
  if (deck.mixed) return idx % 3 === 1 ? 'tf' : 'mc';
  var plan = ['mc', 'fill', 'match', 'drag', 'tf'];
  var t = plan[idx % plan.length];
  if (t === 'fill' && !fillData(deck, card)) t = 'tf';
  if (t === 'drag' && !dragData(deck, card)) t = 'mc';
  if (t === 'match' && !matchData(deck, idx)) t = 'tf';
  return t;
}

/* ---------- مشتركات العرض ---------- */
function headHtml(deck, c) {
  var ltr = !!(deck.ltr || c.ltr);
  var h = '';
  if (!(c.en && c.en === c.title)) {
    h += '<h3 class="card-title"' + (ltr ? ' dir="ltr" style="text-align:left"' : '') + '>' + eq(esc(c.title)) + '</h3>';
  }
  if (c.explain) h += '<p class="card-explain">' + eq(esc(c.explain)) + '</p>';
  if (c.en) h += '<p class="card-en">' + esc(c.en) + '</p>';
  if (c.ar) h += '<p class="card-ar">' + esc(c.ar) + '</p>';
  if (c.example) h += '<div class="example"><span class="label">مثال</span><p>' + eq(esc(c.example)) + '</p></div>';
  return h;
}
function topHtml(deck, st, c) {
  return '<div class="card-top">' +
    '<span class="chip">' + (deck.mixed ? 'سؤال ' : 'بطاقة ') + toAr(st.i + 1) + '</span>' +
    (deck.mixed && c.subject ? '<span class="chip chip-sub">' + esc(c.subject) + '</span>' : '') +
    (deck.timed ? '<span class="timer-chip" id="timer-' + deck.id + '">' + toAr(deck.seconds) + '</span>' : '') +
    '</div>' +
    (deck.timed ? '<div class="tbar"><i id="tbar-' + deck.id + '"></i></div>' : '');
}
function stageHtml(deck) {
  return '<div class="stage" id="stage-' + deck.id + '">' +
    '<div class="net" id="net-' + deck.id + '"></div>' +
    '<div class="grass"></div>' +
    '<div class="ball" id="ball-' + deck.id + '">' + BALL_SVG + '</div>' +
    '<div class="stage-note" id="note-' + deck.id + '"></div>' +
    '<div class="confetti" id="conf-' + deck.id + '"></div>' +
    '</div>';
}
function feedbackHtml(deck) {
  return '<div class="feedback" id="fb-' + deck.id + '" hidden></div>' +
    '<button class="next" id="next-' + deck.id + '" hidden>التالي</button>';
}
function srcHtml(c) {
  return c.source_page ? '<p class="card-src">كتاب الوزارة — صفحة ' + esc(c.source_page) + '</p>' : '';
}

/* ---------- ١) اختار الإجابة ---------- */
function buildMC(deck, c) {
  var ltr = !!(deck.ltr || c.ltr);
  var opts = shuffle([{ t: c.correct, ok: true }].concat(c.wrong.map(function (w) { return { t: w, ok: false }; })));
  var body = '<div class="question"><span class="label">سؤال</span><p' + (ltr ? ' dir="ltr" style="text-align:left"' : '') + '>' + eq(esc(c.q)) + '</p></div>' +
    '<div class="options" id="opts-' + deck.id + '">' +
    opts.map(function (o, i) {
      return '<button class="opt' + (ltr ? ' ltr' : '') + '" data-idx="' + i + '"' + (o.ok ? ' data-correct="1"' : '') + '>' + eq(esc(o.t)) + '</button>';
    }).join('') + '</div>';
  return {
    body: body,
    mount: function (host) {
      var wrap = host.querySelector('#opts-' + deck.id);
      wrap.addEventListener('click', function (ev) {
        var btn = ev.target.closest('.opt');
        if (!btn || btn.disabled) return;
        var ok = btn.getAttribute('data-correct') === '1';
        var all = wrap.querySelectorAll('.opt');
        for (var i = 0; i < all.length; i++) {
          all[i].disabled = true;
          if (all[i].getAttribute('data-correct') === '1') all[i].classList.add('is-correct');
        }
        if (!ok) btn.classList.add('is-wrong');
        if (ok) for (var j = 0; j < all.length; j++) if (!all[j].classList.contains('is-correct')) all[j].classList.add('dim');
        resolve(deck, ok, false);
      });
    }
  };
}

/* ---------- ٢) صح ولا غلط ---------- */
function buildTF(deck, c) {
  var isTrue = Math.random() < 0.5;
  var cand = isTrue ? c.correct : pick(c.wrong);
  var body = '<div class="question"><span class="label">صح ولا غلط</span>' +
    '<p>' + eq(esc(c.q)) + '</p>' +
    '<div class="tf-say">الإجابة: <b>' + eq(esc(cand)) + '</b></div></div>' +
    '<div class="tf-row"><button class="tf tf-yes" data-v="1">صح</button><button class="tf tf-no" data-v="0">غلط</button></div>';
  return {
    body: body,
    mount: function (host) {
      var row = host.querySelector('.tf-row');
      row.addEventListener('click', function (ev) {
        var btn = ev.target.closest('.tf');
        if (!btn || btn.disabled) return;
        var said = btn.getAttribute('data-v') === '1';
        var ok = said === isTrue;
        var all = row.querySelectorAll('.tf');
        for (var i = 0; i < all.length; i++) all[i].disabled = true;
        btn.classList.add(ok ? 'is-right' : 'is-wrongpick');
        if (!ok) {
          var good = row.querySelector('.tf[data-v="' + (isTrue ? 1 : 0) + '"]');
          if (good) good.classList.add('is-right');
        }
        resolve(deck, ok, false);
      });
    }
  };
}

/* ---------- ٣) وصّل ---------- */
function matchData(deck, idx) {
  var n = deck.cards.length;
  if (n < 3) return null;
  var howMany = n >= 4 ? 4 : 3;
  var picks = [];
  for (var k = 0; k < howMany; k++) picks.push(deck.cards[(idx + k) % n]);
  var useEn = deck.id === 'english';
  var pairs = [];
  for (var i = 0; i < picks.length; i++) {
    var cd = picks[i];
    var L = useEn ? cd.en : cd.q;
    var R = useEn ? cd.ar : cd.correct;
    if (!L || !R) return null;
    pairs.push({ id: i, L: L, R: R });
  }
  return pairs;
}
function buildMatch(deck, idx) {
  var pairs = matchData(deck, idx);
  var left = shuffle(pairs);
  var right = shuffle(pairs);
  /* نضمن إن مفيش إجابة بتقف قصاد سؤالها (مفيش صف بيطابق نفسه) */
  for (var guard = 0; guard < 12; guard++) {
    var same = false;
    for (var g = 0; g < right.length; g++) if (right[g].id === left[g].id) same = true;
    if (!same) break;
    right.push(right.shift());
  }
  var body = '<div class="question"><span class="label">وصّل</span><p>' +
    (deck.id === 'english' ? 'وصّل كل جملة بمعناها' : 'وصّل كل سؤال بإجابته') + '</p></div>' +
    '<div class="match" id="match-' + deck.id + '">' +
    '<div class="mcol">' + left.map(function (p) {
      return '<button class="pair" data-side="l" data-id="' + p.id + '">' + esc(p.L) + '</button>';
    }).join('') + '</div>' +
    '<div class="mcol">' + right.map(function (p) {
      return '<button class="pair" data-side="r" data-id="' + p.id + '">' + esc(p.R) + '</button>';
    }).join('') + '</div>' +
    '</div>';
  return {
    body: body,
    mount: function (host) {
      var wrap = host.querySelector('#match-' + deck.id);
      var sel = null, done = 0, mistakes = 0;
      wrap.addEventListener('click', function (ev) {
        var btn = ev.target.closest('.pair');
        if (!btn || btn.disabled) return;
        var side = btn.getAttribute('data-side');
        if (side === 'l') {
          if (sel) sel.classList.remove('sel');
          sel = btn;
          btn.classList.add('sel');
          sfx.tap();
          return;
        }
        if (!sel) {
          btn.classList.add('shake');
          setTimeout(function () { btn.classList.remove('shake'); }, 400);
          return;
        }
        var id = btn.getAttribute('data-id');
        if (id === sel.getAttribute('data-id')) {
          sel.classList.remove('sel');
          sel.classList.add('done');
          btn.classList.add('done');
          sel.disabled = true; btn.disabled = true;
          sel = null; done++;
          sfx.star();
          if (done === pairs.length) resolve(deck, mistakes === 0, false);
        } else {
          mistakes++;
          btn.classList.add('bad');
          sel.classList.add('bad');
          var a = sel;
          setTimeout(function () { btn.classList.remove('bad'); a.classList.remove('bad'); a.classList.remove('sel'); }, 520);
          sel = null;
          sfx.no();
        }
      });
    }
  };
}

/* ---------- ٤) كمل الناقص ---------- */
function eqIn(card) {
  var re = /([\u0660-\u06690-9]+)\s*([\u00D7\u00F7+\-\u2212])\s*([\u0660-\u06690-9]+)\s*=\s*([\u0660-\u06690-9]+)/g;
  var texts = [card.example || '', card.explain || '', card.q || ''];
  for (var t = 0; t < texts.length; t++) {
    var m;
    re.lastIndex = 0;
    while ((m = re.exec(texts[t])) !== null) {
      var a = arToNum(m[1]), b = arToNum(m[3]), c = arToNum(m[4]);
      var ok = false;
      if (m[2] === '\u00D7') ok = (a * b === c);
      else if (m[2] === '\u00F7') ok = (b !== 0 && a / b === c);
      else if (m[2] === '+') ok = (a + b === c);
      else ok = (a - b === c);
      if (ok && c > 0) return { a: m[1], op: m[2], b: m[3], ans: m[4] };
    }
  }
  return null;
}
function wordBlank(deck, card) {
  var tokens = String(card.title || '').split(' ');
  var best = -1, bestLen = 0;
  for (var i = 0; i < tokens.length; i++) {
    var w = clean(tokens[i]);
    if (w.length >= 4 && /[\u0600-\u06FF]/.test(w) && w.length > bestLen) { bestLen = w.length; best = i; }
  }
  if (best < 0) return null;
  var ans = clean(tokens[best]);
  var pool = [];
  deck.cards.forEach(function (cd) {
    if (cd === card) return;
    String(cd.title || '').split(' ').forEach(function (t) {
      var w = clean(t);
      if (w.length >= 3 && w !== ans && /[\u0600-\u06FF]/.test(w) && pool.indexOf(w) < 0) pool.push(w);
    });
  });
  if (pool.length < 2) return null;
  return { ans: ans, choices: shuffle([ans].concat(shuffle(pool).slice(0, 2))), tokens: tokens, at: best };
}
function letterBlank(deck, card) {
  if (deck.id !== 'arabic') return null;
  var tokens = String(card.title || '').split(' ');
  var best = -1, bestLen = 0;
  for (var i = 0; i < tokens.length; i++) {
    var w = clean(tokens[i]);
    if (w.length >= 4 && /^[\u0621-\u064A]+$/.test(w) && w.length > bestLen) { bestLen = w.length; best = i; }
  }
  if (best < 0) return null;
  var word = clean(tokens[best]);
  var idx = Math.max(1, Math.floor(word.length / 2));
  var letter = word.charAt(idx);
  var pool = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
  var others = shuffle(pool.filter(function (l) { return l !== letter; })).slice(0, 2);
  return {
    ans: letter, choices: shuffle([letter].concat(others)),
    before: word.slice(0, idx), after: word.slice(idx + 1),
    tokens: tokens, at: best
  };
}
function fillData(deck, card) {
  if (deck.id === 'math') {
    var e = eqIn(card);
    return e ? { kind: 'eq', eq: e } : null;
  }
  if (deck.id === 'arabic') {
    var lb = letterBlank(deck, card);
    if (lb) return { kind: 'letter', w: lb };
  }
  var w = wordBlank(deck, card);
  if (w) return { kind: 'word', w: w };
  return null;
}
function numChoices(ansStr) {
  var ans = arToNum(ansStr);
  var set = [ans];
  var deltas = shuffle([1, 2, 3, -1, -2]);
  for (var i = 0; i < deltas.length && set.length < 3; i++) {
    var v = ans + deltas[i];
    if (v > 0 && set.indexOf(v) < 0) set.push(v);
  }
  return shuffle(set).map(function (n) { return toAr(n); });
}
function buildFill(deck, card) {
  var data = fillData(deck, card);
  if (!data) return null;
  var line, prompt, choices;
  if (data.kind === 'eq') {
    line = '<div class="fill-eq"><bdi class="eq" dir="ltr">' + esc(data.eq.a + ' ' + data.eq.op + ' ' + data.eq.b + ' =') + '</bdi> <span class="blank">؟</span></div>';
    prompt = 'كمل الناقص: الناتج كام؟';
    choices = numChoices(data.eq.ans);
  } else if (data.kind === 'letter') {
    var lb = data.w;
    line = '<div class="fill-word">' + lb.tokens.map(function (t, i) {
      return i === lb.at ? '<span class="word-hole">' + esc(lb.before) + '<span class="blank">▁</span>' + esc(lb.after) + '</span>' : esc(t);
    }).join(' ') + '</div>';
    prompt = 'كمل الناقص: إيه الحرف اللي مكان الشرطة؟';
    choices = lb.choices;
  } else {
    var w = data.w;
    line = '<div class="fill-word">' + w.tokens.map(function (t, i) {
      return i === w.at ? '<span class="blank">▁▁▁</span>' : esc(t);
    }).join(' ') + '</div>';
    prompt = 'كمل الناقص: إيه الكلمة اللي مكان الشرطة؟';
    choices = w.choices;
  }
  var body = '<div class="question"><span class="label">كمل الناقص</span><p>' + esc(prompt) + '</p></div>' +
    line +
    '<div class="options" id="opts-' + deck.id + '">' +
    choices.map(function (t) {
      var ok = data.kind === 'eq' ? (t === data.eq.ans) : (t === data.w.ans);
      return '<button class="opt' + (ok ? '' : '') + '" data-correct="' + (ok ? '1' : '0') + '">' + eq(esc(t)) + '</button>';
    }).join('') + '</div>';
  return {
    body: body,
    mount: function (host) {
      var wrap = host.querySelector('#opts-' + deck.id);
      wrap.addEventListener('click', function (ev) {
        var btn = ev.target.closest('.opt');
        if (!btn || btn.disabled) return;
        var ok = btn.getAttribute('data-correct') === '1';
        var all = wrap.querySelectorAll('.opt');
        for (var i = 0; i < all.length; i++) {
          all[i].disabled = true;
          if (all[i].getAttribute('data-correct') === '1') all[i].classList.add('is-correct');
        }
        if (!ok) btn.classList.add('is-wrong');
        if (ok) for (var j = 0; j < all.length; j++) if (!all[j].classList.contains('is-correct')) all[j].classList.add('dim');
        resolve(deck, ok, false);
      });
    }
  };
}

/* ---------- ٥) اسحب وحط ---------- */
function dragData(deck, card) {
  if (deck.id !== 'math') return null;
  var e = eqIn(card);
  return e ? e : null;
}
function buildDrag(deck, card) {
  var e = dragData(deck, card);
  if (!e) return null;
  var choices = numChoices(e.ans);
  var body = '<div class="question"><span class="label">اسحب وحط</span><p>اسحب الناتج الصح وحطّه في المربع</p></div>' +
    '<div class="drag-line"><bdi class="eq" dir="ltr">' + esc(e.a + ' ' + e.op + ' ' + e.b + ' =') + '</bdi>' +
    '<span class="slot" id="slot-' + deck.id + '" data-ans="' + esc(e.ans) + '">؟</span></div>' +
    '<div class="drag-pool" id="pool-' + deck.id + '">' +
    choices.map(function (t) { return '<button class="dchip" data-v="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') +
    '</div>';
  return {
    body: body,
    mount: function (host) {
      var slot = host.querySelector('#slot-' + deck.id);
      var pool = host.querySelector('#pool-' + deck.id);
      var selected = null;
      function place(chip) {
        if (!chip) return;
        var ok = chip.getAttribute('data-v') === slot.getAttribute('data-ans');
        slot.textContent = chip.getAttribute('data-v');
        slot.classList.add(ok ? 'ok' : 'no');
        var chips = pool.querySelectorAll('.dchip');
        for (var i = 0; i < chips.length; i++) chips[i].disabled = true;
        resolve(deck, ok, false);
      }
      pool.addEventListener('click', function (ev) {
        var chip = ev.target.closest('.dchip');
        if (!chip || chip.disabled) return;
        var chips = pool.querySelectorAll('.dchip');
        for (var i = 0; i < chips.length; i++) chips[i].classList.remove('sel');
        chip.classList.add('sel');
        selected = chip;
        sfx.tap();
      });
      slot.addEventListener('click', function () {
        if (slot.classList.contains('ok') || slot.classList.contains('no')) return;
        place(selected);
      });
      /* سحب حقيقي بالإصبع */
      var ghost = null, startX = 0, startY = 0, moved = false;
      pool.addEventListener('pointerdown', function (ev) {
        var chip = ev.target.closest('.dchip');
        if (!chip || chip.disabled) return;
        startX = ev.clientX; startY = ev.clientY; moved = false;
        selected = chip;
        function move(e2) {
          if (Math.abs(e2.clientX - startX) + Math.abs(e2.clientY - startY) > 8) {
            moved = true;
            if (!ghost) {
              ghost = document.createElement('div');
              ghost.className = 'drag-ghost';
              ghost.textContent = chip.getAttribute('data-v');
              document.body.appendChild(ghost);
            }
            ghost.style.left = e2.clientX + 'px';
            ghost.style.top = e2.clientY + 'px';
            slot.classList.add('over');
          }
        }
        function up(e3) {
          document.removeEventListener('pointermove', move);
          document.removeEventListener('pointerup', up);
          slot.classList.remove('over');
          if (ghost) { ghost.remove(); ghost = null; }
          if (moved) {
            var over = document.elementFromPoint(e3.clientX, e3.clientY);
            if (over && over.closest('.slot')) place(chip);
          }
        }
        document.addEventListener('pointermove', move);
        document.addEventListener('pointerup', up);
      });
    }
  };
}

/* ---------- بناء السؤال ---------- */
function buildQuestion(deck, card, type) {
  var v = null;
  if (type === 'tf') v = buildTF(deck, card);
  else if (type === 'match') v = buildMatch(deck, deckState(deck).i);
  else if (type === 'fill') v = buildFill(deck, card);
  else if (type === 'drag') v = buildDrag(deck, card);
  if (!v) v = buildMC(deck, card);
  v.type = type;
  return v;
}

/* ---------- رسم البطاقة ---------- */
function renderCard(deck) {
  var st = deckState(deck);
  var total = deck.cards.length;
  var host = document.getElementById(deck.prefix + '-card');
  var bar = document.getElementById(deck.prefix + '-bar');
  var count = document.getElementById(deck.prefix + '-count');
  stopTimer(deck);
  if (!host) return;
  if (st.i >= total) { renderDone(deck, host, bar, count); return; }
  if (bar) bar.style.width = Math.round(((st.i + 1) / total) * 100) + '%';
  if (count) count.textContent = (deck.mixed ? 'سؤال ' : 'بطاقة ') + toAr(st.i + 1) + ' من ' + toAr(total);
  var c = deck.cards[st.i];
  var view = buildQuestion(deck, c, typeFor(deck, st.i, c));
  host.innerHTML = '<article class="card card-in">' + topHtml(deck, st, c) + headHtml(deck, c) + view.body +
    stageHtml(deck) + feedbackHtml(deck) + srcHtml(c) + '</article>';
  view.mount(host);
  applySkins();
  if (deck.timed) startTimer(deck, c);
}

/* ---------- النتيجة ---------- */
function resolve(deck, ok, timedOut) {
  var st = deckState(deck);
  var card = deck.cards[st.i];
  var cardEl = document.querySelector('#' + deck.prefix + '-card .card');
  if (cardEl) {
    cardEl.classList.add('locked');
    var btns = cardEl.querySelectorAll('.opt, .pair, .tf, .dchip');
    for (var i = 0; i < btns.length; i++) btns[i].disabled = true;
  }
  stopTimer(deck);
  var ball = document.getElementById('ball-' + deck.id);
  var net = document.getElementById('net-' + deck.id);
  var note = document.getElementById('note-' + deck.id);
  var fb = document.getElementById('fb-' + deck.id);
  if (ok) {
    st.score += 1;
    prog.stars += 1;
    saveProg();
    refreshStars();
    flyStar(cardEl);
    sfx.ok();
    if (ball) ball.classList.add('to-net');
    setTimeout(function () { if (net) net.classList.add('goal'); }, 220);
    confettiBurst(deck.id);
    if (note) { note.textContent = 'جول!'; note.classList.remove('miss'); note.classList.add('show'); }
    if (fb) {
      fb.className = 'feedback ok';
      fb.innerHTML = '<img class="fb-boy" src="hero/yahia-trophy.png" alt=""><span class="fb-text">إجابة صح! جول!</span>';
      fb.hidden = false;
    }
  } else {
    sfx.no();
    if (ball) ball.classList.add('to-out');
    if (note) {
      note.textContent = timedOut ? 'الوقت خلص' : 'برّه الشبكة';
      note.classList.add('miss', 'show');
    }
    if (fb) {
      fb.className = 'feedback no';
      fb.innerHTML = '<img class="fb-boy" src="hero/yahia-magnifier.png" alt=""><span class="fb-text">' +
        (timedOut ? 'الوقت خلص! ' : '') + 'الإجابة الصح:<span class="ans">' + eq(esc(card.correct)) + '</span></span>';
      fb.hidden = false;
    }
  }
  var next = document.getElementById('next-' + deck.id);
  if (next) next.hidden = false;
  var stage = document.getElementById('stage-' + deck.id);
  setTimeout(function () { if (stage) stage.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 260);
  setTimeout(function () { if (next) next.focus({ preventScroll: true }); }, 500);
}

/* ---------- نجوم طايرة للعداد ---------- */
function flyStar(fromEl) {
  var target = document.querySelector('.screen.is-active .star-pill') || document.querySelector('.star-pill');
  if (!target || !fromEl) return;
  var a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
  var s = document.createElement('div');
  s.className = 'fly-star';
  s.innerHTML = STAR_SVG;
  var x0 = a.left + a.width / 2 - 13, y0 = Math.max(a.top + 30, 60);
  s.style.left = x0 + 'px';
  s.style.top = y0 + 'px';
  document.body.appendChild(s);
  var dx = (b.left + b.width / 2 - 13) - x0;
  var dy = (b.top + b.height / 2 - 13) - y0;
  requestAnimationFrame(function () {
    s.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(.5) rotate(200deg)';
    s.style.opacity = '0.95';
  });
  setTimeout(function () {
    if (s.parentNode) s.parentNode.removeChild(s);
    target.classList.add('bump');
    setTimeout(function () { target.classList.remove('bump'); }, 420);
    sfx.star();
  }, 700);
}

/* ---------- قصاصات ---------- */
function confettiBurst(id) {
  var box = document.getElementById('conf-' + id);
  if (!box) return;
  box.innerHTML = '';
  for (var i = 0; i < 14; i++) {
    var s = document.createElement('i');
    var ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
    var dist = 60 + Math.random() * 70;
    s.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
    s.style.setProperty('--dy', Math.sin(ang) * dist - 30 + 'px');
    s.style.setProperty('--rot', Math.round(Math.random() * 720 - 360) + 'deg');
    s.style.animationDelay = (Math.random() * 0.12) + 's';
    s.style.background = i % 3 === 0 ? '#FFF6E3' : (i % 3 === 1 ? '#FFC53D' : '#8FD3FF');
    box.appendChild(s);
  }
}
function confettiPieces(n) {
  var out = '';
  for (var i = 0; i < n; i++) {
    var left = Math.round(Math.random() * 100);
    var delay = (Math.random() * 1.6).toFixed(2);
    var dur = (1.6 + Math.random() * 1.4).toFixed(2);
    var col = ['#FFC53D', '#E23B3B', '#4FBB70', '#8FD3FF', '#FFF6E3'][i % 5];
    var rot = Math.round(Math.random() * 360);
    out += '<i style="left:' + left + '%;animation-delay:' + delay + 's;animation-duration:' + dur + 's;background:' + col + ';transform:rotate(' + rot + 'deg)"></i>';
  }
  return out;
}

/* ---------- خلص المادة ---------- */
function renderDone(deck, host, bar, count) {
  var st = deckState(deck);
  if (bar) bar.style.width = '100%';
  if (count) count.textContent = 'خلصت';
  refreshStars();
  var fresh = pendingUnlocks;
  pendingUnlocks = [];
  host.innerHTML = '<div class="done celebrate">' +
    '<div class="fx" aria-hidden="true">' + confettiPieces(28) + '</div>' +
    '<img class="done-boy" src="hero/yahia-heart.png" alt="">' +
    '<h3>' + (deck.mixed ? 'خلصت التحدي!' : 'خلصت ' + esc(deck.label) + '!') + '</h3>' +
    '<p>' + (deck.mixed
      ? 'جبت ' + toAr(st.score) + ' من ' + toAr(deck.cards.length) + ' صح.'
      : 'عرفت ' + toAr(deck.cards.length) + ' أفكار من ' + esc(deck.sub) + '.') + '</p>' +
    '<div class="done-stars">' + STAR_SVG + '<b>' + toAr(prog.stars) + '</b><span>نجمة</span></div>' +
    (fresh.length ? '<div class="unlock-card"><span class="uc-label">مكافأة جديدة!</span><div class="uc-ico">' + rewardIcon(fresh[0]) + '</div><strong>' + fresh[0].name + '</strong></div>' : '') +
    '<div class="row">' +
    '<button class="next" data-restart="' + deck.id + '">من الأول</button>' +
    '<button class="ghost" data-go="stars">شوف نجومي</button>' +
    '<button class="ghost" data-go="home">رجوع للرئيسية</button>' +
    '</div></div>';
  sfx.win();
}

/* ---------- شاشة النجوم ---------- */
function renderStars() {
  var total = prog.stars;
  var next = null;
  for (var i = 0; i < REWARDS.length; i++) { if (total < REWARDS[i].at) { next = REWARDS[i]; break; } }
  var html = '<div class="stars-hero">' +
    '<div class="big-star">' + STAR_SVG + '</div>' +
    '<div class="big-count">' + toAr(total) + '</div>' +
    '<div class="big-label">نجمة جمعتها</div>' +
    '</div>';
  if (next) {
    var left = next.at - total;
    html += '<div class="next-unlock">فاضل <b>' + toAr(left) + '</b> ' + (left === 1 ? 'نجمة واحدة' : 'نجوم') + ' وتفتح <b>' + next.name + '</b>' +
      '<div class="ubar"><i style="width:' + Math.round((total / next.at) * 100) + '%"></i></div></div>';
  } else {
    html += '<div class="next-unlock">فتحت كل المكافآت! برافو يا بطل 🏆</div>';
  }
  html += '<div class="reward-grid">' + REWARDS.map(function (r) {
    var on = !!prog.unlocked[r.id];
    return '<div class="reward' + (on ? ' on' : ' locked') + '">' +
      '<div class="rw-ico">' + rewardIcon(r) + '</div>' +
      '<strong>' + r.name + '</strong>' +
      '<small>' + (on ? 'مفتوحة' : 'عند ' + toAr(r.at) + ' نجمة') + '</small>' +
      '</div>';
  }).join('') + '</div>';
  var body = document.getElementById('stars-body');
  if (body) body.innerHTML = html;
}

/* ---------- تحدي السرعة ---------- */
function buildSpeedDeck() {
  var pool = [];
  ORDER.forEach(function (k) {
    DECKS[k].cards.forEach(function (c) {
      var copy = {};
      for (var p in c) copy[p] = c[p];
      copy.subject = DECKS[k].label;
      pool.push(copy);
    });
  });
  var chosen = shuffle(pool).slice(0, 10);
  return { id: 'speed', prefix: 'spd', label: 'تحدي السرعة', sub: '', mixed: true, timed: true, seconds: 20, cards: chosen };
}
function startTimer(deck, card) {
  var left = deck.seconds;
  var chip = document.getElementById('timer-' + deck.id);
  var fill = document.getElementById('tbar-' + deck.id);
  function paint() {
    if (chip) chip.textContent = toAr(left);
    if (fill) fill.style.width = Math.round((left / deck.seconds) * 100) + '%';
  }
  paint();
  timerIds[deck.id] = setInterval(function () {
    left -= 1;
    paint();
    if (left <= 0) {
      stopTimer(deck);
      var cardEl = document.querySelector('#' + deck.prefix + '-card .card');
      if (cardEl && !cardEl.classList.contains('locked')) resolve(deck, false, true);
    }
  }, 1000);
}
function stopTimer(deck) {
  if (timerIds[deck.id]) { clearInterval(timerIds[deck.id]); delete timerIds[deck.id]; }
}

/* ---------- تنقّل ---------- */
function show(id) {
  var screens = document.querySelectorAll('.screen');
  for (var i = 0; i < screens.length; i++) screens[i].classList.remove('is-active');
  var el = document.getElementById('screen-' + id);
  if (el) el.classList.add('is-active');
  if (id === 'stars') renderStars();
  window.scrollTo(0, 0);
}
document.addEventListener('click', function (ev) {
  var go = ev.target.closest('[data-go]');
  if (go) {
    var target = go.getAttribute('data-go');
    sfx.tap();
    if (target === 'speed') {
      state.speed = { i: 0, score: 0 };
      speedDeck = buildSpeedDeck();
      show('speed');
      renderCard(speedDeck);
      return;
    }
    if (DECKS[target]) {
      state[target] = { i: 0, score: 0 };
      show(target);
      renderCard(DECKS[target]);
      return;
    }
    show(target);
    return;
  }
  var restart = ev.target.closest('[data-restart]');
  if (restart) {
    var k = restart.getAttribute('data-restart');
    sfx.tap();
    state[k] = { i: 0, score: 0 };
    if (k === 'speed') { speedDeck = buildSpeedDeck(); renderCard(speedDeck); }
    else renderCard(DECKS[k]);
    return;
  }
  var next = ev.target.closest('[id^="next-"]');
  if (next) {
    var id = next.id.replace('next-', '');
    var deck = id === 'speed' ? speedDeck : DECKS[id];
    if (!deck) return;
    sfx.tap();
    deckState(deck).i += 1;
    renderCard(deck);
    window.scrollTo(0, 0);
  }
});

/* ---------- يحيي بيرد على اللمس ---------- */
var SAY = ['يلا بينا!', 'أنا معاك!', 'كمّل كده!', 'جاهز؟', 'برافو يا بطل!', 'شد حيلك!'];
function boySay(host) {
  var bubble = document.querySelector('.boy-say');
  if (!bubble) {
    bubble = document.createElement('div');
    bubble.className = 'boy-say';
    document.body.appendChild(bubble);
  }
  var r = host.getBoundingClientRect();
  bubble.textContent = pick(SAY);
  var top = Math.max(r.top - 4, 96);
  var left = Math.min(Math.max(r.left + r.width / 2, 78), window.innerWidth - 78);
  bubble.style.top = top + 'px';
  bubble.style.left = left + 'px';
  bubble.classList.add('show');
  host.classList.add('bounce');
  sfx.tap();
  clearTimeout(bubble._t);
  bubble._t = setTimeout(function () { bubble.classList.remove('show'); host.classList.remove('bounce'); }, 1100);
}
document.addEventListener('click', function (ev) {
  var boy = ev.target.closest('.hero-boy, .done-boy, .fb-boy');
  if (boy) boySay(boy);
});

/* ---------- بداية ---------- */
refreshStars();
show('home');
