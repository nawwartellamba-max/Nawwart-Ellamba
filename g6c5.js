/* الصف السادس الابتدائي — الفصل الخامس: البناء الضوئي / Chapter 5: Photosynthesis */
(function () {
  window.G6UNITS.push({
    n: 5,
    t: { ar: 'البناء الضوئي', en: 'Photosynthesis' },
    l: [
      {
        id: 'g6-5-1',
        t: { ar: 'ضوء الشمس والنشا', en: 'Sunlight and Starch' },
        sim: 'leafStarch',
        sec: [
          {
            h: { ar: 'كيف يصنع النبات غذاءه؟', en: 'How a plant makes its food' },
            p: [{ ar: 'عندما يسقط ضوء الشمس على الأوراق يقوم النبات بعملية البناء الضوئي؛ حيث يستخدم الماء وغاز ثاني أكسيد الكربون لصنع غذائه (السكر)، ويُخزّن جزءًا منه على هيئة نشا يحتاجه للنمو.', en: 'When sunlight falls on the leaves, the plant performs photosynthesis: it uses water and carbon dioxide gas to make its food (sugar), and stores part of it as starch, which it needs to grow.' }]
          },
          {
            h: { ar: 'كيف نتحقق أن ضوء الشمس ضروري لإنتاج النشا؟', en: 'How to check that sunlight is needed for starch' },
            ul: [
              { ar: 'الشرط الذي نغيّره في التجربة: هل تتعرض الورقة لضوء الشمس أم لا.', en: 'The condition we change: whether the leaf gets sunlight or not.' },
              { ar: 'لأنه قد يكون هناك نشا موجود بالفعل في الأوراق، نغطّي الأوراق من اليوم السابق للتجربة حتى لا يصل إليها ضوء الشمس.', en: 'Because leaves may already contain starch, we cover them the day before the experiment so no sunlight reaches them.' }
            ],
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'ضع الورقة في ماء ساخن لتصبح لينة.', en: 'Put the leaf in hot water to make it soft.' }],
              [{ ar: '٢', en: '2' }, { ar: 'ضع الورقة في إيثانول مُسخَّن داخل كأس بها ماء ساخن؛ لإزالة اللون الأخضر من الورقة.', en: 'Put the leaf in ethanol warmed in hot water, to remove the green colour.' }],
              [{ ar: '٣', en: '3' }, { ar: 'اغسل الورقة بالماء الساخن، ثم اغمسها في محلول يود مخفف.', en: 'Wash the leaf with hot water, then dip it in dilute iodine solution.' }]
            ],
            note: [{ ar: 'احتياطات السلامة', en: 'Safety' },
              { ar: 'لا تلمس الماء الساخن مباشرة حتى لا تُصاب بحروق، والإيثانول مادة شديدة الاشتعال فلا تُسخّنه مباشرة فوق اللهب.', en: 'Do not touch hot water directly, and never heat ethanol over a flame: it is highly flammable.' }]
          },
          {
            h: { ar: 'اليود والنشا', en: 'Iodine and starch' },
            p: [{ ar: 'عندما تضيف محلول اليود إلى النشا يتغير اللون إلى الأزرق الداكن.', en: 'When you add iodine solution to starch, the colour changes to dark blue.' }],
            note: [{ ar: 'النتيجة', en: 'Result' },
              { ar: 'الورقة التي تعرضت لضوء الشمس يظهر بها لون أزرق داكن مع اليود (بها نشا)، والجزء المحجوب بورق الألومنيوم لا يتغير لونه (لا يوجد به نشا).', en: 'The leaf that got sunlight turns dark blue with iodine (it has starch); the part covered with aluminium foil does not change colour (no starch).' }]
          }
        ],
        vocab: [['photosynthesis', 'البناء الضوئي'], ['starch', 'النشا'], ['aluminium foil', 'ورق ألومنيوم'], ['ethanol', 'إيثانول'], ['dilute iodine solution', 'محلول يود مخفف'], ['nutrient', 'مادة غذائية']],
        q: [
          { q: { ar: 'ما المادة الغذائية التي تتكوّن وتُخزَّن في أوراق النبات عند سقوط ضوء الشمس عليها؟', en: 'What nutrient is produced and stored in leaves when sunlight falls on them?' },
            o: [{ ar: 'النشا', en: 'Starch' }, { ar: 'البروتين', en: 'Protein' }, { ar: 'الدهون', en: 'Fat' }], r: 0,
            line: { ar: 'النبات يخزّن جزءًا من السكر على هيئة نشا.', en: 'The plant stores part of the sugar as starch.' } },
          { q: { ar: 'ما اللون الذي تتحول إليه ورقة كانت معرّضة لضوء الشمس عند غمسها في محلول اليود؟', en: 'What colour does a leaf that was in sunlight turn when dipped in iodine solution?' },
            o: [{ ar: 'الأصفر', en: 'Yellow' }, { ar: 'الأحمر', en: 'Red' }, { ar: 'الأزرق الداكن', en: 'Dark blue' }], r: 2,
            line: { ar: 'اليود مع النشا يعطي لونًا أزرق داكنًا.', en: 'Iodine with starch gives a dark blue colour.' } },
          { q: { ar: 'في تجربة التأكد من حاجة النبات لضوء الشمس لإنتاج النشا، ما الشرط الذي نغيّره؟', en: 'In the experiment testing whether sunlight is needed to make starch, what condition do we change?' },
            o: [{ ar: 'هل تتعرض الورقة لضوء الشمس أم لا', en: 'Whether the leaf gets sunlight or not' }, { ar: 'كمية الماء فقط', en: 'Only the amount of water' }, { ar: 'نوع التربة', en: 'The type of soil' }], r: 0,
            line: { ar: 'نقارن ورقة في الضوء وأخرى محجوبة عنه.', en: 'We compare a lit leaf with a covered one.' } },
          { q: { ar: 'إذا حجبت جزءًا من الورقة بورق ألومنيوم لمنع ضوء الشمس، كيف يتفاعل هذا الجزء مع محلول اليود؟', en: 'If you cover part of a leaf with aluminium foil to block sunlight, how will that part react to iodine?' },
            o: [{ ar: 'لا يتغير لونه، فلا يوجد به نشا', en: 'Its colour does not change, so there is no starch' }, { ar: 'يتحول إلى الأزرق الداكن', en: 'It turns dark blue' }, { ar: 'يتحول إلى الأخضر', en: 'It turns green' }], r: 0,
            line: { ar: 'بدون ضوء لا يُصنع النشا.', en: 'Without light no starch is made.' } },
          { q: { ar: 'ما الغاز الذي يستخدمه النبات مع الماء لصنع غذائه؟', en: 'Which gas does the plant use with water to make its food?' },
            o: [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'النيتروجين', en: 'Nitrogen' }], r: 1,
            line: { ar: 'البناء الضوئي يستخدم الماء وثاني أكسيد الكربون.', en: 'Photosynthesis uses water and carbon dioxide.' } },
          { q: { ar: 'لماذا نغطي أوراق النبات قبل التجربة بيوم؟', en: 'Why do we cover the plant\'s leaves the day before the experiment?' },
            o: [{ ar: 'حتى لا يصل إليها ضوء الشمس ويُستهلك النشا القديم', en: 'So no sunlight reaches them and the old starch is used up' }, { ar: 'لتحميها من الحشرات', en: 'To protect them from insects' }, { ar: 'لتبقى باردة', en: 'To keep them cool' }], r: 0,
            line: { ar: 'التغطية تضمن أن أي نشا نجده تكوّن في التجربة.', en: 'Covering makes sure any starch found was made during the test.' } },
          { q: { ar: 'ما فائدة الإيثانول في التجربة؟', en: 'What is the ethanol used for in the experiment?' },
            o: [{ ar: 'إزالة اللون الأخضر من الورقة', en: 'Removing the green colour from the leaf' }, { ar: 'إذابة النشا', en: 'Dissolving the starch' }, { ar: 'تبريد الورقة', en: 'Cooling the leaf' }], r: 0,
            line: { ar: 'الإيثانول يزيل الكلوروفيل لتظهر نتيجة اليود.', en: 'Ethanol removes chlorophyll so the iodine result shows.' } },
          { q: { ar: 'النبات يستخدم السكر الذي يصنعه في:', en: 'The plant uses the sugar it makes for:' },
            o: [{ ar: 'النمو وتخزين جزء منه نشا', en: 'Growth, storing part of it as starch' }, { ar: 'إنتاج الضوء', en: 'Producing light' }, { ar: 'صنع التربة', en: 'Making soil' }], r: 0,
            line: { ar: 'جزء من السكر يُخزَّن نشا يحتاجه النبات للنمو.', en: 'Part of the sugar is stored as starch for growth.' } }
        ]
      },
      {
        id: 'g6-5-2',
        t: { ar: 'تبادل الغازات', en: 'Gas Exchange' },
        sim: 'dayNight',
        sec: [
          {
            h: { ar: 'النباتات والهواء', en: 'Plants and air' },
            ul: [
              { ar: 'عندما يسقط ضوء الشمس على الأوراق تمتص النباتات ثاني أكسيد الكربون من الهواء وتُطلق الأكسجين.', en: 'When sunlight hits the leaves, plants take in carbon dioxide from the air and release oxygen.' },
              { ar: 'تتنفس النباتات أيضًا لتعيش وتنمو، وأثناء التنفس تمتص الأكسجين وتُطلق ثاني أكسيد الكربون.', en: 'Plants also breathe to live and grow; in breathing they take in oxygen and release carbon dioxide.' }
            ]
          },
          {
            h: { ar: 'العلاقة بين النهار والليل والهواء', en: 'Day, night and air' },
            ul: [
              { ar: 'في النهار: نظرًا لوجود الضوء يكون امتصاص ثاني أكسيد الكربون وإطلاق الأكسجين نشطًا جدًا، ويحدث التنفس أيضًا، ولكن بشكل عام تمتص النباتات كمية أكبر من ثاني أكسيد الكربون.', en: 'Daytime: with light, taking in carbon dioxide and releasing oxygen is very active. Breathing also happens, but overall the plant takes in more carbon dioxide.' },
              { ar: 'في الليل: نظرًا لغياب الضوء فإن النباتات تتنفس فقط؛ تمتص الأكسجين وتُطلق ثاني أكسيد الكربون.', en: 'Night: with no light, plants only breathe, taking in oxygen and releasing carbon dioxide.' }
            ]
          },
          {
            h: { ar: 'تجربة: كيف يغيّر النبات الهواء داخل الكيس؟', en: 'Experiment: how a plant changes the air in a bag' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'في يوم مشمس، ضع كيسًا فوق النبات، وانفخ بداخله باستخدام الماصة، ثم أحكم ربط قاعدته بسلك الربط.', en: 'On a sunny day, put a bag over the plant, breathe into it with a straw, and tie the base with a twist tie.' }],
              [{ ar: '٢', en: '2' }, { ar: 'اصنع ثقبًا صغيرًا في الكيس باستخدام المقص.', en: 'Make a small hole in the bag with scissors.' }],
              [{ ar: '٣', en: '3' }, { ar: 'اتركه في مكان معرّض لضوء الشمس لمدة يوم كامل.', en: 'Leave it in the sunlight for about one day.' }],
              [{ ar: '٤', en: '4' }, { ar: 'استخدم أنابيب كاشف الغاز لقياس نسبة الأكسجين وثاني أكسيد الكربون داخل الكيس قبل التجربة وبعدها.', en: 'Use gas detector tubes to measure the oxygen and carbon dioxide in the bag before and after.' }]
            ],
            note: [{ ar: 'النتيجة في ضوء الشمس', en: 'Result in sunlight' },
              { ar: 'تقل كمية ثاني أكسيد الكربون داخل الكيس، وتزداد كمية الأكسجين.', en: 'Carbon dioxide in the bag decreases, and oxygen increases.' }]
          }
        ],
        vocab: [['gas exchange', 'تبادل الغازات'], ['release', 'يُطلق'], ['take in', 'يمتص'], ['daytime', 'النهار'], ['nighttime', 'الليل']],
        q: [
          { q: { ar: 'ما الغاز الذي تُطلقه النباتات في الهواء عند وجود ضوء الشمس؟', en: 'What gas do plants release into the air when they are in sunlight?' },
            o: [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'بخار الماء', en: 'Water vapour' }], r: 0,
            line: { ar: 'في الضوء تمتص النباتات ثاني أكسيد الكربون وتُطلق الأكسجين.', en: 'In light, plants take in carbon dioxide and release oxygen.' } },
          { q: { ar: 'ما الغاز الذي تمتصه النباتات من الهواء أثناء التنفس؟', en: 'What gas do plants take in from the air when they breathe?' },
            o: [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'النيتروجين', en: 'Nitrogen' }], r: 0,
            line: { ar: 'التنفس في النبات يمتص الأكسجين ويُطلق ثاني أكسيد الكربون.', en: 'Plant breathing takes in oxygen and releases carbon dioxide.' } },
          { q: { ar: 'في الليل عندما لا يوجد ضوء، أي نوع من تبادل الغازات تقوم به النباتات؟', en: 'At night, with no light, what gas exchange do plants do?' },
            o: [{ ar: 'تمتص الأكسجين وتُطلق ثاني أكسيد الكربون (تنفس)', en: 'Take in oxygen and release carbon dioxide (breathing)' }, { ar: 'تمتص ثاني أكسيد الكربون وتُطلق الأكسجين', en: 'Take in carbon dioxide and release oxygen' }, { ar: 'لا تقوم بأي تبادل غازات', en: 'No gas exchange at all' }], r: 0,
            line: { ar: 'بدون ضوء يحدث التنفس فقط.', en: 'Without light, only breathing happens.' } },
          { q: { ar: 'في تجربة الكيس في ضوء الشمس، ماذا يحدث لكمية ثاني أكسيد الكربون والأكسجين؟', en: 'In the bag experiment in sunlight, what happens to carbon dioxide and oxygen?' },
            o: [{ ar: 'يقل ثاني أكسيد الكربون ويزداد الأكسجين', en: 'Carbon dioxide falls and oxygen rises' }, { ar: 'يزداد ثاني أكسيد الكربون ويقل الأكسجين', en: 'Carbon dioxide rises and oxygen falls' }, { ar: 'لا يتغير شيء', en: 'Nothing changes' }], r: 0,
            line: { ar: 'البناء الضوئي يستهلك ثاني أكسيد الكربون وينتج الأكسجين.', en: 'Photosynthesis uses carbon dioxide and produces oxygen.' } },
          { q: { ar: 'في النهار، بشكل عام، تمتص النباتات كمية أكبر من:', en: 'In daytime, overall the plant takes in more:' },
            o: [{ ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'بخار الماء', en: 'Water vapour' }], r: 0,
            line: { ar: 'البناء الضوئي النشط في النهار يغلب التنفس.', en: 'Active daytime photosynthesis outweighs breathing.' } },
          { q: { ar: 'هل تتنفس النباتات؟', en: 'Do plants breathe?' },
            o: [{ ar: 'نعم، تتنفس لتعيش وتنمو', en: 'Yes, they breathe to live and grow' }, { ar: 'لا تتنفس أبدًا', en: 'No, never' }, { ar: 'تتنفس في الليل فقط', en: 'Only at night' }], r: 0,
            line: { ar: 'النبات يتنفس أيضًا بجانب قيامه بالبناء الضوئي.', en: 'Plants breathe as well as photosynthesising.' } },
          { q: { ar: 'أي العبارات صحيحة عن علاقة النبات بالهواء؟', en: 'Which statement about plants and air is correct?' },
            o: [{ ar: 'تُطلق الأكسجين فقط طول اليوم', en: 'They only release oxygen all day' }, { ar: 'في الضوء تُطلق الأكسجين، وفي الظلام تتنفس وتُطلق ثاني أكسيد الكربون', en: 'In light they release oxygen; in the dark they breathe and release carbon dioxide' }, { ar: 'لا علاقة لها بالهواء', en: 'They have nothing to do with air' }], r: 1,
            line: { ar: 'تبادل الغازات في النبات يتغير بين النهار والليل.', en: 'A plant\'s gas exchange changes between day and night.' } },
          { q: { ar: 'ما الأداة المستخدمة لقياس نسبة الغازات داخل الكيس؟', en: 'What is used to measure the gases inside the bag?' },
            o: [{ ar: 'أنابيب كاشف الغاز', en: 'Gas detector tubes' }, { ar: 'ماء الجير', en: 'Limewater' }, { ar: 'الترمومتر', en: 'A thermometer' }], r: 0,
            line: { ar: 'أنابيب كاشف الغاز تقيس نسب الأكسجين وثاني أكسيد الكربون.', en: 'Gas detector tubes measure oxygen and carbon dioxide.' } }
        ]
      }
    ]
  });

  /* ---------- تجارب الفصل الخامس ---------- */
  window.G6SIM.leafStarch = function (st, isAr) {
    var part = st.part || 'lit';
    var opts = [['lit', isAr ? 'جزء في ضوء الشمس' : 'Part in sunlight'], ['cover', isAr ? 'جزء محجوب بورق ألومنيوم' : 'Part covered with foil']];
    var blue = part === 'lit';
    var txt = blue
      ? (isAr ? 'يتحول لونه إلى الأزرق الداكن مع اليود، لأن ضوء الشمس جعل النبات يصنع النشا.' : 'It turns dark blue with iodine, because sunlight let the leaf make starch.')
      : (isAr ? 'لا يتغير لونه، لأنه لم يصل إليه ضوء الشمس فلم يُصنع النشا.' : 'It does not change colour, because no sunlight reached it and no starch was made.');
    var svg = '<svg viewBox="0 0 420 210" role="img"><rect width="420" height="210" fill="#f3fbfa" rx="14"/>' +
      '<path d="M210 180 q-70 -40 -60 -110 q60 6 60 110 Z" fill="' + (blue ? '#2f3b6b' : '#f2e8b8') + '" stroke="#4a8a35" stroke-width="2"/>' +
      '<path d="M210 180 q70 -40 60 -110 q-60 6 -60 110 Z" fill="' + (blue ? '#2f3b6b' : '#f2e8b8') + '" stroke="#4a8a35" stroke-width="2"/>' +
      '<line x1="210" y1="180" x2="210" y2="72" stroke="#4a8a35" stroke-width="2"/>' +
      (part === 'cover' ? '<rect x="236" y="40" width="66" height="96" fill="#cfd4d8" opacity=".75" rx="4"/>' : '<circle cx="330" cy="46" r="18" fill="#ffc83d"/>') +
      '<text x="210" y="200" font-size="13" text-anchor="middle" fill="#251f21">' + (isAr ? (blue ? 'لون أزرق داكن = نشا' : 'لا يوجد نشا') : (blue ? 'Dark blue = starch' : 'No starch')) + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: اليود يكشف النشا في الورقة' : 'Try it: iodine finds starch in the leaf') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (part === o[0] ? ' on' : '') + '" data-g6sim="leafStarch" data-g6pick="part" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };

  window.G6SIM.dayNight = function (st, isAr) {
    var t = st.time || 'day';
    var day = t === 'day';
    var opts = [['day', isAr ? 'في النهار' : 'Daytime'], ['night', isAr ? 'في الليل' : 'Night']];
    var txt = day
      ? (isAr ? 'في وجود الضوء: يزداد امتصاص ثاني أكسيد الكربون وإطلاق الأكسجين، ومع التنفس تمتص النباتات كمية أكبر من ثاني أكسيد الكربون.' : 'In light: taking in carbon dioxide and releasing oxygen is active; with breathing included, the plant still takes in more carbon dioxide.')
      : (isAr ? 'في غياب الضوء: تتنفس النباتات فقط؛ تمتص الأكسجين وتُطلق ثاني أكسيد الكربون.' : 'Without light: plants only breathe, taking in oxygen and releasing carbon dioxide.');
    var svg = '<svg viewBox="0 0 420 210" role="img"><rect width="420" height="210" fill="' + (day ? '#f6fbe9' : '#e8eef6') + '" rx="14"/>' +
      (day ? '<circle cx="350" cy="46" r="22" fill="#ffc83d"/>' : '<circle cx="350" cy="46" r="18" fill="#cfd4d8"/>') +
      '<path d="M190 180 q-52 -46 -40 -110 q54 10 40 110 Z" fill="#4a8a35"/>' +
      '<path d="M190 180 q52 -46 40 -110 q-54 10 -40 110 Z" fill="#5ea84a"/>' +
      '<text x="120" y="70" font-size="13" fill="#251f21">CO&#8322;</text>' +
      '<text x="270" y="70" font-size="13" fill="#251f21">O&#8322;</text>' +
      '<text x="120" y="96" font-size="16" fill="' + (day ? '#4a8a35' : '#9aa7b0') + '">' + (day ? '&#8595;' : '&#8593;') + '</text>' +
      '<text x="270" y="96" font-size="16" fill="' + (day ? '#4a8a35' : '#9aa7b0') + '">' + (day ? '&#8593;' : '&#8595;') + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: النبات بين النهار والليل' : 'Try it: the plant by day and by night') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (t === o[0] ? ' on' : '') + '" data-g6sim="dayNight" data-g6pick="time" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };
})();
