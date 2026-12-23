/* نوّرت اللمبة — الصف السادس: تجارب تفاعلية متحركة (عربي + إنجليزي)
   الملف بيشتغل بعد ملفات الفصول، وبيستبدل تجارب «جرّب» بنسخة متحركة خفيفة.
   الحركة CSS فقط (transform/opacity)، وبتتوقف مع prefers-reduced-motion. */
(function () {
  'use strict';
  var S = window.G6SIM;
  if (!S) return;

  function E(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function W(ar, en, isAr) { return isAr ? ar : en; }
  function opt(sim, key, val, label, on) {
    return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-g6sim="' + sim + '" data-g6pick="' + key + '" data-v="' + val + '">' + E(label) + '</button>';
  }
  function box(title, btns, svg, txt) {
    return '<div class="sim"><p class="simtitle">' + E(title) + '</p><div class="crow" role="group">' + btns + '</div>' +
      '<div class="stage" dir="ltr">' + svg + '</div><div class="result" role="status"><p class="win">' + E(txt) + '</p></div></div>';
  }
  /* نقطة متحركة: تبدأ عند (x,y) وتتحرك بمقدار (dx,dy) */
  function mv(x, y, r, fill, dx, dy, dur, delay) {
    return '<circle class="g6mv" cx="' + x + '" cy="' + y + '" r="' + (r || 4) + '" fill="' + (fill || '#2f8fe0') +
      '" style="--dx:' + dx + 'px;--dy:' + dy + 'px;animation-duration:' + (dur || 2) + 's;animation-delay:' + (delay || 0) + 's"/>';
  }
  function txt(x, y, s, size, anchor, fill) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 13) + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || '#251f21') + '">' + E(s) + '</text>';
  }
  var CSS = '.g6mv{animation-name:g6mv;animation-timing-function:linear;animation-iteration-count:infinite;transform-box:fill-box;transform-origin:center}' +
    '@keyframes g6mv{0%{transform:translate(0,0);opacity:0}12%{opacity:1}82%{opacity:1}100%{transform:translate(var(--dx,0px),var(--dy,-40px));opacity:0}}' +
    '.g6fl{animation:g6fl 1s ease-in-out infinite;transform-box:fill-box;transform-origin:bottom center}' +
    '@keyframes g6fl{0%,100%{transform:scale(1,1)}50%{transform:scale(.9,1.12)}}' +
    '.g6die{animation:g6die 2.6s ease-in forwards;transform-box:fill-box;transform-origin:bottom center}' +
    '@keyframes g6die{0%{transform:scale(1,1);opacity:1}55%{transform:scale(.7,.45);opacity:.85}100%{transform:scale(.15,.05);opacity:0}}' +
    '.g6bt{animation:g6bt .9s ease-in-out infinite;transform-box:fill-box;transform-origin:center}' +
    '@keyframes g6bt{0%,100%{transform:scale(1)}14%{transform:scale(1.14)}28%{transform:scale(1)}42%{transform:scale(1.08)}56%{transform:scale(1)}}' +
    '.g6hi{animation:g6hi 1.3s ease-in-out infinite}@keyframes g6hi{0%,100%{opacity:.45}50%{opacity:1}}' +
    '.g6sw{animation:g6sw 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}' +
    '@keyframes g6sw{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}' +
    '.g6in{animation:g6in 1.4s ease forwards}@keyframes g6in{from{opacity:0}to{opacity:1}}' +
    '.g6up{animation:g6up 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}' +
    '@keyframes g6up{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(-8px);opacity:1}}' +
    '.g6dash{stroke-dasharray:6 8;animation:g6dash 1s linear infinite}@keyframes g6dash{to{stroke-dashoffset:-14}}' +
    '@media (prefers-reduced-motion: reduce){.g6mv,.g6fl,.g6die,.g6bt,.g6hi,.g6sw,.g6in,.g6up,.g6dash{animation:none!important}.g6die{opacity:0}}';
  (function () {
    if (document.getElementById('g6simcss')) return;
    var st = document.createElement('style');
    st.id = 'g6simcss';
    st.textContent = CSS;
    document.head.appendChild(st);
  })();

  /* ================= البنية الجديدة: حركة مستمرة + صوت + سؤالان ================= */
  /* جزيئات/نقط متحركة: مولّد عشوائي ثابت حتى تبقى الصورة نفسها في كل مرة */
  function rnd(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  /* جزيئات تتحرك ذهابًا وإيابًا في مكانها (غاز داخل وعاء) */
  function mol(cx, cy, w, h, n, fill, seed, size) {
    var r = rnd(seed), s = '';
    for (var i = 0; i < n; i++) {
      s += '<circle class="g6j" cx="' + (cx + (r() - .5) * w).toFixed(1) + '" cy="' + (cy + (r() - .5) * h).toFixed(1) + '" r="' + ((size || 3) * (.8 + r() * .5)).toFixed(1) + '" fill="' + fill +
        '" style="--jx:' + ((r() - .5) * 26).toFixed(1) + 'px;--jy:' + ((r() - .5) * 26).toFixed(1) + 'px;animation-duration:' + (2.4 + r() * 2.6).toFixed(2) + 's;animation-delay:-' + (r() * 5).toFixed(2) + 's"/>';
    }
    return s;
  }
  /* نقطة تصعد أو تنزل (فقاعة/دخان/قطرة) */
  function pt(x, y, n, fill, seed, spread, dy, dur, size) {
    var r = rnd(seed), s = '';
    for (var i = 0; i < n; i++) {
      s += '<circle class="g6b" cx="' + (x + (r() - .5) * (spread || 8)).toFixed(1) + '" cy="' + y + '" r="' + ((size || 3) + r() * 1.2).toFixed(1) + '" fill="' + fill +
        '" style="--bx:' + ((r() - .5) * 12).toFixed(1) + 'px;--by:' + dy + 'px;animation-duration:' + ((dur || 2) * (.8 + r() * .5)).toFixed(2) + 's;animation-delay:-' + (r() * 3).toFixed(2) + 's"/>';
    }
    return s;
  }
  /* نقطة تتحرك في خط مستقيم (هواء داخل/خارج) */
  function flo(x, y, n, fill, seed, dx, dy, dur, size) {
    var r = rnd(seed), s = '';
    for (var i = 0; i < n; i++) {
      s += '<circle class="g6l" cx="' + x + '" cy="' + (y + (r() - .5) * 12).toFixed(1) + '" r="' + ((size || 3.2) + r()).toFixed(1) + '" fill="' + fill +
        '" style="--lx:' + dx + 'px;--ly:' + dy + 'px;animation-duration:' + ((dur || 2) * (.8 + r() * .5)).toFixed(2) + 's;animation-delay:-' + (r() * 3).toFixed(2) + 's"/>';
    }
    return s;
  }

  /* ---------- الصوت: نغمات مولّدة داخل المتصفح (WebAudio) ---------- */
  var MUTED = false;
  try { MUTED = window.localStorage.getItem('g6mute') === '1'; } catch (e) { }
  var ACX = null;
  function acx() {
    if (MUTED) return null;
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    if (!ACX) { try { ACX = new C(); } catch (e) { return null; } }
    try { if (ACX.state === 'suspended') ACX.resume(); } catch (e) { }
    return ACX;
  }
  function tone(f, dur, type, vol, delay, f2) {
    var a = acx(); if (!a) return;
    var t0 = a.currentTime + (delay || 0);
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t0);
    if (f2) { try { o.frequency.exponentialRampToValueAtTime(f2, t0 + dur); } catch (e) { } }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.07, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function sfx(k) {
    if (MUTED) return;
    if (k === 'ok') { tone(659, 0.13, 'sine', 0.09, 0); tone(880, 0.20, 'sine', 0.08, 0.11); }
    else if (k === 'no') { tone(233, 0.16, 'triangle', 0.08, 0); tone(175, 0.24, 'triangle', 0.07, 0.12); }
    else { tone(520, 0.09, 'sine', 0.05, 0, 720); }
  }
  function sndBtn(isAr) {
    return '<button type="button" class="snd" data-g6snd="1" aria-pressed="' + (MUTED ? 'false' : 'true') + '">' +
      (MUTED ? W('🔇 الصوت مقفول', '🔇 Sound off', isAr) : W('🔊 الصوت شغال', '🔊 Sound on', isAr)) + '</button>';
  }

  /* ---------- سؤالان بعد التجربة ---------- */
  var QZ = {
    burnJar: [
      { q: ['في التجربة بدون غطاء، ماذا يحدث للهب؟', 'In the experiment with no lid, what happens to the flame?'],
        o: [['ينطفئ بعد قليل', 'It goes out after a while'], ['يستمر في الاحتراق', 'It keeps burning'], ['لا يشتعل من الأصل', 'It does not light at all']], r: 1,
        l: ['الهواء يتجدد باستمرار من المحيط، لذلك تستمر الشمعة في الاحتراق.', 'Fresh air keeps flowing in from the surroundings, so the candle keeps burning.'] },
      { q: ['لماذا ينطفئ اللهب بعد وضع الغطاء على الوعاء؟', 'Why does the flame go out after the lid is put on the jar?'],
        o: [['لأن الهواء داخل الوعاء يُستهلك ولا يتجدد', 'Because the air inside is used up and not renewed'], ['لأن الوعاء يصبح باردًا', 'Because the jar gets cold'], ['لأن الفتيل يبتل', 'Because the wick gets wet']], r: 0,
        l: ['بمجرد نفاد الهواء داخل الوعاء ينطفئ اللهب.', 'Once the air inside the jar is used up, the flame goes out.'] }
    ],
    gasJar: [
      { q: ['ماذا يحدث لعود البخور المشتعل داخل وعاء الأكسجين؟', 'What happens to the burning incense stick inside the oxygen jar?'],
        o: [['ينطفئ في الحال', 'It goes out at once'], ['يشتعل بقوة وضوء ساطع', 'It burns brightly'], ['لا يتغير شيء', 'Nothing changes']], r: 1,
        l: ['الأكسجين يساعد على الاحتراق، فيزداد اللهب قوة وضوءًا.', 'Oxygen helps burning, so the flame gets stronger and brighter.'] },
      { q: ['وداخل وعاء النيتروجين أو ثاني أكسيد الكربون، ماذا يحدث للهب؟', 'And inside the nitrogen or carbon dioxide jar, what happens to the flame?'],
        o: [['ينطفئ اللهب', 'The flame goes out'], ['يستمر كما هو', 'It stays the same'], ['يشتعل بقوة أكبر', 'It burns even brighter']], r: 0,
        l: ['النيتروجين وثاني أكسيد الكربون لا يساعدان على الاحتراق.', 'Nitrogen and carbon dioxide do not help burning.'] }
    ],
    limeJar: [
      { q: ['ماذا حدث لماء الجير في الوعاء الذي احترقت فيه الشمعة؟', 'What happened to the limewater in the jar where the candle burned?'],
        o: [['بقي رائقًا', 'It stayed clear'], ['تعكّر وأصبح أبيض مثل اللبن', 'It turned milky white'], ['تحوّل إلى أزرق داكن', 'It turned dark blue']], r: 1,
        l: ['احتراق الشمعة زاد كمية ثاني أكسيد الكربون، فتعكّر ماء الجير.', 'Burning the candle added carbon dioxide, so the limewater turned milky.'] },
      { q: ['لماذا بقي ماء الجير رائقًا في الوعاء الآخر؟', 'Why did the limewater stay clear in the other jar?'],
        o: [['لأنه لم يحدث احتراق فلم تزد كمية ثاني أكسيد الكربون', 'Because nothing burned, so carbon dioxide did not increase'], ['لأن الوعاء كان مغلقًا', 'Because the jar was closed'], ['لأن ماء الجير كان ساخنًا', 'Because the limewater was hot']], r: 0,
        l: ['ماء الجير يتعكّر فقط عند زيادة ثاني أكسيد الكربون.', 'Limewater only turns milky when carbon dioxide increases.'] }
    ],
    breathBag: [
      { q: ['ماذا حدث لماء الجير في الكيس الذي نفخت فيه؟', 'What happened to the limewater in the bag you breathed into?'],
        o: [['تعكّر وأصبح أبيض', 'It turned milky white'], ['بقي رائقًا', 'It stayed clear'], ['تحوّل إلى أصفر', 'It turned yellow']], r: 0,
        l: ['هواء الزفير يحتوي على كمية أكبر من ثاني أكسيد الكربون، فيتعكّر ماء الجير.', 'Breathed-out air has more carbon dioxide, so the limewater turns milky.'] },
      { q: ['أي غاز يقل في هواء الزفير عن هواء الغرفة؟', 'Which gas is lower in breathed-out air than in room air?'],
        o: [['ثاني أكسيد الكربون', 'Carbon dioxide'], ['الأكسجين', 'Oxygen'], ['النيتروجين', 'Nitrogen']], r: 1,
        l: ['هواء الزفير أكسجينه أقل وثاني أكسيد كربونه أكثر.', 'Breathed-out air has less oxygen and more carbon dioxide.'] }
    ],
    lungFlow: [
      { q: ['ما مسار الهواء عند الشهيق؟', 'What is the path of air when you breathe in?'],
        o: [['الأنف والفم ← القصبة الهوائية ← الرئتان', 'Nose and mouth → trachea → lungs'], ['المعدة ← المريء ← الرئتان', 'Stomach → esophagus → lungs'], ['الدم ← الرئتان ← الأنف', 'Blood → lungs → nose']], r: 0,
        l: ['الهواء يدخل من الأنف والفم ويمر بالقصبة الهوائية إلى الرئتين.', 'Air enters through the nose and mouth and goes down the trachea to the lungs.'] },
      { q: ['في تبادل الغازات، إلى أين ينتقل الأكسجين؟', 'In gas exchange, where does oxygen go?'],
        o: [['من الدم إلى الحويصلات', 'From the blood into the alveoli'], ['من الحويصلات إلى الدم', 'From the alveoli into the blood'], ['من الرئتين إلى المعدة', 'From the lungs into the stomach']], r: 1,
        l: ['الأكسجين ينتقل من الهواء إلى الدم، وثاني أكسيد الكربون من الدم إلى الهواء.', 'Oxygen moves from the air into the blood, and carbon dioxide from the blood into the air.'] }
    ],
    foodPath: [
      { q: ['أي عضو ينقل الطعام إلى المعدة؟', 'Which organ carries food to the stomach?'],
        o: [['المريء', 'The esophagus'], ['البلعوم', 'The pharynx'], ['الأمعاء الغليظة', 'The large intestine']], r: 0,
        l: ['المريء ينقل الطعام إلى المعدة.', 'The esophagus carries food to the stomach.'] },
      { q: ['أين يُمتص معظم الغذاء والماء من الطعام؟', 'Where is most of the food and water absorbed?'],
        o: [['في المعدة', 'In the stomach'], ['في الأمعاء الدقيقة', 'In the small intestine'], ['في الفم', 'In the mouth']], r: 1,
        l: ['معظم الامتصاص يحدث في الأمعاء الدقيقة، ويُمتص مزيد من الماء في الأمعاء الغليظة.', 'Most absorption happens in the small intestine, and more water is absorbed in the large intestine.'] }
    ],
    salivaTest: [
      { q: ['ماذا كان لون الأنبوبة التي بها ماء بعد إضافة اليود؟', 'What colour was the tube with water after adding iodine?'],
        o: [['أزرق داكن', 'Dark blue'], ['أصفر فاتح', 'Pale yellow'], ['بقي كما هو', 'It stayed the same']], r: 0,
        l: ['النشا ما زال موجودًا في أنبوبة الماء، فيتحول إلى الأزرق الداكن مع اليود.', 'The starch was still there in the water tube, so it turned dark blue with iodine.'] },
      { q: ['لماذا لم يتحول لون أنبوبة اللعاب إلى الأزرق الداكن؟', 'Why did the saliva tube not turn dark blue?'],
        o: [['لأن اليود لم يصل إليها', 'Because the iodine did not reach it'], ['لأن الأنبوبة كانت باردة', 'Because the tube was cold'], ['لأن اللعاب كسّر النشا', 'Because the saliva broke the starch down']], r: 2,
        l: ['اللعاب عصارة هاضمة تكسّر النشا، فلا يبقى نشا يتفاعل مع اليود.', 'Saliva is a digestive juice that breaks starch down, so no starch is left to react with iodine.'] }
    ],
    villi: [
      { q: ['ما الفرق بين السطح الملساء والسطح ذي الخملات في الامتصاص؟', 'How does a smooth surface differ from a surface with villi in absorption?'],
        o: [['الخملات تزيد مساحة السطح فيزيد الامتصاص', 'Villi increase the surface area, so more is absorbed'], ['الخملات تقلل مساحة السطح', 'Villi reduce the surface area'], ['لا فرق بينهما', 'There is no difference']], r: 0,
        l: ['الخملات نتوءات صغيرة متقاربة تزيد مساحة السطح الداخلي، فيمتص الجسم الغذاء والماء بكفاءة أعلى.', 'Villi are tiny packed projections that increase the inner surface area, so nutrients and water are absorbed better.'] },
      { q: ['أين توجد الخملات؟', 'Where are the villi found?'],
        o: [['في المعدة', 'In the stomach'], ['على الجدار الداخلي للأمعاء الدقيقة', 'On the inner wall of the small intestine'], ['في المريء', 'In the esophagus']], r: 1,
        l: ['الخملات نتوءات صغيرة على الجدار الداخلي للأمعاء الدقيقة.', 'Villi are small projections on the inner wall of the small intestine.'] }
    ],
    heartPulse: [
      { q: ['ماذا يحدث لسرعة النبض بعد الرياضة؟', 'What happens to the pulse rate after exercise?'],
        o: [['يزيد', 'It increases'], ['يقل', 'It decreases'], ['لا يتغير', 'It does not change']], r: 0,
        l: ['بعد الرياضة ينبض القلب بسرعة أكبر.', 'After exercise the heart beats faster.'] },
      { q: ['لماذا ينبض القلب أسرع بعد الرياضة؟', 'Why does the heart beat faster after exercise?'],
        o: [['لأن الجسم يبرد', 'To cool the body down'], ['لنقل مزيد من الأكسجين والعناصر الغذائية إلى الجسم بسرعة', 'To carry more oxygen and nutrients around quickly'], ['لأن الجسم لا يحتاج دمًا', 'Because the body needs no blood']], r: 1,
        l: ['القلب يضخ الدم أسرع لنقل المزيد من الأكسجين والعناصر الغذائية عند الحاجة.', 'The heart pumps faster to deliver more oxygen and nutrients when they are needed.'] }
    ],
    kidney: [
      { q: ['أين تُرشَّح الفضلات والماء الزائد من الدم؟', 'Where are waste and extra water filtered out of the blood?'],
        o: [['في المثانة', 'In the bladder'], ['في الكليتين', 'In the kidneys'], ['في المعدة', 'In the stomach']], r: 1,
        l: ['في الكليتين تُرشَّح الفضلات والماء الزائد من الدم لتكوين البول.', 'In the kidneys, waste and extra water are filtered out of the blood to make urine.'] },
      { q: ['أين يُخزَّن البول قبل أن يخرج من الجسم؟', 'Where is urine stored before it leaves the body?'],
        o: [['في المثانة', 'In the bladder'], ['في الكلية', 'In the kidney'], ['في الأمعاء الغليظة', 'In the large intestine']], r: 0,
        l: ['البول يُخزَّن مؤقتًا في المثانة ثم يُطرد خارج الجسم.', 'Urine is stored for a while in the bladder, then leaves the body.'] }
    ],
    organMap: [
      { q: ['أين يقع القلب؟', 'Where is the heart?'],
        o: [['في البطن أسفل المعدة', 'In the abdomen below the stomach'], ['في الصدر بين الرئتين', 'In the chest between the lungs'], ['في أسفل الظهر', 'In the lower back']], r: 1,
        l: ['القلب يقع في الصدر بين الرئتين، وتحميه الأضلاع.', 'The heart sits in the chest between the lungs, protected by the ribs.'] },
      { q: ['أين توجد الكليتان؟', 'Where are the kidneys?'],
        o: [['في أسفل الظهر على جانبي العمود الفقري', 'In the lower back on both sides of the backbone'], ['في الصدر مع الرئتين', 'In the chest with the lungs'], ['أعلى البطن فوق المعدة', 'At the top of the abdomen above the stomach']], r: 0,
        l: ['كلية واحدة على كل جانب من جانبي العمود الفقري في أسفل الظهر.', 'One kidney on each side of the backbone in the lower back.'] }
    ],
    leafStarch: [
      { q: ['ماذا حدث للجزء المحجوب بورق الألومنيوم بعد إضافة اليود؟', 'What happened to the part covered with foil after adding iodine?'],
        o: [['أصبح أزرق داكن', 'It turned dark blue'], ['لم يتغير لونه', 'It did not change colour'], ['أصبح أحمر', 'It turned red']], r: 1,
        l: ['الجزء المحجوب لم يصنع نشا في غياب ضوء الشمس، فلا يتغير لونه مع اليود.', 'The covered part made no starch without sunlight, so iodine leaves it unchanged.'] },
      { q: ['ماذا يدل اللون الأزرق الداكن في الورقة؟', 'What does the dark blue colour on the leaf show?'],
        o: [['وجود النشا', 'That starch is present'], ['وجود الأكسجين', 'That oxygen is present'], ['وجود الملح', 'That salt is present']], r: 0,
        l: ['محلول اليود يتغير إلى الأزرق الداكن عند وجود النشا.', 'Iodine turns dark blue when starch is present.'] }
    ],
    dayNight: [
      { q: ['في النهار، ماذا يمتص النبات وماذا يطلق؟', 'By day, what does the plant take in and give out?'],
        o: [['يمتص الأكسجين ويطلق ثاني أكسيد الكربون', 'Takes in oxygen and gives out carbon dioxide'], ['يمتص ثاني أكسيد الكربون ويطلق الأكسجين', 'Takes in carbon dioxide and gives out oxygen'], ['يمتص النشا ويطلق الماء', 'Takes in starch and gives out water']], r: 1,
        l: ['في وجود ضوء الشمس يمتص النبات ثاني أكسيد الكربون من الهواء ويُطلق الأكسجين.', 'In sunlight the plant takes in carbon dioxide and gives out oxygen.'] },
      { q: ['في الليل ماذا يفعل النبات؟', 'What does the plant do at night?'],
        o: [['يتنفس فقط: يمتص الأكسجين ويطلق ثاني أكسيد الكربون', 'Only respires: takes in oxygen and gives out carbon dioxide'], ['يمتص ثاني أكسيد الكربون ويطلق الأكسجين', 'Takes in carbon dioxide and gives out oxygen'], ['لا يفعل شيئًا', 'Nothing']], r: 0,
        l: ['في الليل لا يوجد ضوء، فالنباتات تتنفس فقط.', 'Without light at night the plants only respire.'] }
    ],
    transpire: [
      { q: ['في أي كيس تكوّنت قطرات الماء؟', 'In which bag did water drops form?'],
        o: [['كيس النبات ذي الأوراق', 'The bag over the plant with leaves'], ['كيس النبات منزوع الأوراق', 'The bag over the plant with no leaves'], ['في الكيسين بالتساوي', 'Equally in both bags']], r: 0,
        l: ['الماء خرج من الأوراق في عملية النتح، فتكوّنت القطرات في كيس النبات ذي الأوراق.', 'Water left the leaves by transpiration, so drops formed in the bag over the leafy plant.'] },
      { q: ['ما اسم خروج الماء بخارًا من الأوراق؟', 'What is the loss of water vapour from the leaves called?'],
        o: [['التبخر من التربة', 'Evaporation from the soil'], ['النتح', 'Transpiration'], ['التكاثف', 'Condensation']], r: 1,
        l: ['النتح هو تحوّل الماء داخل النبات إلى بخار ماء وخروجه إلى الهواء من الأوراق.', 'Transpiration is water turning into vapour inside the plant and leaving through the leaves.'] }
    ],
    waterPath: [
      { q: ['أي جزء من النبات يتلوّن أولًا بالماء الملوّن؟', 'Which part of the plant colours first with the coloured water?'],
        o: [['الأوراق', 'The leaves'], ['الجذور', 'The roots'], ['الساق فقط', 'The stem only']], r: 1,
        l: ['الجذور تمتص الماء الملوّن من الدورق، فهي أول ما يتلوّن.', 'The roots take the coloured water in from the flask, so they colour first.'] },
      { q: ['ما ترتيب انتقال الماء في النبات؟', 'In what order does water move through the plant?'],
        o: [['الجذور ← السيقان ← الأوراق', 'Roots → stems → leaves'], ['الأوراق ← السيقان ← الجذور', 'Leaves → stems → roots'], ['السيقان ← الجذور ← الأوراق', 'Stems → roots → leaves']], r: 0,
        l: ['توجد مسارات في الجذور والسيقان والأوراق، وينتقل الماء بالترتيب: الجذور ← السيقان ← الأوراق.', 'There are channels in the roots, stems and leaves, and water moves roots → stems → leaves.'] }
    ],
    chain: [
      { q: ['بماذا تبدأ السلسلة الغذائية دائمًا؟', 'What does a food chain always start with?'],
        o: [['بالنباتات', 'Plants'], ['بآكلات اللحم', 'Carnivores'], ['بالبومة', 'An owl']], r: 0,
        l: ['النباتات تستخدم ضوء الشمس لإنتاج غذائها، وهي تمثّل بداية السلسلة.', 'Plants use sunlight to make their food and they start the chain.'] },
      { q: ['إلى أين يشير السهم في السلسلة الغذائية؟', 'Where does the arrow in a food chain point?'],
        o: [['إلى مكان الحيوان', 'To where the animal lives'], ['إلى الكائن الذي يأكل، أي اتجاه انتقال الطاقة', 'To the eater, the direction energy moves'], ['إلى حجم الحيوان', 'To the size of the animal']], r: 1,
        l: ['السهم يشير إلى الاتجاه الذي تنتقل فيه الطاقة.', 'The arrow points in the direction in which energy moves.'] }
    ],
    airWater: [
      { q: ['ما الذي يتصاعد من البحار والأنهار والنباتات في دورة الماء؟', 'What rises from seas, rivers and plants in the water cycle?'],
        o: [['الأكسجين', 'Oxygen'], ['بخار الماء', 'Water vapour'], ['النشا', 'Starch']], r: 1,
        l: ['الماء يتبخر من البحار والأنهار، والنباتات تطلق بخار الماء من أوراقها بالنتح.', 'Water evaporates from seas and rivers, and plants release vapour from their leaves by transpiration.'] },
      { q: ['ماذا يحدث لبخار الماء عندما يرتفع ويبرد؟', 'What happens to the vapour when it rises and cools?'],
        o: [['يتكاثف ويكوّن السحب ثم يسقط مطرًا', 'It condenses into clouds, then falls as rain'], ['يختفي تمامًا', 'It disappears completely'], ['يتحول إلى ملح', 'It turns into salt']], r: 0,
        l: ['بخار الماء يرتفع ويتكاثف فيكوّن السحب ثم يعود إلى الأرض مطرًا.', 'The vapour rises and condenses into clouds, then returns to the ground as rain.'] }
    ],
    egyptChain: [
      { q: ['في سلسلة نهر النيل، من المستهلك الأولي؟', 'In the Nile chain, which one is the primary consumer?'],
        o: [['البلطي النيلي', 'The Nile tilapia'], ['قشر البياض', 'The Nile perch'], ['تمساح النيل', 'The Nile crocodile']], r: 0,
        l: ['المستهلك الأولي يتغذى على المنتج، مثل البلطي النيلي الذي يأكل الطحالب والنباتات المائية.', 'The primary consumer eats the producer, like the Nile tilapia eating algae and water plants.'] },
      { q: ['بماذا تنتهي سلسلة الصحراء في التجربة؟', 'What ends the desert chain in the experiment?'],
        o: [['البلطي النيلي', 'The Nile tilapia'], ['الطحالب والنباتات المائية', 'Algae and water plants'], ['ثعلب الفنك والنسور المصرية', 'The fennec fox and Egyptian vultures']], r: 2,
        l: ['الشجيرات والحشائش ← الجراد واليربوع ← ثعلب الفنك والنسور المصرية.', 'Shrubs and grasses → locust and jerboa → fennec fox and Egyptian vultures.'] }
    ],
    litmus: [
      { q: ['المحلول الحمضي يحوّل ورقة عباد الشمس...', 'An acidic solution turns litmus paper...'],
        o: [['الحمراء إلى الأزرق', 'Red to blue'], ['الزرقاء إلى الأحمر', 'Blue to red'], ['لا يغيّر لونها', 'It changes neither']], r: 1,
        l: ['المحلول الحمضي يحوّل الورقة الزرقاء إلى الأحمر، ولا يغيّر الحمراء.', 'An acidic solution turns blue litmus red and leaves red litmus unchanged.'] },
      { q: ['والمحلول القلوي يحوّل ورقة عباد الشمس...', 'And an alkaline solution turns litmus paper...'],
        o: [['الحمراء إلى الأزرق', 'Red to blue'], ['الزرقاء إلى الأحمر', 'Blue to red'], ['لا يغيّر لون أي ورقة', 'It changes neither paper']], r: 0,
        l: ['المحلول القلوي يحوّل الورقة الحمراء إلى الأزرق، ولا يغيّر الزرقاء.', 'An alkaline solution turns red litmus blue and leaves blue litmus unchanged.'] }
    ],
    evaporate: [
      { q: ['بعد تبخير محلول الملح، ماذا يتبقى في طبق التبخير؟', 'After evaporating the salt solution, what is left in the dish?'],
        o: [['بلورات ملح صلبة', 'Solid salt crystals'], ['لا يتبقى شيء', 'Nothing is left'], ['غاز فقط', 'Only gas']], r: 0,
        l: ['عند تبخير الماء تتبقى المواد الصلبة الذائبة مثل الملح في قاع طبق التبخير.', 'When the water evaporates, dissolved solids such as salt are left in the dish.'] },
      { q: ['وبعد تبخير الماء الفوار، ماذا يتبقى؟', 'And after evaporating fizzy water, what is left?'],
        o: [['بلورات ملح', 'Salt crystals'], ['لا يتبقى شيء لأن الغاز يتطاير', 'Nothing, because the gas escapes'], ['ماء مرة أخرى', 'Water again']], r: 1,
        l: ['المادة الغازية الذائبة تتصاعد وتتطاير في الهواء، فلا يتبقى شيء.', 'The dissolved gas rises and escapes into the air, so nothing is left.'] }
    ],
    metalAcid: [
      { q: ['ماذا يحدث عند إضافة حمض الهيدروكلوريك المخفف إلى الألومنيوم؟', 'What happens when dilute hydrochloric acid is added to aluminium?'],
        o: [['لا يحدث شيء', 'Nothing happens'], ['تتكوّن فقاعات غازية', 'Gas bubbles form'], ['يذوب الفلز دون فقاعات', 'The metal dissolves with no bubbles']], r: 1,
        l: ['الحمض يتفاعل مع الألومنيوم والحديد وتنتج فقاعات غازية.', 'The acid reacts with aluminium and iron and gas bubbles form.'] },
      { q: ['وعند إضافة الماء إلى الفلز، ماذا يحدث؟', 'And when water is added to the metal, what happens?'],
        o: [['لا يحدث تفاعل ملحوظ', 'No visible reaction'], ['تتكوّن فقاعات قوية', 'Strong bubbles form'], ['يتغير لون الفلز', 'The metal changes colour']], r: 0,
        l: ['في الأنابيب التي أُضيف إليها الماء لا يحدث تفاعل ملحوظ.', 'In the tubes where water was added, no visible reaction happens.'] }
    ],
    metalLeft: [
      { q: ['بعد تبخير السائل الناتج عن تفاعل الألومنيوم مع الحمض، ماذا يتبقى؟', 'After evaporating the liquid from the aluminium and acid reaction, what is left?'],
        o: [['مسحوق أبيض جاف', 'A dry white powder'], ['فلز لامع', 'A shiny metal'], ['لا شيء', 'Nothing']], r: 0,
        l: ['تظهر مادة صلبة بيضاء على هيئة مسحوق جاف، وليست لامعة مثل الفلز الأصلي.', 'A white solid appears as a dry powder, not shiny like the original metal.'] },
      { q: ['وعند إضافة حمض إلى المسحوق المتبقي، ماذا يحدث؟', 'And when acid is added to the remaining powder, what happens?'],
        o: [['يذوب وتتكوّن فقاعات', 'It dissolves and bubbles form'], ['لا يذوب ولا تتكوّن فقاعات', 'It does not dissolve and no bubbles form'], ['يتحول إلى فلز لامع', 'It turns back into a shiny metal']], r: 1,
        l: ['المادة الجديدة لا تذوب ولا تتكوّن فقاعات كما حدث مع الفلز الأصلي.', 'The new substance neither dissolves nor fizzes as the original metal did.'] }
    ]
  };
  function arN(n, isAr) {
    if (!isAr) return String(n);
    return String(n).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; });
  }
  /* ترتيب الاختيارات: الإجابة الصحيحة مش دايمًا الأول - ثابت لكل سؤال */
  function mixOrder(sim, i, n, right) {
    var o = [];
    for (var k = 0; k < n; k++) o.push(k);
    if (n < 2 || typeof right !== 'number' || right < 0 || right >= n) return { o: o, r: right };
    var h = 5381;
    for (var j = 0; j < sim.length; j++) h = ((h << 5) + h + sim.charCodeAt(j)) | 0;
    var tgt = ((h >>> 0) + i) % n;
    if (tgt === right) return { o: o, r: right };
    var tmp = o[tgt]; o[tgt] = o[right]; o[right] = tmp;
    return { o: o, r: tgt };
  }
  function quizHtml(sim, isAr) {
    var qs = QZ[sim];
    if (!qs) return '';
    var st = (window.G6STATE && window.G6STATE.sim && window.G6STATE.sim[sim]) || {};
    var ok = 0, done = 0, out = '';
    qs.forEach(function (q, i) {
      var ord = mixOrder(sim, i, q.o.length, q.r), R = ord.r;
      var key = 'q' + (i + 1), pick = st[key], answered = pick != null && pick !== '', picked = answered ? +pick : -1;
      if (answered) { done++; if (picked === R) ok++; }
      out += '<div class="q6q"><p class="q6t" dir="' + (isAr ? 'rtl' : 'ltr') + '"><span class="q6n">' + arN(i + 1, isAr) + '</span><span>' + E(W(q.q[0], q.q[1], isAr)) + '</span></p><div class="q6o">';
      q.o.forEach(function (o, k) {
        var cls = 'qopt', src = ord.o[k];
        if (answered) { if (k === R) cls += ' right'; else if (k === picked) cls += ' wrong'; }
        out += '<button type="button" class="' + cls + '"' + (answered ? ' disabled' : '') +
          ' data-g6sim="' + sim + '" data-g6pick="' + key + '" data-v="' + k + '" data-g6r="' + (k === R ? 1 : 0) + '">' + E(W(q.o[src][0], q.o[src][1], isAr)) + '</button>';
      });
      out += '</div>';
      if (answered) {
        out += picked === R
          ? '<p class="q6f ok" dir="' + (isAr ? 'rtl' : 'ltr') + '">' + E(W('إجابة صحيحة. ', 'Correct. ', isAr)) + E(W(q.l[0], q.l[1], isAr)) + '</p>'
          : '<p class="q6f no" dir="' + (isAr ? 'rtl' : 'ltr') + '">' + E(W('الإجابة الصحيحة: ', 'Correct answer: ', isAr)) + E(W(q.o[q.r][0], q.o[q.r][1], isAr)) + '. ' + E(W(q.l[0], q.l[1], isAr)) + '</p>';
      }
      out += '</div>';
    });
    var sc = done === qs.length ? '<p class="q6sc">' + E(W('نتيجتك: ' + arN(ok, true) + ' من ' + arN(qs.length, true), 'Your score: ' + ok + ' of ' + qs.length, isAr)) + '</p>' : '';
    return '<div class="q6"><p class="q6h">' + E(W('سؤالان على التجربة', 'Two questions on the experiment', isAr)) + '</p>' + out + sc + '</div>';
  }
  /* صندوق تجربة جديد: عنوان + زرار كتم + مشهد + نتيجة + سؤالان */
  function box2(title, btns, svg, txt, sim, isAr) {
    return '<div class="sim"><div class="simhead"><p class="simtitle">' + E(title) + '</p>' + sndBtn(isAr) + '</div>' +
      '<div class="crow" role="group">' + btns + '</div>' +
      '<div class="stage" dir="ltr">' + svg + '</div><div class="result" role="status"><p class="win">' + E(txt) + '</p></div>' + quizHtml(sim, isAr) + '</div>';
  }
  var CSS2 = '.simhead{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}' +
    '.snd{min-height:44px;padding:0 14px;border-radius:22px;border:2px solid #19b5a5;background:#fff;color:#0f8c80;font:inherit;font-weight:800;cursor:pointer}' +
    '.snd[aria-pressed="false"]{background:#f1efef;border-color:#c8c4c4;color:#585254}' +
    '.q6{margin-top:8px;padding-top:10px;border-top:2px dashed #cfe9e6;display:grid;gap:10px}' +
    '.q6h{margin:0;font-weight:800;color:#0f8c80;font-size:16px}' +
    '.q6t{margin:0 0 8px;font-weight:700;display:flex;gap:8px;align-items:flex-start;line-height:1.55}' +
    '.q6n{flex:none;width:26px;height:26px;border-radius:50%;background:#19b5a5;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800}' +
    '.q6o{display:grid;gap:8px}' +
    '.q6f{margin:8px 0 0;padding:8px 12px;border-radius:14px;font-size:14px;font-weight:700;line-height:1.6}' +
    '.q6f.ok{background:#d9f6f1;color:#0b6b62;border:2px solid #19b5a5}' +
    '.q6f.no{background:#fdeaec;color:#a5121f;border:2px solid #ed313e}' +
    '.q6sc{margin:0;font-weight:800;color:#0f8c80}' +
    '.g6j{animation-name:g6j;animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}' +
    '@keyframes g6j{from{transform:translate(0,0)}to{transform:translate(var(--jx,0px),var(--jy,0px))}}' +
    '.g6b{animation-name:g6b;animation-timing-function:linear;animation-iteration-count:infinite;opacity:0}' +
    '@keyframes g6b{0%{transform:translate(0,0) scale(.5);opacity:0}14%{opacity:.95}86%{opacity:.8}100%{transform:translate(var(--bx,0px),var(--by,-60px)) scale(1.05);opacity:0}}' +
    '.g6l{animation-name:g6l;animation-timing-function:linear;animation-iteration-count:infinite;opacity:0}' +
    '@keyframes g6l{0%{transform:translate(0,0);opacity:0}12%{opacity:1}88%{opacity:1}100%{transform:translate(var(--lx,0px),var(--ly,0px));opacity:0}}' +
    '.g6food{animation:g6food 7.2s linear infinite;opacity:0}' +
    '@keyframes g6food{0%{transform:translate(0,0);opacity:0}6%{opacity:1}12%{transform:translate(0,22px)}24%{transform:translate(0,52px)}38%{transform:translate(-34px,92px)}52%{transform:translate(-2px,130px)}66%{transform:translate(46px,162px)}82%{transform:translate(0,192px);opacity:1}94%{opacity:0}100%{transform:translate(0,192px);opacity:0}}' +
    '.g6ray{animation:g6ray 2.8s ease-in-out infinite}@keyframes g6ray{0%,100%{opacity:.35}50%{opacity:.9}}' +
    '.g6hi{animation:g6hi 1.9s ease-in-out infinite}@keyframes g6hi{0%,100%{opacity:1}50%{opacity:.5}}' +
    '@media (prefers-reduced-motion: reduce){.sim svg *{animation:none!important}.g6die{opacity:0!important}.g6b,.g6l{opacity:.4!important}}';
  (function () {
    if (document.getElementById('g6simcss2')) return;
    var st = document.createElement('style');
    st.id = 'g6simcss2';
    st.textContent = CSS2;
    document.head.appendChild(st);
  })();

  /* زرار الصوت + نغمات التصحيح */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var m = t.closest('[data-g6snd]');
    if (m) {
      e.preventDefault();
      MUTED = !MUTED;
      try { window.localStorage.setItem('g6mute', MUTED ? '1' : '0'); } catch (x) { }
      if (!MUTED) sfx('ok');
      if (window.render2) window.render2(); else if (typeof render === 'function') render();
      return;
    }
    var q = t.closest('[data-g6pick][data-g6r]');
    if (q) { sfx(q.getAttribute('data-g6r') === '1' ? 'ok' : 'no'); return; }
    if (t.closest('[data-g6pick]')) sfx('tap');
  });

  /* ---------- 1) الشمعة داخل الوعاء ---------- */
  S.burnJar = function (st, isAr) {
    var c = st.case || 'open';
    var lid = c === 'lid', gaps = c === 'gaps';
    var lit = !lid;
    var btns = opt('burnJar', 'case', 'open', W('بدون غطاء', 'No lid', isAr), c === 'open') +
      opt('burnJar', 'case', 'lid', W('مع غطاء', 'With a lid', isAr), lid) +
      opt('burnJar', 'case', 'gaps', W('فتحتان أعلى وأسفل', 'Gaps top and bottom', isAr), gaps);
    /* الوعاء والشمعة */
    var s = '<svg viewBox="40 0 340 250" role="img"><rect x="40" width="340" height="250" fill="#f3fbfa" rx="14"/>' +
      '<rect x="100" y="198" width="220" height="14" rx="4" fill="#b98b5a"/>' +
      '<rect x="158" y="184" width="104" height="16" rx="6" fill="#c9a06a"/>' +
      '<rect x="140" y="48" width="140" height="142" fill="#cfeaf4" fill-opacity=".18"/>' +
      '<line x1="140" y1="48" x2="140" y2="190" stroke="#8fb6c9" stroke-width="3"/>' +
      '<line x1="280" y1="48" x2="280" y2="190" stroke="#8fb6c9" stroke-width="3"/>' +
      '<rect x="194" y="118" width="32" height="66" rx="4" fill="#f2e3cf" stroke="#d9c4a3" stroke-width="2"/>' +
      '<line x1="210" y1="118" x2="210" y2="108" stroke="#5a4a3a" stroke-width="2.5"/>';
    /* جزيئات الهواء جوه الوعاء بتتحرك باستمرار */
    s += mol(210, 126, 116, 120, lid ? 7 : 12, '#9ed7f5', 137, 2.6);
    if (lid) s += mol(210, 152, 96, 74, 5, '#c8b9a8', 139, 2.6);
    /* اللهب */
    if (lit) {
      s += '<g class="g6fl"><path d="M210 108 q16 -24 6 -46 q21 18 8 46 Z" fill="#ffb400" stroke="#f08a24" stroke-width="2"/></g>' +
        '<g class="g6fl" style="animation-duration:1.4s"><path d="M210 104 q9 -14 4 -26 q11 10 4 26 Z" fill="#fff0a0"/></g>' +
        '<circle class="g6ray" cx="210" cy="86" r="36" fill="#ffd34d" fill-opacity=".16"/>';
    } else {
      s += '<g class="g6die" style="animation-duration:1.5s"><path d="M210 108 q16 -24 6 -46 q21 18 8 46 Z" fill="#ffb400" stroke="#f08a24" stroke-width="2"/></g>' +
        pt(210, 106, 5, '#9aa7b0', 91, 10, -44, 3, 2.4);
    }
    /* الغطاء والفتحات */
    if (lid) {
      s += '<rect x="132" y="42" width="156" height="12" rx="3" fill="#9aa7b0"/>' +
        txt(210, 30, W('لا يدخل هواء جديد', 'No new air gets in', isAr), 12, 'middle', '#8a7a6a');
    }
    if (gaps) {
      s += '<rect x="196" y="32" width="92" height="12" rx="3" fill="#9aa7b0"/>' +
        '<path d="M232 44 v-16" stroke="#8a7a6a" stroke-width="3" stroke-dasharray="5 4" class="g6ray"/>' +
        '<rect x="140" y="180" width="30" height="10" fill="#f3fbfa"/>' +
        '<path class="g6ray" d="M152 196 l-6 10 l12 0 Z" fill="#2f8fe0"/>' +
        '<path class="g6ray" d="M232 26 l-6 -10 l12 0 Z" fill="#8a7a6a"/>' +
        flo(156, 178, 3, '#2f8fe0', 41, 44, -124, 3.4, 3.2) +
        pt(224, 40, 3, '#8a7a6a', 43, 10, -30, 2.6, 2.6) +
        txt(136, 172, W('هواء يدخل', 'Air in', isAr), 11, 'end', '#2f8fe0') +
        txt(300, 24, W('هواء خارج', 'Air out', isAr), 11, 'start', '#8a7a6a');
    }
    if (c === 'open') {
      s += flo(104, 176, 3, '#2f8fe0', 11, 52, -110, 3.6, 3.4) +
        flo(316, 176, 3, '#2f8fe0', 12, -52, -110, 3.6, 3.4) +
        txt(78, 62, W('هواء يدخل', 'Air in', isAr), 11, 'middle', '#2f8fe0') +
        txt(344, 62, W('هواء يدخل', 'Air in', isAr), 11, 'middle', '#2f8fe0');
    }
    s += txt(210, 236, W(lit ? 'اللهب مستمر' : 'انطفأ اللهب', lit ? 'The flame keeps burning' : 'The flame is out', isAr), 15) + '</svg>';
    var t = { open: W('الهواء يتجدد باستمرار من المحيط، لذلك تستمر الشمعة في الاحتراق.', 'Fresh air keeps coming in from around, so the candle keeps burning.', isAr),
      lid: W('لا يدخل هواء جديد، فيُستهلك الهواء الموجود داخل الوعاء، وبمجرد نفاده ينطفئ اللهب.', 'No new air gets in, so the air inside is used up and the flame goes out.', isAr),
      gaps: W('الهواء يدخل من الفتحة السفلية ويخرج من العلوية، فيتجدد الهواء ويستمر الاحتراق.', 'Air enters at the bottom gap and leaves at the top, so the flame keeps burning.', isAr) }[c];
    return box2(W('جرّب: الشمعة داخل الوعاء الزجاجي', 'Try it: the candle inside the glass jar', isAr), btns, s, t, 'burnJar', isAr);
  };

  /* ---------- 2) الاحتراق في ثلاثة غازات ---------- */
  S.gasJar = function (st, isAr) {
    var g = st.gas || 'oxygen';
    var lit = g === 'oxygen';
    var btns = opt('gasJar', 'gas', 'oxygen', W('أكسجين', 'Oxygen', isAr), g === 'oxygen') +
      opt('gasJar', 'gas', 'nitrogen', W('نيتروجين', 'Nitrogen', isAr), g === 'nitrogen') +
      opt('gasJar', 'gas', 'co2', W('ثاني أكسيد الكربون', 'Carbon dioxide', isAr), g === 'co2');
    var tint = g === 'oxygen' ? '#bfe3ff' : g === 'nitrogen' ? '#d3d9df' : '#e3cdbd';
    var s = '<svg viewBox="40 0 340 240" role="img"><rect x="40" width="340" height="240" fill="#f3fbfa" rx="14"/>' +
      '<rect x="140" y="40" width="140" height="160" fill="#dff1f6" fill-opacity=".28" stroke="#8fb6c9" stroke-width="3"/>' +
      '<rect x="186" y="168" width="48" height="16" rx="5" fill="#c9a06a"/>' +
      '<line x1="210" y1="168" x2="210" y2="112" stroke="#8a6a3a" stroke-width="4"/>';
    /* جزيئات الغاز بتتحرك باستمرار جوه الوعاء */
    s += mol(210, 104, 126, 118, 15, tint, 61, 3);
    if (lit) {
      s += '<g class="g6fl"><path d="M210 112 q15 -24 6 -44 q20 18 8 44 Z" fill="#ffb400" stroke="#f08a24" stroke-width="2"/></g>' +
        '<circle class="g6ray" cx="210" cy="82" r="34" fill="#ffd34d" fill-opacity=".22"/>' +
        pt(210, 78, 4, '#ffd34d', 63, 10, -34, 1.6, 2.2);
    } else {
      s += '<g class="g6die" style="animation-duration:1.5s"><path d="M210 112 q15 -24 6 -44 q20 18 8 44 Z" fill="#ffb400" stroke="#f08a24" stroke-width="2"/></g>' +
        pt(210, 106, 5, '#9aa7b0', 65, 9, -46, 3, 2.4);
    }
    s += '<rect x="136" y="34" width="148" height="10" rx="3" fill="#9aa7b0"/>' +
      txt(210, 216, W(lit ? 'اشتعال قوي وضوء ساطع' : 'انطفأ اللهب', lit ? 'Burns brightly' : 'The flame is out', isAr), 15) +
      txt(210, 232, W(g === 'oxygen' ? 'أكسجين' : g === 'nitrogen' ? 'نيتروجين' : 'ثاني أكسيد الكربون', g === 'oxygen' ? 'Oxygen' : g === 'nitrogen' ? 'Nitrogen' : 'Carbon dioxide', isAr), 11, 'middle', '#585254') + '</svg>';
    var t = {
      oxygen: W('الأكسجين يساعد على الاحتراق، فيشتعل عود البخور بقوة وضوء ساطع.', 'Oxygen helps burning, so the stick burns brightly.', isAr),
      nitrogen: W('النيتروجين لا يساعد على الاحتراق، فينطفئ اللهب.', 'Nitrogen does not help burning, so the flame goes out.', isAr),
      co2: W('ثاني أكسيد الكربون لا يساعد على الاحتراق، فينطفئ اللهب.', 'Carbon dioxide does not help burning, so the flame goes out.', isAr)
    }[g];
    return box2(W('جرّب: عود بخور مشتعل في ثلاثة غازات', 'Try it: a burning incense stick in three gases', isAr), btns, s, t, 'gasJar', isAr);
  };

  /* ---------- 3) ماء الجير ---------- */
  S.limeJar = function (st, isAr) {
    var burned = st.burned === 'yes';
    var btns = opt('limeJar', 'burned', 'no', W('وعاء بدون شمعة', 'Jar without a candle', isAr), !burned) +
      opt('limeJar', 'burned', 'yes', W('وعاء احترقت فيه شمعة', 'Jar where a candle burned', isAr), burned);
    var liq = burned ? '#f4f4ef' : '#dff0f7';
    var s = '<svg viewBox="40 0 340 240" role="img"><rect x="40" width="340" height="240" fill="#f3fbfa" rx="14"/>' +
      '<rect x="128" y="48" width="164" height="156" rx="14" fill="#cfeaf4" fill-opacity=".18" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path d="M132 116 h156 v74 a14 14 0 0 1 -14 14 h-128 a14 14 0 0 1 -14 -14 Z" fill="' + liq + '"/>' +
      '<line x1="132" y1="116" x2="288" y2="116" stroke="#8fb6c9" stroke-width="2"/>';
    if (burned) {
      /* عكارة بتلف باستمرار + جزيئات ثاني أكسيد الكربون بتزيد */
      s += '<g class="g6sw" style="animation-duration:5s"><circle cx="168" cy="150" r="7" fill="#fff"/><circle cx="206" cy="168" r="6" fill="#fff"/><circle cx="246" cy="146" r="7" fill="#fff"/><circle cx="266" cy="172" r="5" fill="#fff"/><circle cx="188" cy="132" r="5" fill="#fff"/><circle cx="228" cy="186" r="5" fill="#fff"/></g>' +
        pt(210, 170, 4, '#e7e2d8', 71, 60, -46, 4, 4) +
        mol(210, 120, 140, 70, 7, '#c8b9a8', 73, 2.4) +
        pt(210, 100, 3, '#9aa7b0', 75, 10, -34, 3, 2.2);
    } else {
      s += pt(210, 190, 4, '#bfe3f5', 77, 60, -64, 3.2, 3) +
        pt(240, 186, 3, '#bfe3f5', 79, 40, -56, 3.6, 2.6);
    }
    s += txt(210, 228, W(burned ? 'ماء الجير تعكّر وأصبح أبيض' : 'ماء الجير رائق', burned ? 'Limewater turned milky' : 'Limewater stays clear', isAr), 14) + '</svg>';
    var t = burned
      ? W('بعد احتراق الشمعة زاد ثاني أكسيد الكربون، فتعكّر ماء الجير وتحوّل إلى اللون الأبيض.', 'After the candle burned, carbon dioxide increased, so the limewater turned milky white.', isAr)
      : W('الهواء لم يتغير، فبقي ماء الجير رائقًا وعديم اللون.', 'The air did not change, so the limewater stayed clear and colourless.', isAr);
    return box2(W('جرّب: ماء الجير يكشف ثاني أكسيد الكربون', 'Try it: limewater detects carbon dioxide', isAr), btns, s, t, 'limeJar', isAr);
  };

  /* ---------- 4) هواء الزفير ---------- */
  S.breathBag = function (st, isAr) {
    var ex = (st.bag || 'exhale') === 'exhale';
    var btns = opt('breathBag', 'bag', 'room', W('كيس هواء الغرفة', 'Bag of room air', isAr), !ex) +
      opt('breathBag', 'bag', 'exhale', W('الكيس الذي نفخت فيه', 'Bag you breathed into', isAr), ex);
    var s = '<svg viewBox="40 0 340 230" role="img"><rect x="40" width="340" height="230" fill="#f3fbfa" rx="14"/>' +
      '<path class="g6sw" d="M140 46 q56 -16 92 6 q34 22 20 66 q-14 46 -60 48 q-54 2 -66 -44 q-10 -40 14 -76 Z" fill="#cfeaf4" fill-opacity=".22" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path d="M182 42 q10 -12 20 0" stroke="#8fb6c9" stroke-width="3" fill="none"/>' +
      '<path d="M152 118 q60 -10 96 8 q-4 34 -48 38 q-44 4 -52 -30 Z" fill="' + (ex ? '#f4f4ef' : '#dff0f7') + '"/>';
    if (ex) {
      s += '<g class="g6sw" style="animation-duration:4.4s"><circle cx="172" cy="136" r="7" fill="#fff"/><circle cx="206" cy="146" r="6" fill="#fff"/><circle cx="236" cy="132" r="6" fill="#fff"/><circle cx="196" cy="122" r="5" fill="#fff"/></g>' +
        pt(200, 158, 3, '#ffffff', 81, 26, -30, 4.2, 3) +
        mol(196, 132, 84, 40, 5, '#c8b9a8', 83, 2.2);
    } else {
      s += pt(196, 156, 3, '#bfe3f5', 85, 40, -34, 4, 3);
    }
    /* ماء الجير بيتقطر في الكيس باستمرار */
    s += '<path d="M300 62 v34" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path d="M292 96 h16 l-8 14 Z" fill="#8fb6c9"/>' +
      pt(300, 112, 2, '#8fd8ff', 87, 4, 26, 2.4, 2.6) +
      txt(300, 148, W('ماء جير', 'Limewater', isAr), 12, 'middle') + txt(300, 166, W(ex ? 'تعكّر' : 'رائق', ex ? 'Milky' : 'Clear', isAr), 12, 'middle', ex ? '#8a7a6a' : '#2f8fe0') + '</svg>';
    var t = ex
      ? W('ماء الجير تعكّر: هواء الزفير يحتوي على ثاني أكسيد الكربون أكثر، وأكسجين أقل من هواء الشهيق.', 'The limewater turned milky: breathed-out air has more carbon dioxide and less oxygen than room air.', isAr)
      : W('ماء الجير بقي رائقًا: هواء الغرفة يحتوي على ثاني أكسيد الكربون أقل.', 'The limewater stayed clear: room air has less carbon dioxide.', isAr);
    return box2(W('جرّب: ماء الجير وهواء الزفير', 'Try it: limewater and breathed-out air', isAr), btns, s, t, 'breathBag', isAr);
  };

  /* ---------- 5) مسار الهواء وتبادل الغازات ---------- */
  S.lungFlow = function (st, isAr) {
    var step = st.step || 'in';
    var btns = opt('lungFlow', 'step', 'in', W('شهيق', 'Breathe in', isAr), step === 'in') +
      opt('lungFlow', 'step', 'exchange', W('تبادل الغازات', 'Gas exchange', isAr), step === 'exchange') +
      opt('lungFlow', 'step', 'out', W('زفير', 'Breathe out', isAr), step === 'out');
    var s = '<svg viewBox="0 0 460 250" role="img"><rect width="460" height="250" fill="#f3fbfa" rx="14"/>' +
      '<circle cx="62" cy="96" r="30" fill="#dff1f6" stroke="#8fb6c9" stroke-width="3"/>' + txt(62, 100, W('أنف وفم', 'Nose/mouth', isAr), 10) +
      '<path d="M92 104 L196 138" stroke="#8fb6c9" stroke-width="16" stroke-linecap="round" fill="none"/>' + txt(146, 122, W('قصبة هوائية', 'Trachea', isAr), 9, 'middle', '#3b5a63') +
      '<g class="g6fl" style="animation-duration:' + (step === 'out' ? '2.6s' : '3.2s') + '">' +
      '<ellipse cx="240" cy="160" rx="42" ry="52" fill="#f6d7d2" stroke="#c98f86" stroke-width="3"/>' +
      '<ellipse cx="344" cy="160" rx="42" ry="52" fill="#f6d7d2" stroke="#c98f86" stroke-width="3"/></g>' +
      txt(292, 236, W('الرئتان', 'Lungs', isAr), 13) +
      '<circle cx="240" cy="158" r="8" fill="#fff" stroke="#c98f86" stroke-width="2"/>' +
      '<path d="M386 158 q26 2 34 14" stroke="#e8554e" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      txt(410, 196, W('الدم', 'Blood', isAr), 11, 'middle', '#e8554e');
    if (step === 'in') {
      s += flo(96, 104, 4, '#2f8fe0', 91, 100, 34, 2.2, 3.4) +
        txt(214, 40, W('الهواء داخل ←', 'Air in →', isAr), 14, 'middle', '#2f8fe0');
    } else if (step === 'out') {
      s += flo(240, 158, 4, '#8a7a6a', 93, -140, -50, 2.2, 3.4) +
        txt(214, 40, W('← هواء الزفير خارج', '← Breathed-out air leaves', isAr), 14, 'middle', '#8a7a6a');
    } else {
      s += flo(248, 158, 3, '#e8554e', 95, 76, 8, 1.8, 3.4) +
        flo(336, 168, 3, '#2f8fe0', 97, -76, -10, 1.8, 3.2) +
        txt(230, 40, W('أكسجين ← الدم، وثاني أكسيد الكربون ← الرئة', 'Oxygen → blood, carbon dioxide → lung', isAr), 12);
    }
    /* الدم بيتحرك في الوعاء باستمرار */
    s += flo(392, 158, 3, '#e8554e', 99, 30, 10, 1.6, 3) + '</svg>';
    var t = {
      'in': W('الهواء يدخل من الأنف والفم، ويمر بالقصبة الهوائية إلى الرئتين.', 'Air goes in through the nose and mouth, then down the trachea to the lungs.', isAr),
      exchange: W('الأكسجين ينتقل من الحويصلات الهوائية إلى الدم، وثاني أكسيد الكربون من الدم إلى الحويصلات.', 'Oxygen moves from the alveoli into the blood, and carbon dioxide from the blood into the alveoli.', isAr),
      out: W('الهواء المحمّل بثاني أكسيد الكربون يخرج من الرئتين عبر القصبة الهوائية إلى الأنف والفم.', 'Air carrying carbon dioxide leaves the lungs through the trachea to the nose and mouth.', isAr)
    }[step];
    return box2(W('جرّب: مسار الهواء وتبادل الغازات', 'Try it: the path of air and gas exchange', isAr), btns, s, t, 'lungFlow', isAr);
  };

  /* ---------- 6) رحلة الطعام ---------- */
  S.foodPath = function (st, isAr) {
    var i = Math.max(0, Math.min(6, st.i == null ? 0 : +st.i));
    var names = isAr ? ['الفم', 'البلعوم', 'المريء', 'المعدة', 'الأمعاء الدقيقة', 'الأمعاء الغليظة', 'فتحة الشرج']
      : ['Mouth', 'Pharynx', 'Esophagus', 'Stomach', 'Small intestine', 'Large intestine', 'Anus'];
    var notes = isAr
      ? ['يُفتَّت الطعام بالمضغ ويُبلع.', 'يمر الطعام من الفم إلى البلعوم.', 'ينقل المريء الطعام إلى المعدة.', 'تُنتَج في المعدة عصارة هاضمة.', 'تُهضم بقية الطعام ويُمتص معظم الغذاء والماء.', 'يُمتص مزيد من الماء وتتكوّن الفضلات.', 'يخرج الطعام غير المهضوم برازًا.']
      : ['Food is chewed and swallowed.', 'Food passes from the mouth into the pharynx.', 'The esophagus carries food to the stomach.', 'A digestive juice is made in the stomach.', 'The rest of the food is digested and most nutrients and water are absorbed.', 'More water is absorbed and waste forms.', 'Undigested food leaves the body as feces.'];
    var pos = [[210, 30], [210, 50], [210, 80], [176, 120], [208, 158], [256, 190], [210, 222]];
    var btns = names.map(function (n, k) { return opt('foodPath', 'i', k, (k + 1), k === i); }).join('');
    var s = '<svg viewBox="40 0 340 250" role="img"><rect x="40" width="340" height="250" fill="#f3fbfa" rx="14"/>' +
      '<ellipse cx="210" cy="28" rx="32" ry="15" fill="#f6d7d2" stroke="#c98f86" stroke-width="2"/>' +
      '<rect x="198" y="40" width="24" height="18" rx="6" fill="#f6d7d2" stroke="#c98f86" stroke-width="2"/>' +
      '<path d="M210 58 L210 100" stroke="#f6d7d2" stroke-width="16" stroke-linecap="round"/>' +
      '<g class="g6fl" style="animation-duration:2.8s"><path d="M210 96 q-42 8 -40 38 q2 28 40 30 q36 2 34 -24 q-2 -22 -34 -20" fill="#f3c7a8" stroke="#c98f86" stroke-width="2"/></g>' +
      '<path d="M210 164 q44 4 38 28 q-6 24 -42 26 q-36 2 -38 -22" stroke="#f6b7a8" stroke-width="15" fill="none" stroke-linecap="round" class="g6fl" style="animation-duration:2.2s"/>' +
      '<path d="M244 164 q34 14 28 46 q-6 30 -44 38" stroke="#e0a89a" stroke-width="13" fill="none" stroke-linecap="round"/>' +
      '<path d="M210 200 L210 232" stroke="#f6b7a8" stroke-width="11" stroke-linecap="round"/>';
    pos.forEach(function (p, k) {
      if (k === i) s += '<g class="g6hi"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#ffc83d" stroke="#f08a24" stroke-width="2"/></g><circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#8a5a2b"/>';
      else s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#c8d6da"/>';
    });
    /* لقمة الطعام بتتحرك في القناة الهضمية باستمرار */
    s += '<circle class="g6food" cx="210" cy="28" r="6" fill="#8a5a2b"/>';
    s += txt(322, 118, names[i], 13) + txt(322, 138, W('المرحلة ' + (i + 1) + ' من ٧', 'Step ' + (i + 1) + ' of 7', isAr), 11, 'middle', '#585254') + '</svg>';
    return box2(W('جرّب: رحلة الطعام في القناة الهضمية', 'Try it: the journey of food', isAr), btns, s, notes[i], 'foodPath', isAr);
  };
  /* ---------- 7) اللعاب والنشا ---------- */
  S.salivaTest = function (st, isAr) {
    var sal = (st.tube || 'water') === 'saliva';
    var btns = opt('salivaTest', 'tube', 'water', W('نشا + ماء', 'Starch + water', isAr), !sal) +
      opt('salivaTest', 'tube', 'saliva', W('نشا + لعاب', 'Starch + saliva', isAr), sal);
    var s = '<svg viewBox="40 0 340 230" role="img"><rect x="40" width="340" height="230" fill="#f3fbfa" rx="14"/>' +
      '<rect x="60" y="150" width="300" height="60" rx="12" fill="#e8f4f8" stroke="#8fb6c9" stroke-width="2"/>' +
      txt(210, 200, W('ماء دافئ نحو ٤٠ درجة مئوية', 'Warm water, about 40°C', isAr), 12) +
      '<rect x="150" y="40" width="46" height="120" rx="16" fill="#2f3b6b" stroke="#8fb6c9" stroke-width="3"/>' +
      '<rect x="226" y="40" width="46" height="120" rx="16" fill="#f7f4d8" stroke="#8fb6c9" stroke-width="3"/>' +
      txt(173, 176, W('ماء', 'Water', isAr), 12) + txt(249, 176, W('لعاب', 'Saliva', isAr), 12);
    /* اليود بيتقطر باستمرار في الأنبوبة المختارة */
    s += '<path d="M' + (sal ? 249 : 173) + ' 18 v14" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path d="M' + (sal ? 241 : 165) + ' 32 h16 l-8 14 Z" fill="#8fb6c9"/>' +
      pt(sal ? 249 : 173, 50, 3, '#5a3b1e', 101, 4, 80, 2.2, 3.2);
    if (sal) {
      /* جزيئات اللعاب بتتحرك وبتكسّر النشا */
      s += mol(249, 100, 30, 90, 7, '#e8a33a', 103, 2.4);
    } else {
      s += '<g class="g6sw" style="animation-duration:4s"><rect x="150" y="86" width="46" height="74" rx="16" fill="#22306b" fill-opacity=".85"/></g>' +
        mol(173, 110, 26, 70, 5, '#9aa7b0', 105, 2.2);
    }
    s += '</svg>';
    var t = sal
      ? W('لا يتحول اللون إلى الأزرق الداكن، لأن اللعاب كسّر النشا.', 'The colour does not turn dark blue, because the saliva broke the starch down.', isAr)
      : W('يتحول اللون إلى الأزرق الداكن، لأن النشا ما زال موجودًا.', 'The colour turns dark blue, because the starch is still there.', isAr);
    return box2(W('جرّب: هل يغيّر اللعاب النشا؟', 'Try it: does saliva change starch?', isAr), btns, s, t, 'salivaTest', isAr);
  };

  /* ---------- 8) الخملات ---------- */
  S.villi = function (st, isAr) {
    var v = (st.mode || 'villi') === 'villi';
    var btns = opt('villi', 'mode', 'flat', W('سطح ملساء', 'Smooth surface', isAr), !v) +
      opt('villi', 'mode', 'villi', W('سطح به خملات', 'Surface with villi', isAr), v);
    var s = '<svg viewBox="40 0 340 220" role="img"><rect x="40" width="340" height="220" fill="#f3fbfa" rx="14"/>';
    if (v) {
      for (var k = 0; k < 11; k++) s += '<path class="g6fl" style="animation-duration:' + (2.2 + (k % 3) * .35).toFixed(2) + 's;animation-delay:-' + (k * .12).toFixed(2) + 's" d="M' + (46 + k * 30) + ' 150 q7 -48 0 -48 q11 0 11 48 Z" fill="#ffd98a" stroke="#f08a24" stroke-width="1.6"/>';
    } else {
      s += '<rect x="46" y="112" width="330" height="38" fill="#ffd98a" stroke="#f08a24" stroke-width="2"/>';
    }
    s += '<rect x="46" y="150" width="330" height="16" fill="#f3b7a8"/>';
    /* الغذاء بيدخل جوه الخملات باستمرار */
    var n = v ? 9 : 3;
    for (var d = 0; d < n; d++) {
      s += pt(60 + d * (v ? 36 : 100), 150, 1, '#2f8fe0', 111 + d, 6, v ? -30 : -12, v ? 2.4 : 3.6, 3.4);
    }
    s += txt(210, 196, W(v ? 'مساحة أكبر ← امتصاص أكثر' : 'مساحة أقل ← امتصاص أقل', v ? 'Bigger area → more absorption' : 'Smaller area → less absorption', isAr), 13) + '</svg>';
    var t = v
      ? W('الخملات نتوءات صغيرة متقاربة تزيد مساحة السطح الداخلي، فيمتص الجسم الغذاء والماء بكفاءة أعلى.', 'Villi are tiny, tightly packed projections that increase the inner surface area, so nutrients and water are absorbed better.', isAr)
      : W('السطح الملساء مساحتها أصغر، فالامتصاص أقل كفاءة. مثل منشفة بحلقات كثيرة تمتص أكثر من قطعة قماش ملساء.', 'A smooth surface has a smaller area, so absorption is weaker. A towel with many loops absorbs more than a smooth cloth.', isAr);
    return box2(W('جرّب: الخملات ومساحة الامتصاص', 'Try it: villi and absorption area', isAr), btns, s, t, 'villi', isAr);
  };

  /* ---------- 9) النبض ---------- */
  S.heartPulse = function (st, isAr) {
    var ex = st.ex === 'yes';
    var btns = opt('heartPulse', 'ex', 'no', W('في الراحة', 'At rest', isAr), !ex) +
      opt('heartPulse', 'ex', 'yes', W('بعد الرياضة', 'After exercise', isAr), ex);
    var dur = ex ? .45 : .95;
    var s = '<svg viewBox="40 0 340 210" role="img"><rect x="40" width="340" height="210" fill="#f3fbfa" rx="14"/>' +
      '<g class="g6bt" style="animation-duration:' + dur + 's">' +
      '<path d="M120 96 q-26 -30 0 -44 q22 -12 30 12 q8 -24 30 -12 q26 14 0 44 q-15 18 -30 34 q-15 -16 -30 -34 Z" fill="#e8554e"/></g>' +
      '<polyline class="g6dash" points="60,150 140,150 158,124 176,178 194,150 320,150 338,132 352,150 372,150" fill="none" stroke="#2f8fe0" stroke-width="4" style="animation-duration:' + (ex ? .5 : 1) + 's"/>';
    /* كرات الدم بتجري في الوعاء باستمرار */
    s += flo(70, 150, 4, '#e8554e', 121, 300, 0, ex ? 1.6 : 2.6, 3.2);
    s += txt(210, 196, W(ex ? 'نبض سريع' : 'نبض أبطأ', ex ? 'Faster pulse' : 'Slower pulse', isAr), 15) + '</svg>';
    var t = ex
      ? W('بعد الرياضة ينبض القلب أسرع، لنقل مزيد من الأكسجين والعناصر الغذائية إلى الجسم بسرعة.', 'After exercise the heart beats faster, to carry more oxygen and nutrients around the body quickly.', isAr)
      : W('في الراحة ينبض القلب بسرعة أقل، لأن حاجة الجسم أقل.', 'At rest the heart beats more slowly, because the body needs less.', isAr);
    return box2(W('جرّب: النبض قبل الرياضة وبعدها', 'Try it: pulse before and after exercise', isAr), btns, s, t, 'heartPulse', isAr);
  };

  /* ---------- 10) الكليتان ---------- */
  S.kidney = function (st, isAr) {
    var step = st.step || 'filter';
    var btns = opt('kidney', 'step', 'filter', W('الترشيح', 'Filtering', isAr), step === 'filter') +
      opt('kidney', 'step', 'store', W('التخزين في المثانة', 'Stored in the bladder', isAr), step === 'store') +
      opt('kidney', 'step', 'out', W('الخروج من الجسم', 'Leaving the body', isAr), step === 'out');
    var s = '<svg viewBox="40 0 340 240" role="img"><rect x="40" width="340" height="240" fill="#f3fbfa" rx="14"/>' +
      '<path class="g6fl" style="animation-duration:3.4s" d="M150 40 q30 24 16 68 q-14 44 12 64 q-46 8 -58 -38 q-14 -48 4 -94 Z" fill="#d7b3a5" stroke="#a8806f" stroke-width="2"/>' +
      '<path class="g6fl" style="animation-duration:3.4s;animation-delay:-1.7s" d="M270 40 q-30 24 -16 68 q14 44 -12 64 q46 8 58 -38 q14 -48 -4 -94 Z" fill="#d7b3a5" stroke="#a8806f" stroke-width="2"/>' +
      txt(210, 26, W('الكليتان', 'Kidneys', isAr), 13) +
      '<path d="M172 116 q-6 34 22 48" stroke="#8fb6c9" stroke-width="6" fill="none"/>' +
      '<path d="M248 116 q6 34 -22 48" stroke="#8fb6c9" stroke-width="6" fill="none"/>' +
      '<ellipse class="g6fl" style="animation-duration:' + (step === 'store' ? '1.8s' : '3s') + '" cx="210" cy="184" rx="40" ry="26" fill="#e8f4f8" stroke="#8fb6c9" stroke-width="3"/>' +
      txt(210, 228, W('المثانة', 'Bladder', isAr), 12);
    /* الدم داخل الكليتين: حركة مستمرة */
    s += mol(150, 80, 34, 70, 4, '#e8554e', 131, 2.6) + mol(270, 80, 34, 70, 4, '#e8554e', 133, 2.6);
    if (step === 'filter') {
      s += pt(176, 150, 3, '#e6c34a', 135, 20, 26, 2, 3.2) + pt(244, 150, 3, '#e6c34a', 137, 20, 26, 2, 3.2);
    } else if (step === 'store') {
      s += '<g class="g6in"><path d="M176 196 a34 22 0 0 0 68 0 Z" fill="#f2e08a"/></g>' +
        pt(210, 158, 3, '#e6c34a', 139, 8, 24, 1.8, 3);
    } else {
      s += '<g class="g6in"><path d="M196 206 h28 l-6 14 h-16 Z" fill="#f2e08a"/></g>' +
        pt(210, 204, 3, '#e6c34a', 141, 6, 26, 1.6, 3.2) +
        txt(300, 226, W('خارج الجسم', 'Out of the body', isAr), 11);
    }
    s += '</svg>';
    var t = {
      filter: W('يدخل الدم إلى الكليتين، فتُرشَّح الفضلات والماء الزائد لتكوين البول.', 'Blood enters the kidneys, where waste and extra water are filtered out as urine.', isAr),
      store: W('ينتقل البول عبر أنبوبين إلى المثانة، ويُخزَّن فيها مؤقتًا.', 'Urine travels down two tubes and is stored in the bladder for a while.', isAr),
      out: W('يُطرَد البول خارج الجسم، فيبقى داخل الجسم نظيفًا.', 'Urine leaves the body, so the inside stays clean.', isAr)
    }[step];
    return box2(W('جرّب: كيف يتخلص الجسم من الفضلات؟', 'Try it: how the body gets rid of waste', isAr), btns, s, t, 'kidney', isAr);
  };

  /* ---------- 11) مواقع الأعضاء ---------- */
  S.organMap = function (st, isAr) {
    var part = st.part || 'chest';
    var btns = opt('organMap', 'part', 'chest', W('الصدر', 'Chest', isAr), part === 'chest') +
      opt('organMap', 'part', 'abdomen', W('البطن', 'Abdomen', isAr), part === 'abdomen') +
      opt('organMap', 'part', 'back', W('أسفل الظهر', 'Lower back', isAr), part === 'back');
    var hi = '#ffe9b8';
    var band = function (y, h, on) { return '<rect x="142" y="' + y + '" width="136" height="' + h + '" rx="12" fill="' + (on ? hi : '#f7f7f5') + '" stroke="#8fb6c9" stroke-width="2"' + (on ? ' class="g6hi"' : '') + '/>'; };
    var s = '<svg viewBox="40 0 340 250" role="img"><rect x="40" width="340" height="250" fill="#f3fbfa" rx="14"/>' +
      '<path d="M150 22 q60 -14 120 0 q16 4 16 22 l-4 190 q-72 14 -144 0 l-4 -190 q0 -18 16 -22 Z" fill="#fff" stroke="#d8d4d4" stroke-width="2"/>' +
      band(26, 72, part === 'chest') + band(102, 62, part === 'abdomen') + band(168, 56, part === 'back') +
      /* الرئتان بتتنفسوا والقلب بينبض */
      '<g class="g6fl" style="animation-duration:3.6s"><ellipse cx="186" cy="58" rx="19" ry="24" fill="#f6d7d2"/><ellipse cx="234" cy="58" rx="19" ry="24" fill="#f6d7d2"/></g>' +
      '<g class="g6bt" style="animation-duration:1s"><circle cx="210" cy="62" r="11" fill="#e8554e"/></g>' +
      '<g class="g6fl" style="animation-duration:3s"><ellipse cx="210" cy="120" rx="24" ry="13" fill="#f3c7a8"/></g>' +
      '<path d="M176 142 q34 18 68 0 q-10 15 -34 15 q-24 0 -34 -15 Z" fill="#f6b7a8" class="g6fl" style="animation-duration:2.4s"/>' +
      '<g class="g6bob" style="animation-duration:3.4s"><ellipse cx="182" cy="196" rx="13" ry="17" fill="#d7b3a5"/><ellipse cx="238" cy="196" rx="13" ry="17" fill="#d7b3a5"/></g>' +
      txt(316, 64, W('الرئتان والقلب', 'Lungs & heart', isAr), 11, 'middle', part === 'chest' ? '#0f8c80' : '#585254') +
      txt(316, 134, W('المعدة والأمعاء', 'Stomach & gut', isAr), 11, 'middle', part === 'abdomen' ? '#0f8c80' : '#585254') +
      txt(316, 198, W('الكليتان', 'Kidneys', isAr), 11, 'middle', part === 'back' ? '#0f8c80' : '#585254') +
      txt(66, 64, W('أمام', 'Front', isAr), 11, 'middle', '#8a8486') + '</svg>';
    var t = {
      chest: W('في الصدر توجد الرئتان، ويقع القلب بينهما، وتحميها الأضلاع.', 'The lungs are in the chest, the heart sits between them, and the ribs protect them.', isAr),
      abdomen: W('المعدة في الجزء العلوي من البطن، والأمعاء الدقيقة أسفلها، وتحيط بها الأمعاء الغليظة.', 'The stomach is at the top of the abdomen, the small intestine below it, and the large intestine surrounds it.', isAr),
      back: W('في أسفل الظهر من الجهة الخلفية توجد كلية واحدة على كل جانب من جانبي العمود الفقري.', 'In the lower back there is one kidney on each side of the backbone.', isAr)
    }[part];
    return box2(W('جرّب: أين توجد الأعضاء؟', 'Try it: where the organs are', isAr), btns, s, t, 'organMap', isAr);
  };

  /* ---------- 12) ضوء الشمس والنشا ---------- */
  S.leafStarch = function (st, isAr) {
    var cov = st.cov === 'yes';
    var btns = opt('leafStarch', 'cov', 'no', W('ورقة تعرضت للشمس', 'Leaf in sunlight', isAr), !cov) +
      opt('leafStarch', 'cov', 'yes', W('جزء محجوب بورق الألومنيوم', 'Part covered with foil', isAr), cov);
    var s = '<svg viewBox="40 0 340 230" role="img"><rect x="40" width="340" height="230" fill="#f3fbfa" rx="14"/>';
    /* أشعة الشمس بلمعان مستمر + ثاني أكسيد الكربون بيدخل الورقة */
    s += '<circle cx="96" cy="34" r="18" fill="#ffc83d"/><circle class="g6ray" cx="96" cy="34" r="26" fill="#ffd34d" fill-opacity=".35"/>' +
      '<g class="g6ray">' +
      '<path d="M118 46 l22 16" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M112 60 l18 26" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M126 36 l26 6" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/></g>' +
      '<path class="g6sw" d="M110 152 Q205 56 322 118 Q248 206 110 152 Z" fill="' + (cov ? '#cfe0c6' : '#bfe3a8') + '" stroke="#2d7a3d" stroke-width="3"/>' +
      '<path d="M110 152 Q220 128 322 118" stroke="#2d7a3d" stroke-width="2" fill="none"/>' +
      flo(96, 44, 2, '#8a7a6a', 151, 60, 60, 3.6, 3);
    if (cov) {
      s += '<path d="M252 94 Q304 86 318 116 Q272 150 246 132 Z" fill="#b9bcc0" stroke="#8a8f96" stroke-width="2"/>' +
        txt(286, 116, W('محجوب', 'Covered', isAr), 10);
    } else {
      s += '<g class="g6in"><path d="M124 150 Q208 78 314 118 Q246 196 124 150 Z" fill="#17306b" fill-opacity=".92"/></g>';
    }
    /* قطرات اليود */
    s += '<path d="M210 14 v14" stroke="#8fb6c9" stroke-width="3"/><path d="M202 28 h16 l-8 12 Z" fill="#8fb6c9"/>' +
      pt(210, 44, 2, '#5a3b1e', 153, 4, 66, 2.2, 3) +
      txt(210, 214, W(cov ? 'اليود لا يغيّر لون الجزء المحجوب' : 'اليود يحوّل الورقة إلى أزرق داكن', cov ? 'Iodine leaves the covered part unchanged' : 'Iodine turns the leaf dark blue', isAr), 12) + '</svg>';
    var t = cov
      ? W('الجزء المحجوب بورق الألومنيوم لا يتغير لونه، لأنه لم يصنع نشا في غياب ضوء الشمس.', 'The part covered with foil does not change colour, because no starch was made without sunlight.', isAr)
      : W('الورقة التي تعرضت لضوء الشمس يظهر بها لون أزرق داكن مع اليود، أي أنها تحتوي على نشا.', 'The leaf in sunlight turns dark blue with iodine, so it contains starch.', isAr);
    return box2(W('جرّب: ضوء الشمس والنشا', 'Try it: sunlight and starch', isAr), btns, s, t, 'leafStarch', isAr);
  };
  /* ---------- 13) النهار والليل ---------- */
  S.dayNight = function (st, isAr) {
    var day = (st.t || 'day') === 'day';
    var btns = opt('dayNight', 't', 'day', W('نهار', 'Day', isAr), day) + opt('dayNight', 't', 'night', W('ليل', 'Night', isAr), !day);
    var s = '<svg viewBox="40 0 340 240" role="img"><rect x="40" width="340" height="240" fill="' + (day ? '#eaf7ff' : '#e6e9f4') + '" rx="14"/>';
    s += day ? '<circle class="g6ray" cx="78" cy="52" r="30" fill="#ffd34d" fill-opacity=".35"/><circle cx="78" cy="52" r="22" fill="#ffc83d"/>'
      : '<circle cx="78" cy="52" r="20" fill="#f2f2f8" stroke="#c8c8d8" stroke-width="2"/><circle cx="70" cy="46" r="16" fill="' + '#e6e9f4' + '"/>';
    s += '<rect x="196" y="176" width="16" height="40" fill="#8a5a2b"/>' +
      '<g class="g6sw"><circle cx="204" cy="130" r="46" fill="#3aa655" fill-opacity=".9"/><circle cx="168" cy="150" r="30" fill="#2d7a3d"/><circle cx="242" cy="150" r="30" fill="#2d7a3d"/></g>' +
      '<rect x="140" y="70" width="128" height="140" rx="20" fill="none" stroke="#8fb6c9" stroke-width="3" stroke-dasharray="7 6"/>';
    if (day) {
      /* ثاني أكسيد الكربون داخل والأكسجين خارج — حركة مستمرة */
      s += flo(300, 92, 3, '#8a7a6a', 161, -88, 0, 2.4, 3.4) +
        flo(258, 132, 3, '#2f8fe0', 163, 66, -34, 2.6, 3.4) +
        flo(258, 150, 2, '#2f8fe0', 165, 66, -34, 2.9, 3) +
        txt(210, 226, W('ثاني أكسيد الكربون يدخل، والأكسجين يخرج', 'Carbon dioxide in, oxygen out', isAr), 12);
    } else {
      s += flo(300, 92, 3, '#2f8fe0', 167, -88, 0, 2.8, 3.4) +
        flo(258, 132, 3, '#8a7a6a', 169, 66, -34, 3, 3.4) +
        txt(210, 226, W('أكسجين يدخل، وثاني أكسيد الكربون يخرج', 'Oxygen in, carbon dioxide out', isAr), 12);
    }
    s += '</svg>';
    var t = day
      ? W('في النهار يمتص النبات ثاني أكسيد الكربون ويطلق الأكسجين بفعل ضوء الشمس، ويحدث التنفس أيضًا لكن بشكل أقل.', 'In the day the plant takes in carbon dioxide and gives out oxygen, thanks to sunlight; respiration also happens, but less.', isAr)
      : W('في الليل لا يوجد ضوء، فيتنفس النبات فقط: يمتص الأكسجين ويطلق ثاني أكسيد الكربون.', 'At night there is no light, so the plant only respires: it takes in oxygen and gives out carbon dioxide.', isAr);
    return box2(W('جرّب: النبات في النهار والليل', 'Try it: a plant by day and by night', isAr), btns, s, t, 'dayNight', isAr);
  };

  /* ---------- 14) النتح ---------- */
  S.transpire = function (st, isAr) {
    var leaf = (st.p || 'leafy') === 'leafy';
    var btns = opt('transpire', 'p', 'leafy', W('نبات بأوراق', 'Plant with leaves', isAr), leaf) +
      opt('transpire', 'p', 'bare', W('نبات منزوع الأوراق', 'Plant with leaves removed', isAr), !leaf);
    var s = '<svg viewBox="40 0 340 250" role="img"><rect x="40" width="340" height="250" fill="#f3fbfa" rx="14"/>' +
      '<rect x="118" y="38" width="184" height="176" rx="28" fill="#cfeaf4" fill-opacity=".18" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path d="M200 38 q-12 -10 0 -18 q12 8 0 18" fill="#8fb6c9"/>' +
      '<rect x="176" y="146" width="16" height="56" fill="#8a5a2b"/>' +
      '<path d="M184 190 q-14 8 -20 18 M192 190 q14 8 20 18" stroke="#8a5a2b" stroke-width="4" fill="none"/>';
    if (leaf) {
      s += '<g class="g6sw"><circle cx="184" cy="130" r="34" fill="#3aa655"/><circle cx="150" cy="150" r="22" fill="#2d7a3d"/><circle cx="218" cy="150" r="22" fill="#2d7a3d"/></g>' +
        pt(150, 118, 3, '#8fd8ff', 171, 8, -46, 3, 2.8) +
        pt(214, 114, 3, '#8fd8ff', 173, 8, -50, 3.2, 2.8) +
        pt(184, 100, 2, '#8fd8ff', 175, 6, -52, 3.4, 2.4) +
        '<g class="g6in"><circle cx="146" cy="196" r="4" fill="#8fd8ff"/><circle cx="164" cy="204" r="3" fill="#8fd8ff"/><circle cx="220" cy="198" r="4" fill="#8fd8ff"/><circle cx="236" cy="206" r="3" fill="#8fd8ff"/></g>' +
        txt(210, 232, W('قطرات ماء على الجدار الداخلي للكيس', 'Water drops on the inside of the bag', isAr), 11);
    } else {
      s += '<rect x="176" y="116" width="16" height="30" fill="#8a5a2b"/>' +
        txt(210, 120, W('بدون أوراق', 'No leaves', isAr), 12) +
        txt(210, 232, W('الكيس جاف تقريبًا', 'The bag stays almost dry', isAr), 11);
    }
    s += '</svg>';
    var t = leaf
      ? W('قطرات الماء تتكوّن داخل الكيس، لأن الماء خرج من الأوراق في عملية النتح.', 'Water drops form inside the bag, because water left the leaves by transpiration.', isAr)
      : W('لا تتكوّن قطرات إلا قليلًا أو لا تتكوّن، لأن النبات منزوع الأوراق.', 'Almost no drops form, because the plant has no leaves.', isAr);
    return box2(W('جرّب: هل يخرج الماء من الأوراق؟', 'Try it: does water leave the leaves?', isAr), btns, s, t, 'transpire', isAr);
  };

  /* ---------- 15) مسار الماء الملوّن ---------- */
  S.waterPath = function (st, isAr) {
    var part = st.part || 'root';
    var btns = opt('waterPath', 'part', 'root', W('الجذور', 'Roots', isAr), part === 'root') +
      opt('waterPath', 'part', 'stem', W('الساق', 'Stem', isAr), part === 'stem') +
      opt('waterPath', 'part', 'leaf', W('الأوراق', 'Leaves', isAr), part === 'leaf');
    var s = '<svg viewBox="40 0 340 250" role="img"><rect x="40" width="340" height="250" fill="#f3fbfa" rx="14"/>' +
      '<path d="M148 146 h124 l-12 94 h-100 Z" fill="#f6d7d2" fill-opacity=".45" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path class="g6sw" d="M158 198 h104 l-6 42 h-92 Z" fill="#e8554e" fill-opacity=".55"/>' +
      txt(210, 240, W('ماء ملوّن', 'Coloured water', isAr), 11) +
      '<rect x="202" y="92" width="16" height="60" fill="' + (part === 'stem' ? '#c94a4a' : '#8a5a2b') + '"' + (part === 'stem' ? ' class="g6in"' : '') + '/>' +
      '<g' + (part === 'leaf' ? ' class="g6in"' : '') + '><circle cx="210" cy="70" r="26" fill="' + (part === 'leaf' ? '#d9705f' : '#3aa655') + '"/><circle cx="184" cy="86" r="16" fill="' + (part === 'leaf' ? '#c9553f' : '#2d7a3d') + '"/><circle cx="236" cy="86" r="16" fill="' + (part === 'leaf' ? '#c9553f' : '#2d7a3d') + '"/></g>' +
      '<path d="M210 152 v26 M196 152 q-8 20 -22 30 M224 152 q8 20 22 30 M210 178 q-4 14 -12 20" stroke="' + (part === 'root' ? '#c94a4a' : '#8a5a2b') + '" stroke-width="5" fill="none" stroke-linecap="round"' + (part === 'root' ? ' class="g6in"' : '') + '/>';
    /* الماء بيمتص من الجذور ويصعد باستمرار */
    s += pt(210, 236, 3, '#e8554e', 181, 10, -60, 2.6, 3) +
      pt(210, 176, 3, '#e8554e', 183, 6, -104, 3, 2.8) +
      pt(196, 186, 2, '#e8554e', 185, 6, -96, 3.4, 2.4);
    s += '</svg>';
    var t = {
      root: W('الجذور هي أول جزء يتلوّن، لأنها تمتص الماء الملوّن من الدورق.', 'The roots colour first, because they take the coloured water in from the flask.', isAr),
      stem: W('يمر الماء في مسارات داخل الساق صاعدًا إلى الأوراق.', 'Water moves up through channels inside the stem towards the leaves.', isAr),
      leaf: W('يصل الماء إلى الأوراق، فتبدو مساراتها ملوّنة عند تقطيعها وفحصها بالعدسة.', 'Water reaches the leaves, so their channels look coloured when cut and examined with a lens.', isAr)
    }[part];
    return box2(W('جرّب: إلى أين ينتقل الماء الملوّن؟', 'Try it: where does the coloured water go?', isAr), btns, s, t, 'waterPath', isAr);
  };

  /* ---------- 16) السلسلة الغذائية ---------- */
  S.chain = function (st, isAr) {
    var orgs = isAr ? ['عشب', 'جرادة', 'ضفدع', 'ثعبان', 'بومة'] : ['Grass', 'Locust', 'Frog', 'Snake', 'Owl'];
    var n = Math.max(1, Math.min(orgs.length, st.n == null ? 1 : +st.n));
    var btns = opt('chain', 'n', Math.min(orgs.length, n + 1), W('أضف الحلقة التالية', 'Add the next link', isAr), false) +
      opt('chain', 'n', 1, W('من البداية', 'Start again', isAr), false);
    var s = '<svg viewBox="40 0 340 230" role="img"><rect x="40" width="340" height="230" fill="#f3fbfa" rx="14"/>';
    for (var k = 0; k < n; k++) {
      var x = 40 + k * 72;
      s += '<g class="g6bob" style="animation-duration:' + (3 + k * .3).toFixed(1) + 's">' +
        '<rect x="' + x + '" y="80" width="64" height="56" rx="14" fill="' + (k === n - 1 ? '#ffe9b8' : '#e8f6f3') + '" stroke="#19b5a5" stroke-width="2.5"/>' +
        txt(x + 32, 114, orgs[k], 12) + '</g>';
      if (k < n - 1) s += '<path class="g6dash" d="M' + (x + 66) + ' 108 h6" stroke="#0f8c80" stroke-width="4"/>';
      else if (k < orgs.length - 1) s += '<path d="M' + (x + 66) + ' 108 h6" stroke="#c8d6da" stroke-width="4" stroke-dasharray="4 4"/>';
    }
    /* الطاقة بتنتقل بين الحلقات باستمرار */
    if (n > 1) s += flo(46 + 72, 108, 2, '#0f8c80', 191, (n - 1) * 72, 0, 3, 3.2);
    s += txt(210, 40, W('السهم يعني: الطاقة تنتقل إلى من يأكل', 'The arrow means: energy passes to the eater', isAr), 12) +
      txt(210, 190, W('حلقات السلسلة: ' + n + ' من ' + orgs.length, 'Links shown: ' + n + ' of ' + orgs.length, isAr), 13) + '</svg>';
    var t = n === orgs.length
      ? W('السلسلة كاملة: عشب ← جرادة ← ضفدع ← ثعبان ← بومة، وكل سهم يشير إلى الكائن الذي يأكل الذي قبله.', 'The chain is complete: grass → locust → frog → snake → owl; each arrow points to the eater.', isAr)
      : W('ابدأ بالنبات ثم أضف الكائن الذي يتغذى عليه، حتى تكتمل السلسلة.', 'Start with the plant, then add the animal that feeds on it, until the chain is complete.', isAr);
    return box2(W('جرّب: لِنُكمل السلسلة الغذائية', 'Try it: complete the food chain', isAr), btns, s, t, 'chain', isAr);
  };

  /* ---------- 17) الماء والهواء ---------- */
  S.airWater = function (st, isAr) {
    var step = st.step || 'evap';
    var btns = opt('airWater', 'step', 'evap', W('تبخّر ونتح', 'Evaporation & transpiration', isAr), step === 'evap') +
      opt('airWater', 'step', 'cloud', W('تكوّن السحب', 'Clouds form', isAr), step === 'cloud') +
      opt('airWater', 'step', 'rain', W('سقوط المطر', 'Rain falls', isAr), step === 'rain');
    var s = '<svg viewBox="40 0 340 240" role="img"><rect x="40" width="340" height="240" fill="#f3fbfa" rx="14"/>' +
      '<rect x="40" y="176" width="340" height="64" fill="#bfe3f5"/>' +
      txt(96, 214, W('بحر ونهر', 'Sea and river', isAr), 11) +
      '<circle cx="330" cy="46" r="28" fill="#ffd34d" fill-opacity=".35" class="g6ray"/><circle cx="330" cy="46" r="20" fill="#ffc83d"/>' +
      '<rect x="196" y="150" width="12" height="30" fill="#8a5a2b"/><g class="g6sw"><circle cx="202" cy="136" r="24" fill="#3aa655"/></g>';
    if (step === 'evap') {
      s += pt(96, 176, 4, '#2f8fe0', 201, 60, -80, 2.6, 3.2) +
        pt(202, 122, 3, '#8fd8ff', 203, 10, -70, 3, 2.8) +
        txt(210, 226, W('بخار الماء يتصاعد', 'Water vapour rises', isAr), 12);
    } else if (step === 'cloud') {
      s += '<g class="g6bob" style="animation-duration:4s"><ellipse cx="210" cy="62" rx="54" ry="22" fill="#e3eef5" stroke="#b9cfda" stroke-width="2"/><ellipse cx="176" cy="54" rx="30" ry="16" fill="#eef6fa" stroke="#b9cfda" stroke-width="2"/><ellipse cx="248" cy="52" rx="28" ry="15" fill="#eef6fa" stroke="#b9cfda" stroke-width="2"/></g>' +
        pt(140, 168, 3, '#8fd8ff', 205, 40, -70, 3, 2.8) +
        txt(210, 226, W('البخار يتكاثف ويكوّن السحب', 'Vapour condenses into clouds', isAr), 12);
    } else {
      s += '<g class="g6bob" style="animation-duration:4s"><ellipse cx="210" cy="62" rx="54" ry="22" fill="#d8e6ef" stroke="#b9cfda" stroke-width="2"/></g>' +
        pt(180, 84, 3, '#2f8fe0', 207, 8, 84, 1.8, 3.2) +
        pt(210, 84, 3, '#2f8fe0', 209, 8, 88, 1.8, 3.2) +
        pt(240, 84, 3, '#2f8fe0', 211, 8, 84, 1.8, 3.2) +
        txt(210, 226, W('المطر يعود إلى الأرض', 'Rain returns to the ground', isAr), 12);
    }
    s += '</svg>';
    var t = {
      evap: W('الماء يتبخر من البحار والأنهار، والنباتات تطلق بخار الماء من أوراقها بالنتح.', 'Water evaporates from seas and rivers, and plants release vapour from their leaves by transpiration.', isAr),
      cloud: W('بخار الماء يرتفع ويتكاثف فيكوّن السحب.', 'The vapour rises and condenses to form clouds.', isAr),
      rain: W('الماء يعود إلى الأرض مطرًا، فتستمر دورة الماء.', 'Water returns to the ground as rain, so the water cycle keeps going.', isAr)
    }[step];
    return box2(W('جرّب: دورة الماء والهواء', 'Try it: the water cycle', isAr), btns, s, t, 'airWater', isAr);
  };

  /* ---------- 18) سلاسل مصر ---------- */
  S.egyptChain = function (st, isAr) {
    var env = st.env || 'nile';
    var nile = env === 'nile';
    var names = nile
      ? (isAr ? ['طحالب ونباتات مائية', 'بلطي نيلي', 'قشر بياض', 'تمساح النيل'] : ['Algae and water plants', 'Nile tilapia', 'Nile perch', 'Nile crocodile'])
      : (isAr ? ['شجيرات وحشائش', 'جراد ويربوع', 'ثعلب الفنك', 'نسور مصرية'] : ['Shrubs and grasses', 'Locust and jerboa', 'Fennec fox', 'Egyptian vultures']);
    var roles = isAr ? ['منتج', 'مستهلك أولي', 'مستهلك ثانوي', 'مفترس القمة'] : ['Producer', 'Primary consumer', 'Secondary consumer', 'Top predator'];
    var btns = opt('egyptChain', 'env', 'nile', W('نهر النيل', 'The Nile', isAr), nile) +
      opt('egyptChain', 'env', 'desert', W('الصحراء', 'The desert', isAr), !nile);
    var s = '<svg viewBox="40 0 340 250" role="img"><rect x="40" width="340" height="250" fill="' + (nile ? '#eaf6fb' : '#fdf3e2') + '" rx="14"/>' +
      txt(210, 22, W(nile ? 'بيئة مائية: نهر النيل' : 'بيئة جافة: الصحراء', nile ? 'Water habitat: the Nile' : 'Dry habitat: the desert', isAr), 12);
    names.forEach(function (nm, k) {
      var y = 34 + k * 52;
      s += '<g class="g6hi" style="animation-duration:' + (3.6 + k * .4).toFixed(1) + 's;animation-delay:-' + (k * .5).toFixed(1) + 's">' +
        '<rect x="70" y="' + y + '" width="280" height="40" rx="12" fill="#fff" stroke="#19b5a5" stroke-width="2.5"/>' +
        txt(82, y + 18, nm, 11, 'start') + txt(82, y + 33, roles[k], 9, 'start', '#585254') + '</g>';
      if (k < 3) s += '<path class="g6dash" d="M210 ' + (y + 40) + ' v12" stroke="#0f8c80" stroke-width="3"/>';
    });
    /* الطاقة بتنزل في السلسلة باستمرار + حركة البيئة */
    s += flo(210, 74, 2, '#0f8c80', 221, 0, 150, 3.4, 3.2);
    if (nile) s += pt(120, 238, 3, '#8fd8ff', 223, 120, -14, 3.6, 2.6);
    else s += flo(90, 236, 3, '#e0c79a', 225, 200, -10, 4, 2.6);
    s += '</svg>';
    var t = nile
      ? W('سلسلة نهر النيل: الطحالب والنباتات المائية ← البلطي النيلي ← قشر البياض ← تمساح النيل.', 'The Nile chain: algae and water plants → Nile tilapia → Nile perch → Nile crocodile.', isAr)
      : W('سلسلة الصحراء: الشجيرات والحشائش ← الجراد واليربوع ← ثعلب الفنك والنسور المصرية.', 'The desert chain: shrubs and grasses → locust and jerboa → fennec fox and Egyptian vultures.', isAr);
    return box2(W('جرّب: سلسلتان في بيئتين مختلفتين', 'Try it: two chains in two habitats', isAr), btns, s, t, 'egyptChain', isAr);
  };
  /* ---------- 19) عباد الشمس ---------- */
  S.litmus = function (st, isAr) {
    var kind = st.kind || 'acid';
    var btns = opt('litmus', 'kind', 'acid', W('محلول حمضي', 'Acidic solution', isAr), kind === 'acid') +
      opt('litmus', 'kind', 'neutral', W('محلول متعادل', 'Neutral solution', isAr), kind === 'neutral') +
      opt('litmus', 'kind', 'alkali', W('محلول قلوي', 'Alkaline solution', isAr), kind === 'alkali');
    var blue = kind === 'acid' ? '#d9534f' : '#2f6fd0';
    var red = kind === 'alkali' ? '#2f6fd0' : '#d9534f';
    var s = '<svg viewBox="40 0 340 230" role="img"><rect x="40" width="340" height="230" fill="#f3fbfa" rx="14"/>' +
      '<rect x="70" y="60" width="280" height="110" rx="10" fill="#fbfbf6" stroke="#c8c8c0" stroke-width="2"/>' +
      '<rect x="120" y="86" width="76" height="26" rx="4" fill="' + blue + '"' + (kind !== 'neutral' ? ' class="g6in"' : '') + '/>' +
      '<rect x="224" y="86" width="76" height="26" rx="4" fill="' + red + '"' + (kind !== 'neutral' ? ' class="g6in"' : '') + '/>' +
      txt(158, 132, W('ورقة زرقاء', 'Blue paper', isAr), 11) + txt(262, 132, W('ورقة حمراء', 'Red paper', isAr), 11);
    /* القطرة بتنزل باستمرار على الشريطين */
    s += '<path d="M210 14 v22" stroke="#8fb6c9" stroke-width="3"/>' +
      '<path d="M202 36 h16 l-8 12 Z" fill="#8fb6c9"/>' +
      pt(158, 52, 2, kind === 'acid' ? '#e8b23a' : kind === 'alkali' ? '#7c5cff' : '#9fc9e8', 231, 4, 34, 2, 3) +
      pt(262, 52, 2, kind === 'acid' ? '#e8b23a' : kind === 'alkali' ? '#7c5cff' : '#9fc9e8', 233, 4, 34, 2, 3) +
      txt(210, 196, W('النتيجة بعد سقوط قطرة واحدة على كل شريط', 'Result after one drop on each strip', isAr), 11) + '</svg>';
    var t = {
      acid: W('المحلول الحمضي يحوّل ورقة عباد الشمس الزرقاء إلى اللون الأحمر، ولا يغيّر الحمراء.', 'An acidic solution turns blue litmus red and leaves red litmus unchanged.', isAr),
      neutral: W('المحلول المتعادل لا يغيّر لون أي من الورقتين.', 'A neutral solution changes neither paper.', isAr),
      alkali: W('المحلول القلوي يحوّل ورقة عباد الشمس الحمراء إلى اللون الأزرق، ولا يغيّر الزرقاء.', 'An alkaline solution turns red litmus blue and leaves blue litmus unchanged.', isAr)
    }[kind];
    return box2(W('جرّب: تصنيف المحاليل بورقة عباد الشمس', 'Try it: sorting solutions with litmus', isAr), btns, s, t, 'litmus', isAr);
  };

  /* ---------- 20) التبخير ---------- */
  S.evaporate = function (st, isAr) {
    var fizzy = (st.kind || 'salt') === 'fizzy';
    var btns = opt('evaporate', 'kind', 'salt', W('محلول ملح', 'Salt solution', isAr), !fizzy) +
      opt('evaporate', 'kind', 'fizzy', W('ماء فوار', 'Fizzy water', isAr), fizzy);
    var s = '<svg viewBox="40 0 340 240" role="img"><rect x="40" width="340" height="240" fill="#f3fbfa" rx="14"/>' +
      '<path d="M126 138 h168 q-6 34 -84 34 q-78 0 -84 -34 Z" fill="#f7f7f2" stroke="#c8c8c0" stroke-width="3"/>' +
      '<ellipse cx="210" cy="138" rx="84" ry="18" fill="#fbfbf7" stroke="#c8c8c0" stroke-width="2"/>' +
      '<ellipse class="g6sw" cx="210" cy="140" rx="70" ry="13" fill="' + (fizzy ? '#e8f4f8' : '#eaf4fb') + '"/>' +
      '<path d="M170 172 v28 M250 172 v28" stroke="#9aa7b0" stroke-width="5"/>' +
      '<rect x="150" y="198" width="120" height="7" rx="3" fill="#9aa7b0"/>' +
      '<g class="g6fl"><path d="M196 206 q10 14 0 24 q-10 -10 0 -24 Z" fill="#f08a24"/><path d="M224 206 q10 14 0 24 q-10 -10 0 -24 Z" fill="#ffb400"/></g>' +
      txt(210, 60, W('طبق تبخير على نار هادئة', 'Evaporating dish on low heat', isAr), 12);
    if (fizzy) {
      s += pt(210, 132, 4, '#8fd8ff', 241, 70, -46, 1.8, 3) +
        pt(210, 132, 3, '#ffffff', 243, 50, -42, 1.6, 2.6) +
        txt(210, 92, W('الغاز يتطاير، ولا يتبقى شيء', 'The gas escapes, nothing is left', isAr), 11);
    } else {
      s += pt(210, 132, 4, '#8fd8ff', 245, 70, -44, 2, 3) +
        '<g class="g6in"><rect x="194" y="136" width="7" height="5" rx="1" fill="#fff" stroke="#b9bec4" stroke-width="1"/><rect x="206" y="139" width="8" height="5" rx="1" fill="#fff" stroke="#b9bec4" stroke-width="1"/><rect x="220" y="136" width="6" height="5" rx="1" fill="#fff" stroke="#b9bec4" stroke-width="1"/></g>' +
        txt(210, 92, W('بلورات الملح تتبقى في الطبق', 'Salt crystals are left in the dish', isAr), 11);
    }
    s += '</svg>';
    var t = fizzy
      ? W('الماء يتبخر، والغاز الذائب يتصاعد ويتطاير، فلا يتبقى في الطبق شيء.', 'The water evaporates and the dissolved gas escapes, so nothing is left in the dish.', isAr)
      : W('الماء يتبخر، ويتبقى الملح الصلب في الطبق، فنعرف أن الملح كان ذائبًا في الماء.', 'The water evaporates and solid salt is left behind, which shows the salt had been dissolved in the water.', isAr);
    return box2(W('جرّب: نسخّن ونستخرج ما ذاب', 'Try it: heating to find what was dissolved', isAr), btns, s, t, 'evaporate', isAr);
  };

  /* ---------- 21) المحاليل والفلزات ---------- */
  S.metalAcid = function (st, isAr) {
    var acid = (st.l || 'acid') === 'acid';
    var btns = opt('metalAcid', 'l', 'acid', W('نضيف حمض الهيدروكلوريك', 'Add hydrochloric acid', isAr), acid) +
      opt('metalAcid', 'l', 'water', W('نضيف ماء', 'Add water', isAr), !acid);
    var s = '<svg viewBox="40 0 340 240" role="img"><rect x="40" width="340" height="240" fill="#f3fbfa" rx="14"/>';
    [120, 250].forEach(function (x, k) {
      s += '<rect x="' + x + '" y="44" width="50" height="146" rx="16" fill="' + (acid ? '#f7f2c8' : '#e8f4f8') + '" stroke="#8fb6c9" stroke-width="3"/>' +
        (k === 0 ? '<rect x="' + (x + 14) + '" y="152" width="22" height="14" rx="3" fill="#9aa2aa" stroke="#6f767d" stroke-width="1.5"/>'
          : '<circle cx="' + (x + 25) + '" cy="158" r="11" fill="#c8ccd2" stroke="#8a9098" stroke-width="1.5"/>') +
        txt(x + 25, 212, W(k === 0 ? 'ألومنيوم' : 'سلك أواني', k === 0 ? 'Aluminium' : 'Wire wool', isAr), 11);
      if (acid) {
        /* فقاعات مستمرة بتطلع من الفلز */
        s += pt(x + 25, 150, 6, '#ffffff', 251 + k, 34, -92, 1.7, 2.8) +
          pt(x + 25, 150, 3, '#bfe3f5', 261 + k, 24, -70, 2.2, 2.2);
      } else {
        s += mol(x + 25, 120, 34, 90, 3, '#cfe6f2', 271 + k, 2.4);
      }
    });
    s += txt(210, 28, W(acid ? 'فقاعات غازية تتصاعد' : 'لا تفاعل ملحوظ', acid ? 'Gas bubbles rise' : 'No visible reaction', isAr), 13) + '</svg>';
    var t = acid
      ? W('يتفاعل الحمض مع الألومنيوم وسلك الأواني، فتتكوّن فقاعات غازية.', 'The acid reacts with the aluminium and the wire wool, and gas bubbles form.', isAr)
      : W('الماء لا يتفاعل مع الفلز، فلا تظهر فقاعات.', 'Water does not react with the metal, so no bubbles appear.', isAr);
    return box2(W('جرّب: تفاعل المحاليل مع الفلزات', 'Try it: solutions and metals', isAr), btns, s, t, 'metalAcid', isAr);
  };

  /* ---------- 22) المادة المتبقية ---------- */
  S.metalLeft = function (st, isAr) {
    var step = st.step || 'evap';
    var btns = opt('metalLeft', 'step', 'evap', W('تبخير المحلول', 'Evaporate the solution', isAr), step === 'evap') +
      opt('metalLeft', 'step', 'acid', W('إضافة حمض للمسحوق', 'Add acid to the powder', isAr), step === 'acid');
    var s = '<svg viewBox="40 0 340 240" role="img"><rect x="40" width="340" height="240" fill="#f3fbfa" rx="14"/>' +
      '<ellipse cx="210" cy="150" rx="80" ry="24" fill="#f7f7f2" stroke="#c8c8c0" stroke-width="3"/>';
    if (step === 'evap') {
      s += '<ellipse class="g6sw" cx="210" cy="152" rx="66" ry="17" fill="#eef4f8"/>' +
        pt(210, 146, 4, '#8fd8ff', 281, 50, -50, 2, 3) +
        '<g class="g6in"><circle cx="198" cy="152" r="3" fill="#cfd4d8"/><circle cx="210" cy="156" r="3.5" fill="#cfd4d8"/><circle cx="222" cy="152" r="3" fill="#cfd4d8"/></g>' +
        '<g class="g6fl"><path d="M196 206 q10 14 0 24 q-10 -10 0 -24 Z" fill="#f08a24"/></g>' +
        txt(210, 80, W('السائل يتبخر ويتبقى مسحوق جاف', 'The liquid evaporates, a dry powder is left', isAr), 11);
    } else {
      s += '<ellipse class="g6sw" cx="210" cy="152" rx="66" ry="17" fill="#f7f2c8"/>' +
        '<g class="g6bob" style="animation-duration:2.8s"><circle cx="196" cy="152" r="3.5" fill="#b9bec4"/><circle cx="210" cy="156" r="4" fill="#b9bec4"/><circle cx="224" cy="152" r="3.5" fill="#b9bec4"/></g>' +
        txt(210, 80, W('لا فقاعات ولا ذوبان', 'No bubbles, no dissolving', isAr), 11) +
        txt(210, 200, W('المسحوق يبقى كما هو', 'The powder stays as it is', isAr), 12);
    }
    s += '</svg>';
    var t = step === 'evap'
      ? W('بعد التبخير يتبقى مسحوق جاف، وليس فلزًا لامعًا كما كان قبل التفاعل.', 'After evaporation a dry powder is left, not a shiny metal as before the reaction.', isAr)
      : W('المسحوق لا يذوب ولا تتكوّن فقاعات، فالمادة الجديدة ليست الفلز الأصلي.', 'The powder neither dissolves nor fizzes, so the new substance is not the original metal.', isAr);
    return box2(W('جرّب: لنختبر حقيقة المسحوق', 'Try it: testing the powder', isAr), btns, s, t, 'metalLeft', isAr);
  };
})();
