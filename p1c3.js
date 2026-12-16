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

  /* ---------- تجربة تفاعلية: البناء الضوئي (ضوء + كلوروفيل) ---------- */
  (function () {
    function view(st, isAr) {
      var light = st.light ? 1 : 0, chl = st.chl ? 1 : 0, run = light && chl;
      var s = '<svg viewBox="0 0 320 190" role="img"><rect width="320" height="190" rx="16" fill="#eef7fb"/>';
      s += '<circle cx="286" cy="30" r="16" fill="' + (light ? '#ffd34d' : '#d8d8de') + '"/>';
      for (var i = 0; i < 4; i++) s += '<line x1="' + (262 - i * 6) + '" y1="' + (44 + i * 8) + '" x2="' + (246 - i * 8) + '" y2="' + (58 + i * 12) + '" stroke="' + (light ? '#ffc928' : '#d8d8de') + '" stroke-width="2"/>';
      s += '<rect x="70" y="34" width="150" height="122" rx="14" fill="#e6f6fb" fill-opacity=".55" stroke="#9bb7c6" stroke-width="3"/>';
      s += '<path d="M96 128 q22 -34 44 -2" fill="none" stroke="' + (chl ? '#2d7a3d' : '#b9a36a') + '" stroke-width="4"/>';
      s += '<path d="M118 128 L118 100" stroke="' + (chl ? '#2d7a3d' : '#b9a36a') + '" stroke-width="4"/>';
      s += '<ellipse cx="118" cy="96" rx="14" ry="9" fill="' + (chl ? '#3aa655' : '#cdbf8e') + '"/>';
      s += '<ellipse cx="140" cy="108" rx="12" ry="7" fill="' + (chl ? '#3aa655' : '#cdbf8e') + '"/>';
      s += '<ellipse cx="98" cy="110" rx="11" ry="7" fill="' + (chl ? '#3aa655' : '#cdbf8e') + '"/>';
      if (run) {
        for (var b = 0; b < 5; b++) {
          s += '<circle class="p1s-bub" style="animation-delay:' + (b * .6) + 's" cx="' + (110 + b * 16) + '" cy="130" r="4.5" fill="none" stroke="#2f8fe0" stroke-width="2"/>';
        }
        s += '<path d="M150 60 L150 44" stroke="#19b5a5" stroke-width="3" marker-end="url(#p1ar5)"/>';
        s += '<text x="150" y="40" font-size="11" text-anchor="middle" fill="#0f8c80">O₂</text>';
        s += '<defs><marker id="p1ar5" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#19b5a5"/></marker></defs>';
      }
      s += '<text x="145" y="176" font-size="11" text-anchor="middle" fill="#585254">' + (isAr ? 'نبات في وعاء مغلق فيه ماء' : 'a plant in a closed jar with water') + '</text>';
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>';
    }
    function out(st, isAr) {
      var light = st.light ? 1 : 0, chl = st.chl ? 1 : 0, head = '<div class="result">';
      if (!light && !chl) return head + '<p class="win">' + (isAr ? 'لا ضوء ولا كلوروفيل: لا يحدث بناء ضوئي' : 'No light and no chlorophyll: no photosynthesis') + '</p><p>' + (isAr ? 'البناء الضوئي يحتاج ثاني أكسيد الكربون والماء وطاقة ضوئية وكلوروفيل.' : 'Photosynthesis needs carbon dioxide, water, light energy and chlorophyll.') + '</p></div>';
      if (!light) return head + '<p class="win">' + (isAr ? 'بدون ضوء: البناء الضوئي يتوقف' : 'Without light: photosynthesis stops') + '</p><p>' + (isAr ? 'معادلة البناء الضوئي تحتاج طاقة ضوئية، فبدونها لا تتحول الطاقة الضوئية إلى طاقة كيميائية مختزنة في الجلوكوز.' : 'The photosynthesis equation needs light energy; without it, light energy is not converted into chemical energy stored in glucose.') + '</p></div>';
      if (!chl) return head + '<p class="win">' + (isAr ? 'بدون كلوروفيل: البناء الضوئي لا يحدث' : 'Without chlorophyll: photosynthesis does not happen') + '</p><p>' + (isAr ? 'الكلوروفيل الموجود في البلاستيدات الخضراء شرط لحدوث البناء الضوئي، وبدونه لا تُصنع المادة الغذائية.' : 'The chlorophyll inside the chloroplasts is required for photosynthesis; without it the plant makes no food.') + '</p></div>';
      return head + '<p class="win">' + (isAr ? 'يحدث البناء الضوئي: فقاعات أكسجين تتصاعد' : 'Photosynthesis is running: oxygen bubbles rise') + '</p>' +
        '<p>' + (isAr ? 'ثاني أكسيد الكربون + ماء ← جلوكوز + أكسجين، في وجود الكلوروفيل وطاقة ضوئية.' : 'Carbon dioxide + water → glucose + oxygen, in the presence of chlorophyll and light energy.') + '</p>' +
        '<p>' + (isAr ? 'تتحول الطاقة الضوئية إلى طاقة كيميائية مختزنة في الجلوكوز، ويُطلق الأكسجين.' : 'Light energy is changed into chemical energy stored in glucose, and oxygen is released.') + '</p></div>';
    }
    function tb(key, val, label, on) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="photoResp" data-p1pick="' + key + '" data-v="' + val + '">' + label + '</button>'; }
    var sim = function (st, isAr) {
      var light = st.light ? 1 : 0, chl = st.chl ? 1 : 0;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: أضئ الضوء وشاهد البناء الضوئي' : 'Try it: switch on the light and watch photosynthesis') + '</p>' +
        '<div class="crow">' + tb('light', light ? 0 : 1, isAr ? (light ? 'أطفئ الضوء' : 'أضئ الضوء') : (light ? 'turn the light off' : 'turn the light on'), light) +
        tb('chl', chl ? 0 : 1, isAr ? (chl ? 'أزل الكلوروفيل' : 'أعد الكلوروفيل') : (chl ? 'remove the chlorophyll' : 'restore the chlorophyll'), chl) + '</div>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    window.P1SIM.photoResp = sim;
  })();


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

  /* ---------- تجربة تفاعلية: اصنع الزبادي (نشاط الكتاب) ---------- */
  (function () {
    function view(st, isAr) {
      var step = st.step || 0, temp = st.temp == null ? 42 : st.temp;
      var milk = step === 0 ? '#fdfbf5' : step === 1 ? '#f7f3e6' : step >= 3 ? '#fbfaf4' : '#f8f5ea';
      var thick = step >= 3;
      var s = '<svg viewBox="0 0 320 190" role="img"><rect width="320" height="190" rx="16" fill="#eef7fb"/>';
      s += '<path d="M92 62 L228 62 L216 158 Q214 168 204 168 L116 168 Q106 168 104 158 Z" fill="#fff" stroke="#9bb7c6" stroke-width="4"/>';
      s += '<path d="M97 92 L223 92 L214 158 Q213 164 204 164 L116 164 Q107 164 106 158 Z" fill="' + milk + '" stroke="none"/>';
      if (step === 5) s += '<path d="M97 92 L223 92 L214 158 Q213 164 204 164 L116 164 Q107 164 106 158 Z" fill="#f2edda" stroke="none" opacity=".85"/>';
      s += '<ellipse cx="160" cy="92" rx="63" ry="8" fill="' + (thick ? '#f4f0e0' : milk) + '" stroke="#9bb7c6" stroke-width="2"/>';
      if (step === 1) {
        for (var b = 0; b < 6; b++) s += '<circle class="p1s-bub" style="animation-delay:' + (b * .4) + 's" cx="' + (112 + b * 18) + '" cy="130" r="4" fill="none" stroke="#8fd3ef" stroke-width="2"/>';
      }
      s += '<text x="160" y="184" font-size="11" text-anchor="middle" fill="#585254">' + (isAr ? 'اللبن' : 'milk') + (step === 2 ? (isAr ? ' + الزبادي السابق' : ' + starter yogurt') : '') + '</text>';
      s += '<rect x="252" y="70" width="22" height="98" rx="10" fill="#e8f6fb" stroke="#9bb7c6" stroke-width="2"/>';
      var h = Math.max(0, Math.min(1, (temp - 4) / 46)) * 90;
      s += '<rect x="255" y="' + (165 - h) + '" width="16" height="' + h + '" rx="8" fill="' + (temp >= 35 && temp <= 45 ? '#f08a24' : '#2f8fe0') + '"/>';
      s += '<text x="263" y="62" font-size="11" text-anchor="middle" fill="#585254">' + temp + '°</text>';
      s += '<line x1="274" y1="88" x2="284" y2="88" stroke="#19b5a5" stroke-width="2"/><line x1="274" y1="107" x2="284" y2="107" stroke="#19b5a5" stroke-width="2"/>';
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>' +
        '<p class="p1s-legend">' + (isAr ? 'المدى الدافئ المناسب لنمو بكتيريا اللبن: 35 إلى 45 درجة مئوية.' : 'The warm range suitable for the yogurt bacteria: 35 to 45 degrees.') + '</p>';
    }
    function out(st, isAr) {
      var step = st.step || 0, temp = st.temp == null ? 42 : st.temp, head = '<div class="result">';
      if (step === 0) return head + '<p class="win">' + (isAr ? 'الخطوة 1: اغلِ اللبن مع التقليب 25 دقيقة' : 'Step 1: boil the milk while stirring for 25 minutes') + '</p><p>' + (isAr ? 'الغلي 25 دقيقة يقتل أي بكتيريا موجودة في اللبن، حتى تبدأ بكتيريا الزبادي عملها وحدها.' : 'Boiling for 25 minutes kills any bacteria already in the milk so that only the yogurt bacteria work.') + '</p></div>';
      if (step === 1) return head + '<p class="win">' + (isAr ? 'الخطوة 2: برّد اللبن إلى 42 درجة مئوية' : 'Step 2: cool the milk to 42 degrees') + '</p><p>' + (isAr ? 'يُترك اللبن ليبرد حتى يصبح دافئًا (42°س)، ثم يُضاف نصف كوب زبادي سابق التحضير يحتوي على بكتيريا اللبن.' : 'The milk is left to cool until it is warm (42 degrees), then half a cup of ready yogurt with the milk bacteria is added.') + '</p>' +
        '<p>' + (isAr ? 'الحرارة الآن ' + temp + ' درجة: ' + (temp === 42 ? 'مناسبة، أضف الزبادي.' : 'انتظر حتى تصل إلى 42 درجة قبل إضافة الزبادي.') : 'The temperature is now ' + temp + ': ' + (temp === 42 ? 'right, add the yogurt.' : 'wait until it reaches 42 before adding the yogurt.')) + '</p></div>';
      if (step === 2) {
        var ok = temp >= 35 && temp <= 45;
        return head + '<p class="win">' + (isAr ? 'الخطوة 3: اتركه في مكان دافئ 4 إلى 5 ساعات' : 'Step 3: leave it in a warm place for 4 to 5 hours') + '</p><p>' + (isAr ? 'بكتيريا اللبن تحوّل سكر اللاكتوز إلى حمض اللاكتيك، وهذا الحمض هو الذي يعطي الزبادي مذاقه وقوامه المميزين.' : 'The milk bacteria turn lactose sugar into lactic acid, and that acid gives the yogurt its special taste and texture.') + '</p>' +
          '<p>' + (isAr ? 'الحرارة الآن ' + temp + ' درجة: ' + (ok ? 'داخل المدى المناسب 35 : 45، اضغط «انتظر 5 ساعات».' : 'خارج المدى المناسب 35 : 45، فالبكتيريا لا تنمو جيدًا.') : 'The temperature is now ' + temp + ': ' + (ok ? 'inside the suitable 35 to 45 range, press wait 5 hours.' : 'outside the suitable 35 to 45 range, so the bacteria do not grow well.')) + '</p></div>';
      }
      if (step === 3) return head + '<p class="win">' + (isAr ? 'تم التخمر: أصبح زبادي' : 'Fermented: it is yogurt now') + '</p><p>' + (isAr ? 'بعد 4 : 5 ساعات في مكان دافئ اكتمل التخمر وتكوّن حمض اللاكتيك، فأصبح للبن مذاق الزبادي وقوامه.' : 'After 4 to 5 hours in a warm place the fermentation is complete and lactic acid has formed, giving the milk the yogurt taste and texture.') + '</p>' +
        '<p>' + (isAr ? 'الخطوة التالية: انقله إلى الثلاجة ليتوقف نشاط البكتيريا ويحتفظ بطعمه.' : 'Next: move it to the fridge so the bacteria stop working and it keeps its taste.') + '</p></div>';
      if (step === 4) return head + '<p class="win">' + (isAr ? 'زبادي سليم في الثلاجة' : 'Good yogurt, kept in the fridge') + '</p><p>' + (isAr ? 'التبريد يوقف نشاط بكتيريا اللبن الزبادي فيتوقف إنتاج حمض اللاكتيك ويبقى الطعم والقوام كما هما.' : 'Cooling stops the yogurt bacteria, so no more lactic acid is made and the taste and texture stay as they are.') + '</p></div>';
      return head + '<p class="win">' + (isAr ? 'طعمه فسد: حمض لاكتيك أكثر من اللازم' : 'Spoiled: too much lactic acid') + '</p><p>' + (isAr ? 'عدم الاحتفاظ بالزبادي في الثلاجة يجعل البكتيريا تستمر في النشاط، فيزداد حمض اللاكتيك وتزيد الحموضة ويفسد طعمه.' : 'Keeping the yogurt out of the fridge lets the bacteria carry on, so more lactic acid forms, the acidity rises and the taste spoils.') + '</p></div>';
    }
    function tb(key, val, label) { return '<button type="button" class="opt" data-p1sim="microbePick" data-p1pick="' + key + '" data-v="' + val + '">' + label + '</button>'; }
    var sim = function (st, isAr) {
      var step = st.step || 0, temp = st.temp == null ? 42 : st.temp;
      var btns = '';
      if (step === 0) btns = tb('step', 1, isAr ? 'اغلِ اللبن 25 دقيقة' : 'boil the milk 25 minutes');
      else if (step === 1) btns = tb('step', 2, isAr ? 'أضف ملعقة زبادي' : 'add a spoon of yogurt');
      else if (step === 2) btns = tb('step', temp >= 35 && temp <= 45 ? 3 : 2, isAr ? 'انتظر 4–5 ساعات' : 'wait 4 to 5 hours');
      else if (step === 3) btns = tb('step', 4, isAr ? 'انقله إلى الثلاجة' : 'move it to the fridge') + tb('step', 5, isAr ? 'اتركه دافئًا أكثر' : 'leave it warm longer');
      else btns = tb('step', 0, isAr ? 'من جديد' : 'start again');
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: اصنع الزبادي خطوة بخطوة' : 'Try it: make yogurt step by step') + '</p>' +
        '<label class="p1s-rngrow"><span>' + (isAr ? 'الحرارة (°س)' : 'temperature') + ': <b data-p1lbl>' + temp + '</b></span>' +
        '<input type="range" class="p1s-rng" min="4" max="50" step="1" value="' + temp + '" data-p1sim="microbePick" data-p1rng="temp" aria-label="' + (isAr ? 'درجة الحرارة' : 'temperature') + '"></label>' +
        '<div class="crow">' + btns + '</div>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    sim.lbl = function (st) { return String(st.temp == null ? 42 : st.temp); };
    window.P1SIM.microbePick = sim;
  })();


  /* ---------- تجربة تفاعلية: مجهر يقارن الخلايا ---------- */
  (function () {
    var CELL = [['الخلية الحيوانية', 'animal cell'], ['الخلية النباتية', 'plant cell'], ['الخلية البكتيرية', 'bacterial cell']];
    var ST2 = [
      { t: ['الغشاء البلازمي', 'plasma membrane'], in: [1, 1, 1], d: ['يحيط بالخلية وينظم مرور المواد منها وإليها.', 'surrounds the cell and controls what enters and leaves it.'] },
      { t: ['السيتوبلازم', 'cytoplasm'], in: [1, 1, 1], d: ['وسط تسبح فيه مكونات الخلية وتحدث فيه تفاعلاتها.', 'the medium where the cell parts are suspended and its reactions take place.'] },
      { t: ['الريبوسومات', 'ribosomes'], in: [1, 1, 1], d: ['تراكيب صغيرة تساعد الخلية في بناء البروتينات.', 'small structures that help the cell build proteins.'] },
      { t: ['الجدار الخلوي', 'cell wall'], in: [0, 1, 1], d: ['غلاف خارجي يدعم الخلية ويحميها، ويوجد في الخلية النباتية والبكتيرية.', 'an outer covering that supports and protects the cell; found in plant and bacterial cells.'] },
      { t: ['النواة الحقيقية والغشاء النووي', 'true nucleus and nuclear membrane'], in: [1, 1, 0], d: ['يحيط الغشاء النووي بالمادة الوراثية ويفصلها عن السيتوبلازم.', 'the nuclear membrane surrounds the genetic material and separates it from the cytoplasm.'] },
      { t: ['الميتوكوندريا', 'mitochondria'], in: [1, 1, 0], d: ['تُحرر الطاقة من الغذاء في عملية التنفس الخلوي.', 'release energy from food in cell respiration.'] },
      { t: ['الشبكة الإندوبلازمية', 'endoplasmic reticulum'], in: [1, 1, 0], d: ['شبكة من أنابيب تنقل المواد داخل الخلية.', 'a network of tubes that moves materials inside the cell.'] },
      { t: ['جهاز جولجي', 'Golgi apparatus'], in: [1, 1, 0], d: ['يُجهّز المواد ويُخرجها خارج الخلية.', 'prepares materials and sends them out of the cell.'] },
      { t: ['البلاستيدات الخضراء', 'chloroplasts'], in: [0, 1, 0], d: ['تحتوي على الكلوروفيل ويحدث فيها البناء الضوئي.', 'contain chlorophyll and carry out photosynthesis.'] },
      { t: ['الجسم المركزي', 'centrosome'], in: [1, 0, 0], d: ['يساعد في انقسام الخلية الحيوانية.', 'helps the animal cell divide.'] }
    ];
    var POS = [[250, 52], [160, 96], [205, 130], [160, 30], [118, 78], [206, 66], [222, 104], [150, 138], [104, 132], [252, 120]];
    function outline(c) {
      if (c === 0) return '<ellipse cx="160" cy="92" rx="118" ry="74" fill="#fff5f8" stroke="#e8554e" stroke-width="3"/>';
      if (c === 1) return '<rect x="42" y="18" width="236" height="148" rx="18" fill="#f2fbf1" stroke="#3aa655" stroke-width="6"/>';
      return '<rect x="64" y="46" width="192" height="92" rx="46" fill="#f7f2ff" stroke="#7c5cff" stroke-width="6"/>';
    }
    function view(st, isAr) {
      var c = st.c == null ? 0 : st.c, sel = st.sel == null ? -1 : st.sel;
      var s = '<svg viewBox="0 0 320 190" role="img"><rect width="320" height="190" rx="16" fill="#eef7fb"/>';
      s += outline(c);
      for (var i = 0; i < ST2.length; i++) {
        var has = ST2[i].in[c] === 1, x = POS[i][0], y = POS[i][1];
        var on = sel === i;
        s += '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (has ? (on ? '#19b5a5' : '#d9f6f1') : '#efefef') + '" stroke="' + (on ? '#f08a24' : has ? '#19b5a5' : '#bdbdbd') + '" stroke-width="' + (on ? 3 : 2) + '"' + (has ? '' : ' stroke-dasharray="3 3"') + '/>';
        s += '<text x="' + x + '" y="' + (y + 4) + '" font-size="10" font-weight="700" text-anchor="middle" fill="' + (has ? '#0f8c80' : '#9a9a9a') + '">' + (has ? (i + 1) : '✗') + '</text>';
      }
      s += '<text x="160" y="184" font-size="11" text-anchor="middle" fill="#585254">' + CELL[c][isAr ? 0 : 1] + '</text>';
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>';
    }
    function out(st, isAr) {
      var c = st.c == null ? 0 : st.c, sel = st.sel == null ? -1 : st.sel, head = '<div class="result">';
      if (sel < 0) {
        var has = [], miss = [];
        for (var i = 0; i < ST2.length; i++) (ST2[i].in[c] ? has : miss).push((i + 1) + '. ' + ST2[i].t[isAr ? 0 : 1]);
        return head + '<p class="win">' + (isAr ? 'اضغط على رقم لتفحص التركيب تحت المجهر' : 'Tap a number to inspect that structure under the microscope') + '</p><p>' + (isAr ? 'موجود في ' + CELL[c][0] + ': ' + has.join(' ، ') + '.' : 'Present in the ' + CELL[c][1] + ': ' + has.join(', ') + '.') + '</p>' +
          '<p>' + (isAr ? 'غير موجود: ' + (miss.length ? miss.join(' ، ') : 'لا شيء') + '.' : 'Missing: ' + (miss.length ? miss.join(', ') : 'nothing') + '.') + '</p></div>';
      }
      var hasIt = ST2[sel].in[c] === 1;
      return head + '<p class="win">' + (isAr ? ST2[sel].t[0] + ': ' + (hasIt ? 'موجود' : 'غير موجود') + ' في ' + CELL[c][0] : ST2[sel].t[1] + ': ' + (hasIt ? 'present' : 'absent') + ' in the ' + CELL[c][1]) + '</p>' +
        '<p>' + (hasIt ? (isAr ? ST2[sel].d[0] : ST2[sel].d[1]) : (isAr ? 'هذا التركيب لا يوجد في ' + CELL[c][0] + '، واختلاف التركيب يرتبط باختلاف الوظيفة.' : 'This structure is not found in the ' + CELL[c][1] + '; a difference in structure goes with a difference in function.')) + '</p>' +
        '<p>' + (isAr ? 'التراكيب المشتركة بين الخلايا الثلاث: الغشاء البلازمي والسيتوبلازم والريبوسومات.' : 'The three cells share the plasma membrane, the cytoplasm and the ribosomes.') + '</p></div>';
    }
    function cb(c, on, isAr) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="cellCompare" data-p1pick="c,sel" data-v="' + c + ',-1">' + CELL[c][isAr ? 0 : 1] + '</button>'; }
    function sb(i, on) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="cellCompare" data-p1pick="sel" data-v="' + i + '">' + (i + 1) + '</button>'; }
    var sim = function (st, isAr) {
      var c = st.c == null ? 0 : st.c, sel = st.sel == null ? -1 : st.sel;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: قارن الخلايا تحت المجهر' : 'Try it: compare cells under the microscope') + '</p>' +
        '<div class="crow">' + [0, 1, 2].map(function (x) { return cb(x, x === c, isAr); }).join('') + '</div>' +
        '<div data-p1view>' + view(st, isAr) + '</div>' +
        '<div class="crow">' + ST2.map(function (s2, i) { return sb(i, i === sel); }).join('') + '</div>' +
        '<div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    window.P1SIM.cellCompare = sim;
  })();



  /* ---------- أسئلة إضافية: سؤال على كل نقطة في دروس الوحدة الثالثة ---------- */
  (function () {
    var U = window.P1UNITS[2];
    function add(id, list) {
      for (var i = 0; i < U.l.length; i++) if (U.l[i].id === id) U.l[i].q = U.l[i].q.concat(list);
    }
    add('p1-3-1', [
      { q: { ar: 'رتّب مستويات التنظيم في الكائن الحي من الأصغر إلى الأكبر.', en: 'Order the levels of organisation in an organism from smallest to largest.' }, o: [{ ar: 'خلية ← نسيج ← عضو ← جهاز ← كائن حي', en: 'cell → tissue → organ → system → organism' }, { ar: 'نسيج ← خلية ← جهاز ← عضو', en: 'tissue → cell → system → organ' }, { ar: 'عضو ← خلية ← نسيج ← جهاز', en: 'organ → cell → tissue → system' }], r: 0, line: { ar: 'الكائن يتكون من أجهزة، والجهاز من أعضاء، والعضو من أنسجة، والنسيج من خلايا.', en: 'An organism is made of systems, a system of organs, an organ of tissues, and a tissue of cells.' } },
      { q: { ar: 'لماذا تُصنف الكائنات الحية في مجموعات؟', en: 'Why are living organisms classified into groups?' }, o: [{ ar: 'حسب أوجه التشابه والاختلاف لسهولة دراستها والتعرف عليها', en: 'by similarities and differences, to make them easier to study and identify' }, { ar: 'حسب حجمها فقط', en: 'only by size' }, { ar: 'حسب مكانها فقط', en: 'only by place' }], r: 0, line: { ar: 'التصنيف ترتيب الكائنات في مجموعات حسب أوجه التشابه والاختلاف لسهولة دراستها.', en: 'Classification groups organisms by similarity and difference to make them easier to study.' } },
      { q: { ar: 'الكائنات وحيدة الخلية ..............', en: 'Single-celled organisms ..........' }, o: [{ ar: 'تتكون من خلية واحدة غير متخصصة تقوم بجميع العمليات الحيوية', en: 'have one unspecialised cell carrying out all vital processes' }, { ar: 'تتكون من خلايا متخصصة كثيرة', en: 'have many specialised cells' }, { ar: 'تُرى بالعين المجردة دائمًا', en: 'are always visible to the naked eye' }], r: 0, line: { ar: 'وحيدة الخلية: خلية واحدة غير متخصصة تقوم بكل العمليات، وتُرى بالميكروسكوب الضوئي.', en: 'Single-celled organisms have one unspecialised cell doing everything, seen with a light microscope.' } },
      { q: { ar: 'أي مما يلي من حقيقيات النواة وحيدة الخلية؟', en: 'Which of these is a single-celled eukaryote?' }, o: [{ ar: 'اليوجلينا', en: 'Euglena' }, { ar: 'البكتيريا', en: 'bacteria' }, { ar: 'النباتات', en: 'plants' }], r: 0, line: { ar: 'اليوجلينا والأميبا والبراميسيوم حقيقيات نواة وحيدة الخلية، والبكتيريا أوليات نواة.', en: 'Euglena, Amoeba and Paramecium are single-celled eukaryotes; bacteria are prokaryotes.' } },
      { q: { ar: 'ما الفرق بين نواة الخلية البكتيرية ونواة الخلية الحيوانية؟', en: 'How does the bacterial nucleus differ from an animal cell nucleus?' }, o: [{ ar: 'المادة الوراثية في البكتيريا غير محاطة بغشاء نووي', en: 'bacterial genetic material has no nuclear membrane' }, { ar: 'البكتيريا لها نواتان', en: 'bacteria have two nuclei' }, { ar: 'لا فرق بينهما', en: 'there is no difference' }], r: 0, line: { ar: 'أوليات النواة مادتها الوراثية في السيتوبلازم غير محاطة بغشاء نووي، وحقيقيات النواة لها نواة حقيقية بغشاء نووي.', en: 'Prokaryotes have genetic material in the cytoplasm without a nuclear membrane; eukaryotes have a true nucleus with one.' } },
      { q: { ar: 'لماذا تُعتبر الخلايا الجذعية قادرة على تكوين أنواع مختلفة من الخلايا؟', en: 'Why can stem cells form different kinds of cells?' }, o: [{ ar: 'لأنها غير متمايزة ولها القدرة على التمايز', en: 'because they are undifferentiated and can differentiate' }, { ar: 'لأنها أكبر حجمًا', en: 'because they are larger' }, { ar: 'لأنها لا تنقسم', en: 'because they do not divide' }], r: 0, line: { ar: 'الخلايا الجذعية خلايا غير متمايزة لها القدرة على التحول والتمايز إلى خلايا الجسم المتخصصة.', en: 'Stem cells are undifferentiated and can turn into the body\'s specialised cells.' } },
      { q: { ar: 'يرتبط اختلاف تركيب الخلية باختلاف ..............', en: 'A cell\'s structure is linked to its ..........' }, o: [{ ar: 'وظيفتها', en: 'function' }, { ar: 'عمرها', en: 'age' }, { ar: 'لونها', en: 'colour' }], r: 0, line: { ar: 'تختلف وظيفة الخلية باختلاف تركيبها، فخلايا النسيج العضلي الطويلة تؤدي الانقباض والانبساط.', en: 'Function differs with structure: long muscle fibres contract and relax.' } },
      { q: { ar: 'أي مما يلي يوجد في الخلية النباتية والبكتيرية معًا ولا يوجد في الخلية الحيوانية؟', en: 'Which is found in plant and bacterial cells but not in animal cells?' }, o: [{ ar: 'الجدار الخلوي', en: 'the cell wall' }, { ar: 'الميتوكوندريا', en: 'mitochondria' }, { ar: 'النواة', en: 'the nucleus' }], r: 0, line: { ar: 'الجدار الخلوي في الخلية النباتية والبكتيرية، ولا يوجد في الخلية الحيوانية.', en: 'The cell wall is in plant and bacterial cells, not animal cells.' } }
    ]);
    add('p1-3-1', [
      { q: { ar: 'أي مما يلي يوجد في الخلية الحيوانية فقط ولا يوجد في الخلية النباتية؟', en: 'Which is found only in animal cells and not in plant cells?' }, o: [{ ar: 'الجسم المركزي (السنتروسوم)', en: 'the centriole (centrosome)' }, { ar: 'البلاستيدات الخضراء', en: 'chloroplasts' }, { ar: 'الجدار الخلوي', en: 'the cell wall' }], r: 0, line: { ar: 'الجسم المركزي في الخلية الحيوانية، والبلاستيدات الخضراء والجدار الخلوي في الخلية النباتية.', en: 'The centriole is in animal cells; chloroplasts and the cell wall are in plant cells.' } }
    ]);
    add('p1-3-2', [
      { q: { ar: 'ما وجه الاختلاف بين النباتات والحيوانات في التغذية؟', en: 'How do plants and animals differ in nutrition?' }, o: [{ ar: 'النباتات ذاتية التغذية تصنع غذاءها، والحيوانات غير ذاتية تعتمد على غيرها', en: 'plants are autotrophs making their own food; animals are heterotrophs depending on others' }, { ar: 'النباتات تعتمد على الحيوانات فقط', en: 'plants depend only on animals' }, { ar: 'لا فرق بينهما', en: 'there is no difference' }], r: 0, line: { ar: 'النباتات والطحالب الخضراء منتجة، والإنسان والحيوانات مستهلكة.', en: 'Plants and green algae are producers; humans and animals are consumers.' } },
      { q: { ar: 'ما المادة المسؤولة عن امتصاص الطاقة الضوئية في النبات؟', en: 'Which substance absorbs light energy in a plant?' }, o: [{ ar: 'الكلوروفيل', en: 'chlorophyll' }, { ar: 'الجلوكوز', en: 'glucose' }, { ar: 'الماء', en: 'water' }], r: 0, line: { ar: 'البناء الضوئي يتم في البلاستيدات الخضراء التي تحتوي على مادة الكلوروفيل.', en: 'Photosynthesis happens in chloroplasts containing chlorophyll.' } },
      { q: { ar: 'ما المواد غير العضوية الداخلة في عملية البناء الضوئي؟', en: 'Which inorganic materials enter photosynthesis?' }, o: [{ ar: 'ثاني أكسيد الكربون والماء', en: 'carbon dioxide and water' }, { ar: 'الجلوكوز والأكسجين', en: 'glucose and oxygen' }, { ar: 'النيتروجين والهيدروجين', en: 'nitrogen and hydrogen' }], r: 0, line: { ar: 'ثاني أكسيد الكربون والماء ينتج عنهما جلوكوز وأكسجين في وجود الكلوروفيل والضوء.', en: 'Carbon dioxide and water give glucose and oxygen with chlorophyll and light.' } },
      { q: { ar: 'إلى أي نوع من الطاقة تتحول الطاقة الضوئية في البناء الضوئي؟', en: 'Into which kind of energy is light converted in photosynthesis?' }, o: [{ ar: 'طاقة كيميائية مختزنة في الجلوكوز', en: 'chemical energy stored in glucose' }, { ar: 'طاقة حرارية في الماء', en: 'heat energy in water' }, { ar: 'طاقة حركية', en: 'kinetic energy' }], r: 0, line: { ar: 'الطاقة الضوئية تتحول إلى طاقة كيميائية مختزنة في مادة الجلوكوز.', en: 'Light energy becomes chemical energy stored in glucose.' } },
      { q: { ar: 'كيف تحصل الكائنات وحيدة الخلية على الأكسجين؟', en: 'How do single-celled organisms get oxygen?' }, o: [{ ar: 'مباشرة من الوسط المحيط بها', en: 'directly from the surrounding medium' }, { ar: 'عن طريق الرئتين', en: 'through lungs' }, { ar: 'عن طريق الخياشيم', en: 'through gills' }], r: 0, line: { ar: 'وحيدة الخلية تحصل على الأكسجين مباشرة من الوسط المحيط ويخرج ثاني أكسيد الكربون أثناء تبادل الغازات.', en: 'Single-celled organisms take oxygen directly from the medium and release carbon dioxide in gas exchange.' } },
      { q: { ar: 'بأي وسيلة تتنفس الحشرات؟', en: 'How do insects breathe?' }, o: [{ ar: 'القصيبات الهوائية', en: 'tracheal tubes' }, { ar: 'الخياشيم', en: 'gills' }, { ar: 'الجلد فقط', en: 'skin only' }], r: 0, line: { ar: 'الحشرات تتنفس بالقصيبات الهوائية، والأسماك بالخياشيم، والضفادع البالغة بالرئتين والجلد.', en: 'Insects use tracheae, fish gills, and adult frogs lungs and skin.' } },
      { q: { ar: 'لماذا لا تحتاج النباتات إلى جهاز تنفسي متخصص؟', en: 'Why do plants not need a specialised respiratory system?' }, o: [{ ar: 'لأنها تحصل على الأكسجين من الهواء الجوي عبر الثغور في الأوراق', en: 'because they take oxygen from the air through stomata in the leaves' }, { ar: 'لأنها لا تتنفس', en: 'because they do not respire' }, { ar: 'لأنها تحصل على الأكسجين من التربة فقط', en: 'because they take oxygen only from the soil' }], r: 0, line: { ar: 'النباتات لا تمتلك جهازًا تنفسيًا متخصصًا وتحصل على الأكسجين عبر الثغور.', en: 'Plants have no specialised respiratory system and take oxygen through stomata.' } },
      { q: { ar: 'أين يحدث التنفس الخلوي، ومتى؟', en: 'Where does cellular respiration happen, and when?' }, o: [{ ar: 'في الميتوكوندريا، ليلًا ونهارًا', en: 'in the mitochondria, day and night' }, { ar: 'في البلاستيدات، في النهار فقط', en: 'in chloroplasts, by day only' }, { ar: 'في النواة، في الليل فقط', en: 'in the nucleus, at night only' }], r: 0, line: { ar: 'التنفس الخلوي يحدث في الميتوكوندريا ليلًا ونهارًا.', en: 'Cellular respiration happens in mitochondria, day and night.' } },
      { q: { ar: 'ما وظيفة الخلايا الحارسة في ورقة النبات؟', en: 'What do guard cells do in a leaf?' }, o: [{ ar: 'تتحكم في فتح الثغور وإغلاقها', en: 'they control the opening and closing of stomata' }, { ar: 'تصنع الغذاء', en: 'they make food' }, { ar: 'تنقل الماء من الجذور', en: 'they carry water from the roots' }], r: 0, line: { ar: 'الثغور يتحكم في فتحها وإغلاقها خلايا متخصصة تُعرف بالخلايا الحارسة.', en: 'Stomata are opened and closed by specialised guard cells.' } },
      { q: { ar: 'ما الذي ينقله الدم في معظم الأوردة عائدًا إلى القلب؟', en: 'What does blood in most veins carry back to the heart?' }, o: [{ ar: 'ثاني أكسيد الكربون والفضلات الناتجة عن الخلايا', en: 'carbon dioxide and waste from the cells' }, { ar: 'الأكسجين فقط', en: 'oxygen only' }, { ar: 'الغذاء غير المهضوم', en: 'undigested food' }], r: 0, line: { ar: 'الدم ينقل الغذاء المهضوم والأكسجين إلى الخلايا ويعود محملًا بثاني أكسيد الكربون والفضلات.', en: 'Blood carries digested food and oxygen to cells and returns with carbon dioxide and wastes.' } }
    ]);
    add('p1-3-2', [
      { q: { ar: 'أين تُختزن الطاقة الناتجة عن التنفس الخلوي؟', en: 'What is the energy released by cellular respiration used for?' }, o: [{ ar: 'لتحرير الطاقة اللازمة لجميع الأنشطة الحيوية', en: 'it releases the energy needed for all vital activities' }, { ar: 'لتخزين الماء في الخلية', en: 'to store water in the cell' }, { ar: 'لبناء الجدار الخلوي', en: 'to build the cell wall' }], r: 0, line: { ar: 'التنفس الخلوي يهدم الجلوكوز في وجود الأكسجين لتحرير الطاقة اللازمة للأنشطة الحيوية.', en: 'Cellular respiration breaks down glucose with oxygen to release energy for vital activities.' } },
      { q: { ar: 'ما الذي يحمله نسيج اللحاء في النبات؟', en: 'What does phloem carry in a plant?' }, o: [{ ar: 'الغذاء من الأوراق إلى باقي أجزاء النبات', en: 'food from the leaves to the rest of the plant' }, { ar: 'الماء والأملاح من الجذور', en: 'water and salts from the roots' }, { ar: 'الأكسجين إلى الجذور', en: 'oxygen to the roots' }], r: 0, line: { ar: 'اللحاء ينقل الغذاء من الأوراق إلى باقي أجزاء النبات، والخشب ينقل الماء والأملاح من الجذور.', en: 'Phloem carries food from the leaves; xylem carries water and salts from the roots.' } },
      { q: { ar: 'أي جهاز في الإنسان يقوم بدور الكلى عند توقفها عن العمل؟', en: 'Which device does the job of the kidneys when they fail?' }, o: [{ ar: 'جهاز الغسيل الكلوي', en: 'a dialysis machine' }, { ar: 'جهاز التنفس الصناعي', en: 'a ventilator' }, { ar: 'جهاز الأشعة', en: 'an X-ray machine' }], r: 0, line: { ar: 'جهاز الغسيل الكلوي ينقي الدم من السموم عند توقف الكلى عن أداء وظيفتها.', en: 'Dialysis cleans the blood of toxins when the kidneys stop working.' } },
      { q: { ar: 'أي أجزاء النبات تقوم بعملية النقل من الجذور إلى الأوراق؟', en: 'Which plant tissue carries water up from the roots to the leaves?' }, o: [{ ar: 'نسيج الخشب', en: 'xylem' }, { ar: 'نسيج اللحاء', en: 'phloem' }, { ar: 'الثغور', en: 'stomata' }], r: 0, line: { ar: 'الخشب ينقل الماء والأملاح المعدنية من الجذور إلى باقي أجزاء النبات حتى الأوراق.', en: 'Xylem carries water and mineral salts from the roots up to the leaves.' } },
      { q: { ar: 'أي مما يلي يوضح أن حركة النبات محدودة وليست انتقالية؟', en: 'Which shows that plant movement is limited, not travelling?' }, o: [{ ar: 'تفتح أزهار الجازانيا نهارًا وغلقها ليلًا', en: 'gazania flowers open by day and close at night' }, { ar: 'انتقال الجذور من مكان لآخر', en: 'roots moving from place to place' }, { ar: 'طيران البذور', en: 'seeds flying' }], r: 0, line: { ar: 'حركة النبات محدودة: تفتح الأزهار وغلقها، وتدلي المستحية عند اللمس، وتتبع دوار الشمس.', en: 'Plant movement is limited: flowers open and close, the sensitive plant droops, sunflowers follow the sun.' } },
      { q: { ar: 'ما وظيفة الجهاز العضلي الهيكلي في الإنسان؟', en: 'What is the role of the musculoskeletal system in humans?' }, o: [{ ar: 'تمكين الجسم من الحركة والانتقال', en: 'enabling the body to move and travel' }, { ar: 'نقل الدم', en: 'carrying blood' }, { ar: 'هضم الغذاء', en: 'digesting food' }], r: 0, line: { ar: 'الجهاز الحركي (العضلي الهيكلي) هو المسؤول عن الحركة في الإنسان.', en: 'The locomotor (musculoskeletal) system is responsible for human movement.' } },
      { q: { ar: 'ما وجه التشابه بين الجهاز الدورى في الإنسان وجهاز النقل في النبات؟', en: 'What do the human circulatory system and plant transport have in common?' }, o: [{ ar: 'كلاهما ينقل المواد إلى جميع أجزاء الجسم', en: 'both carry materials to all parts of the body' }, { ar: 'كلاهما يصنع الغذاء', en: 'both make food' }, { ar: 'كلاهما يتخلص من الفضلات فقط', en: 'both only remove wastes' }], r: 0, line: { ar: 'الدوران في الإنسان ينقل الغذاء والأكسجين، وفي النبات ينقل الخشب الماء واللحاء الغذاء.', en: 'Human circulation carries food and oxygen; in plants xylem carries water and phloem food.' } }
    ]);
    add('p1-3-3', [
      { q: { ar: 'لماذا لا تُصنف الفيروسات ضمن أوليات النواة أو حقيقيات النواة؟', en: 'Why are viruses not classified as prokaryotes or eukaryotes?' }, o: [{ ar: 'لأنها ليست خلايا كاملة التركيب ولا تحتوي على النواة والسيتوبلازم كباقي الكائنات', en: 'because they are not complete cells with a nucleus and cytoplasm like other organisms' }, { ar: 'لأنها كبيرة الحجم', en: 'because they are large' }, { ar: 'لأنها تصنع غذاءها', en: 'because they make their own food' }], r: 0, line: { ar: 'التصنيف يعتمد على نوع الخلية، والفيروسات لا تُعد خلايا كاملة كالبكتيريا والبروتوزوا والفطريات.', en: 'Classification depends on cell type, and viruses are not complete cells like bacteria, protozoa and fungi.' } },
      { q: { ar: 'أي مما يلي يسبب مرض الدوسنتاريا؟', en: 'Which causes dysentery?' }, o: [{ ar: 'البروتوزوا', en: 'protozoa' }, { ar: 'الفطريات', en: 'fungi' }, { ar: 'الطحالب', en: 'algae' }], r: 0, line: { ar: 'الدوسنتاريا يسببها كائن وحيد الخلية من البروتوزوا هو إنتاميبا هستولوتيكا.', en: 'Dysentery is caused by a single-celled protozoan, Entamoeba histolytica.' } },
      { q: { ar: 'لماذا يُسخَّن اللبن جيدًا قبل إضافة الزبادي إليه؟', en: 'Why is milk heated well before yoghurt is added?' }, o: [{ ar: 'لقتل أي بكتيريا موجودة به', en: 'to kill any bacteria already in it' }, { ar: 'لزيادة نسبة السكر', en: 'to increase the sugar' }, { ar: 'لتبريده بسرعة', en: 'to cool it quickly' }], r: 0, line: { ar: 'التسخين حتى الغليان لمدة 25 دقيقة يقتل أي بكتيريا موجودة باللبن.', en: 'Boiling for 25 minutes kills any bacteria in the milk.' } },
      { q: { ar: 'ما الفرق بين الميكروب المسبب للتيفويد والميكروب المستخدم في صناعة الكحول الإيثيلي؟', en: 'How does the typhoid microbe differ from the one used to make ethyl alcohol?' }, o: [{ ar: 'الأول بكتيريا أولية النواة والثاني فطر حقيقي النواة', en: 'the first is a prokaryotic bacterium and the second a eukaryotic fungus' }, { ar: 'كلاهما بكتيريا', en: 'both are bacteria' }, { ar: 'الأول فطر والثاني بكتيريا', en: 'the first is a fungus and the second a bacterium' }], r: 0, line: { ar: 'التيفويد تسببه بكتيريا السالمونيلا التيفية، والكحول الإيثيلي يُصنع بفطر الخميرة.', en: 'Typhoid is caused by Salmonella typhi; ethyl alcohol is made with yeast.' } },
      { q: { ar: 'كيف تحمي نفسك من الأمراض التي تنتقل بالغذاء؟', en: 'How do you protect yourself from food-borne diseases?' }, o: [{ ar: 'غسل الخضروات والفاكهة جيدًا وعدم ترك الغذاء مكشوفًا', en: 'wash fruit and vegetables well and do not leave food uncovered' }, { ar: 'تناول الغذاء المكشوف سريعًا', en: 'eat uncovered food quickly' }, { ar: 'شرب ماء غير نقي', en: 'drink unclean water' }], r: 0, line: { ar: 'من العادات الصحية: غسل الخضروات والفاكهة، وعدم ترك الغذاء مكشوفًا، وغسل اليدين قبل الطعام.', en: 'Healthy habits: wash produce, keep food covered and wash hands before eating.' } },
      { q: { ar: 'ما الذي يحدث لبكتيريا الزبادي إذا تُرك خارج الثلاجة؟', en: 'What happens to yoghurt bacteria left out of the fridge?' }, o: [{ ar: 'يستمر نشاطها فتزيد الحموضة ويفسد الطعم', en: 'they keep working, raising acidity and spoiling the taste' }, { ar: 'تموت كلها فورًا', en: 'they all die at once' }, { ar: 'تحول الحمض إلى سكر', en: 'they turn the acid into sugar' }], r: 0, line: { ar: 'استمرار نشاط البكتيريا ينتج حمضًا لاكتيكًا أكثر فتزيد الحموضة ويفسد الطعم.', en: 'Continued bacterial activity makes more lactic acid, so the taste spoils.' } },
      { q: { ar: 'ما فائدة السكر المضاف إلى محلول مخلل الزيتون؟', en: 'Why is sugar added to olive brine?' }, o: [{ ar: 'مصدر غذائي للبكتيريا المفيدة التي تحوله إلى حمض لاكتيك', en: 'food for the useful bacteria that turn it into lactic acid' }, { ar: 'يجعل الزيتون مالحًا أكثر', en: 'it makes olives saltier' }, { ar: 'يمنع نمو البكتيريا', en: 'it stops bacteria growing' }], r: 0, line: { ar: 'السكر يعمل كمصدر غذائي للبكتيريا المفيدة التي تحول السكريات إلى حمض اللاكتيك.', en: 'Sugar feeds the useful bacteria that turn sugars into lactic acid.' } },
      { q: { ar: 'أي الأمراض التالية تسببه بكتيريا؟', en: 'Which of these diseases is caused by bacteria?' }, o: [{ ar: 'التيفويد', en: 'typhoid' }, { ar: 'الدوسنتاريا الأميبية', en: 'amoebic dysentery' }, { ar: 'كلاهما يسببه فطر', en: 'both are caused by fungi' }], r: 0, line: { ar: 'التيفويد مرض بكتيري (السالمونيلا التيفية)، والدوسنتاريا يسببها بروتوزوا.', en: 'Typhoid is bacterial (Salmonella typhi); dysentery is caused by a protozoan.' } }
    ]);
  })();
})();

