/* الصف الأول الإعدادي — الوحدة الثالثة: الكائنات الحية تركيبها وعملياتها / Unit 3: Living Organisms */
(function () {
  var U = { n: 3, t: { ar: 'الكائنات الحية تركيبها وعملياتها', en: 'Living Organisms: Structure and Processes' }, l: [] };
  window.P1UNITS.push(U);

  U.l.push({
    id: 'p1-3-1',
    t: { ar: 'الخلايا والحياة', en: 'Cells and Life' },
    sim: 'cellCompare',
    sec: [
      {
        h: { ar: 'الخلية وحدة بناء الكائن الحي ووظيفته', en: 'The cell is the unit of structure and function' },
        p: [
          { ar: 'سبق أن استنتجنا في الوحدة الأولى أن الذرة وحدة بناء وتركيب جميع المواد، وفي الكائنات الحية تكون الخلية هي وحدة البناء والوظيفة: الكائن الحي يتكون من عدة أجهزة، ويتكون كل جهاز من عدة أعضاء، ويتكون كل عضو من عدة أنسجة، وتتكون الأنسجة بدورها من عدة خلايا تقوم بمجموعة من العمليات الحيوية المختلفة كالتغذية والنمو والتنفس.', en: 'In Unit 1 we concluded that the atom is the building unit of all matter. In living organisms the cell is the unit of structure and function: an organism is made of several systems, each system of several organs, each organ of several tissues, and tissues are made of cells that carry out the vital processes such as nutrition, growth and respiration.' }
        ]
      },
      {
        h: { ar: 'تصنيف الكائنات الحية حسب نوع الخلية', en: 'Classifying organisms by cell type' },
        p: [
          { ar: 'تُرتب الكائنات الحية في مجموعات حسب أوجه التشابه والاختلاف بينها لسهولة دراستها والتعرف عليها، وهو ما يُعرف بالتصنيف. وتُصنف الكائنات الحية حسب نوع الخلية إلى أوليات النواة وحقيقيات النواة، وتُقسم حقيقيات النواة إلى كائنات وحيدة الخلية وكائنات عديدة الخلايا.', en: 'Living organisms are arranged in groups by their similarities and differences to make them easier to study, which is called classification. By cell type they are classified into prokaryotes and eukaryotes, and eukaryotes are divided into single-celled and multicelled organisms.' }
        ],
        ul: [
          { ar: 'أوليات النواة: كائنات حية جميعها وحيدة الخلية بسيطة التركيب صغيرة الحجم جدًا، توجد مادتها الوراثية في السيتوبلازم غير محاطة بغشاء نووي، مثل البكتيريا.', en: 'Prokaryotes: all single-celled, simply built and very small; their genetic material lies in the cytoplasm without a nuclear membrane, such as bacteria.' },
          { ar: 'حقيقيات النواة: كائنات حية قد تكون وحيدة الخلية أو عديدة الخلايا، أكثر تعقيدًا ومنها كبير الحجم يُرى بالعين المجردة ومنها صغير جدًا يُرى بالمجهر، وتحتوي على نواة حقيقية تحاط مادتها الوراثية بغشاء نووي يفصلها عن السيتوبلازم.', en: 'Eukaryotes: single-celled or multicelled, more complex, some large enough to see and some visible only with a microscope; they have a true nucleus whose genetic material is enclosed by a nuclear membrane separating it from the cytoplasm.' },
          { ar: 'كائنات وحيدة الخلية: يتكون جسمها من خلية واحدة غير متخصصة تقوم بجميع العمليات الحيوية اللازمة لاستمرار الحياة، وهي مجهرية تُرى بالميكروسكوب الضوئي، وقد تكون من أوليات النواة كالبكتيريا أو من حقيقيات النواة كاليوجلينا والبروتوزوا كالأميبا والبراميسيوم.', en: 'Single-celled organisms: one unspecialised cell carries out all the vital processes; they are microscopic, seen with a light microscope, and may be prokaryotes such as bacteria or eukaryotes such as Euglena and protozoa like Amoeba and Paramecium.' },
          { ar: 'كائنات عديدة الخلايا: يتكون جسمها من العديد من الخلايا التي تتميز وتتخصص في عملها بحيث يؤدي كل منها عمليات حيوية محددة، وهي كبيرة الحجم نسبيًا تُرى بالعين المجردة وجميعها من حقيقيات النواة مثل النباتات والحيوانات.', en: 'Multicelled organisms: many cells become specialised, each carrying out particular vital processes; they are relatively large and all are eukaryotes, such as plants and animals.' }
        ]
      },
      {
        h: { ar: 'مقارنة بين الخلية الحيوانية والنباتية والبكتيرية', en: 'Animal, plant and bacterial cells compared' },
        p: [
          { ar: 'الخلية الحيوانية والخلية النباتية من حقيقيات النواة، أما الخلية البكتيرية فمن أوليات النواة. وتختلف الخلايا في التراكيب والعضيات الموجودة فيها، واختلاف التركيب يرتبط باختلاف الوظيفة.', en: 'Animal and plant cells are eukaryotes, while a bacterial cell is a prokaryote. Cells differ in their structures and organelles, and the difference in structure goes with a difference in function.' }
        ],
        ul: [
          { ar: 'التراكيب المشتركة بين الخلايا الثلاث: الغشاء البلازمي (غشاء الخلية) والسيتوبلازم والريبوسومات.', en: 'Structures common to all three cells: the plasma membrane, the cytoplasm and the ribosomes.' },
          { ar: 'الجدار الخلوي يوجد في الخلية النباتية والخلية البكتيرية، ولا يوجد في الخلية الحيوانية.', en: 'The cell wall is found in plant and bacterial cells, not in animal cells.' },
          { ar: 'النواة الحقيقية والغشاء النووي يوجدان في الخلية الحيوانية والنباتية، ولا توجد نواة حقيقية في الخلية البكتيرية.', en: 'A true nucleus with a nuclear membrane is found in animal and plant cells; a bacterial cell has no true nucleus.' },
          { ar: 'الميتوكوندريا والشبكة الإندوبلازمية وجهاز جولجي توجد في الخلية الحيوانية والنباتية.', en: 'Mitochondria, endoplasmic reticulum and Golgi apparatus are found in animal and plant cells.' },
          { ar: 'البلاستيدات الخضراء توجد في الخلية النباتية، والجسم المركزي (السنتروسوم) يوجد في الخلية الحيوانية.', en: 'Chloroplasts are found in plant cells, and the centriole (centrosome) in animal cells.' }
        ]
      },
      {
        h: { ar: 'الخلايا الجذعية', en: 'Stem cells' },
        p: [
          { ar: 'كما يتحول طين الصلصال في قرية الفخار بمدينة الفسطاط إلى أشكال عديدة من الفخار متعددة الاستخدامات، فإن هناك نوعًا من الخلايا يُعرف بالخلايا الجذعية يمكنها التحول إلى أنواع عديدة من الخلايا في أجسام الحيوانات الراقية والإنسان.', en: 'Just as clay in the pottery village of Fustat is turned into many different pottery forms, stem cells can turn into many kinds of cells in the bodies of higher animals and humans.' }
        ],
        ul: [
          { ar: 'من خصائص الخلايا الجذعية: قدرتها على تجديد نفسها من خلال الانقسام وإنتاج المزيد من الخلايا الجذعية.', en: 'Stem cells can renew themselves by division and produce more stem cells.' },
          { ar: 'ومن خصائصها: قدرتها على التمايز إلى أنواع متخصصة من الخلايا الموجودة في الجسم، كالخلايا المعوية وخلايا الكبد والخلايا العضلية.', en: 'They can differentiate into specialised cell types in the body, such as intestinal cells, liver cells and muscle cells.' },
          { ar: 'الخلايا الجذعية خلايا غير متمايزة لها القدرة على التحول والتمايز إلى جميع خلايا الجسم المتمايزة التي تؤدي كل منها وظيفة متخصصة.', en: 'Stem cells are undifferentiated cells able to turn into all the differentiated cells of the body, each with its own specialised function.' },
          { ar: 'يأمل الباحثون أن تساعد دراسات الخلايا الجذعية على زيادة فهم كيفية حدوث المرض، وإنتاج خلايا سليمة تحل محل الخلايا المصابة بالأمراض، واختبار الأدوية الجديدة قبل استخدامها لمعرفة مدى سلامتها وفاعليتها.', en: 'Researchers hope stem cell studies will help understand how disease happens, produce healthy cells to replace diseased ones, and test new drugs for safety and effectiveness before use.' }
        ]
      }
    ],
    vocab: [['cell', 'خلية'], ['tissue', 'نسيج'], ['organ', 'عضو'], ['system', 'جهاز'], ['prokaryotes', 'أوليات النواة'], ['eukaryotes', 'حقيقيات النواة'], ['nucleus', 'النواة'], ['cytoplasm', 'السيتوبلازم'], ['cell membrane', 'الغشاء البلازمي'], ['cell wall', 'الجدار الخلوي'], ['stem cells', 'الخلايا الجذعية'], ['differentiation', 'التمايز']],
    q: [
      { q: { ar: 'وحدة البناء والوظيفة في الكائن الحي هي ..............', en: 'The unit of structure and function in a living organism is ..........' }, o: [{ ar: 'الخلية', en: 'the cell' }, { ar: 'النسيج', en: 'the tissue' }, { ar: 'الذرة', en: 'the atom' }], r: 0, line: { ar: 'الخلية وحدة البناء والوظيفة في الكائن الحي، وتتكون الأنسجة من خلايا والأعضاء من أنسجة.', en: 'The cell is the unit of structure and function; tissues are made of cells and organs of tissues.' } },
      { q: { ar: 'المادة الوراثية في أوليات النواة ..............', en: 'In prokaryotes the genetic material ..........' }, o: [{ ar: 'توجد في السيتوبلازم غير محاطة بغشاء نووي', en: 'lies in the cytoplasm without a nuclear membrane' }, { ar: 'محاطة بغشاء نووي', en: 'is enclosed by a nuclear membrane' }, { ar: 'توجد في الجدار الخلوي', en: 'lies in the cell wall' }], r: 0, line: { ar: 'أوليات النواة بسيطة التركيب، ومادتها الوراثية في السيتوبلازم غير محاطة بغشاء نووي.', en: 'Prokaryotes are simple, with genetic material in the cytoplasm and no nuclear membrane.' } },
      { q: { ar: 'فطر الخميرة كائن ..............', en: 'Yeast is a .......... organism' }, o: [{ ar: 'وحيد الخلية حقيقي النواة', en: 'single-celled eukaryote' }, { ar: 'وحيد الخلية أولي النواة', en: 'single-celled prokaryote' }, { ar: 'عديد الخلايا حقيقي النواة', en: 'multicelled eukaryote' }], r: 0, line: { ar: 'فطر الخميرة وحيد الخلية ومن حقيقيات النواة، أما البكتيريا فوحيدة الخلية من أوليات النواة.', en: 'Yeast is a single-celled eukaryote, while bacteria are single-celled prokaryotes.' } },
      { q: { ar: 'أي التراكيب التالية يوجد في الخلية النباتية ولا يوجد في الخلية الحيوانية؟', en: 'Which structure is found in plant cells but not in animal cells?' }, o: [{ ar: 'البلاستيدات الخضراء', en: 'chloroplasts' }, { ar: 'الميتوكوندريا', en: 'mitochondria' }, { ar: 'الغشاء البلازمي', en: 'the plasma membrane' }], r: 0, line: { ar: 'البلاستيدات الخضراء توجد في الخلية النباتية، والجسم المركزي في الخلية الحيوانية.', en: 'Chloroplasts are in plant cells; the centriole is in animal cells.' } },
      { q: { ar: 'التركيب الذي يوجد في الخلية البكتيرية ولا يوجد في الخلية الحيوانية هو ..............', en: 'The structure found in a bacterial cell but not in an animal cell is ..........' }, o: [{ ar: 'الجدار الخلوي', en: 'the cell wall' }, { ar: 'النواة', en: 'the nucleus' }, { ar: 'الميتوكوندريا', en: 'mitochondria' }], r: 0, line: { ar: 'الجدار الخلوي يوجد في الخلية النباتية والبكتيرية، ولا يوجد في الخلية الحيوانية.', en: 'The cell wall is in plant and bacterial cells, not in animal cells.' } },
      { q: { ar: 'من خصائص الخلايا الجذعية أنها ..............', en: 'Stem cells are characterised by ..........' }, o: [{ ar: 'غير متمايزة ولها القدرة على التمايز إلى أنواع متخصصة من الخلايا', en: 'being undifferentiated and able to differentiate into specialised cells' }, { ar: 'متخصصة ولا يمكنها التحول', en: 'being specialised and unable to change' }, { ar: 'لا تنقسم أبدًا', en: 'never dividing' }], r: 0, line: { ar: 'الخلايا الجذعية غير متمايزة، تجدد نفسها بالانقسام وتتمايز إلى خلايا متخصصة.', en: 'Stem cells are undifferentiated; they renew by division and differentiate into specialised cells.' } },
      { q: { ar: 'الكائنات عديدة الخلايا جميعها من ..............', en: 'Multicelled organisms are all ..........' }, o: [{ ar: 'حقيقيات النواة', en: 'eukaryotes' }, { ar: 'أوليات النواة', en: 'prokaryotes' }, { ar: 'البكتيريا', en: 'bacteria' }], r: 0, line: { ar: 'الكائنات عديدة الخلايا مثل النباتات والحيوانات جميعها من حقيقيات النواة.', en: 'Multicelled organisms such as plants and animals are all eukaryotes.' } },
      { q: { ar: 'أي الكائنات التالية وحيد الخلية؟', en: 'Which of these organisms is single-celled?' }, o: [{ ar: 'البراميسيوم', en: 'Paramecium' }, { ar: 'السحلية', en: 'a lizard' }, { ar: 'الخفاش', en: 'a bat' }], r: 0, line: { ar: 'البراميسيوم والأميبا واليوجلينا والبكتيريا كائنات وحيدة الخلية، أما السحلية والخفاش فعديدة الخلايا.', en: 'Paramecium, Amoeba, Euglena and bacteria are single-celled; lizards and bats are multicelled.' } }
    ]
  });

  U.l.push({
    id: 'p1-3-2',
    t: { ar: 'الصفات العامة للكائنات الحية', en: 'General Characteristics of Living Organisms' },
    sim: 'photoResp',
    sec: [
      {
        h: { ar: 'ما الذي يجعل الكائن حيًّا؟', en: 'What makes something living?' },
        p: [
          { ar: 'ما الذي يجعلك تصف الكرة بأنها مادة غير حية والأرنب بأنه كائن حي، بالرغم من أن كلاهما يتحرك؟ تشترك جميع الكائنات الحية في صفات عامة تميزها عن المواد غير الحية، ومنها: التغذية، والتنفس، والنقل، والإخراج، والحركة، والنمو، والتكاثر، والإحساس، والتكيف.', en: 'Why do you call a ball non-living and a rabbit living, although both move? All living organisms share general characteristics that distinguish them from non-living matter: nutrition, respiration, transport, excretion, movement, growth, reproduction, response and adaptation.' }
        ]
      },
      {
        h: { ar: 'التغذية', en: 'Nutrition' },
        p: [
          { ar: 'تحصل الكائنات الحية على غذائها بطرق مختلفة: فقد تكون ذاتية التغذية تصنع غذاءها بنفسها فتُسمى الكائنات المنتجة، أو غير ذاتية التغذية تعتمد على غيرها من الكائنات المنتجة بصورة مباشرة أو غير مباشرة فتُسمى الكائنات المستهلكة.', en: 'Living organisms obtain food in different ways: autotrophs make their own food and are called producers, while heterotrophs depend directly or indirectly on producers and are called consumers.' }
        ],
        ul: [
          { ar: 'البكتيريا بصفتها من أوليات النواة بعضها ذاتية التغذية والبعض الآخر غير ذاتية التغذية.', en: 'Bacteria, being prokaryotes, include both autotrophic and heterotrophic kinds.' },
          { ar: 'حقيقيات النواة كالإنسان والحيوانات تعتمد على غيرها من الكائنات المنتجة بصورة مباشرة أو غير مباشرة، فتُوصف بأنها كائنات غير ذاتية (مستهلكة).', en: 'Eukaryotes such as humans and animals depend on producers directly or indirectly, so they are heterotrophs (consumers).' },
          { ar: 'الطحالب الخضراء والنباتات تصنع غذاءها بنفسها في عملية البناء الضوئي التي تتم في البلاستيدات الخضراء التي تحتوي على مادة الكلوروفيل، لذا تُوصف بأنها كائنات ذاتية التغذية (منتجة).', en: 'Green algae and plants make their own food by photosynthesis in chloroplasts containing chlorophyll, so they are autotrophs (producers).' },
          { ar: 'معادلة البناء الضوئي: ثاني أكسيد الكربون + ماء ← جلوكوز + أكسجين، في وجود الكلوروفيل وطاقة ضوئية. وفيه تتحول الطاقة الضوئية إلى طاقة كيميائية مختزنة في مادة الجلوكوز.', en: 'Photosynthesis: carbon dioxide + water → glucose + oxygen, in the presence of chlorophyll and light. Light energy is converted into chemical energy stored in glucose.' },
          { ar: 'التغذية من صفات الكائنات الحية التي تحصل فيها على الغذاء الذي يمثل المصدر الرئيسي للطاقة وإنتاج مواد تستخدمها في بناء جسمها.', en: 'Nutrition gives the organism the food that is the main source of energy and the material it uses to build its body.' }
        ]
      },
      {
        h: { ar: 'التنفس', en: 'Respiration' },
        p: [
          { ar: 'تحصل الكائنات وحيدة الخلية، سواء كانت من أوليات النواة أو حقيقيات النواة، على غاز الأكسجين مباشرة من الوسط المحيط ويخرج غاز ثاني أكسيد الكربون أثناء عملية تبادل الغازات، بينما تختلف طرق الحصول على الأكسجين في الكائنات عديدة الخلايا.', en: 'Single-celled organisms, prokaryote or eukaryote, take oxygen directly from the surrounding medium and release carbon dioxide in gas exchange, while multicelled organisms obtain oxygen in different ways.' }
        ],
        ul: [
          { ar: 'الإنسان: يتنفس بالرئتين ويحصل على الأكسجين من الهواء الجوي.', en: 'Humans breathe with the lungs and take oxygen from the air.' },
          { ar: 'الأسماك: تتنفس بالخياشيم وتحصل على الأكسجين الذائب في الماء.', en: 'Fish breathe with gills and take oxygen dissolved in water.' },
          { ar: 'الحشرات: تتنفس عن طريق القصيبات الهوائية وتحصل على الأكسجين من الهواء.', en: 'Insects breathe through air tubes (tracheae) and take oxygen from the air.' },
          { ar: 'البرمائيات مثل الضفادع البالغة تتنفس عن طريق الرئتين والجلد.', en: 'Amphibians such as adult frogs breathe through the lungs and the skin.' },
          { ar: 'النباتات لا تمتلك جهازًا تنفسيًا متخصصًا، ولكنها تحصل على غاز الأكسجين اللازم لتنفسها من الهواء الجوي من خلال فتحات طبيعية في الأوراق تسمى الثغور.', en: 'Plants have no specialised respiratory system; they take oxygen from the air through natural openings in the leaves called stomata.' },
          { ar: 'التنفس الخلوي: عملية حيوية تحدث في الميتوكوندريا الموجودة بخلايا حقيقيات النواة، يتم فيها هدم المواد الغذائية العضوية خاصة الجلوكوز في وجود غاز الأكسجين لتحرير الطاقة اللازمة للقيام بجميع الأنشطة الحيوية، وتحدث هذه العملية ليلًا ونهارًا.', en: 'Cellular respiration takes place in the mitochondria of eukaryotic cells: organic food, especially glucose, is broken down in the presence of oxygen to release the energy needed for all vital activities. It happens day and night.' }
        ]
      },
      {
        h: { ar: 'النقل والإخراج', en: 'Transport and excretion' },
        p: [
          { ar: 'تمتلك الكائنات حقيقيات النواة كالإنسان جهاز نقل متخصص يقوم بنقل الغذاء المهضوم والأكسجين المستخلص من الهواء الجوي عبر الدم ومنه إلى القلب ليصل إلى جميع خلايا الجسم ثم يعود مرة أخرى إلى القلب في دورة، وتوصف هذه العملية بالدوران.', en: 'Eukaryotes such as humans have a specialised transport system: blood carries digested food and oxygen from the air to the heart and then to all the body cells, and returns to the heart in a cycle called circulation.' },
          { ar: 'وعملية الدوران في الإنسان يقابلها عملية النقل في النبات: نسيج الخشب ينقل الماء والأملاح المعدنية من الجذور إلى باقي أجزاء النبات حتى وصولها إلى الأوراق، ونسيج اللحاء ينقل الغذاء من الأوراق إلى باقي أجزاء النبات.', en: 'Plant transport matches circulation in humans: xylem carries water and mineral salts from the roots up to the leaves, and phloem carries food from the leaves to the rest of the plant.' }
        ],
        ul: [
          { ar: 'في الإنسان يتم التخلص من الماء وغاز ثاني أكسيد الكربون عن طريق الرئتين مع هواء الزفير.', en: 'In humans, water and carbon dioxide leave through the lungs in exhaled air.' },
          { ar: 'ويتم التخلص من الماء والأملاح الزائدة واليوريا عن طريق الكليتين في صورة بول، أو عن طريق الغدد العرقية بالجلد في صورة عرق.', en: 'Excess water, salts and urea leave through the kidneys as urine, or through the sweat glands in the skin as sweat.' },
          { ar: 'ويتم التخلص من الماء الزائد وغاز ثاني أكسيد الكربون في النبات عن طريق الثغور التي يتحكم في فتحها وإغلاقها خلايا متخصصة تُعرف بالخلايا الحارسة.', en: 'In plants, excess water and carbon dioxide leave through the stomata, opened and closed by specialised guard cells.' },
          { ar: 'يُستخدم جهاز الغسيل الكلوي للمصابين بالفشل الكلوي، حيث يقوم بدور الكلى في تنقية الدم من السموم عند توقفها عن أداء وظيفتها.', en: 'A dialysis machine is used by patients with kidney failure: it does the kidneys\' job of cleaning the blood of toxins when they stop working.' }
        ]
      },
      {
        h: { ar: 'الحركة', en: 'Movement' },
        p: [
          { ar: 'الحركة عملية تمكن الكائن الحي من الانتقال من مكان إلى آخر، والمسؤول عنها في الإنسان الجهاز الحركي (الجهاز العضلي الهيكلي). وحركة النباتات لا تكون انتقالية كالحركة في الحيوانات، ولكنها حركة محدودة تظهر في عدة صور.', en: 'Movement lets an organism go from place to place; in humans the locomotor system (musculoskeletal system) is responsible. Plant movement is not travelling as in animals but a limited movement in several forms.' }
        ],
        ul: [
          { ar: 'تفتح أزهار نبات الجازانيا نهارًا وغلقها ليلًا.', en: 'Gazania flowers open in the day and close at night.' },
          { ar: 'تدلي وريقات نبات المستحية عند اللمس.', en: 'The leaflets of the sensitive plant droop when touched.' },
          { ar: 'حركة أزهار نبات دوار الشمس مع اتجاه الشمس عند شروقها وغروبها.', en: 'Sunflower flowers follow the sun at sunrise and sunset.' },
          { ar: 'وسائل الحركة في الكائنات وحيدة الخلية: الأميبا تتحرك بالأقدام الكاذبة، واليوجلينا بالسوط، والبراميسيوم بالأهداب.', en: 'Single-celled movement: Amoeba uses pseudopodia, Euglena a flagellum, and Paramecium cilia.' }
        ]
      }
    ],
    vocab: [['nutrition', 'التغذية'], ['photosynthesis', 'البناء الضوئي'], ['chlorophyll', 'الكلوروفيل'], ['respiration', 'التنفس'], ['cellular respiration', 'التنفس الخلوي'], ['transport', 'النقل'], ['excretion', 'الإخراج'], ['stomata', 'الثغور'], ['xylem', 'الخشب'], ['phloem', 'اللحاء'], ['pseudopodia', 'الأقدام الكاذبة'], ['cilia', 'الأهداب']],
    q: [
      { q: { ar: 'الكائنات التي تصنع غذاءها بنفسها تُسمى ..............', en: 'Organisms that make their own food are called ..........' }, o: [{ ar: 'كائنات منتجة (ذاتية التغذية)', en: 'producers (autotrophs)' }, { ar: 'كائنات مستهلكة', en: 'consumers' }, { ar: 'كائنات محللة', en: 'decomposers' }], r: 0, line: { ar: 'النباتات والطحالب الخضراء تصنع غذاءها بالبناء الضوئي فتوصف بأنها ذاتية التغذية (منتجة).', en: 'Plants and green algae make their own food by photosynthesis, so they are autotrophs (producers).' } },
      { q: { ar: 'تتم عملية البناء الضوئي في ..............', en: 'Photosynthesis takes place in ..........' }, o: [{ ar: 'البلاستيدات الخضراء التي تحتوي على الكلوروفيل', en: 'the chloroplasts that contain chlorophyll' }, { ar: 'الميتوكوندريا', en: 'the mitochondria' }, { ar: 'النواة', en: 'the nucleus' }], r: 0, line: { ar: 'البناء الضوئي يتم في البلاستيدات الخضراء التي تحتوي على مادة الكلوروفيل.', en: 'Photosynthesis happens in chloroplasts, which contain chlorophyll.' } },
      { q: { ar: 'معادلة البناء الضوئي هي ..............', en: 'The photosynthesis equation is ..........' }, o: [{ ar: 'ثاني أكسيد الكربون + ماء ← جلوكوز + أكسجين', en: 'carbon dioxide + water → glucose + oxygen' }, { ar: 'جلوكوز + أكسجين ← ماء + ثاني أكسيد الكربون', en: 'glucose + oxygen → water + carbon dioxide' }, { ar: 'جلوكوز + ماء ← أكسجين + ثاني أكسيد الكربون', en: 'glucose + water → oxygen + carbon dioxide' }], r: 0, line: { ar: 'في البناء الضوئي: ثاني أكسيد الكربون والماء ينتج عنهما جلوكوز وأكسجين في وجود الكلوروفيل والضوء.', en: 'In photosynthesis, carbon dioxide and water give glucose and oxygen with chlorophyll and light.' } },
      { q: { ar: 'تحدث عملية التنفس الخلوي في ..............', en: 'Cellular respiration happens in ..........' }, o: [{ ar: 'الميتوكوندريا', en: 'the mitochondria' }, { ar: 'البلاستيدات الخضراء', en: 'the chloroplasts' }, { ar: 'الجدار الخلوي', en: 'the cell wall' }], r: 0, line: { ar: 'التنفس الخلوي يحدث في الميتوكوندريا الموجودة بخلايا حقيقيات النواة، ليلًا ونهارًا.', en: 'Cellular respiration happens in mitochondria of eukaryotic cells, day and night.' } },
      { q: { ar: 'تتنفس الأسماك عن طريق .............. وتحصل على الأكسجين من ..............', en: 'Fish breathe with .......... and take oxygen from ..........' }, o: [{ ar: 'الخياشيم ـ الماء', en: 'gills — water' }, { ar: 'الرئتين ـ الهواء', en: 'lungs — air' }, { ar: 'القصيبات الهوائية ـ الهواء', en: 'tracheae — air' }], r: 0, line: { ar: 'الأسماك خياشيم وماء، والإنسان رئتان وهواء، والحشرات قصيبات هوائية وهواء.', en: 'Fish use gills and water; humans lungs and air; insects tracheae and air.' } },
      { q: { ar: 'ينقل نسيج الخشب في النبات ..............', en: 'Xylem in a plant carries ..........' }, o: [{ ar: 'الماء والأملاح المعدنية من الجذور إلى الأوراق', en: 'water and mineral salts from the roots to the leaves' }, { ar: 'الغذاء من الأوراق إلى باقي الأجزاء', en: 'food from the leaves to the rest of the plant' }, { ar: 'الأكسجين من الأوراق إلى الجذور', en: 'oxygen from the leaves to the roots' }], r: 0, line: { ar: 'الخشب ينقل الماء والأملاح من الجذور إلى الأوراق، واللحاء ينقل الغذاء من الأوراق إلى باقي الأجزاء.', en: 'Xylem carries water and salts up from the roots; phloem carries food from the leaves to the rest.' } },
      { q: { ar: 'يتخلص الإنسان من اليوريا عن طريق ..............', en: 'Humans get rid of urea through ..........' }, o: [{ ar: 'الكليتين في صورة بول', en: 'the kidneys as urine' }, { ar: 'الرئتين مع هواء الزفير', en: 'the lungs in exhaled air' }, { ar: 'الثغور', en: 'stomata' }], r: 0, line: { ar: 'الكليتان تتخلصان من الماء والأملاح الزائدة واليوريا في صورة بول، والرئتان من الماء وثاني أكسيد الكربون.', en: 'The kidneys remove excess water, salts and urea as urine; the lungs remove water and carbon dioxide.' } },
      { q: { ar: 'تتحرك الأميبا عن طريق ..............', en: 'Amoeba moves by ..........' }, o: [{ ar: 'الأقدام الكاذبة', en: 'pseudopodia' }, { ar: 'الأهداب', en: 'cilia' }, { ar: 'السوط', en: 'a flagellum' }], r: 0, line: { ar: 'الأميبا بالأقدام الكاذبة، والبراميسيوم بالأهداب، واليوجلينا بالسوط.', en: 'Amoeba uses pseudopodia, Paramecium cilia and Euglena a flagellum.' } },
      { q: { ar: 'حركة النباتات ..............', en: 'Plant movement is ..........' }, o: [{ ar: 'محدودة غير انتقالية مثل تفتح الأزهار وغلقها', en: 'limited and not travelling, such as flowers opening and closing' }, { ar: 'انتقالية كالحيوانات', en: 'travelling like animals' }, { ar: 'غير موجودة', en: 'non-existent' }], r: 0, line: { ar: 'حركة النبات محدودة: تفتح الجازانيا نهارًا، وتدلي المستحية عند اللمس، وتتبع دوار الشمس الشمس.', en: 'Plant movement is limited: gazania opens by day, the sensitive plant droops when touched, sunflowers follow the sun.' } }
    ]
  });

  window.P1SIM.photoResp = function (st, isAr) {
    var mode = st.md || 'photo';
    var photo = mode === 'photo';
    var svg = '<div class="stage" dir="ltr"><svg viewBox="0 0 320 180" role="img"><rect width="320" height="180" fill="#eef7fb" rx="14"/>' +
      (photo ? '<circle cx="60" cy="40" r="20" fill="#ffc83d"/><text x="60" y="45" font-size="11" text-anchor="middle" fill="#7a5232">' + (isAr ? 'ضوء' : 'light') + '</text>'
        : '<rect x="40" y="28" width="40" height="26" rx="8" fill="#e8554e"/><text x="60" y="46" font-size="10" text-anchor="middle" fill="#fff">O2</text>') +
      '<rect x="120" y="60" width="80" height="60" rx="12" fill="#3aa757" opacity=".8"/><text x="160" y="96" font-size="12" fill="#fff" text-anchor="middle">' + (photo ? (isAr ? 'كلوروبلاست' : 'chloroplast') : (isAr ? 'ميتوكوندريا' : 'mitochondrion')) + '</text>' +
      '<text x="160" y="40" font-size="12" text-anchor="middle" fill="#251f21">' + (photo ? 'CO2 + H2O' : 'C6H12O6 + O2') + '</text>' +
      '<text x="160" y="152" font-size="12" text-anchor="middle" fill="#251f21">' + (photo ? 'C6H12O6 + O2' : 'CO2 + H2O + ' + (isAr ? 'طاقة' : 'energy')) + '</text>' +
      '<path d="M160 50 v10" stroke="#251f21" stroke-width="2" marker-end="url(#ar)"/><path d="M160 120 v20" stroke="#251f21" stroke-width="2" marker-end="url(#ar)"/>' +
      '<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#251f21"/></marker></defs></svg></div>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: البناء الضوئي والتنفس الخلوي' : 'Try it: photosynthesis and cellular respiration') + '</p>' +
      '<div class="crow" role="group">' +
      '<button type="button" class="opt' + (photo ? ' on' : '') + '" data-p1sim="photoResp" data-p1pick="md" data-v="photo">' + (isAr ? 'البناء الضوئي' : 'Photosynthesis') + '</button>' +
      '<button type="button" class="opt' + (!photo ? ' on' : '') + '" data-p1sim="photoResp" data-p1pick="md" data-v="resp">' + (isAr ? 'التنفس الخلوي' : 'Cellular respiration') + '</button>' +
      '</div>' + svg +
      '<div class="result" role="status"><p class="win">' + (photo
        ? (isAr ? 'ثاني أكسيد الكربون + ماء ← جلوكوز + أكسجين، في البلاستيدات الخضراء وفي وجود الكلوروفيل والضوء.' : 'Carbon dioxide + water → glucose + oxygen, in chloroplasts with chlorophyll and light.')
        : (isAr ? 'جلوكوز + أكسجين ← ثاني أكسيد الكربون + ماء + طاقة، في الميتوكوندريا، ليلًا ونهارًا.' : 'Glucose + oxygen → carbon dioxide + water + energy, in mitochondria, day and night.')) + '</p><p>' +
      (isAr ? 'العملان متكاملان: نواتج البناء الضوئي هي المواد الداخلة في التنفس الخلوي.' : 'The two processes complete each other: the products of photosynthesis are the inputs of cellular respiration.') + '</p></div></div>';
  };

  U.l.push({
    id: 'p1-3-3',
    t: { ar: 'الميكروبات', en: 'Microbes' },
    sim: 'microbePick',
    sec: [
      {
        h: { ar: 'ما الميكروبات؟', en: 'What are microbes?' },
        p: [
          { ar: 'تنتشر في الأسواق العديد من المنتجات التي تُستخدم في المنازل والأماكن العامة للقضاء على الميكروبات الضارة، لكن ليس كل الميكروبات ضارة. فالميكروبات كائنات حية دقيقة لا تُرى معظمها بالعين المجردة، وتنتشر في كل مكان حولنا وداخل أجسامنا، وقد تكون نافعة أو ضارة.', en: 'Many products sold for homes and public places kill harmful microbes, but not all microbes are harmful. Microbes are tiny living organisms, mostly invisible to the naked eye, spread everywhere around us and inside our bodies, and they may be useful or harmful.' },
          { ar: 'تُصنف الميكروبات إلى أوليات النواة مثل البكتيريا، وحقيقيات النواة مثل البروتوزوا والفطريات.', en: 'Microbes are classified into prokaryotes such as bacteria, and eukaryotes such as protozoa and fungi.' }
        ]
      },
      {
        h: { ar: 'بكتيريا نافعة', en: 'Useful bacteria' },
        p: [
          { ar: 'يحتاج النبات الأخضر إلى عناصر الكربون والهيدروجين والأكسجين لتكوين الكربوهيدرات في عملية البناء الضوئي، كما يحتاج إلى عنصر النيتروجين لتكوين البروتينات المستخدمة في نمو خلاياه وأنسجته، لكن النباتات لا يمكنها استخدام النيتروجين الموجود في الهواء أو التربة في صورته الغازية، لذا تقوم أنواع من الميكروبات النافعة في التربة بإمداد النبات بالنيتروجين في صورة مركبات يمكن استخدامها مثل البكتيريا العقدية التي تعيش على جذور النباتات البقولية مثل البرسيم والفول والبسلة في تراكيب خاصة تُعرف بالعقد الجذرية.', en: 'Green plants need carbon, hydrogen and oxygen to make carbohydrates in photosynthesis, and nitrogen to make the proteins used to grow their cells and tissues. Plants cannot use nitrogen gas from the air or soil, so useful soil microbes supply nitrogen in usable compounds: root-nodule bacteria live on the roots of legumes such as clover, broad beans and peas in special structures called root nodules.' },
          { ar: 'ويلجأ المزارعون بعد حصاد النباتات البقولية إلى ترك جذورها في التربة حتى تتحلل بواسطة بكتيريا التحلل إلى مركبات نيتروجينية قابلة للذوبان في الماء، وهو ما يزيد من خصوبة التربة ويحافظ على دورة العناصر في الطبيعة.', en: 'After harvesting legumes, farmers leave the roots in the soil so decomposing bacteria break them down into water-soluble nitrogen compounds, which increases soil fertility and keeps the element cycle going in nature.' }
        ]
      },
      {
        h: { ar: 'الزبادي والمخلل', en: 'Yoghurt and pickles' },
        p: [
          { ar: 'الزبادي غذاء غني بالبروتين اللازم لبناء الجسم ونمو العضلات وغني بالكالسيوم اللازم لسلامة العظام والأسنان. وفي صناعته يُسخَّن اللبن مع التقليب المستمر حتى تمام الغليان لمدة 25 دقيقة لقتل أي بكتيريا موجودة به، ثم يُترك ليبرد حتى يصبح دافئًا (42°س)، ثم يُضاف نصف كوب زبادي سابق التحضير يحتوي على بكتيريا اللبن الزبادي، ويُصب في عبوات ويُترك في مكان دافئ (35 : 45°س) مناسب لنمو البكتيريا لمدة 4 : 5 ساعات حتى يتم التخمر، ثم تُنقل العبوات إلى الثلاجة.', en: 'Yoghurt is rich in protein for building the body and muscles and in calcium for healthy bones and teeth. To make it, milk is heated with continuous stirring to the boil for 25 minutes to kill any bacteria, left to cool to about 42°C, then half a cup of previously made yoghurt containing yoghurt bacteria is added; it is poured into containers and kept warm (35-45°C) for 4-5 hours to ferment, then moved to the fridge.' },
          { ar: 'ويحدث في هذا النشاط أن نوعًا من البكتيريا يحول سكر اللاكتوز (سكر اللبن) إلى حمض اللاكتيك الذي يعطي الزبادي مذاقه وقوامه المميزين. وعدم الاحتفاظ بالزبادي في الثلاجة يؤدي إلى استمرار نشاط بكتيريا اللبن الزبادي، وهو ما يؤدي إلى إنتاج المزيد من حمض اللاكتيك الذي يزيد من حموضة الزبادي فيفسد طعمه.', en: 'A kind of bacterium turns lactose (milk sugar) into lactic acid, which gives yoghurt its special taste and texture. Keeping yoghurt out of the fridge lets the bacteria keep working, producing more lactic acid, so the taste spoils.' },
          { ar: 'وعند صناعة الزيتون المخلل تضيف بعض الأمهات ملعقة من السكر إلى المحلول الملحي لتقليل مرارة الزيتون وتحسين الطعم، والتفسير العلمي أن السكر يعمل كمصدر غذائي للبكتيريا المفيدة التي تقوم بتحويل السكريات إلى حمض اللاكتيك.', en: 'When pickling olives, some cooks add a spoon of sugar to the brine to reduce bitterness and improve taste: the sugar is food for the useful bacteria that turn sugars into lactic acid.' }
        ]
      },
      {
        h: { ar: 'فطريات نافعة', en: 'Useful fungi' },
        p: [
          { ar: 'الطعم المميز والألوان المتعددة في جبن الريكفورت سببه فطر يُعرف باسم فطر بنسيليوم ريكفورتي. واكتشف العالم الإنجليزي ألكسندر فلمنج في عام 1928م أن فطر بنسيليوم نوتاتم يفرز مادة توقف نمو وتكاثر أحد أنواع البكتيريا، وقد استخلص من هذه المادة المضاد الحيوي المعروف باسم البنسيلين المستخدم في مقاومة البكتيريا المسببة لبعض الأمراض مثل الدفتريا والتهاب اللوزتين.', en: 'The special taste and colours of Roquefort cheese come from a fungus called Penicillium roqueforti. In 1928 the English scientist Alexander Fleming found that Penicillium notatum releases a substance that stops the growth and reproduction of a kind of bacteria; from it he extracted the antibiotic penicillin, used against bacteria that cause diseases such as diphtheria and tonsillitis.' },
          { ar: 'وفلمنج عالم اسكتلندي ترجع شهرته إلى اكتشاف البنسيلين الذي يُعد أول مضاد حيوي فعال، وذلك عندما لاحظ تكون فطر أخضر اللون على أحد مزارع البكتيريا في معمله عند تعرضها للهواء، أدى إلى قتل البكتيريا المحيطة بالفطر، وقد حصل على جائزة نوبل في الطب عام 1945م تقديرًا له على هذا الاكتشاف.', en: 'Fleming was a Scottish scientist famous for discovering penicillin, the first effective antibiotic, after noticing a green fungus growing on a bacterial culture in his lab when it was exposed to air, killing the bacteria around it. He received the Nobel Prize in Medicine in 1945 for this discovery.' },
          { ar: 'ويُستخدم فطر الخميرة في صناعة الخبز والكحول الإيثيلي، كما أنه يُعتبر مصدرًا لفيتامين ب المركب وغني بالمركبات المضادة للأكسدة.', en: 'Yeast is used in bread making and in making ethyl alcohol, and it is a source of vitamin B complex and rich in antioxidants.' }
        ]
      },
      {
        h: { ar: 'الميكروبات الضارة', en: 'Harmful microbes' },
        p: [
          { ar: 'تستطيع الميكروبات الضارة أن تدخل جسم الإنسان عن طريق عملية التنفس أو تناول الغذاء الملوث أو باختراق الجلد والوصول إلى الدم.', en: 'Harmful microbes can enter the human body through breathing, through contaminated food, or by penetrating the skin and reaching the blood.' }
        ],
        ul: [
          { ar: 'مرض الدوسنتاريا (الزحار الأميبي): مرض يسببه كائن وحيد الخلية من البروتوزوا يُعرف باسم إنتاميبا هستولوتيكا، يعيش في الأمعاء الغليظة للمريض، وينتقل عن طريق تناول غذاء ملوث بالميكروب، ومن أعراضه الإسهال المتكرر المختلط بالدم مع آلام بالمعدة وفقدان الشهية وانخفاض الوزن والتعب المستمر، ويُعالج باستخدام مضادات الطفيليات.', en: 'Dysentery (amoebic dysentery): caused by a single-celled protozoan, Entamoeba histolytica, living in the patient\'s large intestine and spread by contaminated food. Symptoms include repeated diarrhoea mixed with blood, stomach pain, loss of appetite, weight loss and constant tiredness; it is treated with antiparasitic drugs.' },
          { ar: 'التيفويد: مرض بكتيري تسببه بكتيريا السالمونيلا التيفية التي تصيب القناة الهضمية، وينتقل إلى الإنسان عن طريق تناول الأطعمة والمياه الملوثة، ومن أعراضه الحمى الشديدة التي ترتفع فيها درجة حرارة الجسم وقد تصل إلى 40°س مع الشعور بالتعب والصداع وانتفاخ وآلام بالمعدة والعضلات، ويُعالج باستخدام المضادات الحيوية.', en: 'Typhoid: a bacterial disease caused by Salmonella typhi, which infects the digestive tract and is spread by contaminated food and water. Symptoms include high fever reaching 40°C, tiredness, headache, bloating and stomach and muscle pain; it is treated with antibiotics.' }
        ],
        note: [{ ar: 'عادات صحية للحماية', en: 'Healthy habits for protection' }, { ar: 'غسل الخضروات والفاكهة جيدًا قبل تناولها، وعدم ترك الغذاء مكشوفًا، وغسل اليدين قبل تناول الطعام وبعد الخروج من دورة المياه، وغسل الأسنان بفرشاة شخصية بعد الوجبات، وشرب ما لا يقل عن 3 لتر من الماء النقي يوميًا.', en: 'Wash vegetables and fruit well before eating, do not leave food uncovered, wash hands before eating and after the toilet, brush teeth with a personal brush after meals, and drink at least 3 litres of clean water a day.' }]
      }
    ],
    vocab: [['microbes', 'الميكروبات'], ['bacteria', 'البكتيريا'], ['protozoa', 'البروتوزوا'], ['fungi', 'الفطريات'], ['root nodules', 'العقد الجذرية'], ['lactic acid', 'حمض اللاكتيك'], ['penicillin', 'البنسيلين'], ['antibiotic', 'مضاد حيوي'], ['yeast', 'الخميرة'], ['dysentery', 'الدوسنتاريا'], ['typhoid', 'التيفويد']],
    q: [
      { q: { ar: 'الميكروبات كائنات حية دقيقة ..............', en: 'Microbes are tiny living organisms that ..........' }, o: [{ ar: 'منها النافع ومنها الضار', en: 'include useful and harmful kinds' }, { ar: 'كلها ضارة', en: 'are all harmful' }, { ar: 'كلها نافعة', en: 'are all useful' }], r: 0, line: { ar: 'الميكروبات تنتشر في كل مكان وداخل أجسامنا، وقد تكون نافعة أو ضارة.', en: 'Microbes are everywhere and inside our bodies, and may be useful or harmful.' } },
      { q: { ar: 'بكتيريا العقد الجذرية ..............', en: 'Root-nodule bacteria ..........' }, o: [{ ar: 'تعيش على جذور النباتات البقولية وتزودها بالنيتروجين في صورة مركبات', en: 'live on legume roots and supply them with nitrogen in usable compounds' }, { ar: 'تسبب مرض التيفويد', en: 'cause typhoid' }, { ar: 'تصنع الكحول الإيثيلي', en: 'make ethyl alcohol' }], r: 0, line: { ar: 'النبات لا يستخدم النيتروجين الغازي، وبكتيريا العقد تحوله إلى مركبات يستفيد بها النبات.', en: 'Plants cannot use nitrogen gas; nodule bacteria turn it into compounds the plant can use.' } },
      { q: { ar: 'في صناعة الزبادي يحول نوع من البكتيريا سكر اللاكتوز إلى ..............', en: 'In yoghurt making, a bacterium turns lactose into ..........' }, o: [{ ar: 'حمض اللاكتيك', en: 'lactic acid' }, { ar: 'كحول إيثيلي', en: 'ethyl alcohol' }, { ar: 'ثاني أكسيد الكربون فقط', en: 'carbon dioxide only' }], r: 0, line: { ar: 'بكتيريا اللبن الزبادي تحول اللاكتوز إلى حمض اللاكتيك الذي يعطي الزبادي مذاقه وقوامه.', en: 'Yoghurt bacteria turn lactose into lactic acid, which gives yoghurt its taste and texture.' } },
      { q: { ar: 'عدم الاحتفاظ بالزبادي في الثلاجة يؤدي إلى ..............', en: 'Keeping yoghurt out of the fridge leads to ..........' }, o: [{ ar: 'زيادة حمض اللاكتيك وفساد الطعم', en: 'more lactic acid and a spoiled taste' }, { ar: 'تحسن الطعم', en: 'a better taste' }, { ar: 'توقف نشاط البكتيريا', en: 'the bacteria stopping' }], r: 0, line: { ar: 'استمرار نشاط البكتيريا يزيد الحمض فتزيد الحموضة ويفسد الطعم.', en: 'Continued bacterial activity raises acidity and spoils the taste.' } },
      { q: { ar: 'المضاد الحيوي البنسيلين استخلصه فلمنج من فطر ..............', en: 'Fleming extracted penicillin from a .......... fungus' }, o: [{ ar: 'بنسيليوم نوتاتم', en: 'Penicillium notatum' }, { ar: 'بنسيليوم ريكفورتي', en: 'Penicillium roqueforti' }, { ar: 'الخميرة', en: 'yeast' }], r: 0, line: { ar: 'فلمنج اكتشف عام 1928 أن فطر بنسيليوم نوتاتم يفرز مادة أوقفت نمو بكتيريا، واستخلص منها البنسيلين.', en: 'In 1928 Fleming found Penicillium notatum releases a substance that stopped bacteria, and extracted penicillin from it.' } },
      { q: { ar: 'مرض الدوسنتاريا يسببه ..............', en: 'Dysentery is caused by ..........' }, o: [{ ar: 'كائن وحيد الخلية من البروتوزوا (إنتاميبا هستولوتيكا)', en: 'a single-celled protozoan (Entamoeba histolytica)' }, { ar: 'بكتيريا السالمونيلا التيفية', en: 'Salmonella typhi bacteria' }, { ar: 'فطر الخميرة', en: 'yeast' }], r: 0, line: { ar: 'الدوسنتاريا يسببها إنتاميبا هستولوتيكا من البروتوزوا، والتيفويد تسببه بكتيريا السالمونيلا التيفية.', en: 'Dysentery is caused by Entamoeba histolytica (a protozoan); typhoid by Salmonella typhi.' } },
      { q: { ar: 'ينتقل مرض التيفويد إلى الإنسان عن طريق ..............', en: 'Typhoid reaches humans through ..........' }, o: [{ ar: 'تناول الأطعمة والمياه الملوثة', en: 'eating contaminated food and water' }, { ar: 'استنشاق الهواء النقي', en: 'breathing clean air' }, { ar: 'لمس الأسطح الجافة', en: 'touching dry surfaces' }], r: 0, line: { ar: 'التيفويد تسببه السالمونيلا التيفية وتنتقل بالأطعمة والمياه الملوثة.', en: 'Typhoid is caused by Salmonella typhi and spreads through contaminated food and water.' } },
      { q: { ar: 'يُستخدم فطر الخميرة في ..............', en: 'Yeast is used in ..........' }, o: [{ ar: 'صناعة الخبز والكحول الإيثيلي', en: 'bread making and making ethyl alcohol' }, { ar: 'صناعة البنسيلين', en: 'making penicillin' }, { ar: 'علاج التيفويد', en: 'treating typhoid' }], r: 0, line: { ar: 'الخميرة تُستخدم في الخبز والكحول الإيثيلي، وتعتبر مصدرًا لفيتامين ب المركب.', en: 'Yeast is used in bread and ethyl alcohol and is a source of vitamin B complex.' } },
      { q: { ar: 'اللون الأخضر والطعم المميز في جبن الريكفورت سببه فطر ..............', en: 'The green colour and special taste of Roquefort cheese come from ..........' }, o: [{ ar: 'بنسيليوم ريكفورتي', en: 'Penicillium roqueforti' }, { ar: 'الخميرة', en: 'yeast' }, { ar: 'إنتاميبا هستولوتيكا', en: 'Entamoeba histolytica' }], r: 0, line: { ar: 'فطر بنسيليوم ريكفورتي هو المسؤول عن الطعم والألوان في جبن الريكفورت.', en: 'Penicillium roqueforti gives Roquefort its taste and colours.' } }
    ]
  });

  window.P1SIM.microbePick = function (st, isAr) {
    var list = {
      rhiz: { n: ['بكتيريا العقد الجذرية', 'root-nodule bacteria'], g: ['أوليات النواة', 'prokaryote'], r: ['نافعة: تمد النبات البقولي بالنيتروجين في صورة مركبات.', 'Useful: supplies legume plants with nitrogen in usable compounds.'] },
      lact: { n: ['بكتيريا اللبن الزبادي', 'yoghurt bacteria'], g: ['أوليات النواة', 'prokaryote'], r: ['نافعة: تحول اللاكتوز إلى حمض اللاكتيك في الزبادي.', 'Useful: turns lactose into lactic acid in yoghurt.'] },
      pen: { n: ['بنسيليوم نوتاتم', 'Penicillium notatum'], g: ['حقيقيات النواة', 'eukaryote'], r: ['نافعة: يفرز مادة استُخلص منها البنسيلين.', 'Useful: releases the substance penicillin was extracted from.'] },
      yeast: { n: ['فطر الخميرة', 'yeast'], g: ['حقيقيات النواة', 'eukaryote'], r: ['نافعة: صناعة الخبز والكحول الإيثيلي.', 'Useful: bread making and ethyl alcohol.'] },
      amiba: { n: ['إنتاميبا هستولوتيكا', 'Entamoeba histolytica'], g: ['حقيقيات النواة', 'eukaryote'], r: ['ضارة: تسبب الدوسنتاريا.', 'Harmful: causes dysentery.'] },
      salm: { n: ['السالمونيلا التيفية', 'Salmonella typhi'], g: ['أوليات النواة', 'prokaryote'], r: ['ضارة: تسبب التيفويد.', 'Harmful: causes typhoid.'] }
    };
    var key = st.mb || 'rhiz', m = list[key] || list.rhiz;
    var svg = '<div class="stage" dir="ltr"><svg viewBox="0 0 300 130" role="img"><rect width="300" height="130" fill="#eef7fb" rx="14"/>' +
      '<ellipse cx="150" cy="65" rx="70" ry="34" fill="#dff0ea" stroke="#19b5a5" stroke-width="2"/>' +
      '<circle cx="120" cy="60" r="7" fill="#7c5cff"/><circle cx="150" cy="70" r="7" fill="#7c5cff"/><circle cx="178" cy="58" r="7" fill="#7c5cff"/>' +
      '<text x="150" y="112" font-size="11" text-anchor="middle" fill="#251f21">' + m.g[isAr ? 0 : 1] + '</text></svg></div>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: تعرّف على ميكروب' : 'Try it: meet a microbe') + '</p>' +
      '<div class="crow" role="group">' + Object.keys(list).map(function (k) {
        return '<button type="button" class="opt' + (k === key ? ' on' : '') + '" data-p1sim="microbePick" data-p1pick="mb" data-v="' + k + '">' + list[k].n[isAr ? 0 : 1] + '</button>';
      }).join('') + '</div>' + svg +
      '<div class="result" role="status"><p class="win">' + m.n[isAr ? 0 : 1] + ' — ' + m.g[isAr ? 0 : 1] + '</p><p>' + m.r[isAr ? 0 : 1] + '</p></div></div>';
  };

  window.P1SIM.cellCompare = function (st, isAr) {
    var cells = {
      animal: { n: ['خلية حيوانية', 'animal cell'], has: [['الغشاء البلازمي', 'plasma membrane'], ['السيتوبلازم', 'cytoplasm'], ['النواة', 'nucleus'], ['الميتوكوندريا', 'mitochondria'], ['الريبوسومات', 'ribosomes'], ['جهاز جولجي', 'Golgi apparatus'], ['الشبكة الإندوبلازمية', 'endoplasmic reticulum'], ['الجسم المركزي', 'centriole']], no: [['الجدار الخلوي', 'cell wall'], ['البلاستيدات الخضراء', 'chloroplasts']] },
      plant: { n: ['خلية نباتية', 'plant cell'], has: [['الجدار الخلوي', 'cell wall'], ['الغشاء البلازمي', 'plasma membrane'], ['السيتوبلازم', 'cytoplasm'], ['النواة', 'nucleus'], ['الميتوكوندريا', 'mitochondria'], ['الريبوسومات', 'ribosomes'], ['جهاز جولجي', 'Golgi apparatus'], ['البلاستيدات الخضراء', 'chloroplasts']], no: [['الجسم المركزي', 'centriole']] },
      bacteria: { n: ['خلية بكتيرية', 'bacterial cell'], has: [['الجدار الخلوي', 'cell wall'], ['الغشاء البلازمي', 'plasma membrane'], ['السيتوبلازم', 'cytoplasm'], ['الريبوسومات', 'ribosomes']], no: [['النواة الحقيقية', 'true nucleus'], ['الميتوكوندريا', 'mitochondria'], ['البلاستيدات الخضراء', 'chloroplasts'], ['جهاز جولجي', 'Golgi apparatus']] }
    };
    var key = st.cl || 'plant', c = cells[key] || cells.plant;
    var svg = '<div class="stage" dir="ltr"><svg viewBox="0 0 300 160" role="img"><rect width="300" height="160" fill="#eef7fb" rx="14"/>' +
      (key === 'bacteria' ? '<rect x="70" y="40" width="160" height="80" rx="40" fill="#dff0ea" stroke="#19b5a5" stroke-width="3"/>'
        : '<rect x="70" y="30" width="160" height="100" rx="' + (key === 'plant' ? '6' : '34') + '" fill="#dff0ea" stroke="#19b5a5" stroke-width="3"/>') +
      '<circle cx="150" cy="80" r="20" fill="#7c5cff" opacity=".7"/>' +
      (key === 'plant' ? '<ellipse cx="105" cy="55" rx="12" ry="7" fill="#3aa757"/><ellipse cx="195" cy="105" rx="12" ry="7" fill="#3aa757"/>' : '') +
      (key === 'animal' ? '<circle cx="150" cy="118" r="6" fill="#e8554e"/>' : '') +
      (key === 'bacteria' ? '<path d="M120 80 q30 -20 60 0" stroke="#7c5cff" stroke-width="3" fill="none"/>' : '') +
      '</svg></div>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: ماذا تحتوي الخلية؟' : 'Try it: what does the cell contain?') + '</p>' +
      '<div class="crow" role="group">' + Object.keys(cells).map(function (k) {
        return '<button type="button" class="opt' + (k === key ? ' on' : '') + '" data-p1sim="cellCompare" data-p1pick="cl" data-v="' + k + '">' + cells[k].n[isAr ? 0 : 1] + '</button>';
      }).join('') + '</div>' + svg +
      '<div class="result" role="status"><p class="win">' + c.n[isAr ? 0 : 1] + '</p><p><b>' + (isAr ? 'تحتوي على: ' : 'Has: ') + '</b>' + c.has.map(function (x) { return x[isAr ? 0 : 1]; }).join(' • ') + '</p><p><b>' + (isAr ? 'لا تحتوي على: ' : 'Does not have: ') + '</b>' + c.no.map(function (x) { return x[isAr ? 0 : 1]; }).join(' • ') + '</p></div></div>';
  };

})();
