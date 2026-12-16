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
        p: [
          { ar: 'تغير سطح الأرض على مدى ملايين السنين نتيجة عمليات جيولوجية كثيرة حتى أخذ شكله الحالي.', en: "Earth's surface has changed over millions of years as a result of many geological processes until it took its present shape." },
          { ar: 'في عام 1912 قدّم العالم الألماني فجنر نظريته المعروفة بالانجراف القاري، حيث افترض أن اليابسة كانت قبل 200 مليون سنة قارة واحدة كبيرة تُسمى بانجيا، ثم بدأت تنفصل مع مرور الوقت.', en: 'In 1912 the German scientist Wegener presented his theory of continental drift, assuming that 200 million years ago the land was a single large continent called Pangaea, which then began to drift apart.' },
          { ar: 'وقبل 135 مليون سنة بدأت قارتا أفريقيا وأمريكا الجنوبية تنفصلان عن بعضهما، وأخذت القارات مع الوقت الشكل الحالي.', en: 'About 135 million years ago Africa and South America started to separate, and over time the continents took their present shape.' },
          { ar: 'ولم يستطع فجنر تفسير كيفية حركة القارات أثناء انفصالها، حتى ظهرت نظرية الصفائح التكتونية التي تُعد التطور الحديث لنظرية الانجراف القاري.', en: 'Wegener could not explain how the continents moved, until the theory of tectonic plates emerged as the modern development of continental drift.' }
        ]
      },
      {
        h: { ar: 'نظرية الصفائح التكتونية', en: 'The theory of tectonic plates' },
        p: [
          { ar: 'الغلاف الصخري للأرض يشمل قشرة الأرض بالإضافة إلى الجزء الصلب من الوشاح العلوي، وهو مقسم إلى قشرة محيطية (مغطاة بالماء) وقشرة قارية (مغطاة باليابسة).', en: "Earth's lithosphere includes the crust plus the solid part of the upper mantle, and is divided into oceanic crust (covered by water) and continental crust (covered by land)." },
          { ar: 'القشرة المحيطية والقشرة القارية مكونة من صفائح صلبة مختلفة الأشكال والأحجام تُعرف بالصفائح التكتونية.', en: 'The oceanic and continental crust are made of solid plates of different shapes and sizes known as tectonic plates.' },
          { ar: 'وتتحرك الصفائح التكتونية حركة بطيئة مستمرة بالكاد تُلاحظ بالنسبة لبعضها، فوق طبقة من الصخور المنصهرة تُسمى الغلاف الضعيف (الأثينوسفير)، نتيجة حركة تيارات الحمل في الوشاح العلوي.', en: 'Tectonic plates move slowly and continuously, barely noticeable relative to each other, over a layer of molten rock called the asthenosphere, as a result of convection currents in the upper mantle.' }
        ],
        ul: [
          { ar: 'الصفائح المحيطية: تتكون من قشرة محيطية رقيقة عالية الكثافة وجزء من الوشاح العلوي.', en: 'Oceanic plates: a thin, high-density oceanic crust plus part of the upper mantle.' },
          { ar: 'الصفائح القارية: تتكون من قشرة قارية سميكة وجزء من الوشاح العلوي.', en: 'Continental plates: a thick continental crust plus part of the upper mantle.' }
        ]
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
        p: [
          { ar: 'الزلازل هي اهتزازات طبيعية سريعة متتابعة تحدث في قشرة الأرض، وتُعد نظرية الصفائح التكتونية الأساس العلمي لفهم أصلها، لأن حركة الصفائح تؤدي إلى اختزان كميات هائلة من الطاقة في الصخور، وعندما تنكسر الصخور تُحرر هذه الطاقة عند حدود الصفائح فتتكون الزلازل التكتونية، وهي أكثر أنواع الزلازل شيوعًا على الأرض.', en: "Earthquakes are rapid, successive natural tremors in Earth's crust. Plate tectonics explains their origin: plate movement stores enormous energy in rocks, and when the rocks break this energy is released at plate boundaries, forming tectonic earthquakes, the most common type." }
        ],
        ul: [
          { ar: 'ظهور أو غرق بعض الجزر والسواحل.', en: 'The emergence or submergence of some islands and coasts.' },
          { ar: 'الانزلاقات والانهيارات الأرضية.', en: 'Landslides and landslips.' },
          { ar: 'تشقق الأرض.', en: 'Cracks in the ground.' },
          { ar: 'تسونامي يغير شكل السواحل.', en: 'Tsunamis that change the shape of coastlines.' }
        ],
        note: [{ ar: 'شدة الزلازل', en: 'Earthquake intensity' }, { ar: 'قد تكون الزلازل ضعيفة لا يشعر بها الإنسان، وقد تكون قوية فتؤدي إلى وفيات وإصابات وخسائر مادية مثل انهيار المباني والطرق والكباري وخطوط المياه والكهرباء والغاز.', en: 'Earthquakes may be weak and unfelt, or strong, causing deaths, injuries and material losses such as the collapse of buildings, roads, bridges and water, electricity and gas lines.' }]
      },
      {
        h: { ar: 'دور البراكين في تغير سطح الأرض', en: "The role of volcanoes in changing Earth's surface" },
        p: [
          { ar: 'البركان هو فتحة في قشرة الأرض تسمح للصخور المنصهرة والغازات المحتجزة بالخروج إلى سطح الأرض. وتُعد نظرية الصفائح التكتونية الأساس العلمي لفهم أصل البراكين، فالحركة التباعدية تُنشئ فراغًا بين الصفائح تندفع فيه الصهارة، والحركة التقاربية تؤدي إلى انصهار الصخور التي تصعد إلى السطح من خلال الشقوق فتتكون البراكين عند حدود الصفائح.', en: "A volcano is a vent in Earth's crust that lets molten rock and trapped gases escape to the surface. Plate tectonics explains volcanoes: divergence creates a space that magma rushes into, and convergence melts rocks that rise through cracks, forming volcanoes at plate boundaries." }
        ],
        ul: [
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
        p: [
          { ar: 'النيازك كتل صخرية تخترق غلاف الأرض الجوي وتسقط على سطحها، وبعضها يُحدث فوهات دائرية ضخمة مثل فوهة أريزونا في الولايات المتحدة وفوهة جبل كامل في الصحراء الغربية بمحافظة الوادي الجديد في مصر. ويعتقد العلماء أن النيازك تسببت في انقراض الديناصورات قبل وجود الإنسان بفترة طويلة.', en: "Meteorites are rock masses that penetrate Earth's atmosphere and fall to the ground; some cause huge circular craters such as the Arizona crater in the USA and the Mount Kamel crater in the Western Desert of Egypt. Scientists believe meteorites caused the extinction of the dinosaurs long before humans existed." }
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
        p: [
          { ar: 'تنشأ المعادن في الطبيعة من مصادر عدة، منها: تصلب الصهارة، وتبلور المحاليل من الفتحات الحرمائية.', en: 'Minerals originate in nature from several sources, including magma solidification and crystallization of solutions from hydrothermal vents.' },
          { ar: 'معظم معادن قشرة الأرض تتكون بتصلب الصهارة: فعندما تتصلب الصهارة الغنية بالسليكا تتكون معادن مثل الميكا والكوارتز، وإذا احتوت الصهارة على كميات عالية نسبيًا من الماغنسيوم والحديد تتصلب لتكوين معادن مثل الأوليفين والبيروكسين.', en: 'Most minerals of Earth’s crust form by magma solidification: silica-rich magma forms minerals such as mica and quartz, while magma rich in magnesium and iron forms minerals such as olivine and pyroxene.' },
          { ar: 'وتتكون الفتحات الحرمائية قرب المناطق البركانية النشطة، حيث يتسرب ماء المحيط إلى شقوق تحت سطح الأرض فيسخّنه حرارة الصهارة ويذيب بعض معادن الصخور المحيطة، ثم يصعد الماء شديد السخونة (400°س) المحمّل بالمعادن إلى السطح عبر صخور مسامية، وعند ملامسته ماء المحيط البارد (2°س) تتبلور معادن كثيرة مثل الأباتيت والكالسيت.', en: 'Hydrothermal vents form near active volcanic areas: ocean water seeps into cracks, is heated by magma and dissolves minerals from the surrounding rock, then the superheated water (400 °C) loaded with minerals rises through porous rocks, and on meeting cold ocean water (2 °C) many minerals such as apatite and calcite crystallize.' }
        ],
        note: [{ ar: 'التبلور', en: 'Crystallization' }, { ar: 'عند سكب محلول مشبع فائق السخونة من أسيتات الصوديوم على بلورات باردة منه يتجمع الملح الزائد حول الملح البارد في عملية تُسمى التبلور.', en: 'When a hot supersaturated sodium acetate solution is poured onto cold sodium acetate crystals, the excess salt collects around the cold salt in a process called crystallization.' }]
      },
      {
        h: { ar: 'التربة', en: 'The soil' },
        p: [
          { ar: 'التربة هي الطبقة السطحية لقشرة الأرض الناتجة عن تفتت الصخور وتحلل المواد العضوية أو كليهما، والتربة الناضجة تحتوي على الماء والهواء والدبال (مواد عضوية متحللة) والطين والغرين والحصى والرمل.', en: 'Soil is the surface layer of Earth’s crust resulting from the fragmentation of rocks and the decomposition of organic matter, or both; mature soil contains water, air, humus (decomposed organic matter), clay, silt, gravel and sand.' }
        ],
        ul: [
          { ar: 'التربة المنقولة: تربة تفتتت في مكان ثم نقلتها الأنهار إلى مكان آخر، مثل تربة دلتا النيل التي نقلها النيل من الهضبة الإثيوبية إلى مصر على مدى ملايين السنين، ويختلف تركيبها الكيميائي عن تركيب الصخر الموجود فوقها في مكانها الحالي.', en: 'Transported soil: soil broken down in one place and carried elsewhere by rivers, such as the Nile Delta soil transported from the Ethiopian plateau over millions of years; its chemical composition differs from the rock above it now.' },
          { ar: 'التربة المستقرة (المستقرة في مكانها): منها التربة المتبقية التي تكونت من التجوية البطيئة للصخور في المكان نفسه، ولذلك تشبه الصخر الأصلي فوقها في التركيب الكيميائي، ومن أمثلتها في مصر تربة مريوط وتربة الواحات، وكلتاهما تكونت من تفتت صخور رملية وجيرية. ومعظم الأراضي المصرية من النوع المنقول.', en: 'Sedentary soil: includes residual soil formed by slow weathering of rocks in the same place, so it resembles the original rock above it chemically; Egyptian examples are Mariout soil and Oasis soil, formed from sandy and limestone rocks. Most Egyptian soil is transported.' }
        ],
        note: [{ ar: 'تجوية وتعرية', en: 'Weathering and erosion' }, { ar: 'التجوية هي تكسير الصخور وتفتيتها، وقد تكون ميكانيكية بفعل الرياح أو المياه الجارية أو اختلاف درجات الحرارة أو نمو جذور النباتات في شقوق الصخور، أو كيميائية. أما التعرية فهي نقل شظايا الصخور الناتجة عن التجوية بعيدًا عن مناطقها الأصلية.', en: 'Weathering is the breaking and fragmentation of rocks, mechanically by wind, running water, temperature differences or plant roots in cracks, or chemically. Erosion is the transport of the fragments away from where they formed.' }]
      },
      {
        h: { ar: 'الموارد غير المتجددة', en: 'Non-renewable resources' },
        p: [
          { ar: 'الموارد غير المتجددة هي موارد طبيعية نحصل عليها من أغلفة الأرض (باستثناء الغلاف الحيوي) ولا يمكن تعويضها بعد استهلاكها، ومن أمثلتها المعادن والوقود الأحفوري.', en: 'Non-renewable resources are natural resources obtained from Earth’s spheres (excluding the biosphere) that cannot be replenished once consumed; examples are minerals and fossil fuels.' },
          { ar: 'ومع بداية الثورة الصناعية في أواخر القرن الثامن عشر زاد استهلاك الموارد غير المتجددة بزيادة السكان وتقدم الصناعة، مما يهدد بنضوبها خاصة أنها تحتاج ملايين السنين لتتجدد.', en: 'With the industrial revolution in the late eighteenth century, consumption of non-renewable resources increased with population growth and industrial advance, threatening depletion, especially since they take millions of years to form.' }
        ],
        ul: [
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
