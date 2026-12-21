/* الصف الثاني الإعدادي — الوحدة الرابعة: العمليات الجيولوجية / Unit 4: Geological Processes */
(function () {
  var U = { n: 4, t: { ar: 'العمليات الجيولوجية', en: 'Geological Processes' }, l: [] };
  window.P2UNITS.push(U);
  U.l.push({
    id: 'p2-4-1',
    t: { ar: 'تغيرات سطح الأرض', en: "Changes in Earth's Surface" },
    sim: 'plates',
    simAt: 2,
    sec: [
      {
        h: { ar: 'فرضية الانجراف القاري', en: 'The continental drift hypothesis' },
        ul: [
          { ar: 'تغير سطح الأرض على مدى ملايين السنين نتيجة عمليات جيولوجية كثيرة حتى أخذ شكله الحالي.', en: '' },
          { ar: 'في عام 1912 قدّم العالم الألماني فجنر نظريته المعروفة بالانجراف القاري، حيث افترض أن اليابسة كانت قبل 200 مليون سنة قارة واحدة كبيرة تُسمى بانجيا،', en: 'In 1912 the German scientist Wegener presented his theory of continental drift, assuming that 200 million years ago the land was a single large continent called Pangaea, which then began to' },
          { ar: 'ثم بدأت تنفصل مع مرور الوقت.', en: 'drift apart.' },
          { ar: 'وقبل 135 مليون سنة بدأت قارتا أفريقيا وأمريكا الجنوبية تنفصلان عن بعضهما، وأخذت القارات مع الوقت الشكل الحالي.', en: 'About 135 million years ago Africa and South America started to separate, and over time the continents took their present shape.' },
          { ar: 'ولم يستطع فجنر تفسير كيفية حركة القارات أثناء انفصالها، حتى ظهرت نظرية الصفائح التكتونية التي تُعد التطور الحديث لنظرية الانجراف القاري.', en: 'Wegener could not explain how the continents moved, until the theory of tectonic plates emerged as the modern development of continental drift.' }
        ],
      },
      {
        h: { ar: 'نظرية الصفائح التكتونية', en: 'The theory of tectonic plates' },
        ul: [
          { ar: 'الغلاف الصخري للأرض يشمل قشرة الأرض بالإضافة إلى الجزء الصلب من الوشاح العلوي، وهو مقسم إلى قشرة محيطية (مغطاة بالماء) وقشرة قارية (مغطاة باليابسة).', en: '' },
          { ar: 'القشرة المحيطية والقشرة القارية مكونة من صفائح صلبة مختلفة الأشكال والأحجام تُعرف بالصفائح التكتونية.', en: 'The oceanic and continental crust are made of solid plates of different shapes and sizes known as tectonic plates.' },
          { ar: 'وتتحرك الصفائح التكتونية حركة بطيئة مستمرة بالكاد تُلاحظ بالنسبة لبعضها، فوق طبقة من الصخور المنصهرة تُسمى الغلاف الضعيف (الأثينوسفير)،', en: 'Tectonic plates move slowly and continuously, barely noticeable relative to each other, over a layer of molten rock called the asthenosphere, as a result of convection currents in the upper' },
          { ar: 'نتيجة حركة تيارات الحمل في الوشاح العلوي.', en: 'mantle.' },
          { ar: 'الصفائح المحيطية: تتكون من قشرة محيطية رقيقة عالية الكثافة وجزء من الوشاح العلوي.', en: 'Oceanic plates: a thin, high-density oceanic crust plus part of the upper mantle.' },
          { ar: 'الصفائح القارية: تتكون من قشرة قارية سميكة وجزء من الوشاح العلوي.', en: 'Continental plates: a thick continental crust plus part of the upper mantle.' }
        ],
      },
      {
        h: { ar: 'أنواع حركة الصفائح', en: 'Types of plate movement' },
        steps: [
          [{ ar: 'الحركة التباعدية', en: 'Divergent movement' }, { ar: 'ابتعاد الصفائح عن بعضها، وتُسمى المناطق التي تتباعد فيها الصفائح حدودًا تباعدية. وعند تباعد صفيحتين قاريتين بسبب تيار الحمل الصاعد يتكون قشرة محيطية جديدة مثل البحر الأحمر في أفريقيا، وقشرة قارية جديدة مثل الأخدود الأفريقي العظيم.', en: 'Plates moving apart; the areas are divergent boundaries. When two continental plates diverge due to the rising convection current, a new oceanic crust forms (the Red Sea) and a new continental crust forms (the African Great Rift Valley).' }],
          [{ ar: 'الحركة التقاربية', en: 'Convergent movement' }, { ar: 'تقارب الصفائح نحو بعضها بسبب تيار الحمل الهابط، حيث تلتقي كل صفيحتين وتنزلق إحداهما تحت الأخرى. وتُسمى المناطق التي تتقارب فيها الصفائح حدودًا تقاربية.', en: 'Plates moving towards each other because of the descending convection current; one plate subducts under the other. These areas are convergent boundaries.' }],
          [{ ar: 'الحركة التحويلية', en: 'Transform movement' }, { ar: 'حركة أفقية للصفائح متوازية لبعضها (جانبًا إلى جانب)، وتُسمى مناطقها حدودًا تحويلية، وقد نتج عنها صدوع طويلة مثل صدع سان أندرياس.', en: 'Horizontal, side-by-side movement of parallel plates; these areas are transform boundaries, which produced long faults such as the San Andreas fault.' }]
        ],
        note: [{ ar: 'نتائج الحركة التقاربية', en: 'Results of convergence' }, { ar: 'بين صفيحتين محيطيتين: سلاسل جزر بركانية مثل الجزر اليابانية. بين صفيحتين قاريتين: سلسلة جبال الهيمالايا. بين صفيحة محيطية وقارية: الصفيحة المحيطية الأكبر كثافة تنزلق تحت القارية فتتكون جبال الأنديز.', en: 'Two oceanic plates: volcanic island arcs such as the Japanese islands. Two continental plates: the Himalayas. An oceanic plate with a continental plate: the denser oceanic plate subducts, forming the Andes.' }]
      },
      {
        h: { ar: 'دور الزلازل في تغير سطح الأرض', en: "The role of earthquakes in changing Earth's surface" },
        ul: [
          { ar: 'الزلازل هي اهتزازات طبيعية سريعة متتابعة تحدث في قشرة الأرض، وتُعد نظرية الصفائح التكتونية الأساس العلمي لفهم أصلها، لأن حركة الصفائح تؤدي إلى اختزان كميات هائلة من الطاقة في الصخور، وعندما تنكسر الصخور تُحرر هذه الطاقة عند حدود الصفائح فتتكون الزلازل التكتونية، وهي أكثر أنواع الزلازل شيوعًا على الأرض.', en: '' },
          { ar: 'ظهور أو غرق بعض الجزر والسواحل.', en: 'The emergence or submergence of some islands and coasts.' },
          { ar: 'الانزلاقات والانهيارات الأرضية.', en: 'Landslides and landslips.' },
          { ar: 'تشقق الأرض.', en: 'Cracks in the ground.' },
          { ar: 'تسونامي يغير شكل السواحل.', en: 'Tsunamis that change the shape of coastlines.' }
        ],
        note: [{ ar: 'شدة الزلازل', en: 'Earthquake intensity' }, { ar: 'قد تكون الزلازل ضعيفة لا يشعر بها الإنسان، وقد تكون قوية فتؤدي إلى وفيات وإصابات وخسائر مادية مثل انهيار المباني والطرق والكباري وخطوط المياه والكهرباء والغاز.', en: 'Earthquakes may be weak and unfelt, or strong, causing deaths, injuries and material losses such as the collapse of buildings, roads, bridges and water, electricity and gas lines.' }]
      },
      {
        h: { ar: 'دور البراكين في تغير سطح الأرض', en: "The role of volcanoes in changing Earth's surface" },
        ul: [
          { ar: 'البركان هو فتحة في قشرة الأرض تسمح للصخور المنصهرة والغازات المحتجزة بالخروج إلى سطح الأرض. وتُعد نظرية الصفائح التكتونية الأساس العلمي لفهم أصل البراكين، فالحركة التباعدية تُنشئ فراغًا بين الصفائح تندفع فيه الصهارة، والحركة التقاربية تؤدي إلى انصهار الصخور التي تصعد إلى السطح من خلال الشقوق فتتكون البراكين عند حدود الصفائح.', en: '' },
          { ar: 'تكوين جبال بركانية مثل حرة رهاط في السعودية.', en: 'Formation of volcanic mountains such as Harrat Rahat in Saudi Arabia.' },
          { ar: 'تكوين سهول وهضاب مستوية.', en: 'Formation of flat plains and plateaus.' },
          { ar: 'تغطية (اختفاء) الوديان والأنهار.', en: 'Covering (disappearance) of valleys and rivers.' },
          { ar: 'تغير مسار الأنهار.', en: 'Change in the course of rivers.' },
          { ar: 'تكوين جزر بركانية مثل جزر هاواي.', en: 'Formation of volcanic islands such as the Hawaiian Islands.' }
        ],
        note: [{ ar: 'أضرار البراكين', en: 'Damages caused by volcanoes' }, { ar: 'خسائر بشرية بسبب استنشاق الغازات السامة والرماد البركاني، وخسائر بيئية مثل تغطية المدن بالرماد البركاني وربما اختفائها، وتلوث الهواء والماء، وتكوين أمطار حمضية.', en: 'Human casualties from inhaling toxic gases and volcanic ash, and environmental losses such as cities covered by ash and possibly disappearing, air and water pollution, and acid rain.' }]
      },
      {
        h: { ar: 'دور النيازك في تغير سطح الأرض', en: "The role of meteorites in changing Earth's surface" },
        ul: [
          { ar: 'النيازك كتل صخرية تخترق غلاف الأرض الجوي وتسقط على سطحها، وبعضها يُحدث فوهات دائرية ضخمة مثل فوهة أريزونا في الولايات المتحدة وفوهة جبل كامل في الصحراء الغربية بمحافظة الوادي الجديد في مصر. ويعتقد العلماء أن النيازك تسببت في انقراض الديناصورات قبل وجود الإنسان بفترة طويلة.', en: '' }
        ],
        note: [{ ar: 'تطبيق تكنولوجي', en: 'Technological application' }, { ar: 'طوّرت وكالة ناسا نظام رادار متقدم يُسمى «دارت» لتغيير مدار النيازك وحماية الأرض من الاصطدامات.', en: 'NASA developed an advanced radar system called DART to change the orbit of meteorites and protect Earth from collisions.' }]
      }
    ],
    vocab: [['continental drift', 'الانجراف القاري'], ['Pangaea', 'بانجيا'], ['tectonic plates', 'الصفائح التكتونية'], ['lithosphere', 'الغلاف الصخري'], ['asthenosphere', 'الغلاف الضعيف'], ['divergent', 'تباعدي'], ['convergent', 'تقاربي'], ['transform', 'تحويلي'], ['earthquake', 'زلزال'], ['volcano', 'بركان'], ['meteorite', 'نيزك'], ['tsunami', 'تسونامي']],
    q: [
      { q: { ar: 'صاحب فرضية الانجراف القاري هو العالم ..............', en: 'The scientist who proposed continental drift was ..........' }, o: [{ ar: 'فجنر', en: 'Wegener' }, { ar: 'نيوتن', en: 'Newton' }, { ar: 'دالتون', en: 'Dalton' }], r: 0, line: { ar: 'قدّم العالم الألماني فجنر نظرية الانجراف القاري عام 1912.', en: 'The German scientist Wegener presented continental drift in 1912.' } },
      { q: { ar: 'اسم القارة الواحدة الكبيرة قبل 200 مليون سنة هو ..............', en: 'The single large continent 200 million years ago was called ..........' }, o: [{ ar: 'بانجيا', en: 'Pangaea' }, { ar: 'أفريقيا', en: 'Africa' }, { ar: 'أوراسيا', en: 'Eurasia' }], r: 0, line: { ar: 'افترض فجنر أن اليابسة كانت قارة واحدة تُسمى بانجيا.', en: 'Wegener assumed the land was one continent called Pangaea.' } },
      { q: { ar: 'بدأت قارتا أفريقيا وأمريكا الجنوبية في الانفصال عن بعضهما قبل ..............', en: 'Africa and South America began to separate about .......... ago' }, o: [{ ar: '135 مليون سنة', en: '135 million years' }, { ar: '200 مليون سنة', en: '200 million years' }, { ar: '10 ملايين سنة', en: '10 million years' }], r: 0, line: { ar: 'قبل 135 مليون سنة بدأ انفصال القارتين، وأخذت القارات الشكل الحالي مع الوقت.', en: 'Separation began about 135 million years ago and the continents took their present shape.' } },
      { q: { ar: 'لم يستطع فجنر تفسير ..............', en: 'Wegener could not explain ..........' }, o: [{ ar: 'كيفية حركة القارات أثناء انفصالها', en: 'how the continents moved as they separated' }, { ar: 'وجود المحيطات', en: 'the existence of oceans' }, { ar: 'شكل الأرض الكروي', en: 'the spherical shape of Earth' }], r: 0, line: { ar: 'لم يفسر فجنر كيفية الحركة حتى ظهرت نظرية الصفائح التكتونية.', en: 'He did not explain the movement until plate tectonics emerged.' } },
      { q: { ar: 'الغلاف الصخري للأرض يشمل ..............', en: "Earth's lithosphere includes .........." }, o: [{ ar: 'قشرة الأرض والجزء الصلب من الوشاح العلوي', en: 'the crust and the solid part of the upper mantle' }, { ar: 'اللب الداخلي والخارجي فقط', en: 'only the inner and outer core' }, { ar: 'الوشاح السفلي فقط', en: 'only the lower mantle' }], r: 0, line: { ar: 'الغلاف الصخري = القشرة + الجزء الصلب من الوشاح العلوي.', en: 'The lithosphere is the crust plus the solid upper mantle.' } },
      { q: { ar: 'القشرة المغطاة بالماء تُسمى القشرة ..............', en: 'The crust covered by water is the .......... crust' }, o: [{ ar: 'المحيطية', en: 'oceanic' }, { ar: 'القارية', en: 'continental' }, { ar: 'الداخلية', en: 'inner' }], r: 0, line: { ar: 'القشرة المحيطية مغطاة بالماء، والقارية مغطاة باليابسة.', en: 'Oceanic crust is covered by water and continental crust by land.' } },
      { q: { ar: 'الصفائح المحيطية تتكون من قشرة ..............', en: 'Oceanic plates consist of a .......... crust' }, o: [{ ar: 'رقيقة عالية الكثافة', en: 'thin, high-density' }, { ar: 'سميكة قليلة الكثافة', en: 'thick, low-density' }, { ar: 'سميكة عالية الكثافة', en: 'thick, high-density' }], r: 0, line: { ar: 'الصفائح المحيطية قشرة رقيقة عالية الكثافة، والقارية سميكة.', en: 'Oceanic plates have a thin high-density crust; continental ones are thick.' } },
      { q: { ar: 'تتحرك الصفائح التكتونية فوق طبقة تُسمى ..............', en: 'Tectonic plates move over a layer called the ..........' }, o: [{ ar: 'الغلاف الضعيف (الأثينوسفير)', en: 'asthenosphere' }, { ar: 'الغلاف الصخري', en: 'lithosphere' }, { ar: 'اللب الداخلي', en: 'inner core' }], r: 0, line: { ar: 'الصفائح تتحرك فوق طبقة من الصخور المنصهرة تُسمى الأثينوسفير.', en: 'Plates move over a layer of molten rock called the asthenosphere.' } },
      { q: { ar: 'سبب حركة الصفائح التكتونية هو ..............', en: 'The cause of plate movement is ..........' }, o: [{ ar: 'حركة تيارات الحمل في الوشاح العلوي', en: 'convection currents in the upper mantle' }, { ar: 'دوران الأرض حول الشمس', en: "Earth's rotation around the Sun" }, { ar: 'سقوط الأمطار', en: 'rainfall' }], r: 0, line: { ar: 'حركة الصفائح تنتج عن حركة تيارات الحمل في الوشاح العلوي.', en: 'Plate movement results from convection currents in the upper mantle.' } },
      { q: { ar: 'ابتعاد الصفائح عن بعضها يُسمى الحركة ..............', en: 'Plates moving apart is called .......... movement' }, o: [{ ar: 'التباعدية', en: 'divergent' }, { ar: 'التقاربية', en: 'convergent' }, { ar: 'التحويلية', en: 'transform' }], r: 0, line: { ar: 'التباعد = ابتعاد الصفائح، والتقارب = اقترابها، والتحويل = حركة أفقية متوازية.', en: 'Divergent is moving apart, convergent is moving together, transform is horizontal side-by-side.' } },
      { q: { ar: 'البحر الأحمر تكون نتيجة حركة ..............', en: 'The Red Sea formed as a result of .......... movement' }, o: [{ ar: 'تباعدية بين صفيحتين قاريتين', en: 'divergent movement between two continental plates' }, { ar: 'تقاربية بين صفيحتين محيطيتين', en: 'convergent movement between two oceanic plates' }, { ar: 'تحويلية', en: 'transform movement' }], r: 0, line: { ar: 'تباعد صفيحتين قاريتين كوّن قشرة محيطية جديدة مثل البحر الأحمر.', en: 'Divergence of two continental plates formed new oceanic crust such as the Red Sea.' } },
      { q: { ar: 'الأخدود الأفريقي العظيم تكون نتيجة تكوين ..............', en: 'The African Great Rift Valley formed as new ..........' }, o: [{ ar: 'قشرة قارية جديدة', en: 'continental crust' }, { ar: 'قشرة محيطية جديدة', en: 'oceanic crust' }, { ar: 'فوهة نيزكية', en: 'meteorite crater' }], r: 0, line: { ar: 'التباعد بين صفيحتين قاريتين يكوّن قشرة قارية جديدة مثل الأخدود الأفريقي.', en: 'Divergence of continental plates forms new continental crust such as the African Rift.' } },
      { q: { ar: 'جبال الهيمالايا تكونت نتيجة تقارب ..............', en: 'The Himalayas formed by convergence of ..........' }, o: [{ ar: 'صفيحتين قاريتين', en: 'two continental plates' }, { ar: 'صفيحتين محيطيتين', en: 'two oceanic plates' }, { ar: 'صفيحة محيطية وقارية', en: 'an oceanic and a continental plate' }], r: 0, line: { ar: 'تقارب صفيحتين قاريتين كوّن سلسلة جبال الهيمالايا.', en: 'Convergence of two continental plates formed the Himalayas.' } },
      { q: { ar: 'جبال الأنديز تكونت نتيجة تقارب ..............', en: 'The Andes formed by convergence of ..........' }, o: [{ ar: 'صفيحة محيطية وقارية تنزلق المحيطية الأكثر كثافة تحت القارية', en: 'an oceanic and a continental plate, the denser oceanic one subducting under the continental' }, { ar: 'صفيحتين قاريتين', en: 'two continental plates' }, { ar: 'صفيحتين محيطيتين', en: 'two oceanic plates' }], r: 0, line: { ar: 'الصفيحة المحيطية أعلى كثافة فتنزلق تحت القارية فتتكون جبال الأنديز.', en: 'The denser oceanic plate subducts under the continental one, forming the Andes.' } },
      { q: { ar: 'الجزر اليابانية تكونت نتيجة تقارب ..............', en: 'The Japanese islands formed by convergence of ..........' }, o: [{ ar: 'صفيحتين محيطيتين', en: 'two oceanic plates' }, { ar: 'صفيحتين قاريتين', en: 'two continental plates' }, { ar: 'صفيحة محيطية وقارية', en: 'an oceanic and a continental plate' }], r: 0, line: { ar: 'تقارب صفيحتين محيطيتين كوّن سلاسل جزر بركانية مثل اليابان.', en: 'Convergence of two oceanic plates formed volcanic island arcs such as Japan.' } },
      { q: { ar: 'صدع سان أندرياس تكون نتيجة الحركة ..............', en: 'The San Andreas fault formed by .......... movement' }, o: [{ ar: 'التحويلية', en: 'transform' }, { ar: 'التباعدية', en: 'divergent' }, { ar: 'التقاربية', en: 'convergent' }], r: 0, line: { ar: 'الحركة الأفقية المتوازية للصفائح كوّنت صدوعًا طويلة مثل سان أندرياس.', en: 'Horizontal parallel plate movement formed long faults such as San Andreas.' } },
      { q: { ar: 'يتوقع الجيولوجيون أن البحر المتوسط في المستقبل سيتحول إلى ..............', en: 'Geologists predict the Mediterranean will become ..........' }, o: [{ ar: 'منطقة قارية جبلية', en: 'a mountainous continental region' }, { ar: 'محيط واسع', en: 'a wide ocean' }, { ar: 'فوهة نيزكية', en: 'a meteorite crater' }], r: 0, line: { ar: 'يتوقع الجيولوجيون تحول البحر الأحمر إلى محيط والبحر المتوسط إلى منطقة جبلية.', en: 'Geologists expect the Red Sea to become an ocean and the Mediterranean a mountainous region.' } },
      { q: { ar: 'الزلازل التكتونية تحدث عندما ..............', en: 'Tectonic earthquakes occur when ..........' }, o: [{ ar: 'تنكسر الصخور وتُحرر الطاقة المختزنة عند حدود الصفائح', en: 'rocks break and release stored energy at plate boundaries' }, { ar: 'تسقط الأمطار بغزارة', en: 'heavy rain falls' }, { ar: 'تتحرك الرياح بقوة', en: 'wind blows strongly' }], r: 0, line: { ar: 'حركة الصفائح تخزن طاقة هائلة في الصخور، وعند كسرها تُحرر عند الحدود.', en: 'Plate movement stores huge energy in rocks, released when they break at boundaries.' } },
      { q: { ar: 'أي مما يلي ليس من تأثيرات الزلازل القوية على سطح الأرض؟', en: 'Which of the following is NOT an effect of strong earthquakes?' }, o: [{ ar: 'تكوين أمطار حمضية', en: 'Formation of acid rain' }, { ar: 'تشقق الأرض', en: 'Cracks in the ground' }, { ar: 'تسونامي يغير شكل السواحل', en: 'Tsunami changing coastlines' }], r: 0, line: { ar: 'الأمطار الحمضية من أضرار البراكين، أما الزلازل فتسبب شقوقًا وانزلاقات وتسونامي وغرق أو ظهور جزر.', en: 'Acid rain is a volcanic hazard; earthquakes cause cracks, landslides, tsunamis and island changes.' } },
      { q: { ar: 'البركان هو ..............', en: 'A volcano is ..........' }, o: [{ ar: 'فتحة في قشرة الأرض تسمح للصخور المنصهرة والغازات بالخروج', en: 'a vent in Earth’s crust allowing molten rock and gases to escape' }, { ar: 'شق ناتج عن سقوط نيزك', en: 'a crack caused by a meteorite' }, { ar: 'طبقة من الصخور الرسوبية', en: 'a layer of sedimentary rock' }], r: 0, line: { ar: 'البركان فتحة تخرج منها الصهارة والغازات المحتجزة إلى السطح.', en: 'A volcano is a vent through which magma and trapped gases reach the surface.' } },
      { q: { ar: 'حرة رهاط في السعودية مثال على ..............', en: 'Harrat Rahat in Saudi Arabia is an example of ..........' }, o: [{ ar: 'جبال بركانية', en: 'volcanic mountains' }, { ar: 'صدع تحويلي', en: 'a transform fault' }, { ar: 'فوهة نيزكية', en: 'a meteorite crater' }], r: 0, line: { ar: 'من تأثيرات البراكين تكوين جبال بركانية مثل حرة رهاط.', en: 'Volcanoes form volcanic mountains such as Harrat Rahat.' } },
      { q: { ar: 'جزر هاواي تكونت بفعل ..............', en: 'The Hawaiian Islands formed by ..........' }, o: [{ ar: 'البراكين', en: 'volcanoes' }, { ar: 'النيازك', en: 'meteorites' }, { ar: 'الزلازل', en: 'earthquakes' }], r: 0, line: { ar: 'البراكين تكوّن جزرًا بركانية مثل جزر هاواي.', en: 'Volcanoes form volcanic islands such as Hawaii.' } },
      { q: { ar: 'فوهة جبل كامل توجد في ..............', en: 'The Mount Kamel crater is located in ..........' }, o: [{ ar: 'الصحراء الغربية بمحافظة الوادي الجديد في مصر', en: 'the Western Desert of Egypt’s New Valley Governorate' }, { ar: 'ولاية أريزونا بالولايات المتحدة', en: 'Arizona, USA' }, { ar: 'جزر هاواي', en: 'Hawaii' }], r: 0, line: { ar: 'فوهة جبل كامل في مصر، وفوهة أريزونا في الولايات المتحدة، وكلتاهما من أثر النيازك.', en: 'Mount Kamel is in Egypt and the Arizona crater in the USA, both caused by meteorites.' } },
      { q: { ar: 'النيازك يعتقد العلماء أنها تسببت في ..............', en: 'Meteorites are believed to have caused ..........' }, o: [{ ar: 'انقراض الديناصورات', en: 'the extinction of the dinosaurs' }, { ar: 'تكوين البحر الأحمر', en: 'the formation of the Red Sea' }, { ar: 'تكوين الهيمالايا', en: 'the formation of the Himalayas' }], r: 0, line: { ar: 'يعتقد العلماء أن النيازك تسببت في انقراض الديناصورات قبل وجود الإنسان.', en: 'Scientists believe meteorites caused the dinosaurs’ extinction long before humans.' } },
      { q: { ar: 'نظام «دارت» الذي طورته ناسا يهدف إلى ..............', en: 'NASA’s DART system aims to ..........' }, o: [{ ar: 'تغيير مدار النيازك لحماية الأرض من الاصطدامات', en: 'change the orbit of meteorites to protect Earth from collisions' }, { ar: 'التنبؤ بالزلازل', en: 'predict earthquakes' }, { ar: 'قياس شدة البراكين', en: 'measure volcano intensity' }], r: 0, line: { ar: 'نظام رادار متقدم لتغيير مدار النيازك وحماية الأرض.', en: 'An advanced radar system to change meteorite orbits and protect Earth.' } }
    ]
  });

  U.l.push({
    id: 'p2-4-2',
    t: { ar: 'تكوّن المعادن والتربة', en: 'Formation of Minerals and Soil' },
    sim: 'mineral',
    simAt: 1,
    sec: [
      {
        h: { ar: 'ما المعدن؟', en: 'What is a mineral?' },
        p: [
          { ar: 'تلعب العمليات الجيولوجية دورًا أساسيًا في تكوين المعادن التي تتكون منها الصخور، كما أن تجوية الصخور وتعرّيها يؤديان إلى تكوين التربة.', en: 'Geological processes play a fundamental role in forming the minerals that make up rocks, and the weathering and erosion of rocks lead to the formation of soil.' }
        ],
        def: { t: { ar: 'المعدن', en: 'Mineral' }, d: { ar: 'مادة صلبة غير عضوية توجد طبيعيًا، لها تركيب بلوري وتركيب كيميائي محدد.', en: 'a naturally occurring solid inorganic substance that has a crystalline structure and a specific chemical composition.' } },
        ul: [
          { ar: 'توجد المعادن في صورة عناصر مثل الكبريت، أو في صورة مركبات مثل الهيماتيت (أكسيد الحديد الأحمر) المنتشر في الصحراء الشرقية في مصر.', en: 'Minerals exist as elements such as sulphur, or as compounds such as hematite (red iron oxide), widespread in the Eastern Desert of Egypt.' },
          { ar: 'التركيب الكيميائي المحدد للمعدن يمنحه تركيبًا بلوريًا محددًا، وهذا يحدد خواصه.', en: 'The specific chemical composition gives the mineral a definite crystalline structure, which determines its properties.' }
        ]
      },
      {
        h: { ar: 'خواص المعادن', en: 'Properties of minerals' },
        steps: [
          [{ ar: 'اللون', en: 'Colour' }, { ar: 'بعض المعادن لها ألوان محددة مثل الكبريت الأصفر، وبعضها يتغير لونه حسب نوع الشوائب التي يحتويها مثل الكوارتز البنفسجي والكوارتز الوردي.', en: 'Some minerals have definite colours such as yellow sulphur, while others change colour with the impurities they contain, such as violet and pink quartz.' }],
          [{ ar: 'البريق', en: 'Luster' }, { ar: 'بعض المعادن لها بريق يشبه بريق الفلزات مثل الجالينا التي استخدمها المصريون القدماء في صناعة الكحل.', en: 'Some minerals have a metallic-looking luster, such as galena, which the ancient Egyptians used to make kohl.' }],
          [{ ar: 'الشفافية', en: 'Transparency' }, { ar: 'تختلف المعادن في قدرتها على تمرير الضوء: فالتلك معتم في بعض صوره، والميكا شبه شفافة، والكوارتز النقي شفاف.', en: 'Minerals differ in letting light pass: talc is opaque in some forms, mica is translucent, and pure quartz is transparent.' }]
        ],
        note: [{ ar: 'معدن وشبه معدن', en: 'Mineral and mineraloid' }, { ar: 'الهاليت (بلورات ملح الطعام) يُوصف بأنه معدن، أما الأوبال فيُوصف بأنه شبه معدن لأنه رغم امتلاكه تركيبًا كيميائيًا وبريقًا محددين فهو غير بلوري بخلاف الهاليت.', en: 'Halite (table salt crystals) is described as a mineral, while opal is a mineraloid: although it has a specific chemical composition and luster, it is not crystalline, unlike halite.' }]
      },
      {
        h: { ar: 'أصل المعادن', en: 'Origin of minerals' },
        ul: [
          { ar: 'تنشأ المعادن في الطبيعة من مصادر عدة، منها: تصلب الصهارة، وتبلور المحاليل من الفتحات الحرمائية.', en: 'Minerals originate in nature from several sources, including magma solidification and crystallization of solutions from hydrothermal vents.' },
          { ar: 'معظم معادن قشرة الأرض تتكون بتصلب الصهارة: فعندما تتصلب الصهارة الغنية بالسليكا تتكون معادن مثل الميكا والكوارتز،', en: 'Most minerals of Earth’s crust form by magma solidification: silica-rich magma forms minerals such as mica and quartz, while magma rich in magnesium and iron forms minerals such as olivine' },
          { ar: 'وإذا احتوت الصهارة على كميات عالية نسبيًا من الماغنسيوم والحديد تتصلب لتكوين معادن مثل الأوليفين والبيروكسين.', en: 'and pyroxene.' },
          { ar: 'وتتكون الفتحات الحرمائية قرب المناطق البركانية النشطة، حيث يتسرب ماء المحيط إلى شقوق تحت سطح الأرض فيسخّنه حرارة الصهارة ويذيب بعض معادن الصخور المحيطة،', en: 'Hydrothermal vents form near active volcanic areas: ocean water seeps into cracks, is heated by magma and dissolves minerals from the surrounding rock, then the superheated water (400 °C)' },
          { ar: 'ثم يصعد الماء شديد السخونة (400°س) المحمّل بالمعادن إلى السطح عبر صخور مسامية، وعند ملامسته ماء المحيط البارد (2°س) تتبلور معادن كثيرة مثل الأباتيت والكالسيت.', en: 'loaded with minerals rises through porous rocks, and on meeting cold ocean water (2 °C) many minerals such as apatite and calcite crystallize.' }
        ],
        note: [{ ar: 'التبلور', en: 'Crystallization' }, { ar: 'عند سكب محلول مشبع فائق السخونة من أسيتات الصوديوم على بلورات باردة منه يتجمع الملح الزائد حول الملح البارد في عملية تُسمى التبلور.', en: 'When a hot supersaturated sodium acetate solution is poured onto cold sodium acetate crystals, the excess salt collects around the cold salt in a process called crystallization.' }]
      },
      {
        h: { ar: 'التربة', en: 'The soil' },
        ul: [
          { ar: 'التربة هي الطبقة السطحية لقشرة الأرض الناتجة عن تفتت الصخور وتحلل المواد العضوية أو كليهما،', en: 'Soil is the surface layer of Earth’s crust resulting from the fragmentation of rocks and the decomposition of organic matter, or both; mature soil contains water, air, humus (decomposed' },
          { ar: 'والتربة الناضجة تحتوي على الماء والهواء والدبال (مواد عضوية متحللة) والطين والغرين والحصى والرمل.', en: 'organic matter), clay, silt, gravel and sand.' },
          { ar: 'التربة المنقولة: تربة تفتتت في مكان ثم نقلتها الأنهار إلى مكان آخر، مثل تربة دلتا النيل التي نقلها النيل من الهضبة الإثيوبية إلى مصر على مدى ملايين السنين، ويختلف تركيبها الكيميائي عن تركيب الصخر الموجود فوقها في مكانها الحالي.', en: 'Transported soil: soil broken down in one place and carried elsewhere by rivers, such as the Nile Delta soil transported from the Ethiopian plateau over millions of years; its chemical composition differs from the rock above it now.' },
          { ar: 'التربة المستقرة (المستقرة في مكانها): منها التربة المتبقية التي تكونت من التجوية البطيئة للصخور في المكان نفسه، ولذلك تشبه الصخر الأصلي فوقها في التركيب الكيميائي، ومن أمثلتها في مصر تربة مريوط وتربة الواحات، وكلتاهما تكونت من تفتت صخور رملية وجيرية. ومعظم الأراضي المصرية من النوع المنقول.', en: 'Sedentary soil: includes residual soil formed by slow weathering of rocks in the same place, so it resembles the original rock above it chemically; Egyptian examples are Mariout soil and Oasis soil, formed from sandy and limestone rocks. Most Egyptian soil is transported.' }
        ],
        note: [{ ar: 'تجوية وتعرية', en: 'Weathering and erosion' }, { ar: 'التجوية هي تكسير الصخور وتفتيتها، وقد تكون ميكانيكية بفعل الرياح أو المياه الجارية أو اختلاف درجات الحرارة أو نمو جذور النباتات في شقوق الصخور، أو كيميائية. أما التعرية فهي نقل شظايا الصخور الناتجة عن التجوية بعيدًا عن مناطقها الأصلية.', en: 'Weathering is the breaking and fragmentation of rocks, mechanically by wind, running water, temperature differences or plant roots in cracks, or chemically. Erosion is the transport of the fragments away from where they formed.' }]
      },
      {
        h: { ar: 'الموارد غير المتجددة', en: 'Non-renewable resources' },
        ul: [
          { ar: 'الموارد غير المتجددة هي موارد طبيعية نحصل عليها من أغلفة الأرض (باستثناء الغلاف الحيوي) ولا يمكن تعويضها بعد استهلاكها، ومن أمثلتها المعادن والوقود الأحفوري.', en: 'Non-renewable resources are natural resources obtained from Earth’s spheres (excluding the biosphere) that cannot be replenished once consumed; examples are minerals and fossil fuels.' },
          { ar: 'ومع بداية الثورة الصناعية في أواخر القرن الثامن عشر زاد استهلاك الموارد غير المتجددة بزيادة السكان وتقدم الصناعة، مما يهدد بنضوبها خاصة أنها تحتاج ملايين السنين لتتجدد.', en: 'With the industrial revolution in the late eighteenth century, consumption of non-renewable resources increased with population growth and industrial advance, threatening depletion, especially since they take millions of years to form.' },
          { ar: 'التحول إلى استخدام مصادر متجددة مثل طاقة الشمس والرياح والطاقة المائية.', en: 'Shifting to renewable sources such as solar, wind and hydroelectric energy.' },
          { ar: 'إعادة تدوير المعادن بدلًا من التعدين الجديد.', en: 'Recycling minerals instead of new mining.' },
          { ar: 'استخدام تقنيات تستهلك طاقة أقل مثل السيارات الكهربائية والأجهزة الموفرة للطاقة.', en: 'Using technologies that consume less energy, such as electric cars and energy-efficient appliances.' },
          { ar: 'تطوير بدائل صناعية للموارد مثل البطاريات القابلة لإعادة الشحن.', en: 'Developing industrial alternatives such as rechargeable batteries.' }
        ],
        note: [{ ar: 'توزيع غير عادل', en: 'Unfair distribution' }, { ar: 'زيادة نشاط الإنسان في التعدين واستخراج الموارد الطبيعية، وسيطرة شركات التعدين الكبرى في الدول المتقدمة على موارد الدول النامية باتفاقيات، يؤدي إلى توزيع غير عادل للثروات الطبيعية وربما نضوبها، ولذلك يجب العمل على استدامتها.', en: 'Increased human mining activity and the control of major mining companies in developed countries over developing countries’ resources through agreements lead to unfair distribution of natural wealth and possibly depletion, so sustainability is needed.' }],
      }
    ],
    vocab: [['mineral', 'معدن'], ['ore', 'خام'], ['silicate', 'سيليكات'], ['crystallization', 'تبلور'], ['hydrothermal vents', 'فتحات حرمائية'], ['soil', 'تربة'], ['humus', 'دبال'], ['transported soil', 'تربة منقولة'], ['sedentary soil', 'تربة مستقرة'], ['weathering', 'تجوية'], ['erosion', 'تعرية'], ['non-renewable resources', 'موارد غير متجددة']],
    q: [
      { q: { ar: 'المعدن مادة صلبة غير عضوية توجد طبيعيًا ولها ..............', en: 'A mineral is a naturally occurring solid inorganic substance having ..........' }, o: [{ ar: 'تركيب بلوري وتركيب كيميائي محدد', en: 'a crystalline structure and a specific chemical composition' }, { ar: 'لون واحد ثابت دائمًا', en: 'always a single fixed colour' }, { ar: 'حالة سائلة', en: 'a liquid state' }], r: 0, line: { ar: 'المعدن له تركيب بلوري وتركيب كيميائي محدد.', en: 'A mineral has a crystalline structure and a specific chemical composition.' } },
      { q: { ar: 'الهيماتيت معدن يوجد في صورة ..............', en: 'Hematite exists as ..........' }, o: [{ ar: 'مركب (أكسيد الحديد الأحمر)', en: 'a compound (red iron oxide)' }, { ar: 'عنصر حر', en: 'a free element' }, { ar: 'محلول', en: 'a solution' }], r: 0, line: { ar: 'المعادن توجد عناصر مثل الكبريت أو مركبات مثل الهيماتيت.', en: 'Minerals exist as elements such as sulphur or compounds such as hematite.' } },
      { q: { ar: 'الكبريت معدن يوجد في صورة ..............', en: 'Sulphur exists as ..........' }, o: [{ ar: 'عنصر', en: 'an element' }, { ar: 'مركب', en: 'a compound' }, { ar: 'خليط', en: 'a mixture' }], r: 0, line: { ar: 'الكبريت عنصر، والهيماتيت مركب.', en: 'Sulphur is an element while hematite is a compound.' } },
      { q: { ar: 'التركيب الكيميائي المحدد للمعدن يحدد ..............', en: 'The specific chemical composition of a mineral determines ..........' }, o: [{ ar: 'تركيبه البلوري وخواصه', en: 'its crystalline structure and properties' }, { ar: 'عمره فقط', en: 'only its age' }, { ar: 'وزنه الذري فقط', en: 'only its atomic weight' }], r: 0, line: { ar: 'التركيب الكيميائي المحدد يمنح المعدن تركيبًا بلوريًا يحدد خواصه.', en: 'The composition gives a crystalline structure that determines its properties.' } },
      { q: { ar: 'الكوارتز البنفسجي والوردي يختلفان في ..............', en: 'Violet and pink quartz differ in ..........' }, o: [{ ar: 'نوع الشوائب التي تحدد اللون', en: 'the impurities that determine colour' }, { ar: 'التركيب البلوري تمامًا', en: 'their crystalline structure entirely' }, { ar: 'كونهما غير معدنين', en: 'not being minerals' }], r: 0, line: { ar: 'بعض المعادن يتغير لونها حسب نوع الشوائب كما في الكوارتز.', en: 'Some minerals change colour with impurities, as in quartz.' } },
      { q: { ar: 'البريق خاصية تصف ..............', en: 'Luster describes ..........' }, o: [{ ar: 'لمعان المعدن وشبهه ببريق الفلزات', en: 'the shine of a mineral and its resemblance to metal' }, { ar: 'قدرة المعدن على تمرير الضوء', en: 'the ability of a mineral to let light pass' }, { ar: 'لون المعدن', en: 'the colour of a mineral' }], r: 0, line: { ar: 'البريق مثل بريق الجالينا التي استُخدمت كحلًا.', en: 'Luster is like that of galena used as kohl.' } },
      { q: { ar: 'المعدن الذي استخدمه المصريون القدماء في صناعة الكحل هو ..............', en: 'The mineral the ancient Egyptians used for kohl is ..........' }, o: [{ ar: 'الجالينا', en: 'galena' }, { ar: 'الكوارتز', en: 'quartz' }, { ar: 'التلك', en: 'talc' }], r: 0, line: { ar: 'الجالينا لها بريق فلزي واستُخدمت في صناعة الكحل.', en: 'Galena has a metallic luster and was used for kohl.' } },
      { q: { ar: 'الميكا بالنسبة للشفافية ..............', en: 'Mica, as regards transparency, is ..........' }, o: [{ ar: 'شبه شفافة', en: 'translucent' }, { ar: 'شفافة تمامًا', en: 'transparent' }, { ar: 'معتمة تمامًا', en: 'opaque' }], r: 0, line: { ar: 'التلك معتم، والميكا شبه شفافة، والكوارتز النقي شفاف.', en: 'Talc is opaque, mica translucent and pure quartz transparent.' } },
      { q: { ar: 'الكوارتز النقي بالنسبة للشفافية ..............', en: 'Pure quartz, as regards transparency, is ..........' }, o: [{ ar: 'شفاف', en: 'transparent' }, { ar: 'شبه شفاف', en: 'translucent' }, { ar: 'معتم', en: 'opaque' }], r: 0, line: { ar: 'الكوارتز النقي شفاف يمرر الضوء.', en: 'Pure quartz is transparent.' } },
      { q: { ar: 'الأوبال يُوصف بأنه شبه معدن لأنه ..............', en: 'Opal is described as a mineraloid because ..........' }, o: [{ ar: 'غير بلوري رغم امتلاكه تركيبًا كيميائيًا وبريقًا محددين', en: 'it is not crystalline although it has a specific composition and luster' }, { ar: 'لا يوجد طبيعيًا', en: 'it is not natural' }, { ar: 'عضوي', en: 'it is organic' }], r: 0, line: { ar: 'الهاليت معدن لأنه بلوري، والأوبال غير بلوري فهو شبه معدن.', en: 'Halite is crystalline so it is a mineral, while opal is not crystalline so it is a mineraloid.' } },
      { q: { ar: 'الصهارة الغنية بالسليكا عند تصلبها تكوّن معادن مثل ..............', en: 'Silica-rich magma on solidifying forms minerals such as ..........' }, o: [{ ar: 'الميكا والكوارتز', en: 'mica and quartz' }, { ar: 'الأوليفين والبيروكسين', en: 'olivine and pyroxene' }, { ar: 'الأباتيت والكالسيت', en: 'apatite and calcite' }], r: 0, line: { ar: 'الصهارة الغنية بالسليكا تكوّن الميكا والكوارتز، والغنية بالماغنسيوم والحديد تكوّن الأوليفين والبيروكسين.', en: 'Silica-rich magma forms mica and quartz; magma rich in magnesium and iron forms olivine and pyroxene.' } },
      { q: { ar: 'الصهارة الغنية بالماغنسيوم والحديد تكوّن معادن مثل ..............', en: 'Magma rich in magnesium and iron forms minerals such as ..........' }, o: [{ ar: 'الأوليفين والبيروكسين', en: 'olivine and pyroxene' }, { ar: 'الميكا والكوارتز', en: 'mica and quartz' }, { ar: 'الهاليت والأوبال', en: 'halite and opal' }], r: 0, line: { ar: 'ارتفاع الماغنسيوم والحديد في الصهارة ينتج الأوليفين والبيروكسين.', en: 'High magnesium and iron content produces olivine and pyroxene.' } },
      { q: { ar: 'درجة حرارة الماء في الفتحات الحرمائية تصل إلى ..............', en: 'The water temperature at hydrothermal vents reaches ..........' }, o: [{ ar: '400°س', en: '400 °C' }, { ar: '100°س', en: '100 °C' }, { ar: '2°س', en: '2 °C' }], r: 0, line: { ar: 'الماء شديد السخونة 400°س يصعد محملًا بالمعادن ويتبلور عند لقاء ماء المحيط 2°س.', en: 'Superheated 400 °C water rises with minerals and crystallizes on meeting 2 °C ocean water.' } },
      { q: { ar: 'درجة حرارة ماء المحيط عند الفتحات الحرمائية ..............', en: 'The ocean water temperature at hydrothermal vents is ..........' }, o: [{ ar: '2°س', en: '2 °C' }, { ar: '400°س', en: '400 °C' }, { ar: '50°س', en: '50 °C' }], r: 0, line: { ar: 'تبلور المعادن يحدث عند ملامسة الماء الساخن ماء المحيط البارد 2°س.', en: 'Minerals crystallize when the hot water meets 2 °C ocean water.' } },
      { q: { ar: 'من المعادن التي تتبلور عند الفتحات الحرمائية ..............', en: 'Minerals that crystallize at hydrothermal vents include ..........' }, o: [{ ar: 'الأباتيت والكالسيت', en: 'apatite and calcite' }, { ar: 'الميكا والكوارتز', en: 'mica and quartz' }, { ar: 'الأوليفين والبيروكسين', en: 'olivine and pyroxene' }], r: 0, line: { ar: 'عند لقاء الماء الساخن بالمحيط البارد تتبلور معادن مثل الأباتيت والكالسيت.', en: 'On meeting cold ocean water, minerals such as apatite and calcite crystallize.' } },
      { q: { ar: 'عملية تجمع الملح الزائد حول الملح البارد تُسمى ..............', en: 'The process by which excess salt collects around cold salt is called ..........' }, o: [{ ar: 'التبلور', en: 'crystallization' }, { ar: 'التجوية', en: 'weathering' }, { ar: 'التعرية', en: 'erosion' }], r: 0, line: { ar: 'تجربة أسيتات الصوديوم توضح التبلور.', en: 'The sodium acetate experiment demonstrates crystallization.' } },
      { q: { ar: 'التربة هي الطبقة السطحية لقشرة الأرض الناتجة عن ..............', en: 'Soil is the surface layer of Earth’s crust resulting from ..........' }, o: [{ ar: 'تفتت الصخور وتحلل المواد العضوية أو كليهما', en: 'fragmentation of rocks and decomposition of organic matter, or both' }, { ar: 'تصلب الصهارة فقط', en: 'magma solidification only' }, { ar: 'تبلور المحاليل فقط', en: 'crystallization of solutions only' }], r: 0, line: { ar: 'التربة تنتج من تفتت الصخور وتحلل المواد العضوية.', en: 'Soil results from rock fragmentation and organic decomposition.' } },
      { q: { ar: 'التربة الناضجة تحتوي على ..............', en: 'Mature soil contains ..........' }, o: [{ ar: 'الماء والهواء والدبال والطين والغرين والحصى والرمل', en: 'water, air, humus, clay, silt, gravel and sand' }, { ar: 'الماء فقط', en: 'water only' }, { ar: 'المعادن البلورية فقط', en: 'crystalline minerals only' }], r: 0, line: { ar: 'التربة الناضجة خليط من هذه المكونات.', en: 'Mature soil is a mixture of these components.' } },
      { q: { ar: 'تربة دلتا النيل مثال على التربة ..............', en: 'Nile Delta soil is an example of .......... soil' }, o: [{ ar: 'المنقولة', en: 'transported' }, { ar: 'المستقرة المتبقية', en: 'sedentary residual' }, { ar: 'البركانية', en: 'volcanic' }], r: 0, line: { ar: 'نقلها النيل من الهضبة الإثيوبية، فهي تربة منقولة.', en: 'The Nile carried it from the Ethiopian plateau, so it is transported soil.' } },
      { q: { ar: 'تربة مريوط وتربة الواحات مثالان على التربة ..............', en: 'Mariout soil and Oasis soil are examples of .......... soil' }, o: [{ ar: 'المستقرة المتبقية', en: 'sedentary residual' }, { ar: 'المنقولة', en: 'transported' }, { ar: 'الدبالية فقط', en: 'humus only' }], r: 0, line: { ar: 'تكونت من تفتت صخور رملية وجيرية في مكانها فهي تربة مستقرة متبقية.', en: 'They formed from sandy and limestone rocks in place, so they are sedentary residual soil.' } },
      { q: { ar: 'التجوية هي ..............', en: 'Weathering is ..........' }, o: [{ ar: 'تكسير الصخور وتفتيتها', en: 'the breaking and fragmentation of rocks' }, { ar: 'نقل شظايا الصخور', en: 'the transport of rock fragments' }, { ar: 'تصلب الصهارة', en: 'magma solidification' }], r: 0, line: { ar: 'التجوية تكسير الصخور، والتعرية نقل الشظايا.', en: 'Weathering breaks rocks; erosion transports the fragments.' } },
      { q: { ar: 'التعرية هي ..............', en: 'Erosion is ..........' }, o: [{ ar: 'نقل شظايا الصخور بعيدًا عن مناطقها الأصلية', en: 'the transport of rock fragments away from their original areas' }, { ar: 'تفتيت الصخور في مكانها', en: 'breaking rocks in place' }, { ar: 'تبلور المعادن', en: 'crystallization of minerals' }], r: 0, line: { ar: 'التعرية تنقل الشظايا الناتجة عن التجوية.', en: 'Erosion transports the fragments produced by weathering.' } },
      { q: { ar: 'الموارد غير المتجددة هي موارد ..............', en: 'Non-renewable resources are resources that ..........' }, o: [{ ar: 'لا يمكن تعويضها بعد استهلاكها وتحتاج ملايين السنين لتتجدد', en: 'cannot be replenished after use and take millions of years to form' }, { ar: 'تتجدد بسرعة', en: 'renew quickly' }, { ar: 'موجودة في الغلاف الحيوي فقط', en: 'exist only in the biosphere' }], r: 0, line: { ar: 'الموارد غير المتجددة مثل المعادن والوقود الأحفوري تحتاج ملايين السنين لتتجدد.', en: 'Non-renewable resources such as minerals and fossil fuels take millions of years to form.' } },
      { q: { ar: 'أي مما يلي ليس من وسائل استدامة الموارد غير المتجددة؟', en: 'Which of the following is NOT a way to sustain non-renewable resources?' }, o: [{ ar: 'زيادة معدل استهلاكها', en: 'increasing their consumption rate' }, { ar: 'إعادة تدوير المعادن', en: 'recycling minerals' }, { ar: 'التحول إلى مصادر متجددة', en: 'shifting to renewable sources' }], r: 0, line: { ar: 'الاستدامة تكون بترشيد الاستهلاك وإعادة التدوير والتحول للمصادر المتجددة.', en: 'Sustainability means reducing consumption, recycling and shifting to renewables.' } },
      { q: { ar: 'المجموعة الأكثر انتشارًا من المعادن في قشرة الأرض هي ..............', en: 'The most widespread group of minerals in Earth’s crust is ..........' }, o: [{ ar: 'السيليكات', en: 'silicates' }, { ar: 'الكربونات', en: 'carbonates' }, { ar: 'الفوسفات', en: 'phosphates' }], r: 0, line: { ar: 'السيليكات هي المجموعة الأكثر انتشارًا في قشرة الأرض.', en: 'Silicates are the most widespread group in Earth’s crust.' } }
    ]
  });
})();

/* ===== تجارب تفاعلية — الصف الثاني الإعدادي: الوحدة الرابعة (العمليات الجيولوجية) ===== */
(function () {
  var S = window.P2SIM, H = window.P2H;
  function T(isAr, ar, en) { return isAr ? ar : en; }

  /* --- أنواع حركة الصفائح --- */
  S.plates = function (st, isAr) {
    var m = st.m || 'away';
    var s = '<rect width="300" height="190" fill="#eef7fb" rx="14"/>';
    var line = '', lbl = '';
    /* الوشاح */
    s += '<rect x="0" y="150" width="300" height="40" fill="#f6d6a8"/>';
    s += '<text x="150" y="182" font-size="10" fill="#8a5a1f" text-anchor="middle">' + T(isAr, 'الوشاح العلوي', 'upper mantle') + '</text>';
    if (m === 'away') {
      s += '<rect x="18" y="96" width="112" height="54" rx="4" fill="#c9b79a" stroke="#8a7550" stroke-width="2" class="p2mv" style="--fx:26px;--tx:0px"/>';
      s += '<rect x="170" y="96" width="112" height="54" rx="4" fill="#c9b79a" stroke="#8a7550" stroke-width="2" class="p2mv" style="--fx:-26px;--tx:0px"/>';
      s += '<rect x="130" y="120" width="40" height="30" fill="#e8554e" opacity=".85" class="p2pop"/>';
      s += '<path d="M136 150 q14-26 28 0" fill="none" stroke="#e8554e" stroke-width="3" class="p2beam"/>';
      s += '<path d="M74 120 H40" stroke="#19b5a5" stroke-width="3" marker-end="url(#p2aR)"/>';
      s += '<path d="M226 120 H260" stroke="#19b5a5" stroke-width="3" marker-end="url(#p2aR)"/>';
      lbl = T(isAr, 'قشرة جديدة', 'new crust');
      line = T(isAr, 'في الحركة التباعدية تبتعد الصفائح عن بعضها بسبب تيار الحمل الصاعد، فتتكون قشرة محيطية جديدة مثل البحر الأحمر، وقشرة قارية جديدة مثل الأخدود الأفريقي العظيم.',
        'In divergent motion the plates move apart above a rising convection current, and new oceanic crust forms, such as the Red Sea, or new continental crust, such as the Great African Rift.');
    } else if (m === 'toward') {
      s += '<rect x="18" y="96" width="120" height="54" rx="4" fill="#c9b79a" stroke="#8a7550" stroke-width="2" class="p2mv" style="--fx:-24px;--tx:0px"/>';
      s += '<path d="M170 96 h112 v54 h-112 z" fill="#a8bfd6" stroke="#6f8ea6" stroke-width="2" class="p2mv" style="--fx:20px;--tx:0px" transform="rotate(10 226 123)"/>';
      s += '<path d="M104 96 l20-30 l20 30 z" fill="#8a7550" class="p2pop"/>';
      s += '<path d="M120 150 q10 16 20 0" fill="none" stroke="#6f8ea6" stroke-width="3" stroke-dasharray="4 4"/>';
      s += '<path d="M40 120 H74" stroke="#19b5a5" stroke-width="3" marker-end="url(#p2aR)"/>';
      s += '<path d="M260 120 H226" stroke="#19b5a5" stroke-width="3" marker-end="url(#p2aR)"/>';
      lbl = T(isAr, 'سلسلة جبال', 'mountain range');
      line = T(isAr, 'في الحركة التقاربية تتقارب الصفائح بسبب تيار الحمل الهابط، وتنزلق إحداهما تحت الأخرى. بين صفيحتين قاريتين تتكون سلسلة جبال مثل الهيمالايا.',
        'In convergent motion the plates move together above a sinking convection current and one slides under the other. Between two continental plates a mountain range forms, such as the Himalayas.');
    } else {
      s += '<rect x="18" y="96" width="128" height="54" rx="4" fill="#c9b79a" stroke="#8a7550" stroke-width="2"/>';
      s += '<rect x="154" y="96" width="128" height="54" rx="4" fill="#b3a184" stroke="#8a7550" stroke-width="2"/>';
      s += '<line x1="150" y1="92" x2="150" y2="154" stroke="#e8554e" stroke-width="3" stroke-dasharray="6 4"/>';
      s += '<path d="M40 122 H100" stroke="#19b5a5" stroke-width="3" marker-end="url(#p2aR)"/>';
      s += '<path d="M260 122 H200" stroke="#19b5a5" stroke-width="3" marker-end="url(#p2aR)"/>';
      s += '<circle cx="150" cy="86" r="4" fill="#e8554e" class="p2pop"/><circle cx="140" cy="80" r="3" fill="#e8554e" class="p2pop" style="animation-delay:.1s"/><circle cx="160" cy="80" r="3" fill="#e8554e" class="p2pop" style="animation-delay:.2s"/>';
      lbl = T(isAr, 'صدع', 'fault');
      line = T(isAr, 'في الحركة التحويلية تتحرك الصفائح حركة أفقية متوازية لبعضها (جانبًا إلى جانب)، وقد نتج عنها صدوع طويلة مثل صدع سان أندرياس.',
        'In transform motion the plates slide horizontally past each other side by side, producing long faults such as the San Andreas Fault.');
    }
    s += '<defs><marker id="p2aR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#19b5a5"/></marker>' +
      '<marker id="p2aL" markerWidth="8" markerHeight="8" refX="2" refY="4" orient="auto"><path d="M8 0 L0 4 L8 8 z" fill="#19b5a5"/></marker></defs>';
    s += '<text x="150" y="26" font-size="12" font-weight="700" fill="#0f8c80" text-anchor="middle">' + lbl + '</text>';
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: حرّك الصفائح وشاهد ما ينتج عن كل نوع حركة', 'Try it: move the plates and see what each type of motion produces')) +
      H.row(T(isAr, 'نوع الحركة', 'Type of motion'),
        H.btn('plates', 'm', 'away', T(isAr, 'تباعدية', 'Divergent'), m === 'away') +
        H.btn('plates', 'm', 'toward', T(isAr, 'تقاربية', 'Convergent'), m === 'toward') +
        H.btn('plates', 'm', 'slide', T(isAr, 'تحويلية', 'Transform'), m === 'slide')) +
      H.st(s, 190) + H.res('<p>' + line + '</p>') + '</div>';
  };

  /* --- شفافية المعادن --- */
  S.mineral = function (st, isAr) {
    var m = st.m || 'talc', on = st.go === '1';
    var D = {
      talc: { n: [T(isAr, 'التلك', 'Talc'), 'talc'], t: 'opaque', c: '#d8d3c6',
        ar: 'التلك معتم في بعض صوره: لا يمر الضوء من خلاله.', en: 'Talc is opaque in some of its forms: light does not pass through it.' },
      mica: { n: [T(isAr, 'الميكا', 'Mica'), 'mica'], t: 'semi', c: '#cfd8c3',
        ar: 'الميكا شبه شفافة: يمر الضوء من خلالها جزئيًا.', en: 'Mica is semi-transparent: light passes through it partly.' },
      quartz: { n: [T(isAr, 'الكوارتز النقي', 'Pure quartz'), 'quartz'], t: 'clear', c: '#e8f6ff',
        ar: 'الكوارتز النقي شفاف: يمر الضوء من خلاله بوضوح.', en: 'Pure quartz is transparent: light passes through it clearly.' }
    }[m];
    var op = on ? (D.t === 'clear' ? '.75' : (D.t === 'semi' ? '.35' : '0')) : '0';
    var s = '<rect width="300" height="190" fill="#eef7fb" rx="14"/>';
    /* مصدر الضوء */
    s += '<circle cx="34" cy="96" r="14" fill="#ffc83d"/>';
    s += '<line x1="52" y1="96" x2="94" y2="96" stroke="#f0a800" stroke-width="4" stroke-linecap="round" opacity="' + (on ? '1' : '.3') + '"/>';
    /* البلورة */
    s += '<path d="M120 62 l34 16 v44 l-34 16 l-34-16 v-44 z" fill="' + D.c + '" stroke="#7a8b93" stroke-width="2"/>';
    s += '<path d="M120 62 v76" stroke="#7a8b93" stroke-width="1.5" opacity=".6"/>';
    /* شعاع داخل البلورة ثم خارجها */
    if (on) {
      if (D.t !== 'opaque') s += '<line x1="120" y1="96" x2="250" y2="96" stroke="#f0a800" stroke-width="4" opacity="' + op + '"/>';
      if (D.t === 'opaque') s += '<text x="200" y="86" font-size="11" fill="#b3242f" text-anchor="middle">' + T(isAr, 'لا يمر', 'blocked') + '</text>';
      if (D.t === 'semi') s += '<text x="200" y="86" font-size="11" fill="#8a5a1f" text-anchor="middle">' + T(isAr, 'يمر جزئيًا', 'partly') + '</text>';
      if (D.t === 'clear') s += '<text x="200" y="86" font-size="11" fill="#0f8c80" text-anchor="middle">' + T(isAr, 'يمر بوضوح', 'clearly') + '</text>';
    }
    s += '<text x="150" y="168" font-size="12" font-weight="700" fill="#251f21" text-anchor="middle">' + D.n[0] + '</text>';
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: سلّط الضوء على المعدن وشاهد هل يمر الضوء أم لا', 'Try it: shine a light on the mineral and see whether the light passes through')) +
      H.row(T(isAr, 'المعدن', 'Mineral'),
        H.btn('mineral', 'm', 'talc', T(isAr, 'التلك', 'Talc'), m === 'talc') +
        H.btn('mineral', 'm', 'mica', T(isAr, 'الميكا', 'Mica'), m === 'mica') +
        H.btn('mineral', 'm', 'quartz', T(isAr, 'كوارتز نقي', 'Pure quartz'), m === 'quartz')) +
      H.st(s, 190) +
      '<div class="btns">' + H.btn('mineral', 'go', on ? '0' : '1', on ? T(isAr, 'أطفئ الضوء', 'Light off') : T(isAr, 'سلّط الضوء', 'Shine the light'), true) + '</div>' +
      H.res(on ? '<p>' + T(isAr, D.ar, D.en) + '</p>' : '<p>' + T(isAr, 'الشفافية هي قدرة المعدن على تمرير الضوء: شفاف، أو شبه شفاف، أو معتم.', 'Transparency is how well a mineral lets light through: transparent, semi-transparent, or opaque.') + '</p>') +
      '</div>';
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
  /* ===== p2-4-1 حركة الصفائح ===== */
  X.set('plates', {
    title: ['حركة الصفائح الأرضية', 'The motion of the Earth\'s plates'],
    vb: '0 0 320 200',
    alt: ['مقطع في القشرة الأرضية يوضح حركة صفيحتين', 'A cross-section of the crust showing two plates moving'],
    body: function (st, ar) {
      var m = st.m || 'away', s = '';
      s += K.rc(0, 96, 320, 104, { fill: '#efe6d6' });
      s += K.ln(0, 96, 320, 96, { stroke: '#b9a98a', sw: 1.4 });
      s += '<path d="M0 96 L120 96 L140 150 L0 150 Z" fill="#c9b48a"/>';
      s += '<path d="M320 96 L200 96 L180 150 L320 150 Z" fill="#c9b48a"/>';
      s += K.pa('M120 96 L140 150 L180 150 L200 96 Z', { fill: '#e0b34d', op: .55 });
      if (m === 'away') {
        s += K.ar(112, 60, 60, 60, { stroke: C.red, sw: 2, head: 7 }) + K.ar(208, 60, 260, 60, { stroke: C.red, sw: 2, head: 7 });
        s += K.pa('M150 96 q10 -34 20 0', { fill: '#a05a2c', op: .8 });
        s += K.t(160, 42, ar ? 'حيد وسط المحيط: صخور جديدة' : 'mid-ocean ridge: new rock', { fs: 9.4, fw: 700, fill: C.line });
      } else if (m === 'toward') {
        s += K.ar(60, 60, 116, 60, { stroke: C.red, sw: 2, head: 7 }) + K.ar(260, 60, 204, 60, { stroke: C.red, sw: 2, head: 7 });
        s += K.pa('M150 96 L160 74 L170 96', { fill: '#9c3b34', op: .85 });
        s += K.t(160, 42, ar ? 'خندق وبراكين عند التقاء الصفيحتين' : 'a trench and volcanoes where the plates meet', { fs: 9.4, fw: 700, fill: C.line });
      } else {
        s += K.ar(60, 60, 116, 60, { stroke: C.red, sw: 2, head: 7 }) + K.ar(260, 104, 204, 104, { stroke: C.red, sw: 2, head: 7 });
        s += K.ln(160, 96, 160, 168, { stroke: '#9c3b34', sw: 2, dash: '6 4' });
        s += K.t(160, 42, ar ? 'صدع تحويلي: الصفيحتان تنزلقان' : 'a transform fault: the plates slide past', { fs: 9.4, fw: 700, fill: C.line });
      }
      s += K.t(60, 186, ar ? 'اللبنة' : 'mantle', { fs: 9, fw: 600, fill: C.soft });
      s += K.t(266, 186, ar ? 'اللبنة' : 'mantle', { fs: 9, fw: 600, fill: C.soft });
      return s;
    },
    tick: function (el, sec, st) {
      var m = st.m || 'away', d = 2 * K.pulse(sec, 3);
      var l = el.querySelectorAll('path')[0], r = el.querySelectorAll('path')[1];
      if (l && r) {
        var dx = m === 'away' ? d : m === 'toward' ? -d : 0, dy = m === 'slide' ? 2 * Math.sin(sec * 1.6) : 0;
        l.setAttribute('transform', 'translate(' + dx.toFixed(2) + ',' + dy.toFixed(2) + ')');
        r.setAttribute('transform', 'translate(' + (-dx).toFixed(2) + ',' + (-dy).toFixed(2) + ')');
      }
    },
    snd: function (key, val) { X.tone(val === 'away' ? 300 : val === 'toward' ? 420 : 360, 0.12, 'triangle', 0.04); },
    quiz: [
      Q('تتحرك صفيحتان متباعدتين عن بعضهما. ما الذي ينتج عن ذلك؟',
        'Two plates move apart. What forms?',
        'حيد وسط المحيط وصخور جديدة من اللابة', 'a mid-ocean ridge and new rock from lava',
        'خندق عميق فقط', 'only a deep trench',
        'صدع تحويلي', 'a transform fault', 0,
        'في الحدود التباعدية تتباعد الصفيحتان فيصعد اللبّ ويُكوّن حيدًا وسط المحيط وصخورًا جديدة.',
        'At divergent boundaries the plates move apart, mantle material rises and forms a mid-ocean ridge with new rock.'),
      Q('أين تحدث البراكين والخنادق العميقة عادة؟',
        'Where do volcanoes and deep trenches usually occur?',
        'عند الحدود التقاربية حيث تلتقي صفيحتان', 'at convergent boundaries where two plates meet',
        'في وسط الصفيحة تمامًا', 'in the middle of a plate',
        'عند الحدود التحويلية فقط', 'only at transform boundaries', 0,
        'في الحدود التقاربية تغوص صفيحة تحت الأخرى فتتكوّن الخنادق وتصعد الصهارة فتتكوّن البراكين.',
        'At convergent boundaries one plate sinks under the other, forming trenches, and magma rises to build volcanoes.')
    ]
  });

  /* ===== p2-4-2 المعادن والصلادة ===== */
  X.set('mineral', {
    title: ['صلادة المعادن ومقياس موهس', 'Mineral hardness and Mohs scale'],
    vb: '0 0 320 205',
    alt: ['مسمار يخدش سطح معدن مع مقياس الصلادة', 'A nail scratching a mineral surface beside a hardness scale'],
    body: function (st, ar) {
      var m = st.m || 'talc', on = st.go === '1', s = '', i;
      var H = { talc: 1, mica: 3, quartz: 7 }, name = { talc: ar ? 'التلك' : 'talc', mica: ar ? 'الميكا' : 'mica', quartz: ar ? 'كوارتز نقي' : 'pure quartz' };
      var hard = H[m] || 1, scratched = on && hard < 5.5;
      s += K.rc(24, 60, 120, 70, { fill: hard >= 7 ? '#e8eef2' : hard >= 3 ? '#e6e0d2' : '#f2f0e8', stroke: '#6b7785', sw: 1.6, rx: 3 });
      for (i = 0; i < 4; i++) s += K.ln(32, 76 + i * 14, 136, 76 + i * 14, { stroke: '#c9d3da', sw: .8, op: .7 });
      if (scratched) s += '<line class="p2x-scr" x1="46" y1="92" x2="122" y2="112" stroke="#9c3b34" stroke-width="2.2" stroke-dasharray="60 200"/>';
      s += '<g class="p2x-nail"><line x1="196" y1="40" x2="150" y2="88" stroke="#6b7785" stroke-width="4"/><polygon points="150,88 158,84 154,94" fill="#6b7785"/></g>';
      s += K.t(84, 148, name[m] + ' · ' + (ar ? 'صلادة ' : 'hardness ') + hard, { fs: 10.5, fw: 800, fill: C.ink });
      s += K.t(160, 172, on ? (scratched ? (ar ? 'المسمار يخدش المعدن: صلادته أقل من 5.5' : 'the nail scratches it: hardness below 5.5') : (ar ? 'المسمار لا يخدش المعدن: صلادته أعلى من 5.5' : 'the nail leaves no scratch: hardness above 5.5')) : (ar ? 'اضغط «اخدش بالمسمار»' : 'press “scratch with the nail”'), { fs: 9.6, fw: 700, fill: on ? (scratched ? C.warm : C.green) : C.soft });
      s += K.t(160, 196, ar ? 'مقياس موهس: من التلك 1 إلى الماس 10' : 'Mohs scale: talc 1 to diamond 10', { fs: 9.2, fw: 600, fill: C.soft });
      return s;
    },
    tick: function (el, sec, st) {
      var on = st.go === '1', n = el.querySelector('.p2x-nail'), sc = el.querySelector('.p2x-scr');
      if (n) n.setAttribute('transform', 'translate(' + (on ? 8 + 2 * Math.sin(sec * 2.2) : 0).toFixed(1) + ',' + (on ? 4 + 2 * Math.cos(sec * 1.8) : 0).toFixed(1) + ')');
      if (sc) sc.setAttribute('stroke-dashoffset', on ? (-sec * 30).toFixed(1) : 0);
    },
    snd: function (key, val) { if (key === 'go') X.tone(val === '1' ? 300 : 240, 0.18, 'square', 0.03, 200); else X.tone(420, 0.07, 'sine', 0.03); },
    quiz: [
      Q('يمكن للمسمار الحديدي أن يخدش التلك ولا يخدش الكوارتز. ما الاستنتاج؟',
        'A steel nail scratches talc but not quartz. What follows?',
        'التلك أقل صلادة من الكوارتز', 'talc is less hard than quartz',
        'الكوارتز أقل صلادة من التلك', 'quartz is less hard than talc',
        'المسمار أصلد من الكوارتز', 'the nail is harder than quartz', 0,
        'المادة الأصلد تخدش الأقل صلادة فقط، فالتلك أضعف المعادن على مقياس موهس والكوارتز أصلد منه.',
        'Only the harder material scratches the softer one: talc is the softest mineral on Mohs scale and quartz is harder.'),
      Q('أي المعادن التالية أصلد؟',
        'Which of these minerals is the hardest?',
        'كوارتز نقي', 'pure quartz',
        'التلك', 'talc',
        'الميكا', 'mica', 0,
        'على مقياس موهس: التلك 1 والميكا نحو 3 والكوارتز 7، فالكوارتز أصلد الثلاثة.',
        'On Mohs scale talc is 1, mica about 3 and quartz 7, so quartz is the hardest of the three.')
    ]
  });

})();
