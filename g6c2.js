/* الصف السادس الابتدائي — الفصل الثاني: التنفس / Chapter 2: Respiration */
(function () {
  window.G6UNITS.push({
    n: 2,
    t: { ar: 'التنفس', en: 'Respiration' },
    l: [
      {
        id: 'g6-2-1',
        t: { ar: 'التنفس وكيفية حدوثه', en: 'How does respiration occur?' },
        sim: 'breathBag',
        sec: [
          {
            h: { ar: 'ما التنفس؟', en: 'What is respiration?' },
            p: [
              { ar: 'يتنفس الناس شهيقًا وزفيرًا؛ للحصول على الأكسجين من الهواء، والتخلص من ثاني أكسيد الكربون.', en: 'People inhale and exhale to obtain oxygen from the air and get rid of carbon dioxide.' },
              { ar: 'عملية حصول الجسم على الأكسجين وإخراج ثاني أكسيد الكربون تُسمّى التنفس.', en: 'The process by which the body obtains oxygen and expels carbon dioxide is called respiration.' }
            ]
          },
          {
            h: { ar: 'تجربة: ماذا يوجد في الهواء الذي نتنفسه؟', en: 'Experiment: what is in the air we breathe out?' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'أحضر كيسين بلاستيكيين.', en: 'Prepare two plastic bags.' }],
              [{ ar: '٢', en: '2' }, { ar: 'انفخ في أحد الكيسين، واملأ الكيس الآخر بهواء الغرفة.', en: 'Breathe into one bag, and fill the other bag with room air.' }],
              [{ ar: '٣', en: '3' }, { ar: 'اسكب قليلًا من ماء الجير الرائق في كل كيس، ثم أغلقهما ورجّهما جيدًا.', en: 'Pour a little clear limewater into each bag, close them and shake well.' }],
              [{ ar: '٤', en: '4' }, { ar: 'قارن بين تغيّر ماء الجير في الكيسين.', en: 'Compare how the limewater changes in the two bags.' }]
            ],
            note: [{ ar: 'الاستنتاج', en: 'Conclusion' },
              { ar: 'هواء الزفير يحتوي على أكسجين، لكن بكمية أقل من هواء الشهيق (أي أن كمية الأكسجين تقل)، ويحتوي على كمية أكبر من ثاني أكسيد الكربون؛ ولذلك يتعكر ماء الجير ويصبح أبيض مثل الحليب عند تفاعله مع هواء الزفير.', en: 'Exhaled air contains oxygen, but less than inhaled air, and it contains a larger amount of carbon dioxide than inhaled air; that is why the limewater turns milky white with exhaled air.' }]
          },
          {
            h: { ar: 'قياس كميات الغازات في هواء الزفير', en: 'Measuring the gases in exhaled air' },
            p: [{ ar: 'يمكن استخدام أنابيب كاشف الغاز لقياس كميتي الأكسجين وثاني أكسيد الكربون في هواء الزفير.', en: 'Gas detector tubes can be used to measure the amounts of oxygen and carbon dioxide in exhaled air.' }],
            tbl: {
              head: [{ ar: 'الغاز', en: 'Gas' }, { ar: 'هواء الشهيق', en: 'Inhaled air' }, { ar: 'هواء الزفير', en: 'Exhaled air' }],
              rows: [
                [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'أكثر', en: 'More' }, { ar: 'أقل', en: 'Less' }],
                [{ ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'أقل', en: 'Less' }, { ar: 'أكثر', en: 'More' }]
              ]
            }
          }
        ],
        vocab: [['inhale', 'شهيق'], ['exhale', 'زفير'], ['respiration', 'التنفس'], ['exhaled air', 'هواء الزفير'], ['gas detector tube', 'أنبوب كاشف الغاز']],
        q: [
          { q: { ar: 'ما اسم العملية التي يحصل بها الجسم على الأكسجين ويطرد ثاني أكسيد الكربون؟', en: 'What is the process by which the body takes in oxygen and expels carbon dioxide?' },
            o: [{ ar: 'الهضم', en: 'Digestion' }, { ar: 'التنفس', en: 'Respiration' }, { ar: 'الاحتراق', en: 'Burning' }], r: 1,
            line: { ar: 'التنفس هو تبادل الغازات بين الجسم والهواء.', en: 'Respiration is the gas exchange between the body and the air.' } },
          { q: { ar: 'ما الغاز الذي يأخذه الجسم من الهواء عند الشهيق؟', en: 'What gas does the body take from the air when breathing in?' },
            o: [{ ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'النيتروجين', en: 'Nitrogen' }, { ar: 'الأكسجين', en: 'Oxygen' }], r: 2,
            line: { ar: 'نأخذ الأكسجين من هواء الشهيق.', en: 'We take oxygen from the inhaled air.' } },
          { q: { ar: 'ماذا يحدث لماء الجير عندما تنفخ فيه هواء الزفير؟', en: 'What happens to limewater when you blow breathed-out air into it?' },
            o: [{ ar: 'يتعكر ويصبح أبيض مثل الحليب', en: 'It turns milky white' }, { ar: 'يتحول إلى اللون الأزرق', en: 'It turns blue' }, { ar: 'يبقى رائقًا', en: 'It stays clear' }], r: 0,
            line: { ar: 'هواء الزفير يحتوي على كمية أكبر من ثاني أكسيد الكربون.', en: 'Exhaled air has more carbon dioxide.' } },
          { q: { ar: 'عند المقارنة بين هواء الشهيق وهواء الزفير، أي غاز تزداد كميته في هواء الزفير؟', en: 'Comparing inhaled and exhaled air, which gas increases in the air we breathe out?' },
            o: [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'لا يزداد أي منهما', en: 'Neither increases' }], r: 1,
            line: { ar: 'ثاني أكسيد الكربون يخرج من الجسم مع هواء الزفير.', en: 'Carbon dioxide leaves the body in exhaled air.' } },
          { q: { ar: 'أي العبارات الآتية تصف التنفس وصفًا صحيحًا؟ (اختر الخطأ)', en: 'Which statement about breathing is NOT correct?' },
            o: [{ ar: 'هواء الزفير لا يحتوي على أكسجين على الإطلاق', en: 'The air we breathe out has no oxygen at all' }, { ar: 'هواء الزفير يحتوي على أكسجين أيضًا', en: 'The air we breathe out also has oxygen' }, { ar: 'هواء الزفير يحتوي على ثاني أكسيد كربون أكثر من هواء الشهيق', en: 'Exhaled air has more carbon dioxide than inhaled air' }], r: 0,
            line: { ar: 'هواء الزفير يحتوي على أكسجين، لكن بكمية أقل من هواء الشهيق.', en: 'Exhaled air still has oxygen, but less than inhaled air.' } },
          { q: { ar: 'في تجربة الكيسين، أي كيس يتعكر ماء الجير فيه أكثر؟', en: 'In the two-bag experiment, in which bag does the limewater turn more milky?' },
            o: [{ ar: 'كيس هواء الغرفة', en: 'The bag with room air' }, { ar: 'الكيس الذي نفخت فيه', en: 'The bag you breathed into' }, { ar: 'الكيسان متساويان', en: 'Both the same' }], r: 1,
            line: { ar: 'هواء الزفير أغنى بثاني أكسيد الكربون.', en: 'Exhaled air is richer in carbon dioxide.' } },
          { q: { ar: 'أي أداة يمكن استخدامها لقياس كمية الأكسجين في هواء الزفير؟', en: 'Which tool can measure the amount of oxygen in exhaled air?' },
            o: [{ ar: 'أنبوب كاشف الغاز', en: 'A gas detector tube' }, { ar: 'ماء الجير', en: 'Limewater' }, { ar: 'الميزان', en: 'A balance' }], r: 0,
            line: { ar: 'أنابيب كاشف الغاز تقيس كميات الغازات في هواء الزفير.', en: 'Gas detector tubes measure the gases in exhaled air.' } },
          { q: { ar: 'ماذا يحدث لكمية الأكسجين في هواء الزفير مقارنة بهواء الشهيق؟', en: 'What happens to the amount of oxygen in exhaled air compared with inhaled air?' },
            o: [{ ar: 'تقل', en: 'It decreases' }, { ar: 'تزداد', en: 'It increases' }, { ar: 'لا تتغير', en: 'It stays the same' }], r: 0,
            line: { ar: 'هواء الزفير يحتوي على أكسجين أقل من هواء الشهيق.', en: 'Exhaled air has less oxygen than inhaled air.' } },
          { q: { ar: 'أي مما يلي يخرج من الجسم مع هواء الزفير؟', en: 'Which of these leaves the body in exhaled air?' },
            o: [{ ar: 'الأكسجين الزائد فقط', en: 'Only extra oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'النيتروجين فقط', en: 'Only nitrogen' }], r: 1,
            line: { ar: 'نتخلص من ثاني أكسيد الكربون بالزفير.', en: 'We get rid of carbon dioxide by breathing out.' } },
          { q: { ar: 'لماذا يتنفس الإنسان باستمرار؟', en: 'Why does a person breathe all the time?' },
            o: [{ ar: 'ليحصل على الأكسجين ويتخلص من ثاني أكسيد الكربون', en: 'To obtain oxygen and get rid of carbon dioxide' }, { ar: 'ليبرد جسمه', en: 'To cool the body' }, { ar: 'لينمو شعره', en: 'To grow hair' }], r: 0,
            line: { ar: 'التنفس يبادل الغازات بين الجسم والهواء.', en: 'Breathing exchanges gases between the body and the air.' } }
        ]
      },
      {
        id: 'g6-2-2',
        t: { ar: 'كيف تعمل الرئتان؟', en: 'How Lungs Work' },
        sim: 'lungFlow',
        sec: [
          {
            h: { ar: 'مسار الهواء داخل الجسم', en: 'The path of air inside the body' },
            p: [{ ar: 'يدخل الهواء من الأنف والفم، ثم يمر عبر القصبة الهوائية؛ ليصل إلى الرئتين اليمنى واليسرى في الصدر.', en: 'Air enters from the nose and mouth, then passes through the trachea to reach the right and left lungs in the chest.' }]
          },
          {
            h: { ar: 'تبادل الغازات', en: 'Gas exchange' },
            ul: [
              { ar: 'من خلال الأوعية الدموية المحيطة بالرئتين، ينتقل الأكسجين الموجود في الهواء إلى الدم؛ بينما ينتقل ثاني أكسيد الكربون الموجود في الدم إلى الهواء.', en: 'Through the blood vessels around the lungs, oxygen in the air is taken into the blood, and carbon dioxide in the blood is let out into the air.' },
              { ar: 'ينقل الدم الأكسجين إلى الجسم بأكمله بفضل عمل القلب.', en: 'Blood transports oxygen to the whole body by the work of the heart.' },
              { ar: 'الهواء المحمّل بنسبة عالية من ثاني أكسيد الكربون يمر عبر القصبة الهوائية ويخرج مع هواء الزفير من الأنف والفم.', en: 'Air with a lot of carbon dioxide passes through the trachea and is breathed out from the nose and mouth.' }
            ]
          },
          {
            h: { ar: 'الحويصلات الهوائية', en: 'The alveoli' },
            p: [{ ar: 'يحدث تبادل الغازات خلال الأوعية الدموية المحيطة بالحويصلات الهوائية؛ حيث يدخل الأكسجين الموجود في الهواء إلى الدم، ويخرج ثاني أكسيد الكربون الموجود في الدم إلى الهواء.', en: 'Gas exchange occurs through the blood vessels surrounding the alveoli, where oxygen in the air enters the blood and carbon dioxide in the blood goes out into the air.' }]
          },
          {
            h: { ar: 'حيوانات أخرى', en: 'Other animals' },
            p: [{ ar: 'تطلق الأسماك ثاني أكسيد الكربون من خياشيمها.', en: 'Fish let out carbon dioxide from their gills.' }]
          },
          {
            note: [{ ar: 'تذكر', en: 'Remember' },
              { ar: 'الهواء يتحرك في مسار واحد: الأنف والفم ← القصبة الهوائية ← الرئتان ← الدم، ثم يعود في الاتجاه المعاكس مع الزفير.', en: 'Air follows one path: nose and mouth → trachea → lungs → blood, then back out with exhaled air.' }]
          }
        ],
        vocab: [['trachea', 'القصبة الهوائية'], ['lung', 'رئة'], ['alveoli', 'حويصلات هوائية'], ['gas exchange', 'تبادل الغازات'], ['blood vessels', 'أوعية دموية'], ['gills', 'خياشيم']],
        q: [
          { q: { ar: 'ما اسم العضو الذي يتم فيه تبادل الأكسجين وثاني أكسيد الكربون؟', en: 'What is the name of the organ where oxygen and carbon dioxide are exchanged?' },
            o: [{ ar: 'الرئتان', en: 'The lungs' }, { ar: 'المعدة', en: 'The stomach' }, { ar: 'الكليتان', en: 'The kidneys' }], r: 0,
            line: { ar: 'تبادل الغازات يحدث في الرئتين.', en: 'Gas exchange takes place in the lungs.' } },
          { q: { ar: 'يحدث تبادل الغازات خلال .............. المحيطة بالحويصلات الهوائية.', en: 'Gas exchange occurs through the .......... surrounding the alveoli.' },
            o: [{ ar: 'العضلات', en: 'muscles' }, { ar: 'الأوعية الدموية', en: 'blood vessels' }, { ar: 'العظام', en: 'bones' }], r: 1,
            line: { ar: 'الأوعية الدموية هي مكان تبادل الغازات.', en: 'Blood vessels are where the gases are exchanged.' } },
          { q: { ar: 'أي العبارات الآتية صحيحة بشأن تبادل الغازات في الرئتين؟', en: 'Which statement correctly explains gas exchange in the lungs?' },
            o: [{ ar: 'ينتقل الأكسجين من الدم إلى الهواء', en: 'Oxygen moves from the blood into the air' }, { ar: 'ينتقل الأكسجين من الهواء إلى الدم', en: 'Oxygen moves from the air into the blood' }, { ar: 'ينتقل ثاني أكسيد الكربون من الهواء إلى الدم', en: 'Carbon dioxide moves from the air into the blood' }], r: 1,
            line: { ar: 'الأكسجين يدخل الدم، وثاني أكسيد الكربون يخرج من الدم إلى الهواء.', en: 'Oxygen goes into the blood; carbon dioxide goes out of the blood into the air.' } },
          { q: { ar: 'ما الذي ينقل الأكسجين الذي تأخذه الرئتان إلى الجسم كله؟', en: 'What carries the oxygen taken in by the lungs to the whole body?' },
            o: [{ ar: 'الدم', en: 'Blood' }, { ar: 'العضلات', en: 'Muscles' }, { ar: 'العظام', en: 'Bones' }], r: 0,
            line: { ar: 'الدم ينقل الأكسجين بفضل عمل القلب.', en: 'Blood carries oxygen, thanks to the heart.' } },
          { q: { ar: 'ما المسار الصحيح للهواء عند الشهيق؟', en: 'What is the correct path of air when you breathe in?' },
            o: [{ ar: 'الأنف والفم ← القصبة الهوائية ← الرئتان', en: 'Nose and mouth → trachea → lungs' }, { ar: 'الرئتان ← الأنف ← القصبة الهوائية', en: 'Lungs → nose → trachea' }, { ar: 'القصبة الهوائية ← الأنف ← الرئتان', en: 'Trachea → nose → lungs' }], r: 0,
            line: { ar: 'الهواء يدخل من الأنف والفم ثم يمر بالقصبة الهوائية إلى الرئتين.', en: 'Air enters the nose and mouth, then goes through the trachea to the lungs.' } },
          { q: { ar: 'ما الغاز الذي يستخلصه الدم من الهواء داخل الرئتين؟', en: 'What gas does the blood take from the air inside the lungs?' },
            o: [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'النيتروجين', en: 'Nitrogen' }], r: 0,
            line: { ar: 'الدم يأخذ الأكسجين ويترك ثاني أكسيد الكربون.', en: 'The blood takes oxygen and releases carbon dioxide.' } },
          { q: { ar: 'كيف تتنفس الأسماك؟', en: 'How do fish breathe?' },
            o: [{ ar: 'تطلق ثاني أكسيد الكربون من خياشيمها', en: 'They let out carbon dioxide from their gills' }, { ar: 'تتنفس من أنفها فقط', en: 'Only through the nose' }, { ar: 'لا تتنفس', en: 'They do not breathe' }], r: 0,
            line: { ar: 'الخياشيم هي أعضاء التنفس في الأسماك.', en: 'Gills are the breathing organs of fish.' } },
          { q: { ar: 'عند وضع اليد على الصدر أثناء الشهيق نلاحظ:', en: 'When you put your hand on your chest while breathing in, you notice:' },
            o: [{ ar: 'الصدر يتحرك ويرتفع', en: 'The chest moves and rises' }, { ar: 'الصدر لا يتحرك', en: 'The chest does not move' }, { ar: 'الصدر ينخفض بشدة', en: 'The chest sinks sharply' }], r: 0,
            line: { ar: 'حركة الصدر ناتجة عن دخول الهواء إلى الرئتين.', en: 'The chest moves because air fills the lungs.' } },
          { q: { ar: 'الهواء الذي يخرج مع الزفير يحتوي على نسبة عالية من:', en: 'The air we breathe out has a high amount of:' },
            o: [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'النيتروجين الزائد', en: 'Extra nitrogen' }], r: 1,
            line: { ar: 'ثاني أكسيد الكربون يمر بالقصبة الهوائية ويخرج مع الزفير.', en: 'Carbon dioxide passes through the trachea and leaves with exhaled air.' } },
          { q: { ar: 'لماذا يمر الهواء بالقصبة الهوائية؟', en: 'Why does air pass through the trachea?' },
            o: [{ ar: 'لأنها تنقل الهواء بين الأنف والرئتين', en: 'Because it carries air between the nose and the lungs' }, { ar: 'لأنها تنتج الأكسجين', en: 'Because it makes oxygen' }, { ar: 'لأنها تطحن الطعام', en: 'Because it grinds food' }], r: 0,
            line: { ar: 'القصبة الهوائية أنبوب يصل الهواء بالرئتين.', en: 'The trachea is the tube that links the air to the lungs.' } }
        ]
      }
    ]
  });

  /* ---------- تجارب الفصل الثاني ---------- */
  window.G6SIM.breathBag = function (st, isAr) {
    var which = st.bag || 'exhale';
    var exhale = which === 'exhale';
    var opts = [['room', isAr ? 'كيس هواء الغرفة' : 'Bag of room air'], ['exhale', isAr ? 'الكيس الذي نفخت فيه' : 'Bag you breathed into']];
    var col = exhale ? '#f2f2ee' : '#e8f4f8';
    var txt = exhale
      ? (isAr ? 'ماء الجير تعكّر: هواء الزفير يحتوي على ثاني أكسيد كربون أكثر، وأكسجين أقل من هواء الشهيق.' : 'The limewater turned milky: exhaled air has more carbon dioxide and less oxygen than inhaled air.')
      : (isAr ? 'ماء الجير بقي رائقًا: هواء الغرفة يحتوي على ثاني أكسيد كربون أقل.' : 'The limewater stayed clear: room air has less carbon dioxide.');
    var svg = '<svg viewBox="0 0 420 210" role="img"><rect width="420" height="210" fill="#f3fbfa" rx="14"/>' +
      '<path d="M110 40 q60 -20 100 0 q30 20 10 60 q-20 40 -60 40 q-50 0 -55 -50 q-4 -35 5 -50 Z" fill="' + col + '" stroke="#8fb6c9" stroke-width="3"/>' +
      (exhale ? '<circle cx="150" cy="90" r="6" fill="#fff"/><circle cx="175" cy="110" r="5" fill="#fff"/><circle cx="160" cy="70" r="5" fill="#fff"/>' : '') +
      '<text x="250" y="100" font-size="15" fill="#251f21">' + (isAr ? 'ماء جير' : 'Limewater') + '</text>' +
      '<text x="250" y="128" font-size="15" fill="#251f21">' + (isAr ? (exhale ? 'تعكّر' : 'رائق') : (exhale ? 'Milky' : 'Clear')) + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: ماء الجير وهواء الزفير' : 'Try it: limewater and exhaled air') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (which === o[0] ? ' on' : '') + '" data-g6sim="breathBag" data-g6pick="bag" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };

  window.G6SIM.lungFlow = function (st, isAr) {
    var step = st.step || 'in';
    var opts = [['in', isAr ? 'شهيق' : 'Breathe in'], ['exchange', isAr ? 'تبادل الغازات' : 'Gas exchange'], ['out', isAr ? 'زفير' : 'Breathe out']];
    var arrow = step === 'out' ? '#2f8fe0' : '#e8554e';
    var label = {
      'in': isAr ? 'الهواء يدخل من الأنف والفم ← القصبة الهوائية ← الرئتان.' : 'Air goes in through the nose and mouth → trachea → lungs.',
      exchange: isAr ? 'الأكسجين ينتقل من الحويصلات إلى الدم، وثاني أكسيد الكربون من الدم إلى الحويصلات.' : 'Oxygen moves from the alveoli into the blood; carbon dioxide moves from the blood into the alveoli.',
      out: isAr ? 'الهواء المحمّل بثاني أكسيد الكربون يخرج من الرئتين عبر القصبة الهوائية إلى الأنف والفم.' : 'Air rich in carbon dioxide leaves the lungs through the trachea to the nose and mouth.'
    }[step];
    var svg = '<svg viewBox="0 0 460 220" role="img"><rect width="460" height="220" fill="#f3fbfa" rx="14"/>' +
      '<circle cx="80" cy="110" r="34" fill="#dff1f6" stroke="#8fb6c9" stroke-width="3"/>' +
      '<text x="80" y="116" font-size="13" text-anchor="middle" fill="#251f21">' + (isAr ? 'أنف وفم' : 'Nose/mouth') + '</text>' +
      '<rect x="150" y="96" width="90" height="28" rx="10" fill="#e9eef2" stroke="#8fb6c9" stroke-width="3"/>' +
      '<text x="195" y="115" font-size="12" text-anchor="middle" fill="#251f21">' + (isAr ? 'القصبة' : 'Trachea') + '</text>' +
      '<ellipse cx="330" cy="80" rx="52" ry="40" fill="#fde6e2" stroke="#e8554e" stroke-width="3"/>' +
      '<ellipse cx="330" cy="150" rx="52" ry="40" fill="#fde6e2" stroke="#e8554e" stroke-width="3"/>' +
      '<text x="330" y="86" font-size="12" text-anchor="middle" fill="#251f21">' + (isAr ? 'رئة' : 'Lung') + '</text>' +
      '<text x="330" y="156" font-size="12" text-anchor="middle" fill="#251f21">' + (isAr ? 'رئة' : 'Lung') + '</text>' +
      '<path d="M118 110 H146" stroke="' + arrow + '" stroke-width="5" stroke-linecap="round" marker-end="url(#a)"/>' +
      '<path d="M244 110 H276" stroke="' + arrow + '" stroke-width="5" stroke-linecap="round"/>' +
      '<defs><marker id="a" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="' + arrow + '"/></marker></defs></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: رحلة الهواء في الجهاز التنفسي' : 'Try it: the journey of air') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (step === o[0] ? ' on' : '') + '" data-g6sim="lungFlow" data-g6pick="step" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + label + '</p></div></div>';
  };
})();
