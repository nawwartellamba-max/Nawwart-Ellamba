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
        ul: [
          { ar: 'اعتقد معظم العلماء حتى القرن السابع عشر أن النباتات تحصل على غذائها من التربة، حتى أجرى العالم البلجيكي فان هلمونت تجربته التي سُميت باسمه.', en: 'Most scientists believed until the seventeenth century that plants get their nutrients from the soil, until the Belgian scientist Van Helmont carried out the experiment named after him.' },
          { ar: 'أخذ شتلة من شجر الصفصاف كتلتها 2.2 كجم وزرعها في أصيص به 90 كجم من التربة الجافة، وسقاها خمس سنوات دون إضافة أي مواد أخرى، ثم وزن الشجرة والتربة مرة أخرى فوجد أن كتلة الشجرة أصبحت 75 كجم، وأن كتلة التربة لم تنقص إلا بمقدار 55 جرامًا فقط (تقريبًا نفس الكتلة).', en: 'He took a willow sapling of mass 2.2 kg and planted it in a pot containing 90 kg of dry soil, watered it for five years without adding anything else, then weighed the tree and the soil again: the tree had become 75 kg while the soil had decreased by only 55 g, almost unchanged.' },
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
        ul: [
          { ar: 'تتكون عملية البناء الضوئي من مرحلتين: التفاعلات الضوئية التي تحدث في الجرانا وتحتاج إلى ضوء، والتفاعلات غير الضوئية التي تحدث في السترومة ولا تحتاج إلى ضوء مباشر.', en: 'Photosynthesis has two stages: the light-dependent reactions in the grana, which need light, and the light-independent reactions in the stroma, which do not need light directly.' },
          { ar: 'في التفاعلات الضوئية تمتص صبغة الكلوروفيل ضوء الشمس، ويُستَخدم جزء من هذه الطاقة في تحليل جزيئات الماء إلى هيدروجين وأكسجين، فيتصاعد الأكسجين ويتكون مركب ناتج يُستَخدم في المرحلة التالية.', en: 'In the light-dependent reactions chlorophyll absorbs sunlight, and part of this energy is used to split water molecules into hydrogen and oxygen; oxygen is released and a product forms that is used in the next stage.' },
          { ar: 'وفي التفاعلات غير الضوئية تُستَخدم نواتج المرحلة الأولى مع ثاني أكسيد الكربون لتكوين السكر (الجلوكوز)، ويُخزَّن جزء منه في صورة نشا داخل البلاستيدات الخضراء.', en: 'In the light-independent reactions the products of the first stage combine with carbon dioxide to form sugar (glucose), part of which is stored as starch inside the chloroplasts.' }
        ],
        note: [{ ar: 'معادلة البناء الضوئي', en: 'The photosynthesis equation' }, { ar: 'ثاني أكسيد الكربون + الماء → جلوكوز + أكسجين، في وجود الضوء والكلوروفيل.', en: 'Carbon dioxide + water → glucose + oxygen, in the presence of light and chlorophyll.' }]
      },
      {
        h: { ar: 'تكوين النشا وعوامل تؤثر في البناء الضوئي', en: 'Formation of starch and factors affecting photosynthesis' },
        ul: [
          { ar: 'يمكن الكشف عن تكوّن النشا في الأوراق المعرضة للضوء بمحلول اليود الذي يتحول إلى أزرق داكن، ولا يتكون النشا في الأجزاء المحجوبة عن الضوء.', en: 'The formation of starch in leaves exposed to light can be detected with iodine solution, which turns dark blue, while starch does not form in parts kept away from light.' },
          { ar: 'ويتأثر معدل البناء الضوئي بعدة عوامل، أهمها: شدة الضوء، وتركيز ثاني أكسيد الكربون، ودرجة الحرارة المناسبة للإنزيمات، والماء.', en: 'The rate of photosynthesis is affected by several factors, the most important being light intensity, carbon dioxide concentration, a temperature suitable for the enzymes, and water.' }
        ],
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
        ul: [
          { ar: 'التنفس الخلوي هو عملية تحلل الجزيئات الكبيرة للمواد الغذائية مثل الجلوكوز داخل الخلايا الحية في وجود الأكسجين، حيث تُعاد ترتيب الذرات لتكوين جزيئات أصغر من الماء وغاز ثاني أكسيد الكربون،', en: 'Cellular respiration is the breakdown of large nutrient molecules such as glucose inside living cells in the presence of oxygen, where the atoms are rearranged into smaller molecules of' },
          { ar: 'مع إطلاق كمية من الطاقة في صورة جزيئات ATP.', en: 'water and carbon dioxide, releasing energy in the form of ATP molecules.' },
          { ar: 'ويحدث معظم التنفس الخلوي داخل الميتوكوندريا.', en: 'Most cellular respiration takes place inside the mitochondria.' }
        ],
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
        ul: [
          { ar: 'تحتاج الكائنات الحية إلى الطاقة لتنفيذ جميع العمليات الحيوية اللازمة للحياة، ومنها النمو والحركة، ويحدث ذلك من خلال سلسلة من التفاعلات الكيميائية داخل خلايا الجسم،', en: 'Living organisms need energy for all the vital processes needed for survival, including growth and movement, through a series of chemical reactions in the body’s cells; these include' },
          { ar: 'وتشمل عمليات البناء وعمليات الهدم وتُعرف باسم الأيض.', en: 'anabolism and catabolism, known as metabolism.' },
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


/* ===== ترقية التجارب: حركة مستمرة + صوت + سؤالان لكل تجربة ===== */
/* ===== محرّك تجارب الإعدادي: حركة مستمرة + صوت + سؤالان لكل تجربة =====
   نسخة كاملة داخل كل ملف، بحراسة حتى لا يتعرّف المحرّك مرتين. */
(function () {
  var NS = 'p2x', PK = 'p2', SIMG = 'P2SIM', XG = 'P2X';
  if (window[XG]) return;
  var S = window[SIMG] || {};
  var SC = {}, ANS = {}, RAF = {};
  var AC = window.AudioContext || window.webkitAudioContext;
  var SND = { ctx: null, master: null, hum: null, muted: false, owner: null };
  try { SND.muted = localStorage.getItem(NS + '-snd') === '0'; } catch (e) {}
  var RM = false;
  try { RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
  var C = { ink: '#22303c', line: '#46596a', soft: '#8a97a3', grid: '#e3e8ec', bg: '#f5f7f9', blue: '#2f6f9f', green: '#1f6f5c', warm: '#a05a2c', red: '#9c3b34', paper: '#ffffff' };
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- الصوت ---------- */
  function actx() {
    if (SND.ctx || !AC) return SND.ctx;
    try { SND.ctx = new AC(); SND.master = SND.ctx.createGain(); SND.master.gain.value = 0.8; SND.master.connect(SND.ctx.destination); } catch (e) { SND.ctx = null; }
    return SND.ctx;
  }
  function wake() { var c = actx(); if (c && c.state === 'suspended' && c.resume) { try { c.resume(); } catch (e) {} } return c; }
  function tone(f, dur, type, gain, to) {
    if (SND.muted) return;
    var c = wake(); if (!c) return;
    var t0 = c.currentTime + 0.01, o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.05, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(SND.master); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function hum(f, gain, owner) {
    if (SND.muted) return;
    var c = wake(); if (!c) return;
    humStop();
    var o = c.createOscillator(), g = c.createGain();
    o.type = 'triangle'; o.frequency.value = f || 220;
    g.gain.value = 0.0001;
    o.connect(g); g.connect(SND.master); o.start();
    g.gain.linearRampToValueAtTime(gain || 0.04, c.currentTime + 0.06);
    SND.hum = { o: o, g: g }; SND.owner = owner || null;
  }
  function humLevel(v) { if (!SND.hum || !SND.ctx) return; try { SND.hum.g.gain.setTargetAtTime(Math.max(0.0001, v), SND.ctx.currentTime, 0.04); } catch (e) {} }
  function humStop() {
    if (!SND.hum) return;
    var h = SND.hum, c = SND.ctx; SND.hum = null; SND.owner = null;
    try { h.g.gain.setTargetAtTime(0.0001, c.currentTime, 0.02); h.o.stop(c.currentTime + 0.14); } catch (e) {}
  }
  function muteIcon(off) {
    return '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3L11 6v12l-4-3.5H4z"/>' + (off ? '<line x1="16" y1="9" x2="21" y2="15"/><line x1="21" y1="9" x2="16" y2="15"/>' : '<path d="M15.5 8.6a5 5 0 0 1 0 6.8"/><path d="M18.3 6.2a8.6 8.6 0 0 1 0 11.6"/>') + '</svg>';
  }

  /* ---------- أدوات الرسم ---------- */
  function at(o) { var s = '', k; for (k in o) if (o.hasOwnProperty(k) && o[k] != null) s += ' ' + k + '="' + o[k] + '"'; return s; }
  function st0(o) {
    return at({
      fill: o.fill == null ? 'none' : o.fill,
      stroke: o.stroke == null ? 'none' : o.stroke,
      'stroke-width': o.sw == null ? 1.6 : o.sw,
      'stroke-dasharray': o.dash, 'stroke-linecap': o.cap, opacity: o.op, class: o.cls, transform: o.tr
    });
  }
  var K = {
    C: C,
    esc: esc,
    t: function (x, y, s, o) {
      o = o || {};
      return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 11) + '" font-weight="' + (o.fw || 600) + '" fill="' + (o.fill || C.ink) + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.cls ? ' class="' + o.cls + '"' : '') + (o.op != null ? ' opacity="' + o.op + '"' : '') + (o.style ? ' style="' + o.style + '"' : '') + '>' + esc(s) + '</text>';
    },
    ln: function (x1, y1, x2, y2, o) { o = o || {}; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + st0(o) + (o.cls ? '' : '') + '/>'; },
    rc: function (x, y, w, h, o) { o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx == null ? 2 : o.rx) + '"' + st0(o) + '/>'; },
    ci: function (cx, cy, r, o) { o = o || {}; return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + st0(o) + '/>'; },
    pa: function (d, o) { o = o || {}; return '<path d="' + d + '"' + st0(o) + '/>'; },
    ar: function (x1, y1, x2, y2, o) {
      o = o || {};
      var a = Math.atan2(y2 - y1, x2 - x1), h = o.head || 6, col = o.stroke || C.line, sw = o.sw == null ? 1.8 : o.sw;
      var bx = x2 - Math.cos(a) * h, by = y2 - Math.sin(a) * h;
      var p1 = [bx - Math.sin(a) * h * 0.55, by + Math.cos(a) * h * 0.55], p2 = [bx + Math.sin(a) * h * 0.55, by - Math.cos(a) * h * 0.55];
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" stroke="' + col + '" stroke-width="' + sw + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + '/>' +
        '<polygon points="' + x2 + ',' + y2 + ' ' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1) + '" fill="' + col + '"' + (o.cls ? ' class="' + o.cls + '"' : '') + '/>';
    },
    tag: function (x, y, s, o) {
      o = o || {};
      var w = o.w || (String(s).length * 5.6 + 12), fs = o.fs || 10.5;
      return '<g><rect x="' + (x - w / 2) + '" y="' + (y - 9) + '" width="' + w + '" height="18" rx="4" fill="' + (o.fill || '#ffffff') + '" stroke="' + (o.stroke || C.grid) + '" stroke-width="1"/>' +
        K.t(x, y + 3.6, s, { fs: fs, fw: 700, fill: o.color || C.ink }) + '</g>';
    },
    /* صندوق بيانات: عنوان + أسطر */
    box: function (x, y, w, lines, o) {
      o = o || {};
      var h = o.h || (18 + lines.length * 15), s = K.rc(x, y, w, h, { fill: o.fill || '#ffffff', stroke: o.stroke || '#c9d3da', sw: 1.2, rx: 5 });
      lines.forEach(function (ln, i) {
        s += K.t(x + 8, y + 17 + i * 15, ln[0], { fs: ln[2] || 10.5, fw: ln[3] == null ? 600 : ln[3], fill: ln[1] || C.ink, anchor: 'start' });
      });
      return s;
    },
    /* رسم بياني: محوران + شبكة */
    axes: function (x, y, w, h, o) {
      o = o || {};
      var s = '';
      for (var i = 0; i <= (o.ny || 4); i++) s += K.ln(x, y + h * i / (o.ny || 4), x + w, y + h * i / (o.ny || 4), { stroke: C.grid, sw: 1, dash: '3 4' });
      s += K.ar(x, y + h, x + w + 4, y + h, { stroke: C.line, sw: 1.6, head: 5 });
      s += K.ar(x, y + h, x, y - 4, { stroke: C.line, sw: 1.6, head: 5 });
      if (o.xl) s += K.t(x + w / 2, y + h + 15, o.xl, { fs: 10, fw: 700, fill: C.line });
      if (o.yl) s += '<text x="' + (x - 6) + '" y="' + (y + h / 2) + '" font-size="10" font-weight="700" fill="' + C.line + '" text-anchor="middle" transform="rotate(-90 ' + (x - 6) + ' ' + (y + h / 2) + ')">' + esc(o.yl) + '</text>';
      return s;
    },
    cl: function (v, a, b) { return v < a ? a : v > b ? b : v; },
    lp: function (a, b, t) { return a + (b - a) * t; },
    ease: function (t) { t = K.cl(t, 0, 1); return 1 - (1 - t) * (1 - t); },
    /* تدرّج 0→1 يبدأ عند start ويستمر dur ثم يثبت عند 1 */
    seq: function (sec, start, dur) { return K.ease((sec - start) / (dur || 0.6)); },
    /* نبضة دورية 0..1 */
    pulse: function (sec, period) { return 0.5 + 0.5 * Math.sin(sec * Math.PI * 2 / (period || 2)); },
    q: function (el, sel) { return el ? el.querySelectorAll(sel) : []; },
    at: function (el, sel, attrs) { var n = K.q(el, sel), i, k; for (i = 0; i < n.length; i++) for (k in attrs) if (attrs.hasOwnProperty(k)) n[i].setAttribute(k, attrs[k]); },
    op: function (el, sel, v) { K.at(el, sel, { opacity: v }); },
    txt: function (el, sel, v) { var n = K.q(el, sel), i; for (i = 0; i < n.length; i++) n[i].textContent = v; }
  };

  /* ---------- تنسيقات ---------- */
  if (!document.getElementById(NS + '-css')) {
    var stl = document.createElement('style');
    stl.id = NS + '-css';
    stl.textContent =
      '.' + NS + '-bar{display:flex;align-items:center;gap:10px}' +
      '.' + NS + '-bar .simtitle{flex:1 1 auto;margin:0}' +
      '.' + NS + '-mute{flex:none;min-height:42px;min-width:44px;padding:0 10px;border-radius:21px;border:2px solid #d3dae0;background:#fff;color:#22303c;font:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}' +
      '.' + NS + '-mute[aria-pressed="true"]{background:#f4e8e7;border-color:#9c3b34;color:#8d2f28}' +
      '.' + NS + '-quiz{margin-top:4px;border-top:2px solid #e3e8ec;padding-top:12px;display:grid;gap:14px}' +
      '.' + NS + '-qh{margin:0;font-weight:800;color:#1f6f5c;font-size:16px}' +
      '.' + NS + '-qq{margin:0 0 8px;font-weight:700;line-height:1.7;font-size:15.5px}' +
      '.' + NS + '-fb{margin-top:9px;padding:10px 12px;border-radius:12px;background:#fdf6e3;border:2px solid #e3cf8e;line-height:1.65;font-size:14.5px}' +
      '.' + NS + '-fb.ok{background:#e6f2ec;border-color:#1f6f5c}' +
      '.' + NS + '-fb.no{background:#f7e8e6;border-color:#9c3b34}' +
      '.' + NS + '-fb b{display:block;margin-bottom:2px}' +
      '.' + NS + '-fb.ok b{color:#1f6f5c}.' + NS + '-fb.no b{color:#8d2f28}' +
      '.' + NS + '-cap{margin:6px 0 0;font-size:12.5px;color:#46596a;line-height:1.6}' +
      '.stage svg text{font-family:inherit}';
    document.head.appendChild(stl);
  }

  /* ---------- الأسئلة ---------- */
  function Q(qAr, qEn, a1, e1, a2, e2, a3, e3, r, exAr, exEn) {
    return { q: [qAr, qEn], o: [[a1, e1], [a2, e2], [a3, e3]], r: r, e: [exAr, exEn] };
  }
  function quizHtml(name, ar) {
    var c = SC[name], qs = c && c.spec.quiz;
    if (!qs || !qs.length) return '';
    var out = '<div class="' + NS + '-quiz"><p class="' + NS + '-qh">' + (ar ? 'أسئلة على التجربة' : 'Questions on the experiment') + '</p>';
    qs.forEach(function (q, qi) {
      var key = name + '#' + qi, pick = ANS[key];
      out += '<div class="' + NS + '-q" data-' + NS + '-q="' + qi + '"><p class="' + NS + '-qq">' + (ar ? (qi + 1) + '. ' : 'Q' + (qi + 1) + '. ') + esc(q.q[ar ? 0 : 1]) + '</p><div class="opts">';
      q.o.forEach(function (op, oi) {
        var cls = 'qopt';
        if (pick != null) { if (oi === q.r) cls += ' right'; else if (oi === pick) cls += ' wrong'; }
        out += '<button type="button" class="' + cls + '" data-' + NS + '-a="1" data-nm="' + name + '" data-q="' + qi + '" data-o="' + oi + '"' + (pick != null ? ' disabled' : '') + '>' + esc(op[ar ? 0 : 1]) + '</button>';
      });
      out += '</div>';
      if (pick != null) {
        var ok = pick === q.r;
        out += '<div class="' + NS + '-fb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? (ar ? 'إجابة صحيحة' : 'Correct') : (ar ? 'إجابة غير صحيحة' : 'Not correct')) + '</b>' + esc(q.e[ar ? 0 : 1]) + '</div>';
      } else out += '<div class="' + NS + '-fb" hidden></div>';
      out += '</div>';
    });
    return out + '</div>';
  }
  function answer(btn) {
    var name = btn.getAttribute('data-nm'), qi = +btn.getAttribute('data-q'), oi = +btn.getAttribute('data-o');
    var c = SC[name]; if (!c) return;
    var spec = c.spec.quiz[qi], key = name + '#' + qi, ar = c.ar;
    if (ANS[key] != null) return;
    ANS[key] = oi;
    var box = btn.parentNode;
    while (box && !(box.getAttribute && box.getAttribute('data-' + NS + '-q') != null)) box = box.parentNode;
    if (!box) return;
    var opts = box.querySelectorAll('.qopt'), i;
    for (i = 0; i < opts.length; i++) {
      opts[i].disabled = true;
      var o = +opts[i].getAttribute('data-o');
      if (o === spec.r) opts[i].className = 'qopt right'; else if (o === oi) opts[i].className = 'qopt wrong';
    }
    var fb = box.querySelector('.' + NS + '-fb'), ok = oi === spec.r;
    if (fb) {
      fb.className = NS + '-fb ' + (ok ? 'ok' : 'no');
      fb.removeAttribute('hidden');
      fb.innerHTML = '<b>' + (ok ? (ar ? 'إجابة صحيحة' : 'Correct') : (ar ? 'إجابة غير صحيحة' : 'Not correct')) + '</b>' + esc(spec.e[ar ? 0 : 1]);
    }
    if (ok) { tone(700, 0.1, 'sine', 0.05); setTimeout(function () { tone(1050, 0.14, 'sine', 0.045); }, 95); }
    else tone(190, 0.24, 'triangle', 0.045, 150);
  }

  /* ---------- تسجيل تجربة ---------- */
  function resultFrom(old, st, ar) {
    var h = '';
    try { h = old(st, ar) || ''; } catch (e) { return ''; }
    var i = h.indexOf('<div class="result"');
    if (i < 0) return '';
    var depth = 0, k = i, end = -1;
    while (k < h.length) {
      if (h.substr(k, 4) === '<div') depth++;
      else if (h.substr(k, 6) === '</div>') { depth--; if (!depth) { end = k + 6; break; } }
      k++;
    }
    return end > 0 ? h.slice(i, end) : '';
  }
  function autoRows(old, st, ar) {
    var h = '';
    try { h = old(st, ar) || ''; } catch (e) { return ''; }
    var t = h.indexOf('simtitle');
    if (t < 0) return '';
    var a = h.indexOf('</p>', t);
    if (a < 0) return '';
    a += 4;
    var cuts = ['<div data-' + PK + 'view', '<div class="stage"', '<div data-' + PK + 'out'].map(function (k) { var i = h.indexOf(k, a); return i < 0 ? h.length : i; });
    var b = Math.min.apply(null, cuts);
    return h.slice(a, b);
  }
  function stageHtml(spec, st, ar) {
    return '<div class="stage" dir="ltr"><svg viewBox="' + (spec.vb || '0 0 320 190') + '" role="img" aria-label="' + esc(spec.alt ? spec.alt[ar ? 0 : 1] : '') + '">' + spec.body(st, ar) + '</svg></div>' + (spec.cap ? '<p class="' + NS + '-cap">' + esc(spec.cap[ar ? 0 : 1]) + '</p>' : '');
  }
  function set(name, spec) {
    var old = S[name];
    var f = function (st, ar) {
      SC[name] = { spec: spec, st: st, ar: ar };
      var out = spec.out ? spec.out(st, ar) : (old ? resultFrom(old, st, ar) : '');
      return '<div class="sim ' + NS + '-sim" data-' + NS + '="' + name + '">' +
        '<div class="' + NS + '-bar"><p class="simtitle">' + (ar ? 'تجربة: ' : 'Experiment: ') + esc(spec.title[ar ? 0 : 1]) + '</p>' +
        '<button type="button" class="' + NS + '-mute" data-' + NS + '-mute="1" aria-pressed="' + (SND.muted ? 'true' : 'false') + '" aria-label="' + (ar ? (SND.muted ? 'تشغيل الصوت' : 'كتم الصوت') : (SND.muted ? 'Sound on' : 'Mute sound')) + '">' + muteIcon(SND.muted) + '</button></div>' +
        (spec.rows ? spec.rows(st, ar) : (old ? autoRows(old, st, ar) : '')) +
        '<div data-' + PK + 'view>' + stageHtml(spec, st, ar) + '</div>' +
        (out ? '<div data-' + PK + 'out>' + out + '</div>' : '') +
        quizHtml(name, ar) + '</div>';
    };
    f.view = function (st, ar) { return stageHtml(spec, st, ar); };
    if (spec.lbl) f.lbl = spec.lbl;
    f.out = function (st, ar) { return spec.out ? spec.out(st, ar) : (old ? resultFrom(old, st, ar) : ''); };
    S[name] = f;
  }

  /* ---------- التشغيل ---------- */
  function mount(el) {
    var name = el.getAttribute('data-' + NS), c = SC[name];
    if (!c || el.getAttribute('data-' + NS + '-m')) return;
    el.setAttribute('data-' + NS + '-m', '1');
    var spec = c.spec;
    if (RAF[name]) { try { cancelAnimationFrame(RAF[name]); } catch (e) {} RAF[name] = 0; }
    if (spec.init) { try { spec.init(el, c.st, c.ar); } catch (e) {} }
    if (!spec.tick) return;
    if (RM) { try { spec.tick(el, 1.6, c.st, c.ar); } catch (e) {} return; }
    var t0 = 0, live = true;
    function frame(ts) {
      if (!live) return;
      if (!document.documentElement.contains(el)) { live = false; RAF[name] = 0; if (SND.owner === name) humStop(); return; }
      if (!t0) t0 = ts;
      try { spec.tick(el, (ts - t0) / 1000, c.st, c.ar); } catch (e) {}
      RAF[name] = requestAnimationFrame(frame);
    }
    RAF[name] = requestAnimationFrame(frame);
  }
  function mountAll() { var n = document.querySelectorAll('.sim[data-' + NS + ']'), i; for (i = 0; i < n.length; i++) mount(n[i]); }
  if (window.MutationObserver) { try { new MutationObserver(mountAll).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  setTimeout(mountAll, 80); setTimeout(mountAll, 700);

  document.addEventListener('click', function (ev) {
    var el = ev.target;
    if (!el || !el.closest) return;
    var mb = el.closest('[data-' + NS + '-mute]');
    if (mb) {
      SND.muted = !SND.muted;
      try { localStorage.setItem(NS + '-snd', SND.muted ? '0' : '1'); } catch (e) {}
      if (SND.muted) humStop(); else tone(560, 0.08, 'sine', 0.04);
      var all = document.querySelectorAll('.' + NS + '-mute'), i;
      for (i = 0; i < all.length; i++) { all[i].setAttribute('aria-pressed', SND.muted ? 'true' : 'false'); all[i].innerHTML = muteIcon(SND.muted); }
      ev.preventDefault();
      return;
    }
    var a = el.closest('[data-' + NS + '-a]');
    if (a) { answer(a); return; }
    var pk = el.closest('[data-' + PK + 'pick]');
    if (pk) {
      var sim = pk.closest('.sim[data-' + NS + ']');
      var nm = sim ? sim.getAttribute('data-' + NS) : (pk.getAttribute('data-' + PK + 'sim') || '');
      var c = SC[nm];
      if (c && c.spec.snd) {
        var key = pk.getAttribute('data-' + PK + 'pick'), val = pk.getAttribute('data-v');
        try { c.spec.snd(key, val, c.st, c.ar); } catch (e) {}
      }
    }
  }, false);

  window[XG] = { set: set, K: K, Q: Q, C: C, tone: tone, hum: hum, humLevel: humLevel, humStop: humStop, RM: RM, snd: function () { return { muted: SND.muted, ctx: !!SND.ctx, hum: !!SND.hum }; } };
})();

(function () {
  var X = window.P2X;
  if (!X) return;
  var K = X.K, C = X.C, Q = X.Q;
  function dist(e) { var cap = [2, 8, 18, 32], out = [], left = e; for (var i = 0; i < 4; i++) { var c = Math.min(cap[i], left); out.push(c); left -= c; } return out; }
  function btn(sim, key, val, label, on) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p2sim="' + sim + '" data-p2pick="' + key + '" data-v="' + val + '">' + K.esc(label) + '</button>'; }
  function row(label, inner) { return '<div class="choice"><span class="clabel">' + K.esc(label) + '</span><div class="crow">' + inner + '</div></div>'; }
  /* إلكترونات مدارية: الحركة تُحسب في كل إطار من data-* */
  function orb(cx, cy, r, a0, sp, rad, col) {
    return '<circle class="p2x-el" data-cx="' + cx + '" data-cy="' + cy + '" data-r="' + r + '" data-a="' + a0.toFixed(3) + '" data-sp="' + sp + '" cx="' + (cx + Math.cos(a0) * r).toFixed(1) + '" cy="' + (cy + Math.sin(a0) * r).toFixed(1) + '" r="' + rad + '" fill="' + col + '"/>';
  }
  function spin(el, sec) {
    var n = el.querySelectorAll('.p2x-el'), i, e, cx, cy, r, a;
    for (i = 0; i < n.length; i++) {
      e = n[i]; cx = +e.getAttribute('data-cx'); cy = +e.getAttribute('data-cy'); r = +e.getAttribute('data-r');
      a = +e.getAttribute('data-a') + (+e.getAttribute('data-sp')) * sec;
      e.setAttribute('cx', (cx + Math.cos(a) * r).toFixed(2));
      e.setAttribute('cy', (cy + Math.sin(a) * r).toFixed(2));
    }
  }
  function atomSvg(cx, cy, d, o) {
    o = o || {};
    var s = '', i, j, r, c;
    for (i = 0; i < d.length; i++) {
      c = d[i]; if (!c) continue;
      r = (o.r0 || 26) + i * (o.dr || 17);
      s += K.ci(cx, cy, r, { stroke: '#b9c6cf', sw: 1, dash: '3 4' });
      for (j = 0; j < Math.min(c, o.maxE || 10); j++) s += orb(cx, cy, r, j * 2 * Math.PI / Math.min(c, o.maxE || 10) + i * 0.7, (o.sp || 0.5) / (i + 1) + 0.07, o.re || 3.2, C.blue);
    }
    return s;
  }
  function nucleus(cx, cy, p, n, rad) {
    var pos = [[0, 0], [1, -1], [-1, -1], [1, 1], [-1, 1], [0, -2], [2, 0], [-2, 0], [2, 2], [-2, 2], [0, 2], [2, -2], [-2, -2], [1, 3], [-1, 3], [3, 1], [-3, 1], [0, 3]], s = '';
    var np = Math.min(p, 9), nn = Math.min(n, 9), k, u = (rad || 6) * 1.45;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rad || 6) * 3.1 + '" fill="#eef2f5" stroke="#c9d3da" stroke-width="1"/>';
    for (k = 0; k < np + nn; k++) {
      var q = pos[k % pos.length];
      s += K.ci((cx + q[0] * u).toFixed(1), (cy + q[1] * u).toFixed(1), rad || 6, { fill: k < np ? C.red : '#5b6b78' });
    }
    return s;
  }
  /* صندوق بيانات: صفوف [عنوان، قيمة] */
  function infoBox(x, y, w, rows, o) {
    o = o || {};
    var lh = o.lh || 16, s = K.rc(x, y, w, 14 + rows.length * lh, { fill: '#fff', stroke: '#c9d3da', sw: 1.1, rx: 4 });
    rows.forEach(function (r, i) {
      s += K.t(x + 8, y + 16 + i * lh, r[0], { fs: o.fs || 10, fw: 600, fill: C.line, anchor: 'start' });
      s += K.t(x + w - 8, y + 16 + i * lh, r[1], { fs: o.fv || 11.5, fw: 800, fill: r[2] || C.ink, anchor: 'end' });
    });
    return s;
  }
  /* مفتاح ألوان أسفل الرسم: [[لون، نص]] */
  function legend(items, y, x0) {
    var x = x0 || 12, s = '';
    items.forEach(function (it) {
      s += K.ci(x + 4, y - 3.5, 4, { fill: it[0] });
      s += K.t(x + 12, y, it[1], { fs: 10, fw: 600, fill: C.line, anchor: 'start' });
      x += 20 + String(it[1]).length * 7;
    });
    return s;
  }
  /* شريط بيانات أسفل الرسم: خلايا متساوية */
  function dataStrip(y, items, w) {
    var n = items.length, cw = (w || 296) / n, s = '';
    items.forEach(function (it, i) {
      var x = 12 + i * cw;
      s += K.rc(x, y, cw - 4, 38, { fill: '#fff', stroke: '#c9d3da', sw: 1, rx: 4 });
      s += K.t(x + (cw - 4) / 2, y + 15, it[0], { fs: 9.4, fw: 600, fill: C.line });
      s += K.t(x + (cw - 4) / 2, y + 31, it[1], { fs: 12, fw: 800, fill: it[2] || C.ink });
    });
    return s;
  }
  /* ===== p2-3-1 البناء الضوئي: كشف النشا ===== */
  X.set('starch', {
    title: ['كشف النشا في ورقة نبات', 'Testing a leaf for starch'],
    vb: '0 0 320 200',
    alt: ['ورقة نبات تُكشف عن النشا باليود في الضوء والظلام', 'A leaf tested for starch with iodine in light and in darkness'],
    body: function (st, ar) {
      var dark = (st.d || '0') === '1', on = st.go === '1', s = '', i;
      s += K.rc(16, 16, 288, 130, { fill: '#fbfcfd', stroke: '#e0e6ea', sw: 1, rx: 4 });
      if (!dark) for (i = 0; i < 4; i++) s += K.ln(292, 30 + i * 12, 210, 60 + i * 8, { stroke: '#b08a2c', sw: 1.1, dash: '6 5', op: .7, cls: 'p2x-ray' });
      s += K.ci(300, 52, 12, { fill: dark ? '#d9dee3' : '#e8c45c', stroke: '#a08a2c', sw: 1.2 });
      var leafCol = on ? (dark ? '#cdd8b8' : '#3a3a5a') : '#5b8f4e';
      s += '<path class="p2x-leaf" d="M70 96 q40 -46 108 -34 q-14 62 -70 62 q-26 0 -38 -28 z" fill="' + leafCol + '" stroke="#2f5b33" stroke-width="1.4"/>';
      s += K.pa('M78 104 q46 -8 96 -34', { stroke: '#2f5b33', sw: 1 });
      for (i = 0; i < 6; i++) s += K.ln(96 + i * 12, 98 - i * 2, 104 + i * 12, 82 - i * 3, { stroke: '#2f5b33', sw: .7, op: .6 });
      s += K.t(124, 136, dark ? (ar ? 'في الظلام' : 'in the dark') : (ar ? 'في الضوء' : 'in the light'), { fs: 10, fw: 700, fill: C.line });
      s += K.t(160, 168, on ? (dark ? (ar ? 'لا يتكون نشا: اليود لا يغيّر اللون' : 'no starch: iodine stays pale') : (ar ? 'يتكون نشا: اليود يصبح أزرق داكنًا' : 'starch formed: iodine turns dark blue')) : (ar ? 'اضغط «أضف اليود»' : 'press “add iodine”'), { fs: 10, fw: 700, fill: on ? C.green : C.soft });
      return s;
    },
    tick: function (el, sec) {
      var ray = el.querySelectorAll('.p2x-ray'), i;
      for (i = 0; i < ray.length; i++) ray[i].setAttribute('stroke-dashoffset', (-sec * 16).toFixed(1));
      var lf = el.querySelector('.p2x-leaf');
      if (lf) lf.setAttribute('transform', 'translate(' + (0.9 * Math.sin(sec * 1.1)).toFixed(2) + ',' + (0.7 * Math.cos(sec * 0.9)).toFixed(2) + ')');
    },
    snd: function (key, val) { if (key === 'go') X.tone(520, 0.12, 'sine', 0.04, 660); else X.tone(420, 0.08, 'sine', 0.03); },
    quiz: [
      Q('نبات أخضر أُبقي في الظلام يومًا ثم كُشف عن النشا في ورقة منه باليود. ماذا تتوقع؟',
        'A green plant is kept in the dark for a day, then one leaf is tested with iodine. What do you expect?',
        'لا يتغير لون اليود لعدم تكوّن النشا في الظلام', 'no colour change, because no starch forms in the dark',
        'يتحول اليود إلى أزرق داكن لأن النشا تكوّن', 'iodine turns dark blue because starch formed',
        'يتحول اليود إلى أحمر', 'iodine turns red', 0,
        'النشا ينتج من البناء الضوئي الذي يحتاج ضوءًا، ففي الظلام لا يتكون نشا ولا يتغير لون اليود.',
        'Starch comes from photosynthesis, which needs light, so in the dark no starch forms and the iodine does not change colour.'),
      Q('أي مما يلي لا يلزم لحدوث البناء الضوئي؟',
        'Which of these is NOT needed for photosynthesis?',
        'الأكسجين', 'oxygen',
        'ثاني أكسيد الكربون', 'carbon dioxide',
        'الكلوروفيل والضوء', 'chlorophyll and light', 0,
        'البناء الضوئي يحتاج ثاني أكسيد الكربون والماء وطاقة ضوئية وكلوروفيل، والأكسجين ناتج عنه لا شرط له.',
        'Photosynthesis needs carbon dioxide, water, light energy and chlorophyll; oxygen is a product, not a requirement.')
    ]
  });

  /* ===== p2-3-2 التنفس الخلوي ===== */
  X.set('respiration', {
    title: ['مراحل التنفس الخلوي', 'The stages of cellular respiration'],
    vb: '0 0 320 210',
    alt: ['مخطط مراحل التنفس الخلوي مع جزيئات ATP', 'A diagram of the respiration stages with ATP molecules'],
    body: function (st, ar) {
      var k = Math.max(0, Math.min(2, +(st.k || 0))), s = '', i;
      var NM = [[ar ? 'التحلل السكري' : 'glycolysis', '2 ATP'], [ar ? 'دورة كريبس' : 'Krebs cycle', '2 ATP'], [ar ? 'سلسلة نقل الإلكترونات' : 'electron transport', '32 ATP']];
      for (i = 0; i < 3; i++) {
        var x = 18 + i * 100, act = i === k;
        s += K.rc(x, 46, 88, 54, { fill: act ? '#e6f2ec' : '#fbfcfd', stroke: act ? C.green : '#c9d3da', sw: act ? 2 : 1.2, rx: 4 });
        s += K.t(x + 44, 68, NM[i][0], { fs: 9.6, fw: 800, fill: act ? C.green : C.line });
        s += K.t(x + 44, 86, NM[i][1], { fs: 9.4, fw: 700, fill: C.soft });
        if (i < 2) s += K.ar(x + 90, 73, x + 106, 73, { stroke: C.line, sw: 1.4, head: 5 });
      }
      s += K.t(160, 34, ar ? 'الجلوكوز ← طاقة مخزنة في ATP' : 'glucose → energy stored in ATP', { fs: 10, fw: 700, fill: C.line });
      s += '<ellipse cx="160" cy="150" rx="120" ry="34" fill="#f4f7fb" stroke="#8a97a3" stroke-width="1.4"/>';
      s += '<path class="p2x-cr" d="M56 150 q26 -20 52 0 q26 20 52 0 q26 -20 52 0" fill="none" stroke="#5b5b8a" stroke-width="2"/>';
      for (i = 0; i < 5; i++) s += K.ci(70 + i * 40, 150, 3, { fill: '#a05a2c', cls: 'p2x-el' });
      s += K.t(160, 196, ar ? 'الميتوكوندريا: مكان مراحل التنفس الخلوي' : 'mitochondrion: where the stages happen', { fs: 9.4, fw: 600, fill: C.soft });
      return s;
    },
    tick: function (el, sec, st) {
      var k = +(st.k || 0), n = el.querySelectorAll('.p2x-el'), i;
      for (i = 0; i < n.length; i++) {
        var ph = ((sec * (0.35 + k * 0.2) + i * 0.2) % 1);
        n[i].setAttribute('cx', (60 + ph * 200).toFixed(1));
        n[i].setAttribute('cy', (150 + 8 * Math.sin(ph * Math.PI * 2)).toFixed(1));
        n[i].setAttribute('opacity', (0.35 + 0.55 * Math.sin(ph * Math.PI)).toFixed(2));
      }
    },
    snd: function (key, val) { X.tone(360 + (+val || 0) * 120, 0.1, 'sine', 0.04); },
    quiz: [
      Q('أين تحدث معظم مراحل التنفس الخلوي في الخلية؟',
        'Where do most stages of cellular respiration happen?',
        'في الميتوكوندريا', 'in the mitochondria',
        'في النواة', 'in the nucleus',
        'في البلاستيدات الخضراء', 'in the chloroplasts', 0,
        'الميتوكوندريا تُحرر الطاقة من الغذاء في عملية التنفس الخلوي، وتُخزن هذه الطاقة في جزيئات ATP.',
        'Mitochondria release energy from food in cell respiration, and that energy is stored in ATP molecules.'),
      Q('ما ناتج التنفس الخلوي من حيث الطاقة؟',
        'What does cellular respiration produce in terms of energy?',
        'طاقة تُخزَّن في جزيئات ATP', 'energy stored in ATP molecules',
        'طاقة ضوئية تُخزَّن في الجلوكوز', 'light energy stored in glucose',
        'لا ينتج طاقة', 'no energy at all', 0,
        'التنفس الخلوي يحوّل الطاقة الكيميائية في الغذاء إلى طاقة مخزنة في ATP يمكن للخلية استخدامها.',
        'Cellular respiration turns the chemical energy in food into energy stored in ATP that the cell can use.')
    ]
  });


})();
