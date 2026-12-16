/* الصف الثاني الإعدادي — الوحدة الأولى: المادة والطاقة / Unit 1: Matter and Energy */
(function () {
  var U = { n: 1, t: { ar: 'المادة والطاقة', en: 'Matter and Energy' }, l: [] };
  window.P2UNITS.push(U);
  U.l.push({
    id: 'p2-1-1',
    t: { ar: 'حالات المادة', en: 'States of Matter' },
    sim: 'particles',
    simAt: 6,
    sec: [
      {
        h: { ar: 'تصنيف المادة حسب حالتها الفيزيائية', en: 'Classifying matter by its physical state' },
        p: [
          { ar: 'يحاول العلماء ملاحظة الأنماط والخواص المشتركة للمواد من حولنا، وهذا يسهّل تصنيف المواد ودراستها، مثل تصنيف العناصر الكيميائية وتصنيف الكائنات الحية.', en: 'Scientists try to observe patterns and common properties of the materials around us, which makes it easier to classify and study them, such as the classification of the chemical elements and of living organisms.' },
          { ar: 'وتُصنَّف المادة حسب حالتها الفيزيائية إلى ثلاث حالات شائعة: الحالة الصلبة، والحالة السائلة، والحالة الغازية. وتختلف خواص المادة باختلاف حالتها الفيزيائية.', en: 'Matter is classified according to its physical state into three common states: solid, liquid and gas. The properties of matter differ according to its physical state.' }
        ],
        def: { t: { ar: 'المادة', en: 'Matter' }, d: { ar: 'كل ما له كتلة ويشغل حيزًا من الفراغ.', en: 'Anything that has mass and occupies space.' } },
        note: [{ ar: 'معرفة متراكمة', en: 'Cumulative knowledge' }, { ar: 'كتلة المادة مقدار ثابت لا يتغير من مكان إلى آخر.', en: 'The mass of a substance is a constant quantity that does not change from one place to another.' }]
      },
      {
        h: { ar: 'الشكل والانسيابية', en: 'Shape and fluidity' },
        p: [
          { ar: 'المادة الصلبة مثل الخشب والحديد لها شكل ثابت، وحجمها لا يتغير عند نقلها من مكان إلى آخر.', en: 'Solid matter such as wood and iron has a fixed shape, and its volume does not change when it is moved from one place to another.' },
          { ar: 'أما السوائل مثل الماء والزيت فيمكن سكبها من إناء إلى آخر وتأخذ شكل الإناء الذي يحتويها، ولكن حجمها يبقى كما هو.', en: 'Liquids such as water and oil can be poured from one container to another and take the shape of the container that holds them, but their volume stays the same.' },
          { ar: 'والغازات تشبه السوائل في الانسيابية، ويتغير شكلها حسب شكل الإناء الذي يحتويها؛ ولذلك تُصنَّف السوائل والغازات في مجموعة واحدة تُسمى المائعات.', en: 'Gases are similar to liquids in fluidity, and their shape changes with the shape of the container that holds them; that is why liquids and gases are classified in one group called fluids.' },
          { ar: 'ويختلف انسياب السوائل باختلاف لزوجتها، فاللزوجة هي مقاومة السائل للانسياب.', en: 'The flow of liquids varies according to their viscosity; viscosity is the resistance of a liquid to flow.' }
        ]
      },
      {
        h: { ar: 'الحجم والانضغاطية', en: 'Volume and compressibility' },
        p: [
          { ar: 'عند وضع كميات متساوية من الهواء والماء والرمل الناعم في ثلاث حقن متماثلة، وسدّ فوهتها، ثم الضغط على المكبس تدريجيًا: يقل حجم الهواء بدرجة كبيرة، ويقل حجم الماء بدرجة صغيرة جدًا، ولا يتغير حجم الرمل تقريبًا.', en: 'When equal amounts of air, water and fine sand are put into three identical syringes with sealed nozzles and the pistons are pressed gradually, the volume of air decreases greatly, the volume of water decreases only very slightly, and the volume of sand hardly changes.' },
          { ar: 'والانضغاطية تعني إمكانية تغير حجم المادة بزيادة الضغط الواقع عليها، وهي خاصية واضحة في الغازات لأن المسافات بين جسيماتها كبيرة.', en: 'Compressibility means the possibility of changing the volume of matter by increasing the pressure exerted on it. It is clear in gases because the spaces between their particles are large.' }
        ],
        note: [{ ar: 'استنتاج', en: 'Conclusion' }, { ar: 'سلوك المادة يختلف باختلاف حالتها الفيزيائية: الصلب شكل ثابت وحجم ثابت، والسائل يأخذ شكل الإناء وحجمه ثابت، والغاز يأخذ شكل الإناء وحجم الإناء.', en: 'The behaviour of matter differs with its physical state: a solid has a fixed shape and volume, a liquid takes the shape of its container with a fixed volume, and a gas takes both the shape and the volume of its container.' }]
      },
      {
        h: { ar: 'الانتشار', en: 'Diffusion' },
        p: [
          { ar: 'عند إضافة بلورات قليلة من برمنجنات البوتاسيوم إلى الماء في دورق زجاجي، تنتشر المادة البنفسجية اللون في الماء تدريجيًا حتى يتلون الماء كله.', en: 'When a few crystals of potassium permanganate are added to water in a glass flask, the purple substance spreads gradually through the water until the whole water is coloured.' },
          { ar: 'والانتشار هو انتقال جسيمات المادة من منطقة التركيز العالي إلى منطقة التركيز المنخفض، ويحدث بسرعة كبيرة في الغازات، وبسرعة متوسطة في السوائل، وبسرعة بطيئة جدًا في المواد الصلبة.', en: 'Diffusion is the movement of the particles of matter from a region of high concentration to a region of low concentration. It occurs very rapidly in gases, with an average speed in liquids, and very slowly in solids.' },
          { ar: 'وتعتمد سرعة الانتشار على درجة حرارة الوسط، كما أن سرعة الجزيئات الأقل كتلة أكبر من سرعة الجزيئات الأكبر كتلة.', en: 'The speed of diffusion depends on the temperature of the medium, and molecules of smaller mass move faster than molecules of greater mass.' }
        ]
      },
      {
        h: { ar: 'نموذج الجسيمات للمادة', en: 'The particle model of matter' },
        p: [
          { ar: 'نتخيل أنفسنا في رحلة داخل المادة نتجول بين وحدات صغيرة جدًا تُسمى الجسيمات، ونتخيل الجسيمات ككرات صغيرة جدًا تُشكّل كل شيء مثل الماء والهواء وقطع المعادن.', en: 'Imagine a journey inside matter, wandering among tiny units called particles. Imagine particles as tiny spheres that make up everything, such as water, air and blocks of metals.' },
          { ar: 'ويمكننا تفسير الكثير من الخواص الفيزيائية للمادة في ضوء سلوك جسيماتها.', en: 'Many of the physical properties of matter can be explained in terms of the behaviour of its particles.' }
        ],
        note: [{ ar: 'معرفة متراكمة', en: 'Cumulative knowledge' }, { ar: 'الجسيمات قد تكون جزيئات أحادية الذرة أو عديدة الذرات، والجزيء عديد الذرات يتكون من ارتباط ذرتين أو أكثر بروابط كيميائية.', en: 'Particles may be monatomic or polyatomic molecules, and a polyatomic molecule is formed by the bonding of two or more atoms together by chemical bonds.' }]
      },
      {
        h: { ar: 'نظرية الجسيمات للمادة وافتراضاتها', en: 'The particle theory of matter and its assumptions' },
        p: [
          { ar: 'يحاول العلماء دائمًا تفسير الظواهر الطبيعية المختلفة بوضع افتراضات لفهم كيفية عمل الأشياء، وعندما تنجح هذه الافتراضات في تفسير ظواهر كثيرة تتحول إلى نظرية علمية.', en: 'Scientists always try to explain natural phenomena by making assumptions, and when these assumptions succeed in explaining many phenomena they become a scientific theory.' },
          { ar: 'ومن النظريات التي نجحت في تفسير الكثير من سلوك المادة وخواصها نظرية الجسيمات للمادة.', en: 'One theory that succeeded in explaining much of the behaviour and properties of matter is the particle theory of matter.' }
        ],
        ul: [
          { ar: 'كل المادة تتكون من جسيمات صغيرة جدًا لا يمكن رؤيتها بالعين المجردة.', en: 'All matter is made up of particles so tiny that they cannot be seen with the naked eye.' },
          { ar: 'جسيمات المادة الواحدة متشابهة، وأنواعها تختلف من مادة إلى أخرى.', en: 'Particles of the same substance are identical, and their types differ from one substance to another.' },
          { ar: 'توجد قوى تجاذب بين جسيمات المادة، وتختزن الجسيمات طاقة وضع بسبب قوى التجاذب هذه.', en: 'There are forces of attraction between the particles of a substance, and the particles store potential energy because of these forces.' },
          { ar: 'توجد مسافات بين جسيمات المادة تختلف باختلاف حالتها الفيزيائية.', en: 'There are interparticle spaces between the particles of a substance that vary with its physical state.' },
          { ar: 'لجسيمات المادة طاقة حركة، فهي في حالة حركة مستمرة في خطوط مستقيمة، وتختلف طريقة حركتها وسرعتها باختلاف حالة المادة.', en: 'The particles of a substance have kinetic energy and are in continuous motion in straight lines, and their way of moving and their speed differ with the state of matter.' }
        ]
      },
      {
        h: { ar: 'تفسير خواص حالات المادة بنظرية الجسيمات', en: 'Explaining the properties of the states of matter' },
        p: [
          { ar: 'في الحالة الصلبة تكون قوى التجاذب بين الجسيمات قوية جدًا، فتترابط الجسيمات بشدة وتكون المسافات بينها صغيرة جدًا، ولا تستطيع الجسيمات الحركة من موضعها بل تهتز في موضعها الثابت دون أن تنتقل إلى موضع آخر، ولذلك يكون للمادة الصلبة شكل ثابت وحجم ثابت.', en: 'In the solid state the forces of attraction between particles are very strong, so the particles are tightly bound and the spaces between them are very small. The particles cannot move from their position but vibrate in place, so a solid has a fixed shape and volume.' },
          { ar: 'وفي السوائل تكون قوى التجاذب بين الجسيمات ضعيفة نسبيًا، وهذا يسمح لها بالحركة بحرية أكبر مع بقائها متجاورة، والمسافات بين الجسيمات أكبر نسبيًا، وهذا يفسر قدرة السائل على الانسياب وأخذ شكل الإناء.', en: 'In liquids the forces of attraction are relatively weak, which lets the particles move more freely while staying together, and the interparticle spaces are relatively larger; this explains the ability of a liquid to flow and take the shape of its container.' },
          { ar: 'أما في الغازات فقوى التجاذب بين الجسيمات ضعيفة جدًا، فتتحرك جسيمات الغاز حركة عشوائية بحرية تامة، وهذا يفسر قدرة الغاز على الانتشار وأخذ شكل الإناء وحجمه، كما أن المسافات الكبيرة بين جسيمات الغاز تجعل الغاز قابلًا للانضغاط بتقليل حجمه بزيادة الضغط عليه دون أن يتغير حجم الجسيمات نفسها.', en: 'In gases the forces of attraction are very weak, so gas particles move randomly and completely freely. This explains why a gas diffuses and takes the shape and volume of its container, and the large spaces between gas particles make a gas compressible: its volume can be reduced by increasing the pressure without changing the size of the particles themselves.' }
        ],
        tbl: {
          head: [{ ar: 'الحالة', en: 'State' }, { ar: 'قوى التجاذب', en: 'Forces of attraction' }, { ar: 'المسافات بين الجسيمات', en: 'Interparticle spaces' }, { ar: 'حركة الجسيمات', en: 'Motion of particles' }],
          rows: [
            [{ ar: 'صلبة', en: 'Solid' }, { ar: 'قوية جدًا', en: 'Very strong' }, { ar: 'صغيرة جدًا', en: 'Very small' }, { ar: 'اهتزاز في موضع ثابت', en: 'Vibration in place' }],
            [{ ar: 'سائلة', en: 'Liquid' }, { ar: 'ضعيفة نسبيًا', en: 'Relatively weak' }, { ar: 'أكبر نسبيًا', en: 'Relatively larger' }, { ar: 'حركة بحرية محدودة', en: 'Limited free motion' }],
            [{ ar: 'غازية', en: 'Gas' }, { ar: 'ضعيفة جدًا', en: 'Very weak' }, { ar: 'كبيرة', en: 'Large' }, { ar: 'حركة عشوائية حرة', en: 'Random free motion' }]
          ]
        },
        gr: [
          [{ ar: 'جزيئات الماء السائل تستطيع الحركة مع بقائها متجاورة.', en: 'Water molecules in a liquid can move while staying together.' }, { ar: 'لأن قوى التجاذب بينها ضعيفة نسبيًا، وهي كافية لإبقائها معًا.', en: 'Because the forces of attraction between them are relatively weak but still enough to hold them together.' }],
          [{ ar: 'الغاز قابل للانضغاط.', en: 'A gas is compressible.' }, { ar: 'لأن المسافات بين جسيمات الغاز كبيرة، فيمكن تقليل حجم الغاز بزيادة الضغط عليه.', en: 'Because the interparticle spaces in a gas are large, so its volume can be reduced by increasing the pressure on it.' }]
        ]
      },
      {
        h: { ar: 'الحركة البراونية', en: 'Brownian motion' },
        p: [
          { ar: 'عند وجود جسيمات كبيرة نسبيًا في المائعات، مثل الغبار في الهواء أو حبوب اللقاح في الماء، تحدث تصادمات بين جزيئات المائع وهذه الجسيمات، فتتحرك هذه الجسيمات حركة عشوائية في جميع الاتجاهات، وتُعرف هذه الظاهرة بالحركة البراونية نسبة إلى العالم براون الذي اكتشفها.', en: 'When relatively large particles are present in fluids, such as dust in air or pollen grains in water, collisions occur between the molecules of the fluid and these particles, making them move randomly in all directions. This is known as Brownian motion, after the scientist Brown who discovered it.' }
        ]
      },
      {
        h: { ar: 'حالة البلازما', en: 'The plasma state' },
        p: [
          { ar: 'عند تأين الغازات تتحول إلى أيونات موجبة الشحنة وإلكترونات حرة سالبة الشحنة، وتُعرف هذه الحالة بحالة البلازما، وهي الحالة الرابعة للمادة، وتتميز بتوصيلها العالي للكهرباء.', en: 'When gases are ionized they are converted into positively charged ions and negatively charged free electrons. This state is known as plasma, the fourth state of matter, characterized by high electrical conductivity.' },
          { ar: 'ومعظم المادة في الفضاء الخارجي توجد في حالة البلازما، فالمادة في الشمس والنجوم والسدم الكونية في حالة بلازما، وتوجد البلازما أيضًا في البرق والشفق القطبي.', en: 'Most matter in outer space exists in the plasma state: the matter in the Sun, the stars and cosmic nebulae is plasma, and plasma also exists in lightning and the aurora.' }
        ],
        note: [{ ar: 'تطبيق تكنولوجي', en: 'Technological application' }, { ar: 'تُستخدم حالة البلازما في مكيفات الهواء لتحسين جودة الهواء في الأماكن المغلقة، حيث تمرر الغازات في مجال كهربائي عالٍ لتحويل ذراتها إلى أيونات موجبة وإلكترونات سالبة، فتعمل الأيونات على تكسير الملوثات والجراثيم والفيروسات فيصبح الهواء أنقى.', en: 'The plasma state is used in air conditioners to improve air quality in enclosed spaces: gases pass through a high electric field that converts their atoms into positive ions and free electrons, and the charged ions break down harmful pollutants, germs and viruses, making the air purer.' }]
      }
    ],
    vocab: [['matter', 'المادة'], ['solid', 'صلب'], ['liquid', 'سائل'], ['gas', 'غاز'], ['fluid', 'مائع'], ['viscosity', 'اللزوجة'], ['compressibility', 'الانضغاطية'], ['diffusion', 'الانتشار'], ['particle', 'جسيم'], ['interparticle spaces', 'المسافات بين الجسيمات'], ['Brownian motion', 'الحركة البراونية'], ['plasma', 'البلازما'], ['kinetic energy', 'طاقة الحركة'], ['potential energy', 'طاقة الوضع']],
    q: [
      { q: { ar: 'المادة هي ..............', en: 'Matter is ..........' }, o: [{ ar: 'كل ما له كتلة ويشغل حيزًا', en: 'everything that has mass and occupies space' }, { ar: 'كل ما يمكن رؤيته بالعين', en: 'everything that can be seen' }, { ar: 'كل ما له لون ووزن', en: 'everything that has colour and weight' }], r: 0, line: { ar: 'المادة هي كل ما له كتلة ويشغل حيزًا من الفراغ.', en: 'Matter is anything that has mass and occupies space.' } },
      { q: { ar: 'تُصنَّف المادة حسب حالتها الفيزيائية إلى ..............', en: 'Matter is classified by its physical state into ..........' }, o: [{ ar: 'ثلاث حالات شائعة', en: 'three common states' }, { ar: 'حالتين فقط', en: 'two states only' }, { ar: 'أربع حالات شائعة', en: 'four common states' }], r: 0, line: { ar: 'الحالات الشائعة ثلاث: الصلبة والسائلة والغازية.', en: 'The three common states are solid, liquid and gas.' } },
      { q: { ar: 'كتلة المادة عند نقلها من مكان إلى آخر ..............', en: 'The mass of a substance moved from one place to another ..........' }, o: [{ ar: 'لا تتغير', en: 'does not change' }, { ar: 'تقل', en: 'decreases' }, { ar: 'تزيد', en: 'increases' }], r: 0, line: { ar: 'كتلة المادة مقدار ثابت لا يتغير من مكان إلى آخر.', en: 'The mass of a substance is constant and does not change from one place to another.' } },
      { q: { ar: 'أي المواد التالية له شكل ثابت وحجم ثابت؟', en: 'Which of the following has a fixed shape and a fixed volume?' }, o: [{ ar: 'الخشب', en: 'Wood' }, { ar: 'الزيت', en: 'Oil' }, { ar: 'الهواء', en: 'Air' }], r: 0, line: { ar: 'المواد الصلبة مثل الخشب لها شكل ثابت وحجم ثابت.', en: 'Solids such as wood have a fixed shape and volume.' } },
      { q: { ar: 'السائل عند سكبه من إناء إلى آخر ..............', en: 'When a liquid is poured from one container to another ..........' }, o: [{ ar: 'يأخذ شكل الإناء الجديد ويبقى حجمه كما هو', en: 'it takes the shape of the new container and its volume stays the same' }, { ar: 'يأخذ شكل الإناء الجديد ويتغير حجمه', en: 'it takes the shape of the new container and its volume changes' }, { ar: 'يحتفظ بشكله القديم', en: 'it keeps its old shape' }], r: 0, line: { ar: 'السائل يأخذ شكل الإناء الذي يحتويه ولكن حجمه يبقى كما هو.', en: 'A liquid takes the shape of its container but its volume stays the same.' } },
      { q: { ar: 'السوائل والغازات تُصنَّف في مجموعة واحدة تُسمى ..............', en: 'Liquids and gases are classified in one group called ..........' }, o: [{ ar: 'المائعات', en: 'fluids' }, { ar: 'المواد الصلبة', en: 'solids' }, { ar: 'البلازما', en: 'plasma' }], r: 0, line: { ar: 'السوائل والغازات تشترك في الانسيابية فتُسمى مائعات.', en: 'Liquids and gases share fluidity, so they are called fluids.' } },
      { q: { ar: 'لزوجة السائل تعني ..............', en: 'The viscosity of a liquid means ..........' }, o: [{ ar: 'مقاومة السائل للانسياب', en: 'the resistance of the liquid to flow' }, { ar: 'قدرة السائل على الانضغاط', en: 'the ability of the liquid to be compressed' }, { ar: 'سرعة انتشار السائل', en: 'the speed of diffusion of the liquid' }], r: 0, line: { ar: 'اللزوجة هي مقاومة السائل للانسياب، ويختلف انسياب السوائل باختلافها.', en: 'Viscosity is the resistance of a liquid to flow, and the flow of liquids varies with it.' } },
      { q: { ar: 'عند الضغط على مكبس حقنة بها هواء فإن حجم الهواء ..............', en: 'When the piston of a syringe containing air is pressed, the volume of air ..........' }, o: [{ ar: 'يقل بدرجة كبيرة', en: 'decreases greatly' }, { ar: 'لا يتغير', en: 'does not change' }, { ar: 'يزيد بدرجة كبيرة', en: 'increases greatly' }], r: 0, line: { ar: 'الغازات عالية الانضغاطية لأن المسافات بين جسيماتها كبيرة.', en: 'Gases are highly compressible because the spaces between their particles are large.' } },
      { q: { ar: 'عند الضغط على مكبس حقنة بها ماء فإن حجم الماء ..............', en: 'When the piston of a syringe containing water is pressed, the volume of water ..........' }, o: [{ ar: 'يقل بدرجة صغيرة جدًا', en: 'decreases only very slightly' }, { ar: 'يقل بدرجة كبيرة', en: 'decreases greatly' }, { ar: 'يزيد', en: 'increases' }], r: 0, line: { ar: 'السوائل قليلة الانضغاطية لأن المسافات بين جسيماتها صغيرة نسبيًا.', en: 'Liquids are only slightly compressible because the spaces between their particles are relatively small.' } },
      { q: { ar: 'الانضغاطية تعني ..............', en: 'Compressibility means ..........' }, o: [{ ar: 'إمكانية تغير حجم المادة بزيادة الضغط الواقع عليها', en: 'the possibility of changing the volume of matter by increasing the pressure on it' }, { ar: 'إمكانية تغير شكل المادة بالحرارة', en: 'the possibility of changing the shape of matter by heat' }, { ar: 'انتقال جسيمات المادة من مكان لآخر', en: 'the movement of the particles of matter from place to place' }], r: 0, line: { ar: 'الانضغاطية هي إمكانية تغير الحجم بزيادة الضغط الواقع على المادة.', en: 'Compressibility is the possibility of changing volume by increasing the pressure exerted on matter.' } },
      { q: { ar: 'الانتشار هو انتقال جسيمات المادة من ..............', en: 'Diffusion is the movement of the particles of matter from ..........' }, o: [{ ar: 'منطقة التركيز العالي إلى منطقة التركيز المنخفض', en: 'a region of high concentration to a region of low concentration' }, { ar: 'منطقة التركيز المنخفض إلى منطقة التركيز العالي', en: 'a region of low concentration to a region of high concentration' }, { ar: 'المنطقة الأبرد إلى المنطقة الأسخن', en: 'a colder region to a hotter region' }], r: 0, line: { ar: 'الانتشار انتقال الجسيمات من التركيز العالي إلى التركيز المنخفض.', en: 'Diffusion is the movement of particles from high concentration to low concentration.' } },
      { q: { ar: 'الانتشار يحدث بسرعة كبيرة في ..............', en: 'Diffusion occurs very rapidly in ..........' }, o: [{ ar: 'الغازات', en: 'gases' }, { ar: 'السوائل', en: 'liquids' }, { ar: 'المواد الصلبة', en: 'solids' }], r: 0, line: { ar: 'الانتشار سريع جدًا في الغازات، ومتوسط في السوائل، وبطيء جدًا في المواد الصلبة.', en: 'Diffusion is very fast in gases, average in liquids and very slow in solids.' } },
      { q: { ar: 'سرعة الانتشار تعتمد على ..............', en: 'The speed of diffusion depends on ..........' }, o: [{ ar: 'درجة حرارة الوسط', en: 'the temperature of the medium' }, { ar: 'لون المادة فقط', en: 'the colour of the substance only' }, { ar: 'شكل الإناء فقط', en: 'the shape of the container only' }], r: 0, line: { ar: 'سرعة الانتشار تعتمد على درجة حرارة الوسط، وسرعة الجزيئات الأقل كتلة أكبر.', en: 'The speed of diffusion depends on the temperature of the medium, and lighter molecules move faster.' } },
      { q: { ar: 'عند إضافة بلورات برمنجنات البوتاسيوم إلى الماء يتلون الماء كله تدريجيًا بسبب ..............', en: 'When potassium permanganate crystals are added to water, the whole water becomes coloured gradually because of ..........' }, o: [{ ar: 'الانتشار', en: 'diffusion' }, { ar: 'الانضغاطية', en: 'compressibility' }, { ar: 'اللزوجة', en: 'viscosity' }], r: 0, line: { ar: 'جسيمات برمنجنات البوتاسيوم تنتشر في الماء من التركيز العالي إلى المنخفض.', en: 'The potassium permanganate particles diffuse through the water from high to low concentration.' } },
      { q: { ar: 'عدد افتراضات نظرية الجسيمات للمادة ..............', en: 'The number of assumptions of the particle theory of matter is ..........' }, o: [{ ar: 'خمسة افتراضات', en: 'five assumptions' }, { ar: 'ثلاثة افتراضات', en: 'three assumptions' }, { ar: 'أربعة افتراضات', en: 'four assumptions' }], r: 0, line: { ar: 'تنص النظرية على خمسة افتراضات عن الجسيمات والمسافات بينها وقوى التجاذب وحركتها.', en: 'The theory states five assumptions about particles, the spaces between them, the forces of attraction and their motion.' } },
      { q: { ar: 'في الحالة الصلبة تكون الجسيمات ..............', en: 'In the solid state the particles ..........' }, o: [{ ar: 'تهتز في موضعها الثابت دون أن تنتقل', en: 'vibrate in their fixed position without moving away' }, { ar: 'تتحرك حركة عشوائية حرة', en: 'move randomly and freely' }, { ar: 'لا تتحرك ولا تهتز', en: 'neither move nor vibrate' }], r: 0, line: { ar: 'جسيمات الصلب لا تستطيع الانتقال من موضعها لكنها تهتز في مكانها.', en: 'The particles of a solid cannot leave their position but vibrate in place.' } },
      { q: { ar: 'المسافات بين جسيمات الغاز تكون ..............', en: 'The spaces between gas particles are ..........' }, o: [{ ar: 'كبيرة', en: 'large' }, { ar: 'صغيرة جدًا', en: 'very small' }, { ar: 'معدومة', en: 'zero' }], r: 0, line: { ar: 'المسافات الكبيرة بين جسيمات الغاز تفسر انضغاطيته وانتشاره.', en: 'The large spaces between gas particles explain its compressibility and diffusion.' } },
      { q: { ar: 'الحركة العشوائية لجسيمات الغبار في الهواء أو حبوب اللقاح في الماء تُسمى ..............', en: 'The random motion of dust particles in air or pollen grains in water is called ..........' }, o: [{ ar: 'الحركة البراونية', en: 'Brownian motion' }, { ar: 'الانتشار', en: 'diffusion' }, { ar: 'الانسيابية', en: 'fluidity' }], r: 0, line: { ar: 'تصادم جزيئات المائع مع الجسيمات الكبيرة يجعلها تتحرك عشوائيًا، وهذه هي الحركة البراونية.', en: 'Collisions of the fluid molecules with large particles make them move randomly; this is Brownian motion.' } },
      { q: { ar: 'حالة البلازما تنتج من ..............', en: 'The plasma state results from ..........' }, o: [{ ar: 'تأين الغازات', en: 'the ionization of gases' }, { ar: 'تجمد السوائل', en: 'the freezing of liquids' }, { ar: 'انصهار المواد الصلبة', en: 'the melting of solids' }], r: 0, line: { ar: 'عند تأين الغازات تتحول إلى أيونات موجبة وإلكترونات حرة سالبة، وهذه هي البلازما.', en: 'When gases are ionized they become positive ions and free negative electrons; this is plasma.' } },
      { q: { ar: 'البلازما تتميز بـ ..............', en: 'Plasma is characterized by ..........' }, o: [{ ar: 'توصيلها العالي للكهرباء', en: 'high electrical conductivity' }, { ar: 'انضغاطيتها العالية', en: 'high compressibility' }, { ar: 'لزوجتها العالية', en: 'high viscosity' }], r: 0, line: { ar: 'البلازما هي الحالة الرابعة للمادة وتتميز بتوصيلها العالي للكهرباء.', en: 'Plasma is the fourth state of matter and is characterized by high electrical conductivity.' } },
      { q: { ar: 'المادة في الشمس والنجوم والسدم الكونية توجد في حالة ..............', en: 'Matter in the Sun, the stars and cosmic nebulae exists in the .......... state' }, o: [{ ar: 'البلازما', en: 'plasma' }, { ar: 'الصلبة', en: 'solid' }, { ar: 'السائلة', en: 'liquid' }], r: 0, line: { ar: 'معظم مادة الفضاء الخارجي في حالة بلازما، وكذلك البرق والشفق القطبي.', en: 'Most matter in outer space is plasma, and so are lightning and the aurora.' } },
      { q: { ar: 'تُستخدم حالة البلازما في مكيفات الهواء من أجل ..............', en: 'The plasma state is used in air conditioners in order to ..........' }, o: [{ ar: 'تحسين جودة الهواء وتكسير الملوثات والجراثيم', en: 'improve air quality by breaking down pollutants and germs' }, { ar: 'تبريد الهواء بسرعة أكبر', en: 'cool the air faster' }, { ar: 'زيادة رطوبة الهواء', en: 'increase the humidity of the air' }], r: 0, line: { ar: 'الأيونات الناتجة عن البلازما تكسر الملوثات والجراثيم والفيروسات فيصبح الهواء أنقى.', en: 'The ions produced by plasma break down pollutants, germs and viruses, making the air purer.' } }
    ]
  });

  U.l.push({
    id: 'p2-1-2',
    t: { ar: 'تغيرات حالات المادة', en: 'Changes in the States of Matter' },
    sim: 'heatcurve',
    simAt: 1,
    sec: [
      {
        h: { ar: 'تغير الحالة الفيزيائية للمادة', en: 'The change in the physical state of matter' },
        p: [
          { ar: 'نلاحظ في حياتنا اليومية تحولات كثيرة للمادة من حالة إلى أخرى عندما تكتسب أو تفقد كمية من الطاقة الحرارية.', en: 'In our daily life we observe many conversions of matter from one state to another when it gains or loses a quantity of thermal energy.' },
          { ar: 'وعند وضع قطع الثلج ومقياس الحرارة في كأس زجاجي وتسخينه بلطف مع التقليب على فترات متساوية وتسجيل قراءة مقياس الحرارة، نرسم العلاقة بين درجة الحرارة والزمن فنحصل على منحنى تسخين الماء.', en: 'When pieces of ice and a thermometer are put in a glass beaker and heated gently with stirring at equal intervals while the reading is recorded, the relation between temperature and time is drawn and gives the heating curve of water.' }
        ]
      },
      {
        h: { ar: 'منحنى تسخين الماء', en: 'The heating curve of water' },
        ul: [
          { ar: 'عند اكتساب الثلج كمية من الطاقة الحرارية ترتفع درجة حرارته تدريجيًا حتى تصل إلى درجة الانصهار، وهي 0°س عند الضغط الجوي العادي.', en: 'When ice gains thermal energy its temperature rises gradually until it reaches the melting point, which is 0 °C at normal atmospheric pressure.' },
          { ar: 'عند درجة الانصهار يبدأ الثلج في التحول إلى ماء، وتبقى درجة الحرارة ثابتة حتى يتم الانصهار الكامل.', en: 'At the melting point the ice starts to turn into water, and the temperature stays constant until melting is complete.' },
          { ar: 'باستمرار اكتساب الماء مزيدًا من الطاقة الحرارية ترتفع درجة حرارته تدريجيًا حتى تصل إلى درجة الغليان، وهي 100°س عند الضغط الجوي العادي، وتبقى درجة حرارة الماء والبخار ثابتة حتى يتم التبخر الكامل.', en: 'As water keeps gaining thermal energy its temperature rises gradually until it reaches the boiling point, 100 °C at normal atmospheric pressure, and the temperature of the water and its vapour stays constant until evaporation is complete.' }
        ],
        note: [{ ar: 'تفسير', en: 'Explanation' }, { ar: 'عندما تكتسب المادة طاقة حرارية تزداد طاقة حركة جسيماتها فترتفع درجة حرارتها، وعندما تفقد طاقة حرارية تقل طاقة حركة جسيماتها فتنخفض درجة حرارتها. وأثناء الانصهار والغليان تبقى درجة الحرارة ثابتة، لأن الطاقة الحرارية المكتسبة تعمل على إضعاف قوى التجاذب بين الجسيمات فتتحول المادة من حالة إلى أخرى.', en: 'When a substance gains thermal energy the kinetic energy of its particles increases and its temperature rises, and when it loses thermal energy the kinetic energy of its particles decreases and its temperature falls. During melting and boiling the temperature stays constant because the gained thermal energy weakens the attractive forces between the particles so the substance converts from one state to another.' }]
      },
      {
        h: { ar: 'العوامل المؤثرة في درجتي الانصهار والغليان', en: 'Factors affecting the melting and boiling points' },
        p: [
          { ar: 'لكل مادة نقية درجة انصهار ودرجة غليان ثابتتان عند الضغط الجوي العادي، وهما تتأثران بعاملين: الضغط الجوي، ودرجة نقاء المادة.', en: 'Every pure substance has fixed melting and boiling points at normal atmospheric pressure, and they are affected by two factors: atmospheric pressure and the degree of purity of the substance.' },
          { ar: 'الضغط الجوي: عندما يزيد الضغط الجوي على الماء النقي عن الضغط العادي تصبح درجة غليانه أعلى من 100°س ودرجة تجمده أقل من 0°س.', en: 'Atmospheric pressure: when the pressure on pure water rises above normal, its boiling point becomes higher than 100 °C and its freezing point lower than 0 °C.' },
          { ar: 'وعندما يقل الضغط الجوي كما في قمم الجبال تصبح درجة غليان الماء أقل من 100°س، حيث تقل درجة الحرارة بمقدار 1°س لكل 300 متر من الارتفاع.', en: 'When the pressure falls, as on mountain peaks, the boiling point becomes lower than 100 °C, decreasing by 1 °C for every 300 m of altitude.' },
          { ar: 'درجة النقاء: الشوائب تؤثر في قوى التجاذب بين جسيمات المادة النقية فيتغير مقدار الطاقة اللازمة لتغير حالتها، وبالتالي تتغير درجتا انصهارها وغليانها، ويعتمد مقدار الزيادة في درجة الغليان والنقص في درجة التجمد على تركيز المحلول. ويُتحقق من نقاء مادة بمقارنة درجة انصهارها أو غليانها بقيمها الثابتة في الحالة النقية.', en: 'Purity: impurities affect the attractive forces between the particles of a pure substance, so the energy needed to change its state changes and both its melting and boiling points change. The size of the rise in boiling point and the fall in freezing point depends on the concentration of the solution. The purity of a substance is checked by comparing its melting or boiling point with the fixed values for its pure state.' }
        ],
        tbl: {
          head: [{ ar: 'الارتفاع عن سطح البحر', en: 'Elevation above sea level' }, { ar: 'الضغط الجوي', en: 'Atmospheric pressure' }, { ar: 'درجة غليان الماء النقي', en: 'Boiling point of pure water' }],
          rows: [['0 m', '1 atm', '100°C'], ['1800 m', '0.8 atm', '94°C'], ['3000 m', '0.69 atm', '90°C'], ['4800 m', '0.56 atm', '84°C']]
        },
        note: [{ ar: 'تطبيق تكنولوجي', en: 'Technological application' }, { ar: 'قدر الضغط (حلة الضغط) يعمل على احتباس بخار الماء داخله أثناء الطهي فيزيد الضغط داخله، ولذلك يغلي الماء عند درجة غليان أعلى من القدر العادي، فيقل زمن الطهي ويوفر الوقود.', en: 'The pressure cooker traps steam inside during cooking, which raises the pressure inside, so water boils at a higher temperature than in a normal pot; cooking time is shorter and fuel is saved.' }]
      },
      {
        h: { ar: 'تحولات المادة عمليات عكوسة', en: 'Conversions of matter are reversible processes' },
        p: [
          { ar: 'تحول المادة من حالة إلى أخرى عملية عكوسة، فالانصهار والتجمد عمليتان عكوسان، وكذلك التبخر والتكاثف.', en: 'The conversion of matter from one state to another is a reversible process: melting and freezing are reversible, and so are evaporation and condensation.' },
          { ar: 'وتحول المادة من حالة إلى أخرى تغير فيزيائي لا يصحبه تغير في تركيب جزيئاتها ولا تكوّن مواد جديدة، فجزيئات الماء لا تتحلل إلى هيدروجين وأكسجين عند تغير حالتها الفيزيائية.', en: 'The conversion of a substance from one state to another is a physical change that is not accompanied by a change in the composition of its molecules or the formation of new substances: water molecules do not break down into hydrogen and oxygen when their state changes.' },
          { ar: 'أما التغيرات الكيميائية فيحدث فيها تغير في تركيب المادة وتتكون مواد جديدة.', en: 'In chemical changes the composition of the substance changes and new substances are formed.' },
          { ar: 'ويتكاثف بخار الماء عندما يفقد الحرارة بملامسة سطح بارد فيتحول إلى قطرات ماء كما في الندى على أوراق النباتات، ويتجمد الماء في فريزر الثلاجة عندما يفقد الطاقة الحرارية.', en: 'Water vapour condenses when it loses heat by touching a cold surface and turns into droplets, as in dew on plant leaves, and water freezes in the freezer when it loses thermal energy.' }
        ]
      },
      {
        h: { ar: 'التسامي والترسيب', en: 'Sublimation and deposition' },
        p: [
          { ar: 'تغير المادة من الحالة الصلبة إلى الحالة الغازية مباشرة دون المرور بالحالة السائلة يُعرف بالتسامي، مثل تسامي الثلج الجاف (ثاني أكسيد الكربون في حالته الصلبة) وتسامي عنصر اليود.', en: 'The change of matter from the solid state directly to the gaseous state without passing through the liquid state is known as sublimation, as in the sublimation of dry ice (solid carbon dioxide) and of iodine.' },
          { ar: 'وتغير المادة من الحالة الغازية إلى الحالة الصلبة مباشرة دون المرور بالحالة السائلة يُعرف بالترسيب، مثل تكون الصقيع.', en: 'The change of a substance from the gaseous state directly to the solid state without passing through the liquid state is known as deposition, as in the formation of frost.' }
        ]
      },
      {
        h: { ar: 'الغليان والتبخر', en: 'Boiling and evaporation' },
        p: [
          { ar: 'في عملية الغليان يتحول السائل إلى بخار عند درجة حرارة معينة تُسمى درجة الغليان، وعندها تنكسر الروابط بين جزيئات السائل وتتكون فقاعات هوائية داخل السائل.', en: 'In boiling the liquid turns into vapour at a certain temperature called the boiling point, at which the bonds between the molecules of the liquid break down and bubbles form inside the liquid.' },
          { ar: 'أما التبخر فيحدث عند درجات حرارة أقل من درجة الغليان، حيث تتبخر جزيئات سطح السائل دون تكوين فقاعات هوائية، لأنها تكتسب طاقة حرارية من الوسط المحيط تمكنها من التغلب على قوى التجاذب مع بقية جزيئات الماء والهروب إلى الهواء والتحول إلى الحالة الغازية، كما في جفاف الملابس المبللة.', en: 'Evaporation occurs at temperatures below the boiling point: molecules at the surface of the liquid escape into the air without forming bubbles, because they gain thermal energy from the surrounding medium that lets them overcome the attractive forces of the other molecules, as when wet clothes dry.' }
        ]
      },
      {
        h: { ar: 'العوامل المؤثرة في معدل تبخر السوائل', en: 'Factors affecting the rate of evaporation of liquids' },
        ul: [
          { ar: 'زيادة درجة الحرارة تزيد معدل التبخر.', en: 'Increasing the temperature increases the rate of evaporation.' },
          { ar: 'زيادة مساحة سطح السائل تزيد معدل التبخر.', en: 'Increasing the surface area of the liquid increases the rate of evaporation.' },
          { ar: 'زيادة الرطوبة تقلل معدل التبخر.', en: 'Increasing the humidity reduces the rate of evaporation.' },
          { ar: 'تيارات الهواء (الرياح) تزيد معدل التبخر.', en: 'Air currents increase the rate of evaporation.' }
        ],
        note: [{ ar: 'معرفة متراكمة', en: 'Cumulative knowledge' }, { ar: 'المتغير المضبوط هو العامل الذي يبقى ثابتًا أثناء التجربة، والمتغير المستقل هو العامل الذي يتغير أثناء التجربة، والمتغير التابع هو العامل الذي يتغير تبعًا للمتغير المستقل.', en: 'The controlled variable is the factor kept constant during an experiment, the independent variable is the factor changed, and the dependent variable is the factor that changes as a result.' }]
      }
    ],
    vocab: [['melting', 'الانصهار'], ['freezing', 'التجمد'], ['evaporation', 'التبخر'], ['boiling', 'الغليان'], ['condensation', 'التكاثف'], ['sublimation', 'التسامي'], ['deposition', 'الترسيب'], ['melting point', 'درجة الانصهار'], ['boiling point', 'درجة الغليان'], ['heating curve', 'منحنى التسخين'], ['purity', 'النقاء'], ['atmospheric pressure', 'الضغط الجوي']],
    q: [
      { q: { ar: 'تتحول المادة من حالة إلى أخرى عندما ..............', en: 'Matter changes from one state to another when ..........' }, o: [{ ar: 'تكتسب أو تفقد كمية من الطاقة الحرارية', en: 'it gains or loses a quantity of thermal energy' }, { ar: 'يتغير لونها', en: 'its colour changes' }, { ar: 'تتغير كتلتها', en: 'its mass changes' }], r: 0, line: { ar: 'تحولات المادة تحدث عند اكتساب أو فقد الطاقة الحرارية.', en: 'Conversions of matter happen when thermal energy is gained or lost.' } },
      { q: { ar: 'درجة انصهار الجليد عند الضغط الجوي العادي تساوي ..............', en: 'The melting point of ice at normal atmospheric pressure is ..........' }, o: [{ ar: '0°س', en: '0 °C' }, { ar: '100°س', en: '100 °C' }, { ar: '20°س', en: '20 °C' }], r: 0, line: { ar: 'درجة انصهار الجليد 0°س عند الضغط الجوي العادي.', en: 'The melting point of ice is 0 °C at normal atmospheric pressure.' } },
      { q: { ar: 'درجة غليان الماء النقي عند الضغط الجوي العادي تساوي ..............', en: 'The boiling point of pure water at normal atmospheric pressure is ..........' }, o: [{ ar: '100°س', en: '100 °C' }, { ar: '0°س', en: '0 °C' }, { ar: '80°س', en: '80 °C' }], r: 0, line: { ar: 'الماء النقي يغلي عند 100°س عند الضغط الجوي العادي.', en: 'Pure water boils at 100 °C at normal atmospheric pressure.' } },
      { q: { ar: 'أثناء انصهار الجليد تبقى درجة الحرارة ..............', en: 'During the melting of ice the temperature ..........' }, o: [{ ar: 'ثابتة حتى يتم الانصهار الكامل', en: 'stays constant until melting is complete' }, { ar: 'ترتفع تدريجيًا', en: 'rises gradually' }, { ar: 'تنخفض تدريجيًا', en: 'falls gradually' }], r: 0, line: { ar: 'عند درجة الانصهار تبقى درجة الحرارة ثابتة حتى ينصهر الجليد كله.', en: 'At the melting point the temperature stays constant until all the ice melts.' } },
      { q: { ar: 'أثناء الغليان تُستخدم الطاقة الحرارية المكتسبة في ..............', en: 'During boiling the gained thermal energy is used to ..........' }, o: [{ ar: 'إضعاف قوى التجاذب بين الجسيمات وتغيير الحالة', en: 'weaken the attractive forces between particles and change the state' }, { ar: 'زيادة درجة حرارة الماء فقط', en: 'raise the temperature of the water only' }, { ar: 'زيادة كتلة الماء', en: 'increase the mass of the water' }], r: 0, line: { ar: 'أثناء الانصهار والغليان تُستهلك الطاقة في إضعاف قوى التجاذب فتثبت درجة الحرارة.', en: 'During melting and boiling the energy weakens the attractive forces, so the temperature stays constant.' } },
      { q: { ar: 'عندما تكتسب المادة طاقة حرارية فإن طاقة حركة جسيماتها ..............', en: 'When a substance gains thermal energy the kinetic energy of its particles ..........' }, o: [{ ar: 'تزداد فترتفع درجة الحرارة', en: 'increases, so the temperature rises' }, { ar: 'تقل فترتفع درجة الحرارة', en: 'decreases, so the temperature rises' }, { ar: 'لا تتغير', en: 'does not change' }], r: 0, line: { ar: 'اكتساب الطاقة الحرارية يزيد طاقة حركة الجسيمات فترتفع درجة الحرارة.', en: 'Gaining thermal energy increases the particles’ kinetic energy and the temperature rises.' } },
      { q: { ar: 'عندما يزيد الضغط الجوي على الماء النقي فإن درجة غليانه ..............', en: 'When the atmospheric pressure on pure water increases, its boiling point ..........' }, o: [{ ar: 'تصبح أعلى من 100°س', en: 'becomes higher than 100 °C' }, { ar: 'تصبح أقل من 100°س', en: 'becomes lower than 100 °C' }, { ar: 'تبقى 100°س', en: 'stays 100 °C' }], r: 0, line: { ar: 'زيادة الضغط ترفع درجة الغليان، وزيادته أيضًا تجعل درجة تجمد الماء أقل من 0°س.', en: 'Higher pressure raises the boiling point, and also makes the freezing point lower than 0 °C.' } },
      { q: { ar: 'على قمم الجبال حيث يقل الضغط الجوي فإن درجة غليان الماء ..............', en: 'On mountain peaks, where atmospheric pressure is lower, the boiling point of water ..........' }, o: [{ ar: 'تقل عن 100°س', en: 'falls below 100 °C' }, { ar: 'تزيد عن 100°س', en: 'rises above 100 °C' }, { ar: 'تبقى كما هي', en: 'stays the same' }], r: 0, line: { ar: 'يقل الضغط الجوي بالارتفاع فتنخفض درجة الغليان بمقدار 1°س لكل 300 متر.', en: 'Pressure falls with altitude, so the boiling point drops by 1 °C for every 300 m.' } },
      { q: { ar: 'مقدار النقص في درجة غليان الماء لكل 300 متر ارتفاع عن سطح البحر يساوي ..............', en: 'The drop in the boiling point of water for every 300 m of altitude is ..........' }, o: [{ ar: '1°س', en: '1 °C' }, { ar: '5°س', en: '5 °C' }, { ar: '10°س', en: '10 °C' }], r: 0, line: { ar: 'تنخفض درجة الحرارة بمقدار 1°س لكل 300 متر من الارتفاع.', en: 'The temperature decreases by 1 °C for every 300 m of altitude.' } },
      { q: { ar: 'قدر الضغط يقلل زمن الطهي لأن ..............', en: 'A pressure cooker reduces cooking time because ..........' }, o: [{ ar: 'الضغط داخله يزيد فتغلي الماء عند درجة أعلى', en: 'the pressure inside rises, so water boils at a higher temperature' }, { ar: 'الضغط داخله يقل فتغلي الماء عند درجة أقل', en: 'the pressure inside falls, so water boils at a lower temperature' }, { ar: 'الماء داخله يتسامى', en: 'the water inside sublimates' }], r: 0, line: { ar: 'احتباس البخار يزيد الضغط فيرتفع درجة غليان الماء فيقل زمن الطهي ويوفر الوقود.', en: 'Trapped steam raises the pressure, the boiling point rises, cooking time falls and fuel is saved.' } },
      { q: { ar: 'الشوائب في المادة تؤثر في ..............', en: 'Impurities in a substance affect ..........' }, o: [{ ar: 'درجتي الانصهار والغليان', en: 'both the melting and boiling points' }, { ar: 'كتلة المادة فقط', en: 'only the mass of the substance' }, { ar: 'لون المادة فقط', en: 'only the colour of the substance' }], r: 0, line: { ar: 'الشوائب تغير قوى التجاذب بين الجسيمات فتتغير درجتا الانصهار والغليان.', en: 'Impurities change the attractive forces between particles, so the melting and boiling points change.' } },
      { q: { ar: 'يُتحقق من نقاء مادة بمقارنة ..............', en: 'The purity of a substance is checked by comparing ..........' }, o: [{ ar: 'درجة انصهارها أو غليانها بقيمها الثابتة في الحالة النقية', en: 'its melting or boiling point with the fixed values of its pure state' }, { ar: 'كتلتها بحجمها', en: 'its mass with its volume' }, { ar: 'لونها بشفافيتها', en: 'its colour with its transparency' }], r: 0, line: { ar: 'المادة النقية لها درجة انصهار ودرجة غليان ثابتتان عند الضغط الجوي العادي.', en: 'A pure substance has fixed melting and boiling points at normal atmospheric pressure.' } },
      { q: { ar: 'تحول المادة من حالة إلى أخرى يعتبر تغيرًا ..............', en: 'The conversion of matter from one state to another is a .......... change' }, o: [{ ar: 'فيزيائيًا لا يغير تركيب الجزيئات', en: 'physical change that does not alter the composition of molecules' }, { ar: 'كيميائيًا تكون فيه مواد جديدة', en: 'chemical change that forms new substances' }, { ar: 'لا يمكن عكسه', en: 'change that cannot be reversed' }], r: 0, line: { ar: 'تغير الحالة الفيزيائية لا يصحبه تغير في تركيب الجزيئات ولا تكوّن مواد جديدة.', en: 'A change of physical state does not change the composition of the molecules or form new substances.' } },
      { q: { ar: 'الانصهار والتجمد عمليتان ..............', en: 'Melting and freezing are .......... processes' }, o: [{ ar: 'عكوسان', en: 'reversible' }, { ar: 'غير عكوسين', en: 'irreversible' }, { ar: 'كيميائيتان', en: 'chemical' }], r: 0, line: { ar: 'تحولات المادة عمليات عكوسة مثل الانصهار والتجمد والتبخر والتكاثف.', en: 'Conversions of matter are reversible: melting and freezing, evaporation and condensation.' } },
      { q: { ar: 'تكوّن الندى على أوراق النباتات في الصباح الباكر مثال على ..............', en: 'Dew forming on plant leaves early in the morning is an example of ..........' }, o: [{ ar: 'التكاثف', en: 'condensation' }, { ar: 'التسامي', en: 'sublimation' }, { ar: 'الترسيب', en: 'deposition' }], r: 0, line: { ar: 'بخار الماء يفقد الحرارة بملامسة سطح بارد فيتكاثف إلى قطرات.', en: 'Water vapour loses heat on a cold surface and condenses into droplets.' } },
      { q: { ar: 'تسامي الثلج الجاف (ثاني أكسيد الكربون الصلب) يعني تحوله مباشرة إلى ..............', en: 'The sublimation of dry ice (solid carbon dioxide) means it turns directly into ..........' }, o: [{ ar: 'غاز دون المرور بالحالة السائلة', en: 'a gas without passing through the liquid state' }, { ar: 'سائل ثم غاز', en: 'a liquid and then a gas' }, { ar: 'سائل فقط', en: 'a liquid only' }], r: 0, line: { ar: 'التسامي هو التحول من الصلب إلى الغاز مباشرة، ومن أمثلته الثلج الجاف واليود.', en: 'Sublimation is the direct change from solid to gas, as in dry ice and iodine.' } },
      { q: { ar: 'تكوّن الصقيع مثال على عملية ..............', en: 'The formation of frost is an example of ..........' }, o: [{ ar: 'الترسيب', en: 'deposition' }, { ar: 'التسامي', en: 'sublimation' }, { ar: 'الغليان', en: 'boiling' }], r: 0, line: { ar: 'الترسيب هو تحول المادة من الحالة الغازية إلى الصلبة مباشرة، ومن أمثلته الصقيع.', en: 'Deposition is the direct change from gas to solid, as in frost.' } },
      { q: { ar: 'في عملية الغليان تتكون ..............', en: 'In boiling, .......... form' }, o: [{ ar: 'فقاعات هوائية داخل السائل', en: 'bubbles inside the liquid' }, { ar: 'قطرات ماء على السطح', en: 'water droplets on the surface' }, { ar: 'بلورات صلبة', en: 'solid crystals' }], r: 0, line: { ar: 'الغليان يحدث عند درجة الغليان وتتكون فيه فقاعات داخل السائل، بخلاف التبخر.', en: 'Boiling happens at the boiling point with bubbles inside the liquid, unlike evaporation.' } },
      { q: { ar: 'جفاف الملابس المبللة مثال على ..............', en: 'Wet clothes drying is an example of ..........' }, o: [{ ar: 'التبخر عند درجة أقل من درجة الغليان', en: 'evaporation below the boiling point' }, { ar: 'الغليان', en: 'boiling' }, { ar: 'التسامي', en: 'sublimation' }], r: 0, line: { ar: 'جزيئات سطح الماء تكتسب طاقة من الوسط فتتحول إلى بخار دون فقاعات.', en: 'Surface molecules gain energy from the surroundings and escape as vapour without bubbles.' } },
      { q: { ar: 'أي العوامل التالية يقلل معدل تبخر السائل؟', en: 'Which of the following reduces the rate of evaporation of a liquid?' }, o: [{ ar: 'زيادة الرطوبة', en: 'Higher humidity' }, { ar: 'زيادة درجة الحرارة', en: 'Higher temperature' }, { ar: 'زيادة مساحة السطح', en: 'Larger surface area' }], r: 0, line: { ar: 'زيادة الرطوبة تقلل معدل التبخر، أما الحرارة ومساحة السطح وتيارات الهواء فتزيده.', en: 'Higher humidity reduces the rate of evaporation, while temperature, surface area and air currents increase it.' } },
      { q: { ar: 'زيادة مساحة سطح السائل تؤدي إلى ..............', en: 'Increasing the surface area of a liquid leads to ..........' }, o: [{ ar: 'زيادة معدل التبخر', en: 'a higher rate of evaporation' }, { ar: 'تقليل معدل التبخر', en: 'a lower rate of evaporation' }, { ar: 'عدم تغير معدل التبخر', en: 'no change in the rate of evaporation' }], r: 0, line: { ar: 'كلما زادت مساحة سطح السائل زاد عدد الجزيئات التي تستطيع الهروب فزاد التبخر.', en: 'The larger the surface area, the more molecules can escape, so evaporation increases.' } },
      { q: { ar: 'المتغير الذي يبقى ثابتًا أثناء التجربة يُسمى ..............', en: 'The factor kept constant during an experiment is called ..........' }, o: [{ ar: 'المتغير المضبوط', en: 'the controlled variable' }, { ar: 'المتغير المستقل', en: 'the independent variable' }, { ar: 'المتغير التابع', en: 'the dependent variable' }], r: 0, line: { ar: 'المتغير المضبوط ثابت، والمستقل هو ما نغيره، والتابع هو ما يتغير تبعًا له.', en: 'The controlled variable stays constant, the independent variable is changed, and the dependent variable responds.' } }
    ]
  });

  U.l.push({
    id: 'p2-1-3',
    t: { ar: 'الطاقة الداخلية ودرجة الحرارة', en: 'Internal Energy and Temperature' },
    sim: 'specheat',
    simAt: 2,
    sec: [
      {
        h: { ar: 'مفهوم النظام', en: 'The concept of a system' },
        p: [
          { ar: 'النظام هو أي جزء من الكون تحت الدراسة، وتُلاَحَظ فيه التغيرات في الطاقة والمادة، ولكل نظام حدود تفصله عن الوسط المحيط، وقد تكون المادة في النظام صلبة أو سائلة أو غازية أو خليطًا منها.', en: 'A system is any part of the universe under study, where changes in energy and matter are observed. Every system has a boundary that separates it from the surroundings, and the matter in it may be solid, liquid, gas or a mixture.' }
        ],
        ul: [
          { ar: 'النظام المفتوح: يتبادل الطاقة والمادة مع الوسط المحيط.', en: 'Open system: exchanges both energy and matter with the surroundings.' },
          { ar: 'النظام المغلق: يتبادل الطاقة فقط مع الوسط المحيط ولا يتبادل المادة.', en: 'Closed system: exchanges only energy with the surroundings, not matter.' },
          { ar: 'النظام المعزول: لا يتبادل الطاقة ولا المادة مع الوسط المحيط.', en: 'Isolated system: exchanges neither energy nor matter with the surroundings.' }
        ],
        note: [{ ar: 'أمثلة للتصنيف', en: 'Classification examples' }, { ar: 'الإناء المفتوح به ماء يغلي نظام مفتوح، وعلبة مشروب غازي موضوعة في الثلج نظام مغلق، والترمس (الزجاجة الحافظة للحرارة) به مشروب ساخن نظام معزول.', en: 'An open container of boiling water is an open system, a soft drink can placed in ice is a closed system, and a thermos flask holding a hot drink is an isolated system.' }]
      },
      {
        h: { ar: 'مفهوم الطاقة الداخلية ودرجة الحرارة', en: 'Internal energy and temperature' },
        p: [
          { ar: 'وفقًا لنظرية الجسيمات للمادة يتكون النظام من جسيمات لكل منها طاقة حركة وطاقة وضع، ومجموع هاتين الطاقتين يُعرف بالطاقة الداخلية للنظام.', en: 'According to the particle theory of matter, a system is made of particles each having kinetic and potential energy; the sum of these two energies is the internal energy of the system.' },
          { ar: 'وتزداد الطاقة الداخلية للنظام بزيادة طاقة حركة جسيماته أو طاقة وضعها أو الاثنين معًا.', en: 'The internal energy increases when the kinetic energy of its particles, or their potential energy, or both, increase.' },
          { ar: 'وطاقة الوضع لجسيمات المادة الصلبة أكبر ما يمكن، أما طاقة الوضع لجسيمات الغاز فتقترب من الصفر.', en: 'The potential energy of the particles of a solid is the greatest, while the potential energy of gas particles is almost zero.' },
          { ar: 'ودرجة حرارة النظام تعبر ببساطة عن مدى سخونته أو برودته، وتُعد مقياسًا لمتوسط طاقة الحركة لجسيماته.', en: 'The temperature of a system expresses how hot or cold it is and is a measure of the average kinetic energy of its particles.' },
          { ar: 'وزيادة متوسط طاقة الحركة لجسيمات النظام تؤدي إلى زيادة درجة حرارته، فجسيمات الماء الساخن لها متوسط طاقة حركة أكبر من جسيمات الماء البارد.', en: 'An increase in the average kinetic energy of the particles raises the temperature, so hot water particles have a higher average kinetic energy than cold water particles.' }
        ],
        note: [{ ar: 'فهم رياضي', en: 'Mathematical understanding' }, { ar: 'متوسط طاقة الحركة للجسيمات = طاقة الحركة الكلية لكل الجسيمات ÷ عدد الجسيمات، والطاقة الداخلية للنظام = طاقة الحركة + طاقة الوضع لكل الجسيمات.', en: 'Average kinetic energy of particles = total kinetic energy of all particles ÷ number of particles, and internal energy of the system = kinetic energy + potential energy of all particles.' }]
      },
      {
        h: { ar: 'العوامل المؤثرة في مقدار التغير في درجة الحرارة', en: 'Factors affecting the change in temperature' },
        p: [
          { ar: 'يمكن الاستدلال على انتقال الحرارة من نظام أو إليه من خلال التغير في درجة حرارته، فاكتساب الحرارة يرفع درجة الحرارة وفقدها يخفضها. ويتوقف مقدار التغير في درجة الحرارة على ثلاثة عوامل:', en: 'Heat transfer to or from a system can be inferred from the change in its temperature: gaining heat raises the temperature and losing heat lowers it. The amount of change depends on three factors:' }
        ],
        ul: [
          { ar: 'كتلة المادة: عند تسخين كتلتين مختلفتين من المادة نفسها لنفس المدة بنفس المصدر الحراري، يكون التغير في درجة حرارة الكتلة الأصغر أكبر، لأن الطاقة الحرارية تتوزع على عدد أقل من الجسيمات فيزداد متوسط طاقة حركتها بدرجة أكبر.', en: 'Mass of the substance: when two different masses of the same substance are heated for the same time by the same source, the change in temperature is greater for the smaller mass, because the thermal energy is distributed over fewer particles so their average kinetic energy increases more.' },
          { ar: 'نوع المادة: عند تسخين كتلتين متساويتين من مادتين مختلفتين لنفس المدة، يختلف مقدار التغير في درجة الحرارة، فترتفع درجة حرارة كتلة من الزيت بدرجة أكبر من كتلة مساوية من الماء عند اكتسابهما نفس كمية الحرارة.', en: 'Type of the substance: equal masses of different substances heated for the same time change temperature by different amounts; a mass of oil rises more than an equal mass of water when both gain the same quantity of heat.' },
          { ar: 'حالة المادة: عند تسخين كتلتين متساويتين من الماء والجليد لنفس المدة، يكون التغير في درجة حرارة الجليد أكبر من التغير في درجة حرارة الماء.', en: 'State of the substance: equal masses of water and ice heated for the same time change temperature by different amounts; the temperature of ice rises more than that of an equal mass of water.' }
        ]
      },
      {
        h: { ar: 'الحرارة النوعية', en: 'Specific heat' },
        p: [
          { ar: 'كمية الحرارة اللازمة لرفع درجة حرارة كيلوجرام واحد من مادة ما بمقدار 1°س تُسمى الحرارة النوعية للمادة، وتختلف من مادة إلى أخرى.', en: 'The quantity of heat required to raise the temperature of one kilogram of a substance by 1 °C is called its specific heat, and it differs from one substance to another.' }
        ],
        tbl: {
          head: [{ ar: 'المادة', en: 'Substance' }, { ar: 'الحرارة النوعية (جول/كجم·°س)', en: 'Specific heat (J/kg·°C)' }],
          rows: [
            [{ ar: 'الزئبق', en: 'Mercury' }, '140'],
            [{ ar: 'النحاس', en: 'Copper' }, '385'],
            [{ ar: 'الحديد', en: 'Iron' }, '450'],
            [{ ar: 'الألومنيوم', en: 'Aluminium' }, '900'],
            [{ ar: 'زيت الذرة', en: 'Corn oil' }, '2000'],
            [{ ar: 'الجليد', en: 'Ice' }, '2090'],
            [{ ar: 'الماء', en: 'Water' }, '4180']
          ]
        },
        note: [{ ar: 'تطبيق حياتي', en: 'Life application' }, { ar: 'الماء سائل تبريد ممتاز لأن حرارته النوعية عالية، فهو يمتص كميات كبيرة من الطاقة الحرارية دون ارتفاع كبير في درجة حرارته، ولذلك يُستخدم في دورة التبريد المتصلة بمحرك السيارة (الردياتير) لحمايته من التلف.', en: 'Water is an excellent cooling liquid because of its high specific heat: it absorbs large quantities of heat without a significant rise in temperature, so it is used in the radiator of a car engine to protect it.' }]
      }
    ],
    vocab: [['system', 'النظام'], ['open system', 'نظام مفتوح'], ['closed system', 'نظام مغلق'], ['isolated system', 'نظام معزول'], ['internal energy', 'الطاقة الداخلية'], ['temperature', 'درجة الحرارة'], ['heat', 'الحرارة'], ['specific heat', 'الحرارة النوعية'], ['mass', 'الكتلة'], ['boundary', 'الحدود']],
    q: [
      { q: { ar: 'النظام هو ..............', en: 'A system is ..........' }, o: [{ ar: 'أي جزء من الكون تحت الدراسة وتُلاَحَظ فيه تغيرات الطاقة والمادة', en: 'any part of the universe under study where changes in energy and matter are observed' }, { ar: 'كل ما يوجد خارج الجسم المدروس', en: 'everything outside the studied body' }, { ar: 'المادة الصلبة فقط', en: 'solid matter only' }], r: 0, line: { ar: 'النظام هو الجزء من الكون تحت الدراسة، وله حدود تفصله عن الوسط المحيط.', en: 'A system is the part of the universe under study, with a boundary separating it from the surroundings.' } },
      { q: { ar: 'النظام الذي يتبادل الطاقة والمادة مع الوسط المحيط يُسمى ..............', en: 'A system that exchanges both energy and matter with the surroundings is called ..........' }, o: [{ ar: 'نظامًا مفتوحًا', en: 'an open system' }, { ar: 'نظامًا مغلقًا', en: 'a closed system' }, { ar: 'نظامًا معزولًا', en: 'an isolated system' }], r: 0, line: { ar: 'النظام المفتوح يتبادل الطاقة والمادة، والإناء المفتوح به ماء يغلي مثال عليه.', en: 'An open system exchanges energy and matter; an open container of boiling water is an example.' } },
      { q: { ar: 'النظام الذي يتبادل الطاقة فقط دون المادة يُسمى ..............', en: 'A system that exchanges only energy and not matter is called ..........' }, o: [{ ar: 'نظامًا مغلقًا', en: 'a closed system' }, { ar: 'نظامًا مفتوحًا', en: 'an open system' }, { ar: 'نظامًا معزولًا', en: 'an isolated system' }], r: 0, line: { ar: 'النظام المغلق يتبادل الطاقة فقط، مثل علبة مشروب موضوعة في الثلج.', en: 'A closed system exchanges only energy, such as a drink can placed in ice.' } },
      { q: { ar: 'الترمس به مشروب ساخن مثال على النظام ..............', en: 'A thermos flask with a hot drink is an example of a(n) .......... system' }, o: [{ ar: 'المعزول', en: 'isolated' }, { ar: 'المفتوح', en: 'open' }, { ar: 'المغلق فقط', en: 'closed only' }], r: 0, line: { ar: 'النظام المعزول لا يتبادل الطاقة ولا المادة مع الوسط المحيط.', en: 'An isolated system exchanges neither energy nor matter with the surroundings.' } },
      { q: { ar: 'الطاقة الداخلية للنظام هي ..............', en: 'The internal energy of a system is ..........' }, o: [{ ar: 'مجموع طاقة الحركة وطاقة الوضع لجسيماته', en: 'the sum of the kinetic and potential energy of its particles' }, { ar: 'طاقة حركة الجسيمات فقط', en: 'the kinetic energy of the particles only' }, { ar: 'كمية الحرارة المكتسبة فقط', en: 'the quantity of heat gained only' }], r: 0, line: { ar: 'الطاقة الداخلية = طاقة الحركة + طاقة الوضع لكل جسيمات النظام.', en: 'Internal energy = kinetic energy + potential energy of all the particles of the system.' } },
      { q: { ar: 'طاقة الوضع لجسيمات المادة الصلبة ..............', en: 'The potential energy of the particles of a solid is ..........' }, o: [{ ar: 'أكبر ما يمكن', en: 'the greatest' }, { ar: 'أقل ما يمكن', en: 'the least' }, { ar: 'تساوي صفرًا دائمًا', en: 'always zero' }], r: 0, line: { ar: 'طاقة الوضع لجسيمات الصلب أكبر ما يمكن، أما جسيمات الغاز فطاقة وضعها تقترب من الصفر.', en: 'The potential energy of solid particles is the greatest, while that of gas particles is almost zero.' } },
      { q: { ar: 'درجة حرارة النظام تُعد مقياسًا لـ ..............', en: 'The temperature of a system is a measure of ..........' }, o: [{ ar: 'متوسط طاقة الحركة لجسيماته', en: 'the average kinetic energy of its particles' }, { ar: 'طاقة الوضع لجسيماته', en: 'the potential energy of its particles' }, { ar: 'عدد جسيماته', en: 'the number of its particles' }], r: 0, line: { ar: 'درجة الحرارة مقياس لمتوسط طاقة الحركة لجسيمات النظام.', en: 'Temperature is a measure of the average kinetic energy of the particles of the system.' } },
      { q: { ar: 'متوسط طاقة الحركة لجسيمات النظام يُحسب بقسمة ..............', en: 'The average kinetic energy of the particles of a system is calculated by dividing ..........' }, o: [{ ar: 'طاقة الحركة الكلية على عدد الجسيمات', en: 'the total kinetic energy by the number of particles' }, { ar: 'عدد الجسيمات على طاقة الحركة الكلية', en: 'the number of particles by the total kinetic energy' }, { ar: 'الكتلة على الحجم', en: 'the mass by the volume' }], r: 0, line: { ar: 'متوسط طاقة الحركة = طاقة الحركة الكلية ÷ عدد الجسيمات.', en: 'Average kinetic energy = total kinetic energy ÷ number of particles.' } },
      { q: { ar: 'جسيمات الماء الساخن مقارنة بجسيمات الماء البارد لها ..............', en: 'Compared with cold water particles, hot water particles have ..........' }, o: [{ ar: 'متوسط طاقة حركة أكبر', en: 'a higher average kinetic energy' }, { ar: 'متوسط طاقة حركة أقل', en: 'a lower average kinetic energy' }, { ar: 'نفس متوسط طاقة الحركة', en: 'the same average kinetic energy' }], r: 0, line: { ar: 'زيادة متوسط طاقة الحركة ترفع درجة الحرارة، فالماء الساخن جسيماته أسرع.', en: 'A higher average kinetic energy raises the temperature, so hot water particles move faster.' } },
      { q: { ar: 'عند تسخين كتلتين مختلفتين من الماء لنفس المدة بنفس المصدر الحراري فإن التغير في درجة الحرارة يكون أكبر في ..............', en: 'When two different masses of water are heated for the same time by the same source, the greater temperature change is in ..........' }, o: [{ ar: 'الكتلة الأصغر', en: 'the smaller mass' }, { ar: 'الكتلة الأكبر', en: 'the larger mass' }, { ar: 'الكتلتين معًا بالتساوي', en: 'both masses equally' }], r: 0, line: { ar: 'الطاقة تتوزع على عدد أقل من الجسيمات فيزداد متوسط طاقة حركتها بدرجة أكبر.', en: 'The energy is spread over fewer particles, so their average kinetic energy increases more.' } },
      { q: { ar: 'عند تسخين كتلتين متساويتين من الماء والزيت لنفس المدة فإن درجة حرارة ..............', en: 'When equal masses of water and oil are heated for the same time, the temperature of ..........' }, o: [{ ar: 'الزيت ترتفع بدرجة أكبر', en: 'the oil rises more' }, { ar: 'الماء ترتفع بدرجة أكبر', en: 'the water rises more' }, { ar: 'الاثنين ترتفع بنفس المقدار', en: 'both rises equally' }], r: 0, line: { ar: 'الحرارة النوعية للماء أعلى، فترتفع درجة حرارة الزيت بدرجة أكبر لنفس كمية الحرارة.', en: 'Water has a higher specific heat, so the oil rises more for the same quantity of heat.' } },
      { q: { ar: 'عند تسخين كتلتين متساويتين من الماء والجليد لنفس المدة فإن التغير في درجة الحرارة يكون أكبر في ..............', en: 'When equal masses of water and ice are heated for the same time, the greater temperature change is in ..........' }, o: [{ ar: 'الجليد', en: 'the ice' }, { ar: 'الماء', en: 'the water' }, { ar: 'لا فرق بينهما', en: 'there is no difference' }], r: 0, line: { ar: 'حالة المادة تؤثر في مقدار التغير في درجة الحرارة، فتغير درجة حرارة الجليد أكبر.', en: 'The state of the substance affects the temperature change; the temperature of ice rises more.' } },
      { q: { ar: 'الحرارة النوعية للمادة هي كمية الحرارة اللازمة لرفع درجة حرارة ..............', en: 'Specific heat is the quantity of heat required to raise the temperature of ..........' }, o: [{ ar: 'كيلوجرام واحد من المادة بمقدار 1°س', en: 'one kilogram of the substance by 1 °C' }, { ar: 'جرام واحد من المادة بمقدار 1°س', en: 'one gram of the substance by 1 °C' }, { ar: 'كيلوجرام واحد من المادة بمقدار 100°س', en: 'one kilogram of the substance by 100 °C' }], r: 0, line: { ar: 'الحرارة النوعية هي كمية الحرارة اللازمة لرفع درجة حرارة 1 كجم من المادة بمقدار 1°س.', en: 'Specific heat is the heat needed to raise 1 kg of a substance by 1 °C.' } },
      { q: { ar: 'المادة التي تحتاج أكبر كمية من الحرارة لرفع درجة حرارة 1 كجم منها بمقدار 1°س هي ..............', en: 'The substance needing the greatest quantity of heat to raise 1 kg of it by 1 °C is ..........' }, o: [{ ar: 'الماء', en: 'Water' }, { ar: 'الزئبق', en: 'Mercury' }, { ar: 'الحديد', en: 'Iron' }], r: 0, line: { ar: 'حرارة الماء النوعية 4180 جول/كجم·°س وهي الأكبر بين المواد المذكورة.', en: 'Water has the highest specific heat listed, 4180 J/kg·°C.' } },
      { q: { ar: 'الحرارة النوعية للزئبق تساوي ..............', en: 'The specific heat of mercury is ..........' }, o: [{ ar: '140 جول/كجم·°س', en: '140 J/kg·°C' }, { ar: '4180 جول/كجم·°س', en: '4180 J/kg·°C' }, { ar: '900 جول/كجم·°س', en: '900 J/kg·°C' }], r: 0, line: { ar: 'الحرارة النوعية للزئبق 140 جول/كجم·°س، ولذلك يُستخدم في الترمومترات لأنه يسخن سريعًا.', en: 'Mercury has a specific heat of 140 J/kg·°C, which is why it is used in thermometers.' } },
      { q: { ar: 'يُستخدم الزئبق في صناعة الترمومترات لأن حرارته النوعية ..............', en: 'Mercury is used in thermometers because its specific heat is ..........' }, o: [{ ar: 'صغيرة فيسخن سريعًا ويتأثر بسرعة بدرجة حرارة الجسم', en: 'small, so it heats up quickly and responds fast to the body temperature' }, { ar: 'كبيرة فيسخن ببطء', en: 'large, so it heats up slowly' }, { ar: 'تساوي حرارة الماء النوعية', en: 'equal to that of water' }], r: 0, line: { ar: 'الحرارة النوعية الصغيرة للزئبق تجعله يرتفع بسرعة عند قياس درجة الحرارة.', en: 'The small specific heat of mercury makes it respond quickly when measuring temperature.' } },
      { q: { ar: 'يُستخدم الماء في الردياتير لتبريد محرك السيارة لأنه ..............', en: 'Water is used in the radiator to cool a car engine because ..........' }, o: [{ ar: 'يمتص كميات كبيرة من الحرارة دون ارتفاع كبير في درجة حرارته', en: 'it absorbs large quantities of heat without a significant rise in temperature' }, { ar: 'حرارته النوعية صغيرة جدًا', en: 'its specific heat is very small' }, { ar: 'يغلي عند درجة حرارة منخفضة', en: 'it boils at a low temperature' }], r: 0, line: { ar: 'الحرارة النوعية العالية للماء تجعله سائل تبريد ممتازًا.', en: 'The high specific heat of water makes it an excellent cooling liquid.' } },
      { q: { ar: 'لكي ترتفع درجة حرارة كتلة من الزيت بنفس مقدار ارتفاع كتلة مساوية من الماء فإنها تحتاج ..............', en: 'For a mass of oil to rise in temperature by the same amount as an equal mass of water, it needs ..........' }, o: [{ ar: 'كمية حرارة أقل', en: 'a smaller quantity of heat' }, { ar: 'كمية حرارة أكبر', en: 'a larger quantity of heat' }, { ar: 'نفس كمية الحرارة', en: 'the same quantity of heat' }], r: 0, line: { ar: 'حرارة الزيت النوعية أقل من الماء، فيكفيه قدر أقل من الحرارة لرفع درجة حرارته.', en: 'Oil has a lower specific heat than water, so it needs less heat for the same rise.' } },
      { q: { ar: 'إذا انتقلت الحرارة من جسم إلى آخر فإن درجة حرارة الجسم الذي يفقد الحرارة ..............', en: 'When heat transfers between bodies, the temperature of the body losing heat ..........' }, o: [{ ar: 'تنخفض', en: 'falls' }, { ar: 'ترتفع', en: 'rises' }, { ar: 'لا تتغير', en: 'does not change' }], r: 0, line: { ar: 'اكتساب الحرارة يرفع درجة الحرارة وفقدها يخفضها.', en: 'Gaining heat raises the temperature and losing heat lowers it.' } },
      { q: { ar: 'ثبات درجة حرارة ماء البحر نسبيًا لا يعني أنه لا يمتص طاقة حرارية لأن ..............', en: 'The relative stability of sea water temperature does not mean it absorbs no heat because ..........' }, o: [{ ar: 'حرارته النوعية عالية فيمتص حرارة كبيرة بتغير صغير في درجة حرارته', en: 'its specific heat is high, so it absorbs much heat with a small temperature change' }, { ar: 'الماء لا يمتص الحرارة', en: 'water does not absorb heat' }, { ar: 'الحرارة تتحول إلى ضوء', en: 'heat turns into light' }], r: 0, line: { ar: 'الحرارة النوعية العالية للماء تفسر امتصاصه حرارة كبيرة دون تغير كبير في درجة الحرارة.', en: 'The high specific heat of water explains why it absorbs much heat with little temperature change.' } },
      { q: { ar: 'الطاقة الداخلية للماء تزداد عند ..............', en: 'The internal energy of water increases when ..........' }, o: [{ ar: 'تسخين كمية من الماء من 20°س إلى 30°س', en: 'a quantity of water is heated from 20 °C to 30 °C' }, { ar: 'تبريده من 70°س إلى 60°س', en: 'it is cooled from 70 °C to 60 °C' }, { ar: 'وضعه في الثلاجة', en: 'it is placed in a refrigerator' }], r: 0, line: { ar: 'اكتساب الحرارة يزيد طاقة حركة الجسيمات فتزداد الطاقة الداخلية وترتفع درجة الحرارة.', en: 'Gaining heat increases the particles’ kinetic energy, so internal energy and temperature rise.' } }
    ]
  });

  U.l.push({
    id: 'p2-1-4',
    t: { ar: 'طرق انتقال الحرارة', en: 'Methods of Heat Transfer' },
    sim: 'heatways',
    simAt: 2,
    sec: [
      {
        h: { ar: 'انتقال الحرارة', en: 'Heat transfer' },
        p: [
          { ar: 'عندما يوضع كوب به مشروب ساخن درجة حرارته 70°س في غرفة درجة حرارتها 25°س فإن المشروب يبرد بسرعة، والسبب أن الطاقة تنتقل من النظام الأعلى في درجة الحرارة إلى النظام الأقل.', en: 'When a cup of hot drink at 70 °C is placed in a room at 25 °C the drink cools quickly, because energy transfers from the system at the higher temperature to the system at the lower temperature.' },
          { ar: 'وعند غمر كتلة معدنية في ماء يغلي ثم نقلها إلى ماء بارد، تنتقل الحرارة من الكتلة المعدنية إلى الماء البارد فترتفع درجة حرارة الماء.', en: 'When a metal block is dipped in boiling water and then moved into cold water, heat transfers from the metal block to the cold water and the water temperature rises.' }
        ],
        def: { t: { ar: 'الحرارة (الطاقة الحرارية)', en: 'Heat (thermal energy)' }, d: { ar: 'الطاقة التي تنتقل من نظام إلى آخر بسبب اختلاف درجة الحرارة بينهما.', en: 'the energy transferred from one system to another because of the difference in temperature between them.' } },
        note: [{ ar: 'استنتاج', en: 'Conclusion' }, { ar: 'عندما يتلاصق نظامان غير معزولين مختلفان في درجة الحرارة تنتقل الطاقة من الأعلى إلى الأقل، ويستمر انتقال الحرارة حتى تتساوى درجتا الحرارة، أي حتى يحدث الاتزان الحراري.', en: 'When two non-isolated systems at different temperatures touch, energy transfers from the hotter to the colder, and heat keeps flowing until both reach the same temperature, that is, until thermal equilibrium is reached.' }]
      },
      {
        h: { ar: 'طرق انتقال الحرارة', en: 'Methods of heat transfer' },
        p: [
          { ar: 'تنتقل الحرارة بثلاث طرق: التوصيل، والحمل، والإشعاع.', en: 'Heat is transferred by three methods: conduction, convection and radiation.' }
        ]
      },
      {
        h: { ar: 'أولًا: انتقال الحرارة بالتوصيل', en: 'First: heat transfer by conduction' },
        p: [
          { ar: 'عند وضع ملاعق من المعدن والخشب والبلاستيك في كأس بها ماء يغلي، نجد أن الملعقة المعدنية فقط هي التي تسخن عند لمس طرفها، وهذا لأن الحرارة تنتقل خلال الأجسام الصلبة على طولها من نقطة إلى أخرى، أو من الجسم الأعلى في درجة الحرارة إلى الجسم الأقل، وتُسمى هذه الطريقة التوصيل الحراري.', en: 'When metal, wood and plastic spoons are put in a beaker of boiling water, only the metal spoon feels hot at its tip, because heat transfers through solid objects along their length from one point to another, or from the hotter object to the colder one; this is thermal conduction.' },
          { ar: 'وتفسير ذلك بنظرية الجسيمات: عند تسخين أحد طرفي قضيب معدني يزداد متوسط طاقة الحركة لجسيماته فتهتز بدرجة أكبر، وينتقل جزء من طاقة هذه الجسيمات عند تصادمها بالجسيمات المجاورة فتزداد طاقة حركتها، وبالطريقة نفسها ينتقل جزء من الطاقة إلى الجسيمات التالية دون أن تنتقل الجسيمات نفسها من موضعها.', en: 'According to the particle theory: when one end of a metal rod is heated, the average kinetic energy of its particles increases and they vibrate more; part of their energy is transferred when they collide with neighbouring particles, increasing their kinetic energy, and so on along the rod, without the particles moving from their positions.' }
        ]
      },
      {
        h: { ar: 'الموصلات والعوازل الحرارية', en: 'Thermal conductors and insulators' },
        p: [
          { ar: 'التوصيل الحراري مقياس لمدى قدرة المادة على توصيل الحرارة خلالها، والمواد تختلف في توصيلها الحراري.', en: 'Thermal conductivity is a measure of how well a substance conducts heat through it, and substances differ in it.' },
          { ar: 'فالفلزات موصلات جيدة للحرارة وتُسمى موصلات حرارية، والمواد ذات التوصيل الحراري المنخفض جدًا مثل الخشب والبلاستيك تُعد موصلات رديئة للحرارة وتُسمى عوازل حرارية.', en: 'Metals are good conductors of heat and are called thermal conductors; substances with very low thermal conductivity, such as wood and plastic, are thermal insulators.' }
        ],
        ul: [
          { ar: 'الماس هو أفضل موصل حراري بين العناصر الطبيعية، ويأتي بعده الفضة ثم النحاس.', en: 'Diamond is the best thermal conductor among the natural elements, followed by silver then copper.' },
          { ar: 'أواني الطهي تُصنع من الفلزات لتوصيلها الحراري العالي، وأيديها تُصنع من البلاستيك أو الخشب لتوصيلها الحراري المنخفض.', en: 'Cooking utensils are made of metals because of their high thermal conductivity, while their handles are made of plastic or wood because of their low thermal conductivity.' },
          { ar: 'يُفضّل استخدام عوازل حرارية مثل ألواح البوليسترين بين الطوب المفرغ عند بناء جدران المباني، لمنع التغير السريع في درجة الحرارة داخل المباني عند تغير درجة الحرارة خارجها، وهذا يقلل تكلفة التكييف.', en: 'Thermal insulators such as polystyrene panels are used between hollow clay bricks in building walls to prevent rapid temperature changes inside buildings when the outside temperature changes, which reduces air-conditioning costs.' },
          { ar: 'الأجهزة الإلكترونية مثل الحواسيب والهواتف الذكية بها أنظمة تبريد تستخدم موصلات حرارية جيدة مثل الفضة لتصريف الحرارة المتولدة في المكونات الداخلية، والتي قد تؤدي إلى ضعف الأداء أو تلف الجهاز.', en: 'Electronic devices such as computers and smartphones have cooling systems that use good thermal conductors such as silver to dissipate the heat generated in their internal components, which could otherwise cause poor performance or damage.' }
        ],
        note: [{ ar: 'تكامل مع علم المعادن', en: 'Integration with mineralogy' }, { ar: 'التوصيل الحراري للطمي (مادة الطوب) يساوي تقريبًا 20 ضعف التوصيل الحراري للهواء، ولذلك فإن الطوب المفرغ الذي يحتوي على فراغات هوائية يكون أفضل عزلًا للحرارة.', en: 'The thermal conductivity of clay is about 20 times that of air, so hollow bricks that contain air spaces insulate better.' }]
      },
      {
        h: { ar: 'ثانيًا: انتقال الحرارة بالحمل', en: 'Second: heat transfer by convection' },
        p: [
          { ar: 'النسر يستطيع أن يظل محلقًا في الهواء دون أن يرفرف بجناحيه بفضل تيارات الهواء الدافئ الصاعدة من سطح الأرض، وتُسمى تيارات الحمل.', en: 'An eagle can stay aloft without flapping its wings thanks to warm air currents rising from the Earth’s surface, called convection currents.' },
          { ar: 'وعند تسخين كأس به ماء مع إضافة بلورة من برمنجنات البوتاسيوم نلاحظ صعود الماء الملون الساخن إلى أعلى ونزول الماء البارد الأكثر كثافة إلى أسفل، فتتكون تيارات الحمل.', en: 'When a beaker of water is heated with a crystal of potassium permanganate added, the coloured hot water rises and the colder, denser water sinks, forming convection currents.' },
          { ar: 'وتفسير ذلك: عند تسخين الجزء السفلي من السائل أو الغاز تزداد طاقة حركة جسيماته فتتباعد عن بعضها ويقل كثافته فيصعد إلى أعلى، ويحل محله الجزء الأبرد الأكثر كثافة فيهبط إلى أسفل، فتستمر دورة تيارات الحمل وينتقل معها جزء كبير من الحرارة.', en: 'The explanation: when the lower part of a liquid or gas is heated, its particles move faster and move further apart, its density falls and it rises, while the colder denser part sinks, so the convection cycle continues and carries heat with it.' }
        ]
      },
      {
        h: { ar: 'ثالثًا: انتقال الحرارة بالإشعاع', en: 'Third: heat transfer by radiation' },
        p: [
          { ar: 'الحرارة تنتقل من الشمس إلى الأرض عبر الفضاء الخالي من المادة في صورة موجات كهرومغناطيسية، وتُسمى هذه الطريقة الإشعاع، وهي الطريقة الوحيدة التي تنتقل بها الحرارة دون الحاجة إلى وسط مادي.', en: 'Heat travels from the Sun to the Earth through the vacuum of space as electromagnetic waves; this method is radiation, the only method by which heat transfers without needing a material medium.' },
          { ar: 'وتختلف المواد في امتصاصها للإشعاع، فالأسطح الداكنة (السوداء) تمتص الإشعاع الحراري بدرجة أكبر وتسخن أكثر، أما الأسطح اللامعة فتعكس معظم الإشعاع ولا تسخن بدرجة كبيرة.', en: 'Materials differ in how they absorb radiation: dark (black) surfaces absorb radiant heat more and get hotter, while shiny surfaces reflect most of the radiation and heat up less.' }
        ]
      }
    ],
    vocab: [['heat transfer', 'انتقال الحرارة'], ['conduction', 'التوصيل'], ['convection', 'الحمل'], ['radiation', 'الإشعاع'], ['thermal conductor', 'موصل حراري'], ['thermal insulator', 'عازل حراري'], ['thermal conductivity', 'التوصيل الحراري'], ['thermal equilibrium', 'الاتزان الحراري'], ['convection currents', 'تيارات الحمل'], ['electromagnetic waves', 'موجات كهرومغناطيسية']],
    q: [
      { q: { ar: 'الحرارة هي الطاقة التي تنتقل بين نظامين بسبب ..............', en: 'Heat is the energy transferred between two systems because of ..........' }, o: [{ ar: 'اختلاف درجة الحرارة بينهما', en: 'the difference in temperature between them' }, { ar: 'اختلاف كتلتهما', en: 'the difference in their masses' }, { ar: 'اختلاف حجمهما', en: 'the difference in their volumes' }], r: 0, line: { ar: 'الحرارة تنتقل من النظام الأعلى في درجة الحرارة إلى النظام الأقل.', en: 'Heat transfers from the system at the higher temperature to the lower one.' } },
      { q: { ar: 'يستمر انتقال الحرارة بين نظامين متلاصقين حتى ..............', en: 'Heat keeps transferring between two systems in contact until ..........' }, o: [{ ar: 'تتساوى درجتا حرارتهما ويحدث الاتزان الحراري', en: 'their temperatures become equal and thermal equilibrium is reached' }, { ar: 'تنفد حرارة الجسم الأسخن تمامًا', en: 'the hotter body loses all its heat' }, { ar: 'تتساوى كتلتاهما', en: 'their masses become equal' }], r: 0, line: { ar: 'انتقال الحرارة يستمر حتى الاتزان الحراري أي تساوي درجتي الحرارة.', en: 'Heat flow continues until thermal equilibrium, when both temperatures are equal.' } },
      { q: { ar: 'انتقال الحرارة خلال الأجسام الصلبة من نقطة إلى أخرى يُسمى ..............', en: 'Heat transfer through solid objects from one point to another is called ..........' }, o: [{ ar: 'التوصيل الحراري', en: 'thermal conduction' }, { ar: 'الحمل', en: 'convection' }, { ar: 'الإشعاع', en: 'radiation' }], r: 0, line: { ar: 'التوصيل هو انتقال الحرارة في المواد الصلبة بالتصادم بين الجسيمات دون انتقالها.', en: 'Conduction is heat transfer in solids by collisions between particles without them moving away.' } },
      { q: { ar: 'في التوصيل الحراري تنتقل الطاقة بين الجسيمات عن طريق ..............', en: 'In conduction, energy transfers between particles by ..........' }, o: [{ ar: 'التصادم مع الجسيمات المجاورة دون انتقال الجسيمات من موضعها', en: 'collisions with neighbouring particles without the particles leaving their positions' }, { ar: 'انتقال الجسيمات نفسها من الطرف الساخن إلى البارد', en: 'the particles themselves moving from the hot end to the cold end' }, { ar: 'الموجات الكهرومغناطيسية', en: 'electromagnetic waves' }], r: 0, line: { ar: 'الجسيمات تهتز في موضعها وتنقل جزءًا من طاقتها بالتصادم إلى الجسيمات المجاورة.', en: 'Particles vibrate in place and pass energy to neighbours through collisions.' } },
      { q: { ar: 'من الملاعق التالية، أيها يسخن طرفه عند وضعه في ماء يغلي؟', en: 'Which spoon’s tip gets hot when placed in boiling water?' }, o: [{ ar: 'الملعقة المعدنية', en: 'The metal spoon' }, { ar: 'الملعقة الخشبية', en: 'The wooden spoon' }, { ar: 'الملعقة البلاستيكية', en: 'The plastic spoon' }], r: 0, line: { ar: 'الفلزات موصلات جيدة للحرارة بخلاف الخشب والبلاستيك.', en: 'Metals are good conductors of heat, unlike wood and plastic.' } },
      { q: { ar: 'المواد ذات التوصيل الحراري المنخفض جدًا مثل الخشب والبلاستيك تُسمى ..............', en: 'Substances with very low thermal conductivity, such as wood and plastic, are called ..........' }, o: [{ ar: 'عوازل حرارية', en: 'thermal insulators' }, { ar: 'موصلات حرارية', en: 'thermal conductors' }, { ar: 'موصلات كهربية', en: 'electrical conductors' }], r: 0, line: { ar: 'المواد التي تعوق انتقال الحرارة خلالها تُسمى عوازل حرارية.', en: 'Substances that hinder heat transfer through them are thermal insulators.' } },
      { q: { ar: 'أفضل موصل حراري بين العناصر الطبيعية هو ..............', en: 'The best thermal conductor among the natural elements is ..........' }, o: [{ ar: 'الماس', en: 'Diamond' }, { ar: 'الحديد', en: 'Iron' }, { ar: 'الزئبق', en: 'Mercury' }], r: 0, line: { ar: 'الماس أفضل موصل حراري طبيعي، ويأتي بعده الفضة ثم النحاس.', en: 'Diamond is the best natural thermal conductor, followed by silver then copper.' } },
      { q: { ar: 'تُصنع أيدي أواني الطهي من البلاستيك أو الخشب لأنها ..............', en: 'Handles of cooking utensils are made of plastic or wood because they ..........' }, o: [{ ar: 'عوازل حرارية قليلة التوصيل للحرارة', en: 'are thermal insulators with low thermal conductivity' }, { ar: 'موصلات جيدة للحرارة', en: 'are good conductors of heat' }, { ar: 'أخف وزنًا من الفلزات فقط', en: 'are only lighter than metals' }], r: 0, line: { ar: 'أيدي الأواني تُصنع من عوازل حرارية لمنع انتقال الحرارة إلى اليد.', en: 'Handles are made of insulators to stop heat reaching the hand.' } },
      { q: { ar: 'تُصنع أواني الطهي من الفلزات بسبب ..............', en: 'Cooking utensils are made of metals because of ..........' }, o: [{ ar: 'توصيلها الحراري العالي', en: 'their high thermal conductivity' }, { ar: 'توصيلها الحراري المنخفض', en: 'their low thermal conductivity' }, { ar: 'كثافتها الصغيرة', en: 'their low density' }], r: 0, line: { ar: 'الفلزات توصّل الحرارة بسرعة إلى الطعام.', en: 'Metals conduct heat quickly to the food.' } },
      { q: { ar: 'يُفضل استخدام ألواح البوليسترين بين الطوب المفرغ في بناء الجدران من أجل ..............', en: 'Polystyrene panels are used between hollow bricks in walls in order to ..........' }, o: [{ ar: 'منع التغير السريع في درجة الحرارة داخل المباني وتقليل تكلفة التكييف', en: 'prevent rapid temperature change inside buildings and reduce air-conditioning cost' }, { ar: 'زيادة توصيل الجدار للحرارة', en: 'increase the wall’s heat conduction' }, { ar: 'تقليل وزن المبنى فقط', en: 'only reduce the building’s weight' }], r: 0, line: { ar: 'العوازل الحرارية تقلل انتقال الحرارة من الخارج إلى الداخل وبالعكس.', en: 'Thermal insulators reduce heat transfer from outside to inside and vice versa.' } },
      { q: { ar: 'التوصيل الحراري للطمي يساوي تقريبًا ..............', en: 'The thermal conductivity of clay is about ..........' }, o: [{ ar: '20 ضعف التوصيل الحراري للهواء', en: '20 times that of air' }, { ar: 'نصف التوصيل الحراري للهواء', en: 'half that of air' }, { ar: 'مثل التوصيل الحراري للهواء', en: 'the same as that of air' }], r: 0, line: { ar: 'الطمي موصل أفضل من الهواء بحوالي 20 مرة، ولذلك فالطوب المفرغ أفضل عزلًا.', en: 'Clay conducts about 20 times better than air, so hollow bricks insulate better.' } },
      { q: { ar: 'أنظمة تبريد الحواسيب والهواتف تستخدم موصلات حرارية جيدة مثل الفضة لكي ..............', en: 'Cooling systems of computers and phones use good thermal conductors such as silver in order to ..........' }, o: [{ ar: 'تصرف الحرارة المتولدة في المكونات الداخلية', en: 'dissipate the heat generated in the internal components' }, { ar: 'تمنع مرور الحرارة تمامًا', en: 'block heat completely' }, { ar: 'تزيد الحرارة داخل الجهاز', en: 'increase the heat inside the device' }], r: 0, line: { ar: 'الحرارة الزائدة قد تؤدي إلى ضعف الأداء أو تلف المكونات، فتُصرف بموصلات جيدة.', en: 'Excess heat can cause poor performance or damage, so it is dissipated by good conductors.' } },
      { q: { ar: 'تيارات الحمل هي ..............', en: 'Convection currents are ..........' }, o: [{ ar: 'تيارات الهواء أو السائل الدافئ الصاعدة', en: 'rising currents of warm air or liquid' }, { ar: 'موجات كهرومغناطيسية', en: 'electromagnetic waves' }, { ar: 'اهتزاز الجسيمات في موضعها', en: 'vibrations of particles in place' }], r: 0, line: { ar: 'النسر يحلق بفضل تيارات الهواء الدافئ الصاعدة من سطح الأرض.', en: 'The eagle glides on warm air currents rising from the Earth’s surface.' } },
      { q: { ar: 'في تجربة تسخين الماء مع بلورة برمنجنات البوتاسيوم، صعود الماء الملون يرجع إلى ..............', en: 'In the experiment of heating water with a potassium permanganate crystal, the coloured water rises because ..........' }, o: [{ ar: 'انخفاض كثافة الماء الساخن فصعودَه إلى أعلى', en: 'the hot water becomes less dense and rises' }, { ar: 'زيادة كثافة الماء الساخن', en: 'the hot water becomes denser' }, { ar: 'انتقال الحرارة بالإشعاع', en: 'heat transfers by radiation' }], r: 0, line: { ar: 'الجسيمات الساخنة تتباعد فتقل الكثافة ويصعد الماء الساخن ويحل محله الماء البارد الأكثر كثافة.', en: 'Heated particles spread apart, density falls, hot water rises and colder denser water sinks.' } },
      { q: { ar: 'انتقال الحرارة بالحمل يحدث في ..............', en: 'Heat transfer by convection occurs in ..........' }, o: [{ ar: 'السوائل والغازات', en: 'liquids and gases' }, { ar: 'المواد الصلبة فقط', en: 'solids only' }, { ar: 'الفضاء الخالي من المادة', en: 'vacuum' }], r: 0, line: { ar: 'الحمل يحتاج إلى مائع (سائل أو غاز) تتحرك فيه تيارات الحمل.', en: 'Convection needs a fluid (liquid or gas) in which the currents move.' } },
      { q: { ar: 'الطريقة الوحيدة التي تنتقل بها الحرارة دون وسط مادي هي ..............', en: 'The only method by which heat transfers without a material medium is ..........' }, o: [{ ar: 'الإشعاع', en: 'radiation' }, { ar: 'التوصيل', en: 'conduction' }, { ar: 'الحمل', en: 'convection' }], r: 0, line: { ar: 'الإشعاع ينتقل في صورة موجات كهرومغناطيسية، ولذلك تصل حرارة الشمس إلى الأرض عبر الفضاء.', en: 'Radiation travels as electromagnetic waves, which is how the Sun’s heat reaches the Earth through space.' } },
      { q: { ar: 'تصل حرارة الشمس إلى الأرض عن طريق ..............', en: 'The Sun’s heat reaches the Earth by ..........' }, o: [{ ar: 'الإشعاع', en: 'radiation' }, { ar: 'التوصيل', en: 'conduction' }, { ar: 'الحمل', en: 'convection' }], r: 0, line: { ar: 'الفضاء بين الشمس والأرض خالٍ من المادة تقريبًا، فالحرارة تنتقل بالإشعاع.', en: 'Space between the Sun and Earth is almost empty, so heat transfers by radiation.' } },
      { q: { ar: 'الأسطح الداكنة (السوداء) ..............', en: 'Dark (black) surfaces ..........' }, o: [{ ar: 'تمتص الإشعاع الحراري بدرجة أكبر فتسخن أكثر', en: 'absorb radiant heat more and get hotter' }, { ar: 'تعكس معظم الإشعاع فلا تسخن', en: 'reflect most radiation and stay cool' }, { ar: 'لا تمتص ولا تعكس الإشعاع', en: 'neither absorb nor reflect radiation' }], r: 0, line: { ar: 'الأسطح السوداء تمتص الإشعاع أكثر، واللامعة تعكس معظمه.', en: 'Black surfaces absorb more radiation, shiny ones reflect most of it.' } },
      { q: { ar: 'الأسطح اللامعة بالنسبة للإشعاع الحراري ..............', en: 'Shiny surfaces, with respect to radiant heat, ..........' }, o: [{ ar: 'تعكس معظم الإشعاع فلا تسخن بدرجة كبيرة', en: 'reflect most radiation so they heat up less' }, { ar: 'تمتص معظم الإشعاع فتسخن بسرعة', en: 'absorb most radiation and heat quickly' }, { ar: 'توصّل الحرارة خلالها بسرعة', en: 'conduct heat through quickly' }], r: 0, line: { ar: 'الأسطح اللامعة عاكسة للإشعاع الحراري.', en: 'Shiny surfaces reflect radiant heat.' } },
      { q: { ar: 'الملعقة المعدنية تسخن أسرع من الخشبية عند وضعها في ماء يغلي لأن المعدن ..............', en: 'A metal spoon heats faster than a wooden one in boiling water because metal ..........' }, o: [{ ar: 'موصل جيد للحرارة', en: 'is a good conductor of heat' }, { ar: 'عازل جيد للحرارة', en: 'is a good heat insulator' }, { ar: 'كثافته أقل', en: 'has a lower density' }], r: 0, line: { ar: 'التوصيل الحراري للفلزات أعلى بكثير من الخشب.', en: 'Metals have much higher thermal conductivity than wood.' } },
      { q: { ar: 'أي مما يلي مثال على انتقال الحرارة بالحمل؟', en: 'Which of the following is an example of heat transfer by convection?' }, o: [{ ar: 'صعود الهواء الدافئ من سطح الأرض', en: 'Warm air rising from the Earth’s surface' }, { ar: 'تسخين طرف قضيب معدني', en: 'Heating the end of a metal rod' }, { ar: 'وصول حرارة الشمس إلى الأرض', en: 'The Sun’s heat reaching the Earth' }], r: 0, line: { ar: 'صعود الهواء الدافئ ونزول الهواء البارد هو تيار الحمل في الغازات.', en: 'Warm air rising and cool air sinking is the convection current in gases.' } },
      { q: { ar: 'عند لمس كتلة معدنية كانت في ماء يغلي ثم وضعت في ماء بارد فإن الحرارة تنتقل ..............', en: 'When a metal block taken from boiling water is put in cold water, heat transfers ..........' }, o: [{ ar: 'من الكتلة المعدنية إلى الماء البارد', en: 'from the metal block to the cold water' }, { ar: 'من الماء البارد إلى الكتلة المعدنية', en: 'from the cold water to the metal block' }, { ar: 'لا تنتقل حرارة', en: 'not at all' }], r: 0, line: { ar: 'الحرارة تنتقل من الجسم الأعلى في درجة الحرارة إلى الأقل.', en: 'Heat transfers from the hotter body to the colder one.' } }
    ]
  });
})();

/* ===== تجارب تفاعلية — الصف الثاني الإعدادي: الوحدة الأولى (المادة والطاقة) ===== */
(function () {
  var S = window.P2SIM, H = window.P2H;
  function T(isAr, ar, en) { return isAr ? ar : en; }

  /* --- حالات المادة: حركة الجسيمات في الحالات الثلاث --- */
  S.particles = function (st, isAr) {
    var mode = st.m || 'solid';
    var C = {
      solid: { gx: 9, gy: 5, sp: 24, jit: 1.1, dur: 1.7, col: '#2f8fe0', x0: 62, y0: 56, r: 6 },
      liquid: { gx: 8, gy: 4, sp: 28, jit: 3.2, dur: 1.15, col: '#19b5a5', x0: 60, y0: 70, r: 6 },
      gas: { gx: 6, gy: 3, sp: 42, jit: 8, dur: .8, col: '#7c5cff', x0: 56, y0: 48, r: 5 }
    }[mode];
    var s = '<rect x="18" y="20" width="264" height="140" rx="16" fill="#eef7fb" stroke="#9bb7c6" stroke-width="2"/>';
    var n = 0;
    for (var iy = 0; iy < C.gy; iy++) {
      for (var ix = 0; ix < C.gx; ix++) {
        var jx = ((ix * 7 + iy * 13) % 5 - 2) * (mode === 'solid' ? .7 : 2);
        var jy = ((ix * 11 + iy * 5) % 5 - 2) * (mode === 'solid' ? .7 : 2);
        s += '<circle cx="' + (C.x0 + ix * C.sp + jx).toFixed(1) + '" cy="' + (C.y0 + iy * C.sp + jy).toFixed(1) +
          '" r="' + C.r + '" fill="' + C.col + '" opacity=".92" class="p2jig" style="--jx:' +
          (C.jit * (.6 + (n % 3) * .3)).toFixed(2) + 'px;--jy:' + (-C.jit * (.5 + (n % 4) * .25)).toFixed(2) +
          'px;--jd:' + (C.dur + (n % 5) * .07).toFixed(2) + 's;animation-delay:-' + ((n % 9) * .13).toFixed(2) + 's"/>';
        n++;
      }
    }
    var line = {
      solid: T(isAr,
        'قوى التجاذب بين الجسيمات قوية جدًا والمسافات بينها صغيرة جدًا، فلا تستطيع الجسيمات الحركة من موضعها بل تهتز في موضعها الثابت.',
        'Attraction between the particles is very strong and the gaps are very small, so the particles cannot move from place to place; they only vibrate in place.'),
      liquid: T(isAr,
        'قوى التجاذب ضعيفة نسبيًا والمسافات أكبر، فتتحرك الجسيمات بحرية أكبر مع بقائها متجاورة.',
        'Attraction is weaker and the gaps are larger, so the particles move more freely while staying close together.'),
      gas: T(isAr,
        'قوى التجاذب ضعيفة جدًا والمسافات كبيرة، فتتحرك جسيمات الغاز حركة عشوائية بحرية تامة.',
        'Attraction is very weak and the gaps are large, so gas particles move freely at random.')
    }[mode];
    var prop = {
      solid: T(isAr, 'شكل ثابت وحجم ثابت', 'fixed shape and fixed volume'),
      liquid: T(isAr, 'يأخذ شكل الإناء وحجمه ثابت', 'takes the shape of the container, volume stays the same'),
      gas: T(isAr, 'يأخذ شكل الإناء وحجمه، وقابل للانضغاط', 'takes the shape and volume of the container, and can be compressed')
    }[mode];
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: غيّر الحالة وشاهد حركة الجسيمات', 'Try it: change the state and watch the particles')) +
      H.row(T(isAr, 'الحالة الفيزيائية', 'Physical state'),
        H.btn('particles', 'm', 'solid', T(isAr, 'صلبة', 'Solid'), mode === 'solid') +
        H.btn('particles', 'm', 'liquid', T(isAr, 'سائلة', 'Liquid'), mode === 'liquid') +
        H.btn('particles', 'm', 'gas', T(isAr, 'غازية', 'Gas'), mode === 'gas')) +
      H.st(s, 180) +
      H.res('<p class="win">' + prop + '</p><p>' + line + '</p>') + '</div>';
  };

  /* --- منحنى تسخين الماء --- */
  S.heatcurve = function (st, isAr) {
    var k = Math.max(0, Math.min(3, st.k || 0));
    var P = [
      { x: 34, y: 132, t: -10, ar: 'ترتفع درجة حرارة الثلج تدريجيًا حتى تصل إلى درجة الانصهار 0°س.', en: 'The ice warms up gradually until it reaches the melting point, 0 C.' },
      { x: 96, y: 104, t: 0, ar: 'عند درجة الانصهار يبدأ الثلج في التحول إلى ماء، وتبقى درجة الحرارة ثابتة حتى يتم الانصهار الكامل.', en: 'At the melting point the ice starts turning into water and the temperature stays constant until it has all melted.' },
      { x: 240, y: 40, t: 100, ar: 'باستمرار اكتساب الماء مزيدًا من الطاقة الحرارية ترتفع درجة حرارته تدريجيًا حتى تصل إلى درجة الغليان 100°س.', en: 'As the water keeps gaining heat its temperature rises gradually until it reaches the boiling point, 100 C.' },
      { x: 288, y: 40, t: 100, ar: 'تبقى درجة حرارة الماء والبخار ثابتة حتى يتم التبخر الكامل.', en: 'The temperature of the water and the steam stays constant until all of it has evaporated.' }
    ];
    var cur = P[k];
    var s = '<rect width="300" height="196" fill="#eef7fb" rx="14"/>';
    s += '<line x1="26" y1="150" x2="290" y2="150" stroke="#9bb7c6" stroke-width="2"/>';
    s += '<line x1="26" y1="150" x2="26" y2="26" stroke="#9bb7c6" stroke-width="2"/>';
    s += '<line x1="26" y1="104" x2="290" y2="104" stroke="#ffd34d" stroke-width="1.5" stroke-dasharray="5 5"/>';
    s += '<line x1="26" y1="40" x2="290" y2="40" stroke="#e8554e" stroke-width="1.5" stroke-dasharray="5 5"/>';
    s += '<text x="286" y="100" font-size="10" fill="#8a8486" text-anchor="end">0&#176;</text>';
    s += '<text x="286" y="36" font-size="10" fill="#8a8486" text-anchor="end">100&#176;</text>';
    s += '<polyline points="34,132 96,104 176,104 240,40 288,40" fill="none" stroke="#19b5a5" stroke-width="3.5" stroke-linejoin="round"/>';
    s += '<circle cx="' + cur.x + '" cy="' + cur.y + '" r="8" fill="#f08a24" stroke="#fff" stroke-width="2" class="p2pop"/>';
    /* كأس صغير يوضح الحالة */
    var st1 = k === 0 ? T(isAr, 'ثلج', 'Ice') : (k === 1 ? T(isAr, 'انصهار', 'Melting') : (k === 2 ? T(isAr, 'ماء يسخن', 'Water heating') : T(isAr, 'غليان', 'Boiling')));
    s += '<rect x="34" y="162" width="46" height="26" rx="5" fill="#fff" stroke="#251f21" stroke-width="2"/>';
    var fill = k === 0 ? '#cfe9f6' : (k === 3 ? '#dff1ff' : '#7cc6f0');
    s += '<rect x="37" y="176" width="40" height="9" fill="' + fill + '"/>';
    if (k === 0) s += '<rect x="40" y="170" width="10" height="8" fill="#e8f6ff" stroke="#9bb7c6"/><rect x="55" y="170" width="10" height="8" fill="#e8f6ff" stroke="#9bb7c6"/>';
    if (k === 3) s += '<circle cx="48" cy="168" r="3" fill="#fff" class="p2rise"/><circle cx="62" cy="172" r="2.5" fill="#fff" class="p2rise" style="animation-delay:-1s"/>';
    s += '<text x="94" y="182" font-size="12" font-weight="700" fill="#251f21">' + st1 + '</text>';
    s += '<text x="176" y="22" font-size="12" font-weight="700" fill="#0f8c80" text-anchor="middle">' + T(isAr, 'الزمن ←', 'Time') + '</text>';
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: سخّن الثلج خطوة خطوة وراقب منحنى التسخين', 'Try it: heat the ice step by step and follow the heating curve')) +
      '<div class="crow">' + (k < 3 ? H.btn('heatcurve', 'k', String(k + 1), T(isAr, 'سخّن أكثر', 'Heat more'), true) : '') +
      H.btn('heatcurve', 'k', '0', T(isAr, 'أعد من البداية', 'Start again'), false) + '</div>' +
      H.st(s, 196) +
      H.res('<p class="win">' + T(isAr, 'درجة الحرارة الآن: ', 'Temperature now: ') + '<bdi>' + cur.t + '</bdi>' + T(isAr, '°س', ' C') + '</p><p>' + T(isAr, cur.ar, cur.en) + '</p>') +
      '</div>';
  };

  /* --- العوامل المؤثرة في التغير في درجة الحرارة (كتلة/نوع المادة) --- */
  S.specheat = function (st, isAr) {
    var mat = st.mat || 'oil', mass = st.mass || '1';
    var dT = mat === 'oil' ? 20 : (mass === 'half' ? 10 : 5);
    var label = (mat === 'oil' ? T(isAr, 'زيت', 'Oil') : T(isAr, 'ماء', 'Water')) + ' ' +
      (mass === 'half' ? T(isAr, '½ كجم', '0.5 kg') : T(isAr, '1 كجم', '1 kg'));
    function panel(x, name, val, col) {
      var bw = Math.round(val / 20 * 70);
      var o = '<rect x="' + x + '" y="30" width="104" height="112" rx="10" fill="#fff" stroke="#d8d4d4" stroke-width="2"/>';
      o += '<text x="' + (x + 52) + '" y="50" font-size="11" font-weight="700" fill="#251f21" text-anchor="middle">' + name + '</text>';
      o += '<rect x="' + (x + 16) + '" y="62" width="' + bw + '" height="26" rx="6" fill="' + col + '" class="p2grow" style="--g0:.05"/>';
      o += '<line x1="' + (x + 16) + '" y1="62" x2="' + (x + 16) + '" y2="88" stroke="#d8d4d4" stroke-width="2"/>';
      o += '<text x="' + (x + 52) + '" y="116" font-size="13" font-weight="800" fill="#0f8c80" text-anchor="middle" direction="ltr">+' + val + T(isAr, '°س', ' C') + '</text>';
      return o;
    }
    var s = '<rect width="300" height="156" fill="#eef7fb" rx="14"/>';
    s += panel(20, T(isAr, 'ماء 1 كجم (مرجع)', 'Water 1 kg (reference)'), 5, '#2f8fe0');
    s += panel(176, label, dT, mat === 'oil' ? '#f08a24' : '#2f8fe0');
    s += '<text x="150" y="24" font-size="11" fill="#585254" text-anchor="middle">' + T(isAr, 'نفس كمية الحرارة ونفس المدة', 'Same amount of heat, same time') + '</text>';
    var line = mat === 'oil'
      ? T(isAr, 'ترتفع درجة حرارة كتلة من الزيت بدرجة أكبر من كتلة مساوية من الماء عند اكتسابهما نفس كمية الحرارة، لأن الحرارة النوعية للماء أعلى.',
        'A mass of oil rises more in temperature than an equal mass of water given the same heat, because the specific heat of water is higher.')
      : (mass === 'half'
        ? T(isAr, 'عند تسخين كتلتين مختلفتين من المادة نفسها لنفس المدة بنفس المصدر الحراري، يكون التغير في درجة حرارة الكتلة الأصغر أكبر، لأن الطاقة تتوزع على عدد أقل من الجسيمات.',
          'Heating two different masses of the same substance for the same time with the same heater gives a bigger temperature change in the smaller mass, because the energy is shared among fewer particles.')
        : T(isAr, 'هذه هي الحالة المرجعية: كتلة 1 كجم من الماء. غيّر المادة أو الكتلة وقارن.', 'This is the reference case: 1 kg of water. Change the material or the mass and compare.'));
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: غيّر المادة والكتلة وشاهد مقدار التغير في درجة الحرارة', 'Try it: change the material and the mass and watch the temperature change')) +
      H.row(T(isAr, 'نوع المادة', 'Material'),
        H.btn('specheat', 'mat', 'water', T(isAr, 'ماء', 'Water'), mat === 'water') +
        H.btn('specheat', 'mat', 'oil', T(isAr, 'زيت', 'Oil'), mat === 'oil')) +
      H.row(T(isAr, 'الكتلة', 'Mass'),
        H.btn('specheat', 'mass', '1', T(isAr, '1 كجم', '1 kg'), mass === '1') +
        H.btn('specheat', 'mass', 'half', T(isAr, '½ كجم', '0.5 kg'), mass === 'half')) +
      H.st(s, 156) + H.res('<p>' + line + '</p>') + '</div>';
  };

  /* --- طرق انتقال الحرارة: توصيل / حمل / إشعاع --- */
  S.heatways = function (st, isAr) {
    var w = st.w || 'cond', mat = st.mat || 'metal';
    var tabs = H.row(T(isAr, 'طريقة الانتقال', 'Transfer method'),
      H.btn('heatways', 'w', 'cond', T(isAr, 'التوصيل', 'Conduction'), w === 'cond') +
      H.btn('heatways', 'w', 'conv', T(isAr, 'الحمل', 'Convection'), w === 'conv') +
      H.btn('heatways', 'w', 'rad', T(isAr, 'الإشعاع', 'Radiation'), w === 'rad'));
    var s = '', line = '', extra = '';
    if (w === 'cond') {
      var metal = mat === 'metal';
      s = '<rect width="300" height="180" fill="#eef7fb" rx="14"/>';
      /* كأس مفتوح من أعلى */
      s += '<path d="M70 62 v72 a10 10 0 0 0 10 10 h140 a10 10 0 0 0 10-10 v-72" fill="#fff" stroke="#251f21" stroke-width="2.5"/>';
      s += '<rect x="73" y="96" width="154" height="46" fill="#7cc6f0" opacity=".85"/>';
      /* مصدر الحرارة تحت الكأس */
      s += '<path d="M110 150 l8 14 l8-14 l8 14 l8-14 l8 14 l8-14 l8 14 l8-14" fill="none" stroke="#e8554e" stroke-width="3" stroke-linejoin="round"/>';
      s += '<circle cx="126" cy="120" r="3" fill="#fff" class="p2rise"/><circle cx="150" cy="124" r="3" fill="#fff" class="p2rise" style="animation-delay:-.8s"/><circle cx="172" cy="118" r="3" fill="#fff" class="p2rise" style="animation-delay:-1.4s"/>';
      /* الملعقة */
      var col = metal ? '#9aa6b2' : (mat === 'wood' ? '#a9793f' : '#7c5cff');
      s += '<rect x="146" y="40" width="10" height="102" rx="5" fill="' + col + '" stroke="#251f21" stroke-width="1.5"/>';
      if (metal) {
        for (var i = 0; i < 5; i++) {
          s += '<rect x="147" y="' + (46 + i * 12) + '" width="8" height="11" rx="3" fill="#e8554e" opacity="' + (0.35 + i * 0.14).toFixed(2) + '" class="p2mv" style="--fx:0px;--fy:26px;--tx:0px;--ty:0px;--fo:0"/>';
        }
      }
      s += '<text x="170" y="52" font-size="11" font-weight="700" fill="' + (metal ? '#b3242f' : '#0f8c80') + '">' + (metal ? T(isAr, 'ساخنة', 'hot') : T(isAr, 'باردة', 'cool')) + '</text>';
      line = metal
        ? T(isAr, 'الملعقة المعدنية فقط هي التي تسخن عند لمس طرفها، لأن الحرارة تنتقل خلال الأجسام الصلبة من نقطة إلى أخرى دون أن تنتقل الجسيمات نفسها من موضعها.',
          'Only the metal spoon gets hot at its handle: heat travels through solids from point to point without the particles themselves moving along.')
        : T(isAr, 'الخشب والبلاستيك عوازل حرارية: التوصيل الحراري فيها منخفض جدًا، فلا تسخن أطرافها مثل المعدن.',
          'Wood and plastic are thermal insulators: their conduction is very low, so their handles do not heat up like metal.');
      extra = H.row(T(isAr, 'مادة الملعقة', 'Spoon material'),
        H.btn('heatways', 'mat', 'metal', T(isAr, 'معدن', 'Metal'), mat === 'metal') +
        H.btn('heatways', 'mat', 'wood', T(isAr, 'خشب', 'Wood'), mat === 'wood') +
        H.btn('heatways', 'mat', 'plastic', T(isAr, 'بلاستيك', 'Plastic'), mat === 'plastic'));
    } else if (w === 'conv') {
      s = '<rect width="300" height="180" fill="#eef7fb" rx="14"/>';
      s += '<path d="M70 34 h160 v104 a12 12 0 0 1-12 12 H82 a12 12 0 0 1-12-12 z" fill="#fff" stroke="#251f21" stroke-width="2"/>';
      s += '<rect x="73" y="70" width="154" height="77" fill="#8fd0f2" opacity=".8"/>';
      s += '<rect x="120" y="140" width="60" height="6" rx="3" fill="#e8554e"/>';
      for (var c = 0; c < 4; c++) {
        s += '<circle cx="' + (110 + c * 22) + '" cy="132" r="5" fill="#7c5cff" class="p2rise" style="animation-delay:-' + (c * .55).toFixed(2) + 's"/>';
        s += '<circle cx="' + (120 + c * 20) + '" cy="86" r="4.5" fill="#2f8fe0" class="p2rise" style="animation-delay:-' + (1.1 + c * .45).toFixed(2) + 's"/>';
      }
      s += '<path d="M236 128 v-44" stroke="#19b5a5" stroke-width="3" fill="none" marker-end="url(#p2ar)"/>';
      s += '<defs><marker id="p2ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#19b5a5"/></marker></defs>';
      s += '<text x="244" y="86" font-size="11" fill="#0f8c80">' + T(isAr, 'دافئ يصعد', 'warm rises') + '</text>';
      s += '<text x="244" y="134" font-size="11" fill="#0f8c80">' + T(isAr, 'بارد يهبط', 'cool sinks') + '</text>';
      line = T(isAr, 'عند تسخين الجزء السفلي من السائل تزداد طاقة حركة جسيماته فتتباعد ويقل كثافته فيصعد إلى أعلى، ويحل محله الجزء الأبرد الأكثر كثافة فيهبط إلى أسفل، فتتكون تيارات الحمل.',
        'Heating the bottom of a liquid speeds its particles up, they spread out, the liquid becomes less dense and rises, and the cooler denser part sinks in its place: that is the convection current.');
    } else {
      s = '<rect width="300" height="180" fill="#eef7fb" rx="14"/>';
      s += '<circle cx="54" cy="52" r="24" fill="#ffc83d" class="p2beam"/>';
      for (var r = 0; r < 5; r++) {
        s += '<line x1="' + (84 + r * 6) + '" y1="' + (30 + r * 22) + '" x2="' + (128 + r * 6) + '" y2="' + (44 + r * 22) + '" stroke="#f0a800" stroke-width="3" stroke-linecap="round" opacity=".8"/>';
      }
      s += '<rect x="150" y="46" width="46" height="92" rx="8" fill="#3b3a3c" stroke="#251f21" stroke-width="2"/>';
      s += '<text x="173" y="152" font-size="10" fill="#585254" text-anchor="middle">' + T(isAr, 'سطح داكن', 'dark') + '</text>';
      s += '<rect x="216" y="46" width="46" height="92" rx="8" fill="#e6e9ec" stroke="#9bb7c6" stroke-width="2"/>';
      s += '<text x="239" y="152" font-size="10" fill="#585254" text-anchor="middle">' + T(isAr, 'سطح لامع', 'shiny') + '</text>';
      s += '<text x="173" y="76" font-size="16" font-weight="800" fill="#e8554e" text-anchor="middle">' + T(isAr, 'يسخن', 'hot') + '</text>';
      s += '<text x="239" y="76" font-size="16" font-weight="800" fill="#2f8fe0" text-anchor="middle">' + T(isAr, 'لا يسخن', 'cool') + '</text>';
      line = T(isAr, 'الحرارة تنتقل من الشمس إلى الأرض بالإشعاع دون وسط مادي. والأسطح الداكنة تمتص الإشعاع الحراري بدرجة أكبر وتسخن أكثر، أما الأسطح اللامعة فتعكس معظم الإشعاع ولا تسخن بدرجة كبيرة.',
        'Heat reaches the Earth from the Sun by radiation with no material in between. Dark surfaces absorb more and get hotter; shiny surfaces reflect most of the radiation and stay cooler.');
    }
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: اختر طريقة الانتقال وشاهد كيف تنتقل الحرارة', 'Try it: pick a transfer method and watch the heat move')) +
      tabs + (w === 'cond' ? extra : '') + H.st(s, 180) + H.res('<p>' + line + '</p>') + '</div>';
  };
})();
