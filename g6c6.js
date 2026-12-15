/* الصف السادس الابتدائي — الفصل السادس: انتقال الماء في النبات / Chapter 6: Transportation of Water in Plants */
(function () {
  window.G6UNITS.push({
    n: 6,
    t: { ar: 'انتقال الماء في النبات', en: 'Transportation of Water in Plants' },
    l: [
      {
        id: 'g6-6-1',
        t: { ar: 'النتح', en: 'Transpiration' },
        sim: 'transpire',
        sec: [
          {
            h: { ar: 'ما النتح؟', en: 'What is transpiration?' },
            p: [{ ar: 'يخرج جزء من الماء الذي تمتصه الجذور إلى الهواء من خلال الأوراق. وتُسمّى عملية تحوّل الماء داخل النبات إلى بخار ماء وخروجه إلى الهواء: النتح.', en: 'Some of the water absorbed by the roots goes out into the air from the leaves. The process of water inside the plant changing into water vapour and being released into the air is called transpiration.' }]
          },
          {
            h: { ar: 'الثغور', en: 'Stomata' },
            p: [{ ar: 'الثغور مسام صغيرة توجد غالبًا على السطح السفلي لأوراق النبات، وتعمل كمخارج لبخار الماء، ويحدث النتح بشكل أساسي من خلالها.', en: 'Stomata are small pores mostly found on the lower surface of leaves. They act as exits for water vapour, and transpiration mainly happens through them.' }]
          },
          {
            h: { ar: 'تجربة: الماء يخرج من الأوراق', en: 'Experiment: water comes out of the leaves' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'في يوم مشمس، ضع كيسًا فوق النبات (أ) الذي يحمل أوراقًا، وكيسًا فوق النبات (ب) منزوع الأوراق، واربط القواعد بإحكام.', en: 'On a sunny day, put a bag over plant A (with leaves) and another over plant B (all leaves removed), and tie the bases tightly.' }],
              [{ ar: '٢', en: '2' }, { ar: 'اتركهما في مكان مشمس لفترة من الوقت.', en: 'Leave them in a sunny place for a while.' }],
              [{ ar: '٣', en: '3' }, { ar: 'تحقق مما إذا كانت قطرات الماء قد تكوّنت داخل الأكياس.', en: 'Check whether water drops formed inside the bags.' }]
            ],
            note: [{ ar: 'المقارنة', en: 'Compare' },
              { ar: 'قطرات الماء تتكوّن في كيس النبات (أ) ذي الأوراق، ولا تكوّن إلا قليلًا أو لا تتكوّن في كيس النبات (ب) منزوع الأوراق؛ فالماء الخارج هو الماء الناتج عن النتح من الأوراق.', en: 'Water drops form in the bag of plant A with leaves, and hardly at all in the bag of plant B without leaves: the water came out through transpiration from the leaves.' }]
          }
        ],
        vocab: [['transpiration', 'النتح'], ['stomata', 'الثغور'], ['water vapour', 'بخار الماء'], ['pore', 'مسم'], ['lower surface', 'السطح السفلي']],
        q: [
          { q: { ar: 'ما اسم العملية التي يتحول فيها الماء داخل النبات إلى بخار ماء ويخرج من الأوراق؟', en: 'What is the process in which water inside the plant turns into water vapour and leaves through the leaves?' },
            o: [{ ar: 'النتح', en: 'Transpiration' }, { ar: 'البناء الضوئي', en: 'Photosynthesis' }, { ar: 'التنفس', en: 'Respiration' }], r: 0,
            line: { ar: 'النتح خروج بخار الماء من الأوراق.', en: 'Transpiration is water vapour leaving the leaves.' } },
          { q: { ar: 'ما اسم المسام الصغيرة الموجودة غالبًا على السطح السفلي لأوراق النبات، والتي يخرج منها بخار الماء؟', en: 'What are the small pores, mostly on the lower surface of leaves, that water vapour leaves through?' },
            o: [{ ar: 'الثغور', en: 'Stomata' }, { ar: 'الخملات', en: 'Villi' }, { ar: 'الجذور', en: 'Roots' }], r: 0,
            line: { ar: 'الثغور مخارج بخار الماء.', en: 'Stomata are the exits for water vapour.' } },
          { q: { ar: 'أين تحدث معظم عملية النتح؟', en: 'Where does most transpiration happen?' },
            o: [{ ar: 'من خلال الثغور في الأوراق', en: 'Through the stomata in the leaves' }, { ar: 'من خلال الجذور', en: 'Through the roots' }, { ar: 'من خلال الأزهار', en: 'Through the flowers' }], r: 0,
            line: { ar: 'النتح يحدث بشكل أساسي من خلال الثغور.', en: 'Transpiration happens mainly through the stomata.' } },
          { q: { ar: 'في تجربة الكيسين، أي نبات تتكوّن داخل كيسه قطرات ماء أكثر؟', en: 'In the two-bag experiment, which plant has more water drops in its bag?' },
            o: [{ ar: 'النبات الذي يحمل أوراقًا', en: 'The plant with leaves' }, { ar: 'النبات منزوع الأوراق', en: 'The plant with leaves removed' }, { ar: 'الاثنان متساويان', en: 'Both the same' }], r: 0,
            line: { ar: 'النتح يحدث من الأوراق.', en: 'Transpiration happens from the leaves.' } },
          { q: { ar: 'أي جزء من النبات يمتص الماء من التربة؟', en: 'Which part of the plant absorbs water from the soil?' },
            o: [{ ar: 'الجذور', en: 'The roots' }, { ar: 'الأوراق', en: 'The leaves' }, { ar: 'الأزهار', en: 'The flowers' }], r: 0,
            line: { ar: 'الجذور تمتص الماء من التربة.', en: 'Roots absorb water from the soil.' } },
          { q: { ar: 'لماذا يظهر بخار الماء داخل الكيس في التجربة؟', en: 'Why does water vapour appear inside the bag in the experiment?' },
            o: [{ ar: 'لأن الماء خرج من الأوراق على هيئة بخار (نتح)', en: 'Because water came out of the leaves as vapour (transpiration)' }, { ar: 'لأن الكيس ينتج الماء', en: 'Because the bag makes water' }, { ar: 'لأن الشمس تنتج الماء', en: 'Because the sun makes water' }], r: 0,
            line: { ar: 'النتح يطلق بخار الماء من الأوراق.', en: 'Transpiration releases water vapour from the leaves.' } },
          { q: { ar: 'أين توجد الثغور غالبًا؟', en: 'Where are stomata mostly found?' },
            o: [{ ar: 'على السطح السفلي للأوراق', en: 'On the lower surface of the leaves' }, { ar: 'في الجذور', en: 'In the roots' }, { ar: 'على السطح العلوي فقط', en: 'Only on the upper surface' }], r: 0,
            line: { ar: 'الثغور غالبًا على السطح السفلي للورقة.', en: 'Stomata are mostly on the lower leaf surface.' } }
        ]
      },
      {
        id: 'g6-6-2',
        t: { ar: 'مسار الماء', en: 'The Path of Water' },
        sim: 'waterPath',
        sec: [
          {
            h: { ar: 'كيف ينتقل الماء إلى جميع أجزاء النبات؟', en: 'How water reaches the whole plant' },
            p: [{ ar: 'إذا سقيت قاعدة نبات ذابل بالماء فإنه يعود إلى حالته الطبيعية بعد فترة؛ وذلك لأن الماء ينتقل إلى جميع أجزاء النبات.', en: 'If you water the base of a wilted plant, it recovers after a while, because water spreads to the whole body of the plant.' }]
          },
          {
            h: { ar: 'مسارات الماء', en: 'The paths of water' },
            ul: [
              { ar: 'توجد مسارات في الجذور والسيقان والأوراق لنقل الماء.', en: 'There are paths in the roots, stems and leaves that carry water.' },
              { ar: 'ينتقل الماء بالترتيب: الجذور ← السيقان ← الأوراق.', en: 'Water is transported in the order: roots → stems → leaves.' }
            ]
          },
          {
            h: { ar: 'نشاط: نلاحظ مسار الماء', en: 'Activity: seeing the path of water' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'اقتلع النبات مع تربته بحذر، واغسل الجذور بالماء جيدًا.', en: 'Carefully pull up the plant with its soil and wash the roots well.' }],
              [{ ar: '٢', en: '2' }, { ar: 'ضع الماء الملوّن في الدورق الزجاجي، واغمر الجذور بداخله.', en: 'Put coloured water in a flask and put the roots in it.' }],
              [{ ar: '٣', en: '3' }, { ar: 'بعد بضع ساعات، لاحظ تغيّر اللون في أجزاء النبات.', en: 'After a few hours, look at the colour change in the plant.' }],
              [{ ar: '٤', en: '4' }, { ar: 'اقطع الجذور والسيقان والأوراق (بمعرفة المعلّم)، وافحص الأسطح المقطوعة بالعدسة المكبرة.', en: 'Cut the roots, stems and leaves (the teacher does this) and look at the cut surfaces with a magnifier.' }]
            ],
            note: [{ ar: 'الخلاصة', en: 'Conclusion' },
              { ar: 'الأجزاء التي تلونت باللون الأحمر تمثل المسارات المخصصة لانتقال الماء الملوّن داخل النبات.', en: 'The parts that turned red show the paths that carry the coloured water inside the plant.' }]
          }
        ],
        vocab: [['stem', 'الساق'], ['root', 'الجذر'], ['coloured water', 'ماء ملوّن'], ['path', 'مسار'], ['wilted', 'ذابل']],
        q: [
          { q: { ar: 'ما الترتيب الذي ينتقل به الماء داخل النبات؟', en: 'In what order is water transported inside the plant?' },
            o: [{ ar: 'الجذور ← السيقان ← الأوراق', en: 'Roots → stems → leaves' }, { ar: 'الأوراق ← السيقان ← الجذور', en: 'Leaves → stems → roots' }, { ar: 'السيقان ← الجذور ← الأوراق', en: 'Stems → roots → leaves' }], r: 0,
            line: { ar: 'الماء يبدأ من الجذور ويصعد إلى الأوراق.', en: 'Water starts at the roots and goes up to the leaves.' } },
          { q: { ar: 'لماذا يعود النبات الذابل إلى حالته الطبيعية بعد سقيه بالماء؟', en: 'Why does a wilted plant recover after watering?' },
            o: [{ ar: 'لأن الماء ينتقل إلى جميع أجزاء النبات', en: 'Because water reaches all parts of the plant' }, { ar: 'لأن الأوراق تنمو فورًا', en: 'Because leaves grow at once' }, { ar: 'لأن الجذور تختفي', en: 'Because the roots disappear' }], r: 0,
            line: { ar: 'الماء ينتشر في أجزاء النبات فيعيد له حالته.', en: 'Water spreads through the plant and restores it.' } },
          { q: { ar: 'أين توجد مسارات نقل الماء في النبات؟', en: 'Where are the water paths in a plant?' },
            o: [{ ar: 'في الجذور والسيقان والأوراق', en: 'In the roots, stems and leaves' }, { ar: 'في الأزهار فقط', en: 'Only in the flowers' }, { ar: 'في التربة فقط', en: 'Only in the soil' }], r: 0,
            line: { ar: 'كل هذه الأجزاء بها مسارات للماء.', en: 'All these parts have paths for water.' } },
          { q: { ar: 'في نشاط الماء الملوّن، ما الذي يدل على مسار الماء؟', en: 'In the coloured-water activity, what shows the path of water?' },
            o: [{ ar: 'الأجزاء التي تلونت باللون الأحمر', en: 'The parts that turned red' }, { ar: 'الأجزاء التي جفّت', en: 'The parts that dried' }, { ar: 'الأجزاء التي سقطت', en: 'The parts that fell' }], r: 0,
            line: { ar: 'اللون الأحمر يوضح مسارات الماء.', en: 'The red colour shows the water paths.' } },
          { q: { ar: 'ما العضو الذي يصل الماء من الجذور إلى الأوراق؟', en: 'Which organ carries water from the roots to the leaves?' },
            o: [{ ar: 'الساق', en: 'The stem' }, { ar: 'الثغور', en: 'The stomata' }, { ar: 'الأزهار', en: 'The flowers' }], r: 0,
            line: { ar: 'الساق تحمل الماء من الجذور إلى الأوراق.', en: 'The stem carries water from roots to leaves.' } },
          { q: { ar: 'ماذا نسمي النبات الذي فقد الماء وأصبح ضعيفًا؟', en: 'What do we call a plant that lost water and became weak?' },
            o: [{ ar: 'ذابلًا', en: 'Wilted' }, { ar: 'مثمرًا', en: 'Fruiting' }, { ar: 'مزهرًا', en: 'Flowering' }], r: 0,
            line: { ar: 'النبات الذابل يعود لحالته بعد الري.', en: 'A wilted plant recovers after watering.' } },
          { q: { ar: 'أي مما يلي لا يوجد به مسار لنقل الماء داخل النبات؟', en: 'Which of these has no water path inside the plant?' },
            o: [{ ar: 'التربة', en: 'The soil' }, { ar: 'الساق', en: 'The stem' }, { ar: 'الجذر', en: 'The root' }], r: 0,
            line: { ar: 'المسارات داخل أجزاء النبات نفسها.', en: 'The paths are inside the plant parts themselves.' } }
        ]
      }
    ]
  });

  /* ---------- تجارب الفصل السادس ---------- */
  window.G6SIM.transpire = function (st, isAr) {
    var withLeaves = st.plant !== 'bare';
    var opts = [['leaves', isAr ? 'نبات بأوراقه' : 'Plant with leaves'], ['bare', isAr ? 'نبات منزوع الأوراق' : 'Plant without leaves']];
    var txt = withLeaves
      ? (isAr ? 'تكوّنت قطرات ماء داخل الكيس: الماء خرج من الأوراق على هيئة بخار (نتح) عبر الثغور.' : 'Water drops formed in the bag: water left the leaves as vapour through the stomata (transpiration).')
      : (isAr ? 'لا تتكوّن قطرات ماء تقريبًا: لا توجد أوراق لتحدث منها عملية النتح.' : 'Almost no drops form: there are no leaves for transpiration.');
    var svg = '<svg viewBox="0 0 420 210" role="img"><rect width="420" height="210" fill="#f3fbfa" rx="14"/>' +
      '<rect x="120" y="30" width="180" height="150" rx="10" fill="#eaf7f4" stroke="#8fb6c9" stroke-width="2" opacity=".8"/>' +
      '<line x1="210" y1="180" x2="210" y2="110" stroke="#6b8f4e" stroke-width="5"/>' +
      (withLeaves ? '<path d="M210 120 q-34 -18 -28 -46 q30 6 28 46 Z" fill="#4a8a35"/><path d="M210 130 q34 -18 28 -46 q-30 6 -28 46 Z" fill="#5ea84a"/>' : '') +
      (withLeaves ? '<circle cx="160" cy="70" r="3" fill="#9ad0e8"/><circle cx="258" cy="80" r="3" fill="#9ad0e8"/><circle cx="180" cy="52" r="2.5" fill="#9ad0e8"/><circle cx="245" cy="60" r="2.5" fill="#9ad0e8"/>' : '') +
      '<text x="210" y="202" font-size="13" text-anchor="middle" fill="#251f21">' + (isAr ? 'كيس بلاستيكي' : 'Plastic bag') + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: هل يخرج الماء من الأوراق؟' : 'Try it: does water come out of the leaves?') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + ((withLeaves ? 'leaves' : 'bare') === o[0] ? ' on' : '') + '" data-g6sim="transpire" data-g6pick="plant" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };

  window.G6SIM.waterPath = function (st, isAr) {
    var step = st.step || 'root';
    var opts = [['root', isAr ? 'الجذور' : 'Roots'], ['stem', isAr ? 'السيقان' : 'Stems'], ['leaf', isAr ? 'الأوراق' : 'Leaves']];
    var order = { root: 1, stem: 2, leaf: 3 }[step];
    var txt = {
      root: isAr ? 'الجذور تمتص الماء من التربة، وتبدأ منه مسارات الماء.' : 'Roots absorb water from the soil; the water paths start there.',
      stem: isAr ? 'الماء يصعد من الجذور عبر مسارات في الساق.' : 'Water rises from the roots through paths in the stem.',
      leaf: isAr ? 'الماء يصل إلى الأوراق، ويخرج جزء منه بخارًا من الثغور (النتح).' : 'Water reaches the leaves, and some leaves as vapour through the stomata (transpiration).'
    }[step];
    var svg = '<svg viewBox="0 0 420 220" role="img"><rect width="420" height="220" fill="#f3fbfa" rx="14"/>' +
      '<rect x="40" y="176" width="340" height="24" fill="#c8a06a"/>' +
      '<line x1="210" y1="176" x2="210" y2="70" stroke="#6b8f4e" stroke-width="6"/>' +
      '<path d="M210 176 q-26 16 -40 30" stroke="#a8806f" stroke-width="4" fill="none"/>' +
      '<path d="M210 176 q26 16 40 30" stroke="#a8806f" stroke-width="4" fill="none"/>' +
      '<path d="M210 100 q-40 -20 -34 -52 q36 8 34 52 Z" fill="#4a8a35"/>' +
      '<path d="M210 116 q40 -20 34 -52 q-36 8 -34 52 Z" fill="#5ea84a"/>' +
      '<line x1="210" y1="176" x2="210" y2="80" stroke="#e8554e" stroke-width="3" stroke-dasharray="6 5" opacity="' + (order >= 1 ? '1' : '0') + '"/>' +
      '<line x1="210" y1="150" x2="210" y2="80" stroke="#e8554e" stroke-width="4" opacity="' + (order >= 2 ? '1' : '0') + '"/>' +
      (order >= 3 ? '<circle cx="196" cy="60" r="4" fill="#2f8fe0"/><circle cx="228" cy="66" r="4" fill="#2f8fe0"/>' : '') +
      '<text x="90" y="196" font-size="12" fill="#251f21">' + (isAr ? 'جذور' : 'Roots') + '</text>' +
      '<text x="226" y="140" font-size="12" fill="#251f21">' + (isAr ? 'ساق' : 'Stem') + '</text>' +
      '<text x="226" y="50" font-size="12" fill="#251f21">' + (isAr ? 'أوراق' : 'Leaves') + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: مسار الماء داخل النبات' : 'Try it: the path of water') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (step === o[0] ? ' on' : '') + '" data-g6sim="waterPath" data-g6pick="step" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };
})();
