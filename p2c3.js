/* الصف الثاني الإعدادي — الوحدة الثالثة: انتقال الطاقة في البناء الضوئي والتنفس الخلوي / Unit 3: Energy Flow in Photosynthesis and Cellular Respiration */
(function () {
  var U = { n: 3, t: { ar: 'انتقال الطاقة في البناء الضوئي والتنفس الخلوي', en: 'Energy Flow in Photosynthesis and Cellular Respiration' }, l: [] };
  window.P2UNITS.push(U);
  U.l.push({
    id: 'p2-3-1',
    t: { ar: 'البناء الضوئي', en: 'Photosynthesis' },
    sim: 'starch',
    simAt: 4,
    sec: [
      {
        h: { ar: 'تجربة فان هلمونت', en: 'Van Helmont’s experiment' },
        p: [
          { ar: 'اعتقد معظم العلماء حتى القرن السابع عشر أن النباتات تحصل على غذائها من التربة، حتى أجرى العالم البلجيكي فان هلمونت تجربته التي سُميت باسمه.', en: 'Most scientists believed until the seventeenth century that plants get their nutrients from the soil, until the Belgian scientist Van Helmont carried out the experiment named after him.' },
          { ar: 'أخذ شتلة من شجر الصفصاف كتلتها 2.2 كجم وزرعها في أصيص به 90 كجم من التربة الجافة، وسقاها خمس سنوات دون إضافة أي مواد أخرى، ثم وزن الشجرة والتربة مرة أخرى فوجد أن كتلة الشجرة أصبحت 75 كجم، وأن كتلة التربة لم تنقص إلا بمقدار 55 جرامًا فقط (تقريبًا نفس الكتلة).', en: 'He took a willow sapling of mass 2.2 kg and planted it in a pot containing 90 kg of dry soil, watered it for five years without adding anything else, then weighed the tree and the soil again: the tree had become 75 kg while the soil had decreased by only 55 g, almost unchanged.' }
        ],
        ul: [
          { ar: 'نمو الشجرة لا يعتمد أساسًا على امتصاص العناصر الغذائية من التربة.', en: 'The growth of the tree does not depend mainly on absorbing nutrients from the soil.' },
          { ar: 'النقص الطفيف في كتلة التربة يرجع إلى امتصاص النبات كميات صغيرة من عناصر التربة.', en: 'The slight decrease in soil mass is due to the plant absorbing small amounts of soil elements.' },
          { ar: 'الماء هو العنصر الأساسي لنمو الشجرة.', en: 'Water is the key element for the growth of the tree.' }
        ],
        note: [{ ar: 'بعد ذلك', en: 'Afterwards' }, { ar: 'أوضحت الأبحاث أن النباتات تستخدم أيضًا ثاني أكسيد الكربون وضوء الشمس لصنع غذائها في عملية البناء الضوئي.', en: 'Research showed that plants also use carbon dioxide and sunlight to make their food in photosynthesis.' }]
      },
      {
        h: { ar: 'البلاستيدات الخضراء (الكلوروبلاست)', en: 'Green plastids (chloroplasts)' },
        p: [
          { ar: 'يحدث البناء الضوئي في البلاستيدات الخضراء الموجودة في خلايا الأجزاء الخضراء من النبات، وخاصة الأوراق والسيقان العشبية مثل نبات الملوخية، وهي عضيات تشبه حبة العدس.', en: 'Photosynthesis takes place in the green plastids found in the cells of the green parts of plants, especially leaves and herbaceous stems such as the mallow (molokhia) plant; they are organelles that resemble lentil grains.' }
        ],
        tbl: {
          head: [{ ar: 'الجزء', en: 'Part' }, { ar: 'وصفه ووظيفته', en: 'Description and function' }],
          rows: [
            [{ ar: 'الغشاء المزدوج', en: 'Double membrane' }, { ar: 'يسمح بمرور المواد من البلاستيدة وإليها', en: 'Allows substances to move in and out of the plastid' }],
            [{ ar: 'السترومة', en: 'Stroma' }, { ar: 'الفراغ الداخلي المملوء بسائل، ويحتوي معظم الإنزيمات اللازمة للتفاعلات التي لا تحتاج إلى ضوء (تفاعلات غير ضوئية)', en: 'The internal fluid-filled space, containing most of the enzymes needed for the reactions that do not require light (light-independent reactions)' }],
            [{ ar: 'الجرانوم (جمعها جرانا)', en: 'Granum (pl. grana)' }, { ar: 'يتكون من تراكيب تُسمى أغشية الثايلاكويد وعددها يصل إلى 15 أو أكثر، وتحدث فيه التفاعلات الضوئية', en: 'Consists of stacked units called thylakoids, 15 or more, where the light-dependent reactions take place' }]
          ]
        },
        note: [{ ar: 'أنواع البلاستيدات', en: 'Types of plastids' }, { ar: 'تُصنف البلاستيدات حسب الصبغات التي تحتويها إلى بلاستيدات خضراء، وبلاستيدات ملونة توجد في بعض الثمار مثل البرقوق وفي بتلات الأزهار، وبلاستيدات عديمة اللون توجد في البطاطس والبطاطا.', en: 'Plastids are classified by their pigments into green plastids (chloroplasts), coloured plastids (chromoplasts) found in fruits such as plums and in flower petals, and colourless plastids (leucoplasts) found in potatoes and sweet potatoes.' }]
      },
      {
        h: { ar: 'الكشف عن امتصاص الكلوروفيل للضوء', en: 'Absorption of light by chlorophyll' },
        p: [
          { ar: 'تحتوي أغشية الثايلاكويد على أنواع عديدة من الصبغات، ومنها الكلوروفيل الأخضر، وهو الصبغة التي تمتص ضوء الشمس وتحوله إلى طاقة كيميائية تُستَخدم في التفاعلات الضوئية.', en: 'The thylakoid membranes contain several types of pigments, including green chlorophyll, which absorbs sunlight and converts it into chemical energy used in the light-dependent reactions.' }
        ]
      },
      {
        h: { ar: 'التفاعلات الضوئية والتفاعلات غير الضوئية', en: 'Light-dependent and light-independent reactions' },
        p: [
          { ar: 'تتكون عملية البناء الضوئي من مرحلتين: التفاعلات الضوئية التي تحدث في الجرانا وتحتاج إلى ضوء، والتفاعلات غير الضوئية التي تحدث في السترومة ولا تحتاج إلى ضوء مباشر.', en: 'Photosynthesis has two stages: the light-dependent reactions in the grana, which need light, and the light-independent reactions in the stroma, which do not need light directly.' },
          { ar: 'في التفاعلات الضوئية تمتص صبغة الكلوروفيل ضوء الشمس، ويُستَخدم جزء من هذه الطاقة في تحليل جزيئات الماء إلى هيدروجين وأكسجين، فيتصاعد الأكسجين ويتكون مركب ناتج يُستَخدم في المرحلة التالية.', en: 'In the light-dependent reactions chlorophyll absorbs sunlight, and part of this energy is used to split water molecules into hydrogen and oxygen; oxygen is released and a product forms that is used in the next stage.' },
          { ar: 'وفي التفاعلات غير الضوئية تُستَخدم نواتج المرحلة الأولى مع ثاني أكسيد الكربون لتكوين السكر (الجلوكوز)، ويُخزَّن جزء منه في صورة نشا داخل البلاستيدات الخضراء.', en: 'In the light-independent reactions the products of the first stage combine with carbon dioxide to form sugar (glucose), part of which is stored as starch inside the chloroplasts.' }
        ],
        note: [{ ar: 'معادلة البناء الضوئي', en: 'The photosynthesis equation' }, { ar: 'ثاني أكسيد الكربون + الماء → جلوكوز + أكسجين، في وجود الضوء والكلوروفيل.', en: 'Carbon dioxide + water → glucose + oxygen, in the presence of light and chlorophyll.' }]
      },
      {
        h: { ar: 'تكوين النشا وعوامل تؤثر في البناء الضوئي', en: 'Formation of starch and factors affecting photosynthesis' },
        p: [
          { ar: 'يمكن الكشف عن تكوّن النشا في الأوراق المعرضة للضوء بمحلول اليود الذي يتحول إلى أزرق داكن، ولا يتكون النشا في الأجزاء المحجوبة عن الضوء.', en: 'The formation of starch in leaves exposed to light can be detected with iodine solution, which turns dark blue, while starch does not form in parts kept away from light.' },
          { ar: 'ويتأثر معدل البناء الضوئي بعدة عوامل، أهمها: شدة الضوء، وتركيز ثاني أكسيد الكربون، ودرجة الحرارة المناسبة للإنزيمات، والماء.', en: 'The rate of photosynthesis is affected by several factors, the most important being light intensity, carbon dioxide concentration, a temperature suitable for the enzymes, and water.' }
        ]
      }
    ],
    vocab: [['photosynthesis', 'البناء الضوئي'], ['plastid', 'بلاستيدة'], ['organelle', 'عضية'], ['chloroplast', 'بلاستيدة خضراء'], ['stroma', 'السترومة'], ['granum', 'جرانوم'], ['thylakoid', 'ثايلاكويد'], ['chlorophyll', 'كلوروفيل'], ['light dependent reactions', 'التفاعلات الضوئية'], ['light independent reactions', 'التفاعلات غير الضوئية'], ['starch', 'النشا']],
    q: [
      { q: { ar: 'كتلة شتلة الصفصاف في تجربة فان هلمونت كانت ..............', en: 'The mass of the willow sapling in Van Helmont’s experiment was ..........' }, o: [{ ar: '2.2 كجم', en: '2.2 kg' }, { ar: '90 كجم', en: '90 kg' }, { ar: '75 كجم', en: '75 kg' }], r: 0, line: { ar: 'زرع فان هلمونت شتلة كتلتها 2.2 كجم في 90 كجم تربة جافة.', en: 'Van Helmont planted a 2.2 kg sapling in 90 kg of dry soil.' } },
      { q: { ar: 'كتلة التربة في تجربة فان هلمونت بعد خمس سنوات ..............', en: 'The mass of the soil in Van Helmont’s experiment after five years ..........' }, o: [{ ar: 'نقصت 55 جرامًا فقط', en: 'decreased by only 55 g' }, { ar: 'نقصت 55 كجم', en: 'decreased by 55 kg' }, { ar: 'لم تتغير تمامًا', en: 'did not change at all' }], r: 0, line: { ar: 'النقص الطفيف يرجع إلى امتصاص النبات كميات صغيرة من عناصر التربة.', en: 'The slight decrease is due to the plant absorbing small amounts of soil elements.' } },
      { q: { ar: 'استنتج فان هلمونت من تجربته أن نمو الشجرة لا يعتمد أساسًا على ..............', en: 'Van Helmont concluded that tree growth does not depend mainly on ..........' }, o: [{ ar: 'امتصاص العناصر الغذائية من التربة', en: 'absorbing nutrients from the soil' }, { ar: 'الماء', en: 'water' }, { ar: 'ضوء الشمس', en: 'sunlight' }], r: 0, line: { ar: 'كتلة الشجرة زادت كثيرًا بينما كتلة التربة لم تنقص إلا قليلًا.', en: 'The tree gained much mass while the soil lost almost nothing.' } },
      { q: { ar: 'العنصر الأساسي لنمو الشجرة وفق تجربة فان هلمونت هو ..............', en: 'According to Van Helmont’s experiment the key element for tree growth is ..........' }, o: [{ ar: 'الماء', en: 'water' }, { ar: 'التربة', en: 'soil' }, { ar: 'الأملاح المعدنية', en: 'mineral salts' }], r: 0, line: { ar: 'استنتج فان هلمونت أن الماء هو العنصر الأساسي لنمو الشجرة.', en: 'Van Helmont concluded that water is the key element for tree growth.' } },
      { q: { ar: 'يحدث البناء الضوئي في ..............', en: 'Photosynthesis takes place in ..........' }, o: [{ ar: 'البلاستيدات الخضراء', en: 'green plastids' }, { ar: 'الميتوكوندريا', en: 'mitochondria' }, { ar: 'النواة', en: 'the nucleus' }], r: 0, line: { ar: 'البلاستيدات الخضراء في خلايا الأجزاء الخضراء هي موقع البناء الضوئي.', en: 'The chloroplasts in the cells of green parts are the site of photosynthesis.' } },
      { q: { ar: 'البلاستيدات الخضراء توجد بكثرة في ..............', en: 'Green plastids are abundant in ..........' }, o: [{ ar: 'الأوراق والسيقان العشبية', en: 'leaves and herbaceous stems' }, { ar: 'الجذور', en: 'roots' }, { ar: 'الأزهار فقط', en: 'flowers only' }], r: 0, line: { ar: 'توجد في الأجزاء الخضراء مثل الأوراق والسيقان العشبية كما في الملوخية.', en: 'They are found in green parts such as leaves and herbaceous stems, as in molokhia.' } },
      { q: { ar: 'الغشاء المزدوج للبلاستيدة الخضراء ..............', en: 'The double membrane of the chloroplast ..........' }, o: [{ ar: 'يسمح بمرور المواد من البلاستيدة وإليها', en: 'allows substances to move in and out of the plastid' }, { ar: 'يمنع مرور أي مادة', en: 'blocks the passage of any substance' }, { ar: 'يحتوي على الكلوروفيل فقط', en: 'contains chlorophyll only' }], r: 0, line: { ar: 'الغشاء المزدوج يحيط بالبلاستيدة وينظم مرور المواد.', en: 'The double membrane surrounds the plastid and controls the passage of substances.' } },
      { q: { ar: 'السترومة هي ..............', en: 'The stroma is ..........' }, o: [{ ar: 'الفراغ الداخلي المملوء بالسائل ويحتوي إنزيمات التفاعلات غير الضوئية', en: 'the internal fluid-filled space containing the enzymes of the light-independent reactions' }, { ar: 'أغشية الثايلاكويد', en: 'the thylakoid membranes' }, { ar: 'الغشاء الخارجي فقط', en: 'the outer membrane only' }], r: 0, line: { ar: 'السترومة تحتوي معظم الإنزيمات اللازمة للتفاعلات غير الضوئية.', en: 'The stroma contains most of the enzymes for the light-independent reactions.' } },
      { q: { ar: 'التفاعلات الضوئية تحدث في ..............', en: 'The light-dependent reactions take place in ..........' }, o: [{ ar: 'الجرانا (أغشية الثايلاكويد)', en: 'the grana (thylakoid membranes)' }, { ar: 'السترومة', en: 'the stroma' }, { ar: 'النواة', en: 'the nucleus' }], r: 0, line: { ar: 'التفاعلات الضوئية تحدث في الجرانا، وغير الضوئية في السترومة.', en: 'Light-dependent reactions occur in the grana and light-independent ones in the stroma.' } },
      { q: { ar: 'عدد أغشية الثايلاكويد في الجرانوم الواحد يصل إلى ..............', en: 'The number of thylakoids in one granum reaches ..........' }, o: [{ ar: '15 أو أكثر', en: '15 or more' }, { ar: '2 فقط', en: 'only 2' }, { ar: '100 دائمًا', en: 'always 100' }], r: 0, line: { ar: 'الجرانوم يتكون من تراكيب من أغشية الثايلاكويد يصل عددها إلى 15 أو أكثر.', en: 'A granum consists of thylakoid membranes numbering 15 or more.' } },
      { q: { ar: 'امتداد حواف بعض الثايلاكويدات إلى جرانوم مجاور يزيد ..............', en: 'Extensions between thylakoids of adjacent grana increase ..........' }, o: [{ ar: 'مساحة غشاء الثايلاكويد المعرضة للضوء', en: 'the area of thylakoid membrane exposed to light' }, { ar: 'عدد النوى في الخلية', en: 'the number of nuclei in the cell' }, { ar: 'كمية الماء في الخلية', en: 'the amount of water in the cell' }], r: 0, line: { ar: 'الامتدادات تزيد مساحة الغشاء المعرضة للضوء فيزيد امتصاص الضوء.', en: 'The extensions increase the membrane area exposed to light, so more light is absorbed.' } },
      { q: { ar: 'الصبغة الخضراء الموجودة في أغشية الثايلاكويد هي ..............', en: 'The green pigment in the thylakoid membranes is ..........' }, o: [{ ar: 'الكلوروفيل', en: 'chlorophyll' }, { ar: 'الكاروتين', en: 'carotene' }, { ar: 'الهيموجلوبين', en: 'haemoglobin' }], r: 0, line: { ar: 'الكلوروفيل هو الصبغة الخضراء التي تمتص ضوء الشمس.', en: 'Chlorophyll is the green pigment that absorbs sunlight.' } },
      { q: { ar: 'وظيفة الكلوروفيل هي ..............', en: 'The function of chlorophyll is ..........' }, o: [{ ar: 'امتصاص ضوء الشمس وتحويله إلى طاقة كيميائية', en: 'absorbing sunlight and converting it into chemical energy' }, { ar: 'تخزين الماء', en: 'storing water' }, { ar: 'نقل الغذاء في النبات', en: 'transporting food in the plant' }], r: 0, line: { ar: 'الكلوروفيل يمتص الضوء ويُستخدم في التفاعلات الضوئية.', en: 'Chlorophyll absorbs light used in the light-dependent reactions.' } },
      { q: { ar: 'البلاستيدات الملونة توجد في ..............', en: 'Coloured plastids (chromoplasts) are found in ..........' }, o: [{ ar: 'بعض الثمار مثل البرقوق وبتلات الأزهار', en: 'some fruits such as plums and in flower petals' }, { ar: 'الجذور فقط', en: 'roots only' }, { ar: 'البطاطس فقط', en: 'potatoes only' }], r: 0, line: { ar: 'البلاستيدات الملونة في ثمار كالبرقوق وبتلات الأزهار، والعديمة اللون في البطاطس.', en: 'Chromoplasts are in fruits such as plums and in petals; leucoplasts are in potatoes.' } },
      { q: { ar: 'البلاستيدات العديمة اللون توجد في ..............', en: 'Colourless plastids (leucoplasts) are found in ..........' }, o: [{ ar: 'البطاطس والبطاطا', en: 'potatoes and sweet potatoes' }, { ar: 'أوراق الملوخية', en: 'molokhia leaves' }, { ar: 'بتلات الأزهار', en: 'flower petals' }], r: 0, line: { ar: 'البلاستيدات العديمة اللون توجد في البطاطس والبطاطا.', en: 'Leucoplasts are found in potatoes and sweet potatoes.' } },
      { q: { ar: 'نواتج التفاعلات الضوئية تُستَخدم في ..............', en: 'The products of the light-dependent reactions are used in ..........' }, o: [{ ar: 'التفاعلات غير الضوئية', en: 'the light-independent reactions' }, { ar: 'عملية التنفس فقط', en: 'respiration only' }, { ar: 'امتصاص الماء من التربة', en: 'absorbing water from the soil' }], r: 0, line: { ar: 'نواتج المرحلة الضوئية تُستَخدم مع ثاني أكسيد الكربون لتكوين السكر في السترومة.', en: 'The products of the light stage combine with carbon dioxide to form sugar in the stroma.' } },
      { q: { ar: 'الغاز الذي يتصاعد من عملية البناء الضوئي هو ..............', en: 'The gas released from photosynthesis is ..........' }, o: [{ ar: 'الأكسجين', en: 'oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'carbon dioxide' }, { ar: 'النيتروجين', en: 'nitrogen' }], r: 0, line: { ar: 'تحليل الماء في التفاعلات الضوئية ينتج أكسجين يتصاعد.', en: 'Splitting water in the light reactions releases oxygen.' } },
      { q: { ar: 'السكر الناتج من البناء الضوئي يُخزَّن جزئيًا في صورة ..............', en: 'Part of the sugar produced in photosynthesis is stored as ..........' }, o: [{ ar: 'نشا داخل البلاستيدات الخضراء', en: 'starch inside the chloroplasts' }, { ar: 'بروتين في الجذور', en: 'protein in the roots' }, { ar: 'دهون في الأوراق', en: 'fat in the leaves' }], r: 0, line: { ar: 'جزء من الجلوكوز يُخزَّن في صورة نشا داخل البلاستيدات.', en: 'Part of the glucose is stored as starch inside the plastids.' } },
      { q: { ar: 'للكشف عن تكوّن النشا في الأوراق نستخدم ..............', en: 'To detect starch formation in leaves we use ..........' }, o: [{ ar: 'محلول اليود', en: 'iodine solution' }, { ar: 'محلول بندكت', en: 'Benedict’s solution' }, { ar: 'محلول بيوريت', en: 'Biuret solution' }], r: 0, line: { ar: 'اليود يتحول إلى أزرق داكن في وجود النشا.', en: 'Iodine turns dark blue in the presence of starch.' } },
      { q: { ar: 'أي العوامل التالية يؤثر في معدل البناء الضوئي؟', en: 'Which of the following affects the rate of photosynthesis?' }, o: [{ ar: 'شدة الضوء وتركيز ثاني أكسيد الكربون ودرجة الحرارة', en: 'light intensity, carbon dioxide concentration and temperature' }, { ar: 'لون الإناء فقط', en: 'only the colour of the container' }, { ar: 'ارتفاع النبات فقط', en: 'only the height of the plant' }], r: 0, line: { ar: 'معدل البناء الضوئي يتأثر بشدة الضوء وتركيز ثاني أكسيد الكربون ودرجة الحرارة والماء.', en: 'The rate depends on light intensity, carbon dioxide concentration, temperature and water.' } },
      { q: { ar: 'الأكسجين المتصاعد في البناء الضوئي مصدره ..............', en: 'The oxygen released in photosynthesis comes from ..........' }, o: [{ ar: 'تحليل جزيئات الماء', en: 'the splitting of water molecules' }, { ar: 'ثاني أكسيد الكربون', en: 'carbon dioxide' }, { ar: 'التربة', en: 'the soil' }], r: 0, line: { ar: 'في التفاعلات الضوئية يتحلل الماء إلى هيدروجين وأكسجين.', en: 'In the light reactions water is split into hydrogen and oxygen.' } }
    ]
  });

  U.l.push({
    id: 'p2-3-2',
    t: { ar: 'التنفس الخلوي', en: 'Cellular Respiration' },
    sim: 'respiration',
    simAt: 2,
    sec: [
      {
        h: { ar: 'مفهوم التنفس الخلوي', en: 'The concept of cellular respiration' },
        p: [
          { ar: 'التنفس الخلوي هو عملية تحلل الجزيئات الكبيرة للمواد الغذائية مثل الجلوكوز داخل الخلايا الحية في وجود الأكسجين، حيث تُعاد ترتيب الذرات لتكوين جزيئات أصغر من الماء وغاز ثاني أكسيد الكربون، مع إطلاق كمية من الطاقة في صورة جزيئات ATP.', en: 'Cellular respiration is the breakdown of large nutrient molecules such as glucose inside living cells in the presence of oxygen, where the atoms are rearranged into smaller molecules of water and carbon dioxide, releasing energy in the form of ATP molecules.' },
          { ar: 'ويحدث معظم التنفس الخلوي داخل الميتوكوندريا.', en: 'Most cellular respiration takes place inside the mitochondria.' }
        ]
      },
      {
        h: { ar: 'الميتوكوندريا وتركيبها', en: 'Mitochondria and their structure' },
        p: [
          { ar: 'الميتوكوندريا عضيات متخصصة تشبه حبة الفاصوليا، توجد في معظم الخلايا، وتعمل كمحطات للطاقة تُنتج الطاقة من المواد الغذائية.', en: 'Mitochondria are specialized organelles that resemble beans, found in most cells, and work as power stations producing energy from nutrients.' }
        ],
        tbl: {
          head: [{ ar: 'الجزء', en: 'Part' }, { ar: 'وصفه ووظيفته', en: 'Description and function' }],
          rows: [
            [{ ar: 'الغشاء الخارجي', en: 'Outer membrane' }, { ar: 'يحمي مكونات الميتوكوندريا وينظم دخول وخروج المواد', en: 'Protects the components and regulates the entry and exit of substances' }],
            [{ ar: 'الغشاء الداخلي', en: 'Inner membrane' }, { ar: 'يكون انثناءات تُسمى العرف (الكريستي) تزيد مساحة السطح الداخلي فتسمح بإنتاج طاقة أكبر', en: 'Forms folds called cristae that increase the internal surface area so more energy can be produced' }],
            [{ ar: 'الحشوة', en: 'Matrix' }, { ar: 'سائل داخل الغشاء الداخلي يحتوي الإنزيمات التي تحفز التفاعلات داخل الميتوكوندريا', en: 'Fluid inside the inner membrane containing the enzymes that catalyse the reactions inside the mitochondrion' }]
          ]
        },
        note: [{ ar: 'ربط بالوظيفة', en: 'Structure and function' }, { ar: 'يزيد عدد الميتوكوندريا في بعض الخلايا مثل خلايا الكبد والخلايا العضلية التي تحتاج كمية كبيرة من الطاقة.', en: 'The number of mitochondria increases in cells such as liver and muscle cells, which need a large amount of energy.' }]
      },
      {
        h: { ar: 'مراحل التنفس الخلوي', en: 'The stages of cellular respiration' },
        steps: [
          [{ ar: 'المرحلة الأولى: التحلل السكري', en: 'First stage: glycolysis' }, { ar: 'تحدث في السيتوبلازم في غياب أكسجين الهواء الجوي، حيث تتحلل جزيئات الجلوكوز في وجود الماء خلال سلسلة من التفاعلات إلى جزيئين من حمض البيروفيك، مع تكوين طاقة محدودة في صورة جزيئات ATP، ثم يُنقل حمض البيروفيك إلى الميتوكوندريا.', en: 'Takes place in the cytoplasm without atmospheric oxygen: glucose is broken down in the presence of water through a series of reactions into two molecules of pyruvic acid, with limited ATP, and the pyruvic acid passes into the mitochondria.' }],
          [{ ar: 'المرحلة الثانية: داخل الميتوكوندريا', en: 'Second stage: inside the mitochondria' }, { ar: 'تحدث في وجود الأكسجين وتشمل نوعين من التفاعلات: تفاعلات دورة كريبس، وسلسلة نقل الإلكترونات.', en: 'Takes place in the presence of oxygen and includes two kinds of reactions: the Krebs cycle and the electron transport chain.' }],
          [{ ar: 'تفاعلات دورة كريبس', en: 'Krebs cycle reactions' }, { ar: 'مجموعة من التفاعلات تحدث في الحشوة، يتحلل فيها حمض البيروفيك فينتج طاقة محدودة في صورة ATP وغاز ثاني أكسيد الكربون الذي ينتقل إلى الهواء الجوي.', en: 'A group of reactions in the matrix in which pyruvic acid is broken down, producing limited ATP and carbon dioxide gas that passes to the air.' }],
          [{ ar: 'تفاعلات سلسلة نقل الإلكترونات', en: 'Electron transport chain reactions' }, { ar: 'تحدث على الغشاء الداخلي للميتوكوندريا وتشمل الإلكترونات الناتجة من دورة كريبس، وينتج عنها كمية كبيرة من الطاقة في صورة ATP وجزيئات الماء.', en: 'Occur on the inner membrane and involve the electrons from the Krebs cycle, producing a large quantity of ATP and water.' }]
        ],
        note: [{ ar: 'المعادلة الموزونة', en: 'The balanced equation' }, { ar: 'جلوكوز + أكسجين → ثاني أكسيد الكربون + ماء + طاقة ATP، أي C6H12O6 + 6O2 → 6CO2 + 6H2O + طاقة.', en: 'Glucose + oxygen → carbon dioxide + water + ATP energy: C6H12O6 + 6O2 → 6CO2 + 6H2O + energy.' }]
      },
      {
        h: { ar: 'الطاقة والأيض', en: 'Energy and metabolism' },
        p: [
          { ar: 'تحتاج الكائنات الحية إلى الطاقة لتنفيذ جميع العمليات الحيوية اللازمة للحياة، ومنها النمو والحركة، ويحدث ذلك من خلال سلسلة من التفاعلات الكيميائية داخل خلايا الجسم، وتشمل عمليات البناء وعمليات الهدم وتُعرف باسم الأيض.', en: 'Living organisms need energy for all the vital processes needed for survival, including growth and movement, through a series of chemical reactions in the body’s cells; these include anabolism and catabolism, known as metabolism.' }
        ],
        ul: [
          { ar: 'عمليات البناء: تُستهلك فيها طاقة جزيئات ATP في بناء جزيء كبير معقد من جزيئات بسيطة كثيرة، مثل تكوين الجليكوجين من الجلوكوز، وتكوين البروتينات من الأحماض الأمينية، وتكوين ATP من ADP.', en: 'Anabolism: ATP energy is consumed to build a large complex molecule from many simple ones, such as glycogen from glucose, proteins from amino acids, and ATP from ADP.' },
          { ar: 'عمليات الهدم: تُحرر فيها طاقة ATP عن طريق تكسير جزيء كبير بُني سابقًا إلى جزيئات أبسط، مثل تكسير الجلوكوز في التنفس الخلوي، وتكسير البروتينات والجليكوجين في الهضم.', en: 'Catabolism: ATP energy is released by breaking a previously built large molecule into simpler ones, such as glucose breakdown in cellular respiration, and protein and glycogen breakdown in digestion.' }
        ],
        note: [{ ar: 'تطبيق تكنولوجي', en: 'Technological application' }, { ar: 'جهاز تحليل الأيض يعطي بيانات دقيقة عن معدل الأيض في وقت الراحة، مما يساعد في التخطيط الفعال للحمية والتمارين لإنقاص الوزن.', en: 'A metabolic analyser gives accurate data on the resting metabolic rate, which helps plan diet and exercise for weight management.' }]
      }
    ],
    vocab: [['cellular respiration', 'التنفس الخلوي'], ['mitochondria', 'الميتوكوندريا'], ['cristae', 'العرف'], ['matrix', 'الحشوة'], ['glycolysis', 'التحلل السكري'], ['pyruvic acid', 'حمض البيروفيك'], ['Krebs cycle', 'دورة كريبس'], ['electron transport chain', 'سلسلة نقل الإلكترونات'], ['metabolism', 'الأيض'], ['anabolism', 'عمليات البناء'], ['catabolism', 'عمليات الهدم'], ['ATP', 'الأدينوزين ثلاثي الفوسفات']],
    q: [
      { q: { ar: 'التنفس الخلوي هو عملية ..............', en: 'Cellular respiration is the process of ..........' }, o: [{ ar: 'تحلل جزيئات الغذاء داخل الخلايا في وجود الأكسجين مع إطلاق طاقة', en: 'breaking down food molecules inside cells in the presence of oxygen, releasing energy' }, { ar: 'تكوين الغذاء من الماء وثاني أكسيد الكربون', en: 'making food from water and carbon dioxide' }, { ar: 'انتقال الماء من الجذور إلى الأوراق', en: 'moving water from roots to leaves' }], r: 0, line: { ar: 'التنفس الخلوي تحلل الجلوكوز في وجود الأكسجين لتكوين ماء وثاني أكسيد كربون وطاقة ATP.', en: 'Cellular respiration breaks glucose down with oxygen into water, carbon dioxide and ATP.' } },
      { q: { ar: 'يحدث معظم التنفس الخلوي داخل ..............', en: 'Most cellular respiration takes place inside ..........' }, o: [{ ar: 'الميتوكوندريا', en: 'the mitochondria' }, { ar: 'البلاستيدات الخضراء', en: 'the chloroplasts' }, { ar: 'النواة', en: 'the nucleus' }], r: 0, line: { ar: 'الميتوكوندريا هي موقع معظم تفاعلات التنفس الخلوي.', en: 'The mitochondria are the site of most cellular respiration.' } },
      { q: { ar: 'شكل الميتوكوندريا يشبه ..............', en: 'Mitochondria are shaped like ..........' }, o: [{ ar: 'حبة الفاصوليا', en: 'beans' }, { ar: 'حبة العدس', en: 'lentil grains' }, { ar: 'النجوم', en: 'stars' }], r: 0, line: { ar: 'الميتوكوندريا عضيات تشبه حبة الفاصوليا، والبلاستيدات تشبه حبة العدس.', en: 'Mitochondria resemble beans, while plastids resemble lentil grains.' } },
      { q: { ar: 'وظيفة الغشاء الخارجي للميتوكوندريا ..............', en: 'The function of the outer mitochondrial membrane is ..........' }, o: [{ ar: 'حماية المكونات وتنظيم دخول وخروج المواد', en: 'protecting the components and regulating entry and exit of substances' }, { ar: 'إنتاج الطاقة مباشرة', en: 'producing energy directly' }, { ar: 'تكوين الماء فقط', en: 'forming water only' }], r: 0, line: { ar: 'الغشاء الخارجي يحمي مكونات الميتوكوندريا وينظم مرور المواد.', en: 'The outer membrane protects the components and regulates the passage of substances.' } },
      { q: { ar: 'الانثناءات في الغشاء الداخلي للميتوكوندريا تُسمى ..............', en: 'The folds of the inner mitochondrial membrane are called ..........' }, o: [{ ar: 'العرف (الكريستي)', en: 'cristae' }, { ar: 'الجرانا', en: 'grana' }, { ar: 'السترومة', en: 'stroma' }], r: 0, line: { ar: 'العرف تزيد مساحة السطح الداخلي فتزيد إنتاج الطاقة.', en: 'Cristae increase the internal surface area so more energy is produced.' } },
      { q: { ar: 'فائدة انثناءات الغشاء الداخلي للميتوكوندريا هي ..............', en: 'The benefit of the inner membrane folds is ..........' }, o: [{ ar: 'زيادة مساحة السطح الداخلي وإنتاج طاقة أكبر', en: 'increasing the internal surface area and producing more energy' }, { ar: 'تقليل حجم الميتوكوندريا', en: 'reducing the size of the mitochondrion' }, { ar: 'منع دخول الأكسجين', en: 'blocking oxygen entry' }], r: 0, line: { ar: 'زيادة مساحة السطح تسمح بإنتاج طاقة أكبر بكفاءة عالية.', en: 'A larger surface area allows more energy to be produced efficiently.' } },
      { q: { ar: 'الحشوة في الميتوكوندريا تحتوي على ..............', en: 'The matrix of the mitochondrion contains ..........' }, o: [{ ar: 'الإنزيمات التي تحفز التفاعلات داخلها', en: 'the enzymes that catalyse the reactions inside it' }, { ar: 'الكلوروفيل', en: 'chlorophyll' }, { ar: 'الحمض النووي فقط', en: 'DNA only' }], r: 0, line: { ar: 'الحشوة سائل داخل الغشاء الداخلي يحتوي إنزيمات التفاعلات.', en: 'The matrix is the fluid inside the inner membrane containing the reaction enzymes.' } },
      { q: { ar: 'تزداد أعداد الميتوكوندريا في خلايا ..............', en: 'Mitochondria are more numerous in .......... cells' }, o: [{ ar: 'الكبد والعضلات', en: 'liver and muscle' }, { ar: 'العظام', en: 'bone' }, { ar: 'الجلد', en: 'skin' }], r: 0, line: { ar: 'خلايا الكبد والعضلات تحتاج كمية كبيرة من الطاقة فتزداد فيها الميتوكوندريا.', en: 'Liver and muscle cells need a lot of energy, so they have more mitochondria.' } },
      { q: { ar: 'المرحلة الأولى من التنفس الخلوي تحدث في ..............', en: 'The first stage of cellular respiration takes place in ..........' }, o: [{ ar: 'السيتوبلازم في غياب أكسجين الهواء الجوي', en: 'the cytoplasm without atmospheric oxygen' }, { ar: 'داخل الميتوكوندريا في وجود الأكسجين', en: 'the mitochondria with oxygen' }, { ar: 'داخل النواة', en: 'the nucleus' }], r: 0, line: { ar: 'التحلل السكري يحدث في السيتوبلازم ولا يحتاج أكسجين الهواء الجوي.', en: 'Glycolysis occurs in the cytoplasm and does not need atmospheric oxygen.' } },
      { q: { ar: 'ناتج تحلل جزيء الجلوكوز في المرحلة الأولى هو ..............', en: 'The product of glucose breakdown in the first stage is ..........' }, o: [{ ar: 'جزيئان من حمض البيروفيك', en: 'two molecules of pyruvic acid' }, { ar: 'جزيء واحد من حمض البيروفيك', en: 'one molecule of pyruvic acid' }, { ar: 'ثلاثة جزيئات من الماء', en: 'three water molecules' }], r: 0, line: { ar: 'الجلوكوز يتحلل إلى جزيئين من حمض البيروفيك مع طاقة محدودة في صورة ATP.', en: 'Glucose breaks into two pyruvic acid molecules with limited ATP.' } },
      { q: { ar: 'حمض البيروفيك الناتج من المرحلة الأولى ينتقل إلى ..............', en: 'The pyruvic acid from the first stage moves to ..........' }, o: [{ ar: 'الميتوكوندريا', en: 'the mitochondria' }, { ar: 'البلاستيدات الخضراء', en: 'the chloroplasts' }, { ar: 'الغشاء الخلوي', en: 'the cell membrane' }], r: 0, line: { ar: 'حمض البيروفيك ينتقل إلى الميتوكوندريا لإكمال التفاعلات.', en: 'Pyruvic acid moves into the mitochondria to complete the reactions.' } },
      { q: { ar: 'تفاعلات دورة كريبس تحدث في ..............', en: 'Krebs cycle reactions take place in ..........' }, o: [{ ar: 'حشوة الميتوكوندريا', en: 'the mitochondrial matrix' }, { ar: 'السيتوبلازم', en: 'the cytoplasm' }, { ar: 'الغشاء الخارجي للميتوكوندريا', en: 'the outer mitochondrial membrane' }], r: 0, line: { ar: 'دورة كريبس تحدث في الحشوة ويتحلل فيها حمض البيروفيك.', en: 'The Krebs cycle occurs in the matrix, where pyruvic acid is broken down.' } },
      { q: { ar: 'الغاز الناتج من دورة كريبس وينتقل إلى الهواء الجوي هو ..............', en: 'The gas produced by the Krebs cycle that passes into the air is ..........' }, o: [{ ar: 'ثاني أكسيد الكربون', en: 'carbon dioxide' }, { ar: 'الأكسجين', en: 'oxygen' }, { ar: 'الهيدروجين', en: 'hydrogen' }], r: 0, line: { ar: 'دورة كريبس تنتج ATP وثاني أكسيد الكربون.', en: 'The Krebs cycle produces ATP and carbon dioxide.' } },
      { q: { ar: 'سلسلة نقل الإلكترونات تحدث على ..............', en: 'The electron transport chain occurs on ..........' }, o: [{ ar: 'الغشاء الداخلي للميتوكوندريا', en: 'the inner mitochondrial membrane' }, { ar: 'السيتوبلازم', en: 'the cytoplasm' }, { ar: 'الغشاء الخارجي للميتوكوندريا', en: 'the outer mitochondrial membrane' }], r: 0, line: { ar: 'سلسلة نقل الإلكترونات تحدث على الغشاء الداخلي وتنتج كمية كبيرة من ATP والماء.', en: 'The electron transport chain occurs on the inner membrane and produces much ATP and water.' } },
      { q: { ar: 'أكبر كمية من الطاقة في التنفس الخلوي تنتج في ..............', en: 'The largest quantity of energy in cellular respiration is produced in ..........' }, o: [{ ar: 'تفاعلات سلسلة نقل الإلكترونات', en: 'the electron transport chain reactions' }, { ar: 'المرحلة الأولى في السيتوبلازم', en: 'the first stage in the cytoplasm' }, { ar: 'دورة كريبس فقط', en: 'the Krebs cycle only' }], r: 0, line: { ar: 'سلسلة نقل الإلكترونات تنتج كمية كبيرة من ATP، ودورة كريبس طاقة محدودة.', en: 'The electron transport chain yields much ATP while the Krebs cycle yields limited ATP.' } },
      { q: { ar: 'المعادلة الموزونة للتنفس الخلوي هي ..............', en: 'The balanced equation of cellular respiration is ..........' }, o: [{ ar: 'C6H12O6 + 6O2 → 6CO2 + 6H2O + طاقة', en: 'C6H12O6 + 6O2 → 6CO2 + 6H2O + energy' }, { ar: '6CO2 + 6H2O → C6H12O6 + 6O2', en: '6CO2 + 6H2O → C6H12O6 + 6O2' }, { ar: 'C6H12O6 → 6CO2 + 6O2', en: 'C6H12O6 → 6CO2 + 6O2' }], r: 0, line: { ar: 'التنفس الخلوي يستهلك الجلوكوز والأكسجين وينتج ثاني أكسيد الكربون والماء والطاقة.', en: 'Cellular respiration uses glucose and oxygen to produce carbon dioxide, water and energy.' } },
      { q: { ar: 'الماء الناتج في التنفس الخلوي يتكون في ..............', en: 'The water produced in cellular respiration forms in ..........' }, o: [{ ar: 'تفاعلات سلسلة نقل الإلكترونات', en: 'the electron transport chain reactions' }, { ar: 'المرحلة الأولى في السيتوبلازم', en: 'the first stage in the cytoplasm' }, { ar: 'دورة كريبس', en: 'the Krebs cycle' }], r: 0, line: { ar: 'سلسلة نقل الإلكترونات تنتج طاقة كبيرة و ماء.', en: 'The electron transport chain produces much energy and water.' } },
      { q: { ar: 'عمليات البناء هي عمليات ..............', en: 'Anabolism processes are those in which ..........' }, o: [{ ar: 'تُستهلك فيها طاقة ATP لبناء جزيء كبير من جزيئات بسيطة', en: 'ATP energy is consumed to build a large molecule from simple ones' }, { ar: 'تُحرر فيها طاقة بتكسير جزيء كبير', en: 'energy is released by breaking a large molecule' }, { ar: 'لا تحتاج طاقة', en: 'no energy is needed' }], r: 0, line: { ar: 'البناء يستهلك الطاقة مثل تكوين الجليكوجين من الجلوكوز.', en: 'Anabolism consumes energy, as in making glycogen from glucose.' } },
      { q: { ar: 'تكسير الجلوكوز في التنفس الخلوي مثال على ..............', en: 'Breaking down glucose in cellular respiration is an example of ..........' }, o: [{ ar: 'عمليات الهدم', en: 'catabolism' }, { ar: 'عمليات البناء', en: 'anabolism' }, { ar: 'البناء الضوئي', en: 'photosynthesis' }], r: 0, line: { ar: 'الهدم يُحرر الطاقة بتكسير جزيء كبير إلى أبسط، مثل تكسير الجلوكوز.', en: 'Catabolism releases energy by breaking a large molecule into simpler ones, as with glucose.' } },
      { q: { ar: 'تكوين البروتينات من الأحماض الأمينية مثال على ..............', en: 'Forming proteins from amino acids is an example of ..........' }, o: [{ ar: 'عمليات البناء', en: 'anabolism' }, { ar: 'عمليات الهدم', en: 'catabolism' }, { ar: 'التنفس الخلوي', en: 'cellular respiration' }], r: 0, line: { ar: 'بناء جزيء كبير من جزيئات بسيطة يستهلك طاقة ATP فهو من عمليات البناء.', en: 'Building a large molecule from simple ones consumes ATP, so it is anabolism.' } },
      { q: { ar: 'تكوين ATP من ADP مثال على عملية ..............', en: 'Forming ATP from ADP is an example of ..........' }, o: [{ ar: 'بناء', en: 'anabolism' }, { ar: 'هدم', en: 'catabolism' }, { ar: 'هضم', en: 'digestion' }], r: 0, line: { ar: 'تكوين ATP من ADP من أمثلة عمليات البناء التي تستهلك الطاقة.', en: 'Forming ATP from ADP is an example of an anabolic process consuming energy.' } },
      { q: { ar: 'أي مما يلي عملية هدم؟', en: 'Which of the following is a catabolic process?' }, o: [{ ar: 'تحويل الدهون إلى طاقة', en: 'Converting fats into energy' }, { ar: 'التئام الجروح', en: 'Wound healing' }, { ar: 'تحويل الأحماض الأمينية إلى بروتينات', en: 'Converting amino acids into proteins' }], r: 0, line: { ar: 'تحويل الدهون إلى طاقة تكسير لجزيء كبير وتحرير طاقة، فهو هدم.', en: 'Converting fats into energy breaks a large molecule and releases energy, so it is catabolism.' } }
    ]
  });
})();

/* ===== تجارب تفاعلية — الصف الثاني الإعدادي: الوحدة الثالثة (انتقال الطاقة) ===== */
(function () {
  var S = window.P2SIM, H = window.P2H;
  function T(isAr, ar, en) { return isAr ? ar : en; }

  /* --- النشا والضوء في البناء الضوئي --- */
  S.starch = function (st, isAr) {
    var light = st.d !== '1', iod = st.go === '1';
    var s = '<rect width="300" height="190" fill="#eef7fb" rx="14"/>';
    if (light) {
      for (var r = 0; r < 4; r++) {
        s += '<line x1="' + (18 + r * 5) + '" y1="' + (22 + r * 16) + '" x2="' + (66 + r * 5) + '" y2="' + (36 + r * 16) + '" stroke="#f0a800" stroke-width="3" stroke-linecap="round" class="p2beam" style="animation-delay:-' + (r * .25) + 's"/>';
      }
      s += '<circle cx="30" cy="26" r="14" fill="#ffc83d" opacity=".9"/>';
    } else {
      s += '<rect x="0" y="0" width="300" height="190" fill="#2b2f4a" opacity=".28" rx="14"/>';
      s += '<text x="30" y="34" font-size="12" font-weight="700" fill="#4a4f6b">' + T(isAr, 'ظلام', 'dark') + '</text>';
    }
    /* الورقة */
    var leafBase = iod ? (light ? '#3b5bb5' : '#c9a227') : '#7bc96f';
    var leafCov = iod ? '#c9a227' : '#7bc96f';
    s += '<path d="M92 96 q46-46 104-14 q10 44-46 62 q-46 6-58-48 z" fill="' + leafBase + '" stroke="#3f7a37" stroke-width="2"/>';
    s += '<line x1="104" y1="104" x2="182" y2="128" stroke="#3f7a37" stroke-width="2"/>';
    /* الجزء المحجوب بقطعة كرتون */
    s += '<path d="M140 70 q26 4 30 30 q4 26-16 32 q-22-4-24-32 q-2-24 10-30 z" fill="' + leafCov + '" stroke="#3f7a37" stroke-width="2" stroke-dasharray="4 3"/>';
    s += '<rect x="128" y="60" width="52" height="16" rx="4" fill="#a9793f" stroke="#6d4d22" stroke-width="1.5"/>';
    s += '<text x="154" y="72" font-size="9" fill="#fff" text-anchor="middle">' + T(isAr, 'محجوب', 'covered') + '</text>';
    if (iod) s += '<circle cx="150" cy="150" r="4" fill="#3b5bb5" class="p2mv" style="--fx:0px;--fy:-18px;--tx:0px;--ty:0px;--fo:0"/>';
    s += '<text x="150" y="182" font-size="10" fill="#585254" text-anchor="middle">' + T(isAr, 'ورقة نبات + محلول يود', 'plant leaf + iodine') + '</text>';
    var line = !iod
      ? T(isAr, 'الورقة على النبات، وجزء منها محجوب. اضغط «أضف اليود» لتكشف عن النشا.', 'The leaf is on the plant with part of it covered. Press "Add iodine" to test for starch.')
      : (light
        ? T(isAr, 'يتحول الجزء المعرض للضوء إلى أزرق داكن، ولا يتكون النشا في الجزء المحجوب عن الضوء.', 'The part exposed to light turns dark blue, and no starch forms in the part kept away from the light.')
        : T(isAr, 'في الظلام لا يتكون النشا، فلا يتحول لون الورقة إلى الأزرق الداكن.', 'In the dark no starch forms, so the leaf does not turn dark blue.'));
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: اكشف عن النشا في ورقة معرضة للضوء وأخرى محجوبة', 'Try it: test a leaf in the light and a covered part for starch')) +
      H.row(T(isAr, 'ظروف النبات', 'Plant conditions'),
        H.btn('starch', 'd', '0', T(isAr, 'في الضوء', 'In the light'), light) +
        H.btn('starch', 'd', '1', T(isAr, 'في الظلام', 'In the dark'), !light)) +
      H.st(s, 190) +
      '<div class="btns">' + H.btn('starch', 'go', iod ? '0' : '1', iod ? T(isAr, 'أعد', 'Reset') : T(isAr, 'أضف اليود', 'Add iodine'), true) + '</div>' +
      H.res('<p>' + line + '</p>') + '</div>';
  };

  /* --- مراحل التنفس الخلوي --- */
  S.respiration = function (st, isAr) {
    var k = Math.max(0, Math.min(2, +(st.k || 0)));
    var s = '<rect width="300" height="190" fill="#eef7fb" rx="14"/>';
    /* الخلية */
    s += '<rect x="18" y="22" width="264" height="146" rx="26" fill="#e6f4ff" stroke="#7aa8c4" stroke-width="2"/>';
    s += '<text x="30" y="40" font-size="10" fill="#4a6a7d">' + T(isAr, 'السيتوبلازم', 'cytoplasm') + '</text>';
    /* الجلوكوز */
    if (k === 0) {
      s += '<circle cx="70" cy="90" r="11" fill="#f08a24" class="p2jig" style="--jx:3px;--jy:2px;--jd:1.4s"/>';
      s += '<text x="70" y="94" font-size="9" fill="#fff" text-anchor="middle">C₆</text>';
      s += '<circle cx="70" cy="140" r="4" fill="#e8554e" class="p2rise" style="animation-delay:-.4s"/>';
      s += '<circle cx="86" cy="144" r="4" fill="#e8554e" class="p2rise" style="animation-delay:-1.1s"/>';
    }
    /* الميتوكوندريا */
    s += '<ellipse cx="196" cy="104" rx="62" ry="42" fill="#ffe9c9" stroke="#f08a24" stroke-width="2.5"/>';
    s += '<path d="M150 92 q22 10 44 0 q22-10 44 0" fill="none" stroke="#f08a24" stroke-width="2"/>';
    s += '<path d="M150 112 q22 10 44 0 q22-10 44 0" fill="none" stroke="#f08a24" stroke-width="2"/>';
    s += '<text x="196" y="184" font-size="10" fill="#8a5a1f" text-anchor="middle">' + T(isAr, 'الميتوكوندريا', 'mitochondrion') + '</text>';
    /* إبراز المكان النشط */
    if (k === 0) {
      s += '<circle cx="196" cy="104" r="64" fill="none" stroke="#19b5a5" stroke-width="2.5" stroke-dasharray="6 6" opacity=".35"/>';
      s += '<path d="M92 90 q46 -10 84 6" fill="none" stroke="#f08a24" stroke-width="3" stroke-dasharray="5 5" marker-end="url(#p2ar2)"/>';
    } else if (k === 1) {
      s += '<ellipse cx="196" cy="104" rx="40" ry="24" fill="#fff" opacity=".55"/>';
      s += '<text x="196" y="108" font-size="10" font-weight="700" fill="#8a5a1f" text-anchor="middle">' + T(isAr, 'الحشوة', 'matrix') + '</text>';
      s += '<circle cx="196" cy="70" r="4" fill="#8a8486" class="p2rise" style="animation-delay:-.3s"/>';
      s += '<circle cx="210" cy="70" r="4" fill="#8a8486" class="p2rise" style="animation-delay:-1s"/>';
    } else {
      s += '<ellipse cx="196" cy="104" rx="58" ry="38" fill="none" stroke="#19b5a5" stroke-width="4"/>';
      for (var p = 0; p < 5; p++) s += '<circle cx="' + (168 + p * 14) + '" cy="' + (104 + (p % 2 ? -18 : 18)) + '" r="4" fill="#ffd34d" class="p2pop" style="animation-delay:' + (p * .12) + 's"/>';
      s += '<circle cx="196" cy="62" r="5" fill="#2f8fe0" class="p2rise" style="animation-delay:-.6s"/>';
    }
    s += '<defs><marker id="p2ar2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#f08a24"/></marker></defs>';
    var L = [
      T(isAr, 'التحلل السكري: يحدث في السيتوبلازم في غياب أكسجين الهواء الجوي، ويتحلل الجلوكوز في وجود الماء إلى جزيئين من حمض البيروفيك مع تكوين طاقة محدودة في صورة ATP.',
        'Glycolysis: it happens in the cytoplasm without oxygen from the air; glucose breaks down into two pyruvic acid molecules and a small amount of ATP is made.'),
      T(isAr, 'دورة كريبس: تحدث في حشوة الميتوكوندريا، ويتحلل فيها حمض البيروفيك فينتج طاقة محدودة في صورة ATP وغاز ثاني أكسيد الكربون.',
        'The Krebs cycle: it happens in the mitochondrial matrix; pyruvic acid breaks down and a small amount of ATP and carbon dioxide are produced.'),
      T(isAr, 'سلسلة نقل الإلكترونات: تحدث على الغشاء الداخلي للميتوكوندريا، وينتج عنها كمية كبيرة من الطاقة في صورة ATP وجزيئات الماء.',
        'The electron transport chain: it happens on the inner mitochondrial membrane and releases a large amount of energy as ATP, together with water.')
    ];
    var energy = [T(isAr, 'طاقة محدودة', 'a little energy'), T(isAr, 'طاقة محدودة', 'a little energy'), T(isAr, 'كمية كبيرة من الطاقة', 'a large amount of energy')];
    var width = k === 2 ? 190 : 70;
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: تنقّل بين مراحل التنفس الخلوي وشاهد أين تحدث وكم طاقة تنتج', 'Try it: step through the stages of cellular respiration')) +
      H.row(T(isAr, 'المرحلة', 'Stage'),
        H.btn('respiration', 'k', '0', T(isAr, 'التحلل السكري', 'Glycolysis'), k === 0) +
        H.btn('respiration', 'k', '1', T(isAr, 'دورة كريبس', 'Krebs cycle'), k === 1) +
        H.btn('respiration', 'k', '2', T(isAr, 'سلسلة نقل الإلكترونات', 'Electron transport'), k === 2)) +
      H.st(s, 190) +
      '<div class="stage" dir="ltr"><svg viewBox="0 0 300 34" role="img"><rect x="10" y="10" width="280" height="14" rx="7" fill="#eef3ff"/><rect x="10" y="10" width="' + width + '" height="14" rx="7" fill="#f08a24" class="p2grow" style="--g0:.12"/></svg></div>' +
      H.res('<p class="win">' + energy[k] + '</p><p>' + L[k] + '</p>') + '</div>';
  };
})();
