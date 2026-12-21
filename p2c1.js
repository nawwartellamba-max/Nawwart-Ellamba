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
        ul: [
          { ar: 'يحاول العلماء ملاحظة الأنماط والخواص المشتركة للمواد من حولنا، وهذا يسهّل تصنيف المواد ودراستها، مثل تصنيف العناصر الكيميائية وتصنيف الكائنات الحية.', en: 'Scientists try to observe patterns and common properties of the materials around us, which makes it easier to classify and study them, such as the classification of the chemical elements and of living organisms.' },
          { ar: 'وتُصنَّف المادة حسب حالتها الفيزيائية إلى ثلاث حالات شائعة: الحالة الصلبة، والحالة السائلة، والحالة الغازية. وتختلف خواص المادة باختلاف حالتها الفيزيائية.', en: 'Matter is classified according to its physical state into three common states: solid, liquid and gas. The properties of matter differ according to its physical state.' }
        ],
        def: { t: { ar: 'المادة', en: 'Matter' }, d: { ar: 'كل ما له كتلة ويشغل حيزًا من الفراغ.', en: 'Anything that has mass and occupies space.' } },
        note: [{ ar: 'معرفة متراكمة', en: 'Cumulative knowledge' }, { ar: 'كتلة المادة مقدار ثابت لا يتغير من مكان إلى آخر.', en: 'The mass of a substance is a constant quantity that does not change from one place to another.' }]
      },
      {
        h: { ar: 'الشكل والانسيابية', en: 'Shape and fluidity' },
        ul: [
          { ar: 'المادة الصلبة مثل الخشب والحديد لها شكل ثابت، وحجمها لا يتغير عند نقلها من مكان إلى آخر.', en: 'Solid matter such as wood and iron has a fixed shape, and its volume does not change when it is moved from one place to another.' },
          { ar: 'أما السوائل مثل الماء والزيت فيمكن سكبها من إناء إلى آخر وتأخذ شكل الإناء الذي يحتويها، ولكن حجمها يبقى كما هو.', en: 'Liquids such as water and oil can be poured from one container to another and take the shape of the container that holds them, but their volume stays the same.' },
          { ar: 'والغازات تشبه السوائل في الانسيابية، ويتغير شكلها حسب شكل الإناء الذي يحتويها؛ ولذلك تُصنَّف السوائل والغازات في مجموعة واحدة تُسمى المائعات.', en: 'Gases are similar to liquids in fluidity, and their shape changes with the shape of the container that holds them; that is why liquids and gases are classified in one group called fluids.' },
          { ar: 'ويختلف انسياب السوائل باختلاف لزوجتها، فاللزوجة هي مقاومة السائل للانسياب.', en: 'The flow of liquids varies according to their viscosity; viscosity is the resistance of a liquid to flow.' }
        ],
      },
      {
        h: { ar: 'الحجم والانضغاطية', en: 'Volume and compressibility' },
        ul: [
          { ar: 'عند وضع كميات متساوية من الهواء والماء والرمل الناعم في ثلاث حقن متماثلة، وسدّ فوهتها، ثم الضغط على المكبس تدريجيًا: يقل حجم الهواء بدرجة كبيرة، ويقل حجم الماء بدرجة صغيرة جدًا، ولا يتغير حجم الرمل تقريبًا.', en: 'When equal amounts of air, water and fine sand are put into three identical syringes with sealed nozzles and the pistons are pressed gradually, the volume of air decreases greatly, the volume of water decreases only very slightly, and the volume of sand hardly changes.' },
          { ar: 'والانضغاطية تعني إمكانية تغير حجم المادة بزيادة الضغط الواقع عليها، وهي خاصية واضحة في الغازات لأن المسافات بين جسيماتها كبيرة.', en: 'Compressibility means the possibility of changing the volume of matter by increasing the pressure exerted on it. It is clear in gases because the spaces between their particles are large.' }
        ],
        note: [{ ar: 'استنتاج', en: 'Conclusion' }, { ar: 'سلوك المادة يختلف باختلاف حالتها الفيزيائية: الصلب شكل ثابت وحجم ثابت، والسائل يأخذ شكل الإناء وحجمه ثابت، والغاز يأخذ شكل الإناء وحجم الإناء.', en: 'The behaviour of matter differs with its physical state: a solid has a fixed shape and volume, a liquid takes the shape of its container with a fixed volume, and a gas takes both the shape and the volume of its container.' }]
      },
      {
        h: { ar: 'الانتشار', en: 'Diffusion' },
        ul: [
          { ar: 'عند إضافة بلورات قليلة من برمنجنات البوتاسيوم إلى الماء في دورق زجاجي، تنتشر المادة البنفسجية اللون في الماء تدريجيًا حتى يتلون الماء كله.', en: 'When a few crystals of potassium permanganate are added to water in a glass flask, the purple substance spreads gradually through the water until the whole water is coloured.' },
          { ar: 'والانتشار هو انتقال جسيمات المادة من منطقة التركيز العالي إلى منطقة التركيز المنخفض، ويحدث بسرعة كبيرة في الغازات، وبسرعة متوسطة في السوائل، وبسرعة بطيئة جدًا في المواد الصلبة.', en: 'Diffusion is the movement of the particles of matter from a region of high concentration to a region of low concentration. It occurs very rapidly in gases, with an average speed in liquids, and very slowly in solids.' },
          { ar: 'وتعتمد سرعة الانتشار على درجة حرارة الوسط، كما أن سرعة الجزيئات الأقل كتلة أكبر من سرعة الجزيئات الأكبر كتلة.', en: 'The speed of diffusion depends on the temperature of the medium, and molecules of smaller mass move faster than molecules of greater mass.' }
        ],
      },
      {
        h: { ar: 'نموذج الجسيمات للمادة', en: 'The particle model of matter' },
        ul: [
          { ar: 'نتخيل أنفسنا في رحلة داخل المادة نتجول بين وحدات صغيرة جدًا تُسمى الجسيمات، ونتخيل الجسيمات ككرات صغيرة جدًا تُشكّل كل شيء مثل الماء والهواء وقطع المعادن.', en: 'Imagine a journey inside matter, wandering among tiny units called particles. Imagine particles as tiny spheres that make up everything, such as water, air and blocks of metals.' },
          { ar: 'ويمكننا تفسير الكثير من الخواص الفيزيائية للمادة في ضوء سلوك جسيماتها.', en: 'Many of the physical properties of matter can be explained in terms of the behaviour of its particles.' }
        ],
        note: [{ ar: 'معرفة متراكمة', en: 'Cumulative knowledge' }, { ar: 'الجسيمات قد تكون جزيئات أحادية الذرة أو عديدة الذرات، والجزيء عديد الذرات يتكون من ارتباط ذرتين أو أكثر بروابط كيميائية.', en: 'Particles may be monatomic or polyatomic molecules, and a polyatomic molecule is formed by the bonding of two or more atoms together by chemical bonds.' }]
      },
      {
        h: { ar: 'نظرية الجسيمات للمادة وافتراضاتها', en: 'The particle theory of matter and its assumptions' },
        ul: [
          { ar: 'يحاول العلماء دائمًا تفسير الظواهر الطبيعية المختلفة بوضع افتراضات لفهم كيفية عمل الأشياء، وعندما تنجح هذه الافتراضات في تفسير ظواهر كثيرة تتحول إلى نظرية علمية.', en: 'Scientists always try to explain natural phenomena by making assumptions, and when these assumptions succeed in explaining many phenomena they become a scientific theory.' },
          { ar: 'ومن النظريات التي نجحت في تفسير الكثير من سلوك المادة وخواصها نظرية الجسيمات للمادة.', en: 'One theory that succeeded in explaining much of the behaviour and properties of matter is the particle theory of matter.' },
          { ar: 'كل المادة تتكون من جسيمات صغيرة جدًا لا يمكن رؤيتها بالعين المجردة.', en: 'All matter is made up of particles so tiny that they cannot be seen with the naked eye.' },
          { ar: 'جسيمات المادة الواحدة متشابهة، وأنواعها تختلف من مادة إلى أخرى.', en: 'Particles of the same substance are identical, and their types differ from one substance to another.' },
          { ar: 'توجد قوى تجاذب بين جسيمات المادة، وتختزن الجسيمات طاقة وضع بسبب قوى التجاذب هذه.', en: 'There are forces of attraction between the particles of a substance, and the particles store potential energy because of these forces.' },
          { ar: 'توجد مسافات بين جسيمات المادة تختلف باختلاف حالتها الفيزيائية.', en: 'There are interparticle spaces between the particles of a substance that vary with its physical state.' },
          { ar: 'لجسيمات المادة طاقة حركة، فهي في حالة حركة مستمرة في خطوط مستقيمة، وتختلف طريقة حركتها وسرعتها باختلاف حالة المادة.', en: 'The particles of a substance have kinetic energy and are in continuous motion in straight lines, and their way of moving and their speed differ with the state of matter.' }
        ],
      },
      {
        h: { ar: 'تفسير خواص حالات المادة بنظرية الجسيمات', en: 'Explaining the properties of the states of matter' },
        ul: [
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
        ul: [
          { ar: 'عند وجود جسيمات كبيرة نسبيًا في المائعات، مثل الغبار في الهواء أو حبوب اللقاح في الماء، تحدث تصادمات بين جزيئات المائع وهذه الجسيمات، فتتحرك هذه الجسيمات حركة عشوائية في جميع الاتجاهات،', en: 'When relatively large particles are present in fluids, such as dust in air or pollen grains in water, collisions occur between the molecules of the fluid and these particles, making them' },
          { ar: 'وتُعرف هذه الظاهرة بالحركة البراونية نسبة إلى العالم براون الذي اكتشفها.', en: 'move randomly in all directions. This is known as Brownian motion, after the scientist Brown who discovered it.' }
        ],
      },
      {
        h: { ar: 'حالة البلازما', en: 'The plasma state' },
        ul: [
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
        ul: [
          { ar: 'نلاحظ في حياتنا اليومية تحولات كثيرة للمادة من حالة إلى أخرى عندما تكتسب أو تفقد كمية من الطاقة الحرارية.', en: 'In our daily life we observe many conversions of matter from one state to another when it gains or loses a quantity of thermal energy.' },
          { ar: 'وعند وضع قطع الثلج ومقياس الحرارة في كأس زجاجي وتسخينه بلطف مع التقليب على فترات متساوية وتسجيل قراءة مقياس الحرارة،', en: 'When pieces of ice and a thermometer are put in a glass beaker and heated gently with stirring at equal intervals while the reading is recorded, the relation between temperature and time is' },
          { ar: 'نرسم العلاقة بين درجة الحرارة والزمن فنحصل على منحنى تسخين الماء.', en: 'drawn and gives the heating curve of water.' }
        ],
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
        ul: [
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
        ul: [
          { ar: 'تحول المادة من حالة إلى أخرى عملية عكوسة، فالانصهار والتجمد عمليتان عكوسان، وكذلك التبخر والتكاثف.', en: 'The conversion of matter from one state to another is a reversible process: melting and freezing are reversible, and so are evaporation and condensation.' },
          { ar: 'وتحول المادة من حالة إلى أخرى تغير فيزيائي لا يصحبه تغير في تركيب جزيئاتها ولا تكوّن مواد جديدة، فجزيئات الماء لا تتحلل إلى هيدروجين وأكسجين عند تغير حالتها الفيزيائية.', en: 'The conversion of a substance from one state to another is a physical change that is not accompanied by a change in the composition of its molecules or the formation of new substances: water molecules do not break down into hydrogen and oxygen when their state changes.' },
          { ar: 'أما التغيرات الكيميائية فيحدث فيها تغير في تركيب المادة وتتكون مواد جديدة.', en: 'In chemical changes the composition of the substance changes and new substances are formed.' },
          { ar: 'ويتكاثف بخار الماء عندما يفقد الحرارة بملامسة سطح بارد فيتحول إلى قطرات ماء كما في الندى على أوراق النباتات، ويتجمد الماء في فريزر الثلاجة عندما يفقد الطاقة الحرارية.', en: 'Water vapour condenses when it loses heat by touching a cold surface and turns into droplets, as in dew on plant leaves, and water freezes in the freezer when it loses thermal energy.' }
        ],
      },
      {
        h: { ar: 'التسامي والترسيب', en: 'Sublimation and deposition' },
        ul: [
          { ar: 'تغير المادة من الحالة الصلبة إلى الحالة الغازية مباشرة دون المرور بالحالة السائلة يُعرف بالتسامي، مثل تسامي الثلج الجاف (ثاني أكسيد الكربون في حالته الصلبة) وتسامي عنصر اليود.', en: 'The change of matter from the solid state directly to the gaseous state without passing through the liquid state is known as sublimation, as in the sublimation of dry ice (solid carbon dioxide) and of iodine.' },
          { ar: 'وتغير المادة من الحالة الغازية إلى الحالة الصلبة مباشرة دون المرور بالحالة السائلة يُعرف بالترسيب، مثل تكون الصقيع.', en: 'The change of a substance from the gaseous state directly to the solid state without passing through the liquid state is known as deposition, as in the formation of frost.' }
        ],
      },
      {
        h: { ar: 'الغليان والتبخر', en: 'Boiling and evaporation' },
        ul: [
          { ar: 'في عملية الغليان يتحول السائل إلى بخار عند درجة حرارة معينة تُسمى درجة الغليان، وعندها تنكسر الروابط بين جزيئات السائل وتتكون فقاعات هوائية داخل السائل.', en: 'In boiling the liquid turns into vapour at a certain temperature called the boiling point, at which the bonds between the molecules of the liquid break down and bubbles form inside the liquid.' },
          { ar: 'أما التبخر فيحدث عند درجات حرارة أقل من درجة الغليان، حيث تتبخر جزيئات سطح السائل دون تكوين فقاعات هوائية، لأنها تكتسب طاقة حرارية من الوسط المحيط تمكنها من التغلب على قوى التجاذب مع بقية جزيئات الماء والهروب إلى الهواء والتحول إلى الحالة الغازية، كما في جفاف الملابس المبللة.', en: 'Evaporation occurs at temperatures below the boiling point: molecules at the surface of the liquid escape into the air without forming bubbles, because they gain thermal energy from the surrounding medium that lets them overcome the attractive forces of the other molecules, as when wet clothes dry.' }
        ],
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
        ul: [
          { ar: 'النظام هو أي جزء من الكون تحت الدراسة، وتُلاَحَظ فيه التغيرات في الطاقة والمادة، ولكل نظام حدود تفصله عن الوسط المحيط،', en: 'A system is any part of the universe under study, where changes in energy and matter are observed.' },
          { ar: 'وقد تكون المادة في النظام صلبة أو سائلة أو غازية أو خليطًا منها.', en: 'Every system has a boundary that separates it from the surroundings, and the matter in it may be solid, liquid, gas or a mixture.' },
          { ar: 'النظام المفتوح: يتبادل الطاقة والمادة مع الوسط المحيط.', en: 'Open system: exchanges both energy and matter with the surroundings.' },
          { ar: 'النظام المغلق: يتبادل الطاقة فقط مع الوسط المحيط ولا يتبادل المادة.', en: 'Closed system: exchanges only energy with the surroundings, not matter.' },
          { ar: 'النظام المعزول: لا يتبادل الطاقة ولا المادة مع الوسط المحيط.', en: 'Isolated system: exchanges neither energy nor matter with the surroundings.' }
        ],
        note: [{ ar: 'أمثلة للتصنيف', en: 'Classification examples' }, { ar: 'الإناء المفتوح به ماء يغلي نظام مفتوح، وعلبة مشروب غازي موضوعة في الثلج نظام مغلق، والترمس (الزجاجة الحافظة للحرارة) به مشروب ساخن نظام معزول.', en: 'An open container of boiling water is an open system, a soft drink can placed in ice is a closed system, and a thermos flask holding a hot drink is an isolated system.' }]
      },
      {
        h: { ar: 'مفهوم الطاقة الداخلية ودرجة الحرارة', en: 'Internal energy and temperature' },
        ul: [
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
        ul: [
          { ar: 'يمكن الاستدلال على انتقال الحرارة من نظام أو إليه من خلال التغير في درجة حرارته، فاكتساب الحرارة يرفع درجة الحرارة وفقدها يخفضها.', en: 'Heat transfer to or from a system can be inferred from the change in its temperature: gaining heat raises the temperature and losing heat lowers it.' },
          { ar: 'ويتوقف مقدار التغير في درجة الحرارة على ثلاثة عوامل:', en: 'The amount of change depends on three factors:' },
          { ar: 'كتلة المادة: عند تسخين كتلتين مختلفتين من المادة نفسها لنفس المدة بنفس المصدر الحراري، يكون التغير في درجة حرارة الكتلة الأصغر أكبر، لأن الطاقة الحرارية تتوزع على عدد أقل من الجسيمات فيزداد متوسط طاقة حركتها بدرجة أكبر.', en: 'Mass of the substance: when two different masses of the same substance are heated for the same time by the same source, the change in temperature is greater for the smaller mass, because the thermal energy is distributed over fewer particles so their average kinetic energy increases more.' },
          { ar: 'نوع المادة: عند تسخين كتلتين متساويتين من مادتين مختلفتين لنفس المدة، يختلف مقدار التغير في درجة الحرارة، فترتفع درجة حرارة كتلة من الزيت بدرجة أكبر من كتلة مساوية من الماء عند اكتسابهما نفس كمية الحرارة.', en: 'Type of the substance: equal masses of different substances heated for the same time change temperature by different amounts; a mass of oil rises more than an equal mass of water when both gain the same quantity of heat.' },
          { ar: 'حالة المادة: عند تسخين كتلتين متساويتين من الماء والجليد لنفس المدة، يكون التغير في درجة حرارة الجليد أكبر من التغير في درجة حرارة الماء.', en: 'State of the substance: equal masses of water and ice heated for the same time change temperature by different amounts; the temperature of ice rises more than that of an equal mass of water.' }
        ],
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
        ul: [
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
        ul: [
          { ar: 'عند وضع ملاعق من المعدن والخشب والبلاستيك في كأس بها ماء يغلي، نجد أن الملعقة المعدنية فقط هي التي تسخن عند لمس طرفها، وهذا لأن الحرارة تنتقل خلال الأجسام الصلبة على طولها من نقطة إلى أخرى،', en: 'When metal, wood and plastic spoons are put in a beaker of boiling water, only the metal spoon feels hot at its tip, because heat transfers through solid objects along their length from one' },
          { ar: 'أو من الجسم الأعلى في درجة الحرارة إلى الجسم الأقل، وتُسمى هذه الطريقة التوصيل الحراري.', en: 'point to another, or from the hotter object to the colder one; this is thermal conduction.' },
          { ar: 'وتفسير ذلك بنظرية الجسيمات: عند تسخين أحد طرفي قضيب معدني يزداد متوسط طاقة الحركة لجسيماته فتهتز بدرجة أكبر، وينتقل جزء من طاقة هذه الجسيمات عند تصادمها بالجسيمات المجاورة فتزداد طاقة حركتها،', en: 'According to the particle theory: when one end of a metal rod is heated, the average kinetic energy of its particles increases and they vibrate more; part of their energy is transferred' },
          { ar: 'وبالطريقة نفسها ينتقل جزء من الطاقة إلى الجسيمات التالية دون أن تنتقل الجسيمات نفسها من موضعها.', en: 'when they collide with neighbouring particles, increasing their kinetic energy, and so on along the rod, without the particles moving from their positions.' }
        ],
      },
      {
        h: { ar: 'الموصلات والعوازل الحرارية', en: 'Thermal conductors and insulators' },
        ul: [
          { ar: 'التوصيل الحراري مقياس لمدى قدرة المادة على توصيل الحرارة خلالها، والمواد تختلف في توصيلها الحراري.', en: 'Thermal conductivity is a measure of how well a substance conducts heat through it, and substances differ in it.' },
          { ar: 'فالفلزات موصلات جيدة للحرارة وتُسمى موصلات حرارية، والمواد ذات التوصيل الحراري المنخفض جدًا مثل الخشب والبلاستيك تُعد موصلات رديئة للحرارة وتُسمى عوازل حرارية.', en: 'Metals are good conductors of heat and are called thermal conductors; substances with very low thermal conductivity, such as wood and plastic, are thermal insulators.' },
          { ar: 'الماس هو أفضل موصل حراري بين العناصر الطبيعية، ويأتي بعده الفضة ثم النحاس.', en: 'Diamond is the best thermal conductor among the natural elements, followed by silver then copper.' },
          { ar: 'أواني الطهي تُصنع من الفلزات لتوصيلها الحراري العالي، وأيديها تُصنع من البلاستيك أو الخشب لتوصيلها الحراري المنخفض.', en: 'Cooking utensils are made of metals because of their high thermal conductivity, while their handles are made of plastic or wood because of their low thermal conductivity.' },
          { ar: 'يُفضّل استخدام عوازل حرارية مثل ألواح البوليسترين بين الطوب المفرغ عند بناء جدران المباني، لمنع التغير السريع في درجة الحرارة داخل المباني عند تغير درجة الحرارة خارجها، وهذا يقلل تكلفة التكييف.', en: 'Thermal insulators such as polystyrene panels are used between hollow clay bricks in building walls to prevent rapid temperature changes inside buildings when the outside temperature changes, which reduces air-conditioning costs.' },
          { ar: 'الأجهزة الإلكترونية مثل الحواسيب والهواتف الذكية بها أنظمة تبريد تستخدم موصلات حرارية جيدة مثل الفضة لتصريف الحرارة المتولدة في المكونات الداخلية، والتي قد تؤدي إلى ضعف الأداء أو تلف الجهاز.', en: 'Electronic devices such as computers and smartphones have cooling systems that use good thermal conductors such as silver to dissipate the heat generated in their internal components, which could otherwise cause poor performance or damage.' }
        ],
        note: [{ ar: 'تكامل مع علم المعادن', en: 'Integration with mineralogy' }, { ar: 'التوصيل الحراري للطمي (مادة الطوب) يساوي تقريبًا 20 ضعف التوصيل الحراري للهواء، ولذلك فإن الطوب المفرغ الذي يحتوي على فراغات هوائية يكون أفضل عزلًا للحرارة.', en: 'The thermal conductivity of clay is about 20 times that of air, so hollow bricks that contain air spaces insulate better.' }]
      },
      {
        h: { ar: 'ثانيًا: انتقال الحرارة بالحمل', en: 'Second: heat transfer by convection' },
        ul: [
          { ar: 'النسر يستطيع أن يظل محلقًا في الهواء دون أن يرفرف بجناحيه بفضل تيارات الهواء الدافئ الصاعدة من سطح الأرض، وتُسمى تيارات الحمل.', en: 'An eagle can stay aloft without flapping its wings thanks to warm air currents rising from the Earth’s surface, called convection currents.' },
          { ar: 'وعند تسخين كأس به ماء مع إضافة بلورة من برمنجنات البوتاسيوم نلاحظ صعود الماء الملون الساخن إلى أعلى ونزول الماء البارد الأكثر كثافة إلى أسفل، فتتكون تيارات الحمل.', en: 'When a beaker of water is heated with a crystal of potassium permanganate added, the coloured hot water rises and the colder, denser water sinks, forming convection currents.' },
          { ar: 'وتفسير ذلك: عند تسخين الجزء السفلي من السائل أو الغاز تزداد طاقة حركة جسيماته فتتباعد عن بعضها ويقل كثافته فيصعد إلى أعلى، ويحل محله الجزء الأبرد الأكثر كثافة فيهبط إلى أسفل، فتستمر دورة تيارات الحمل وينتقل معها جزء كبير من الحرارة.', en: 'The explanation: when the lower part of a liquid or gas is heated, its particles move faster and move further apart, its density falls and it rises, while the colder denser part sinks, so the convection cycle continues and carries heat with it.' }
        ],
      },
      {
        h: { ar: 'ثالثًا: انتقال الحرارة بالإشعاع', en: 'Third: heat transfer by radiation' },
        ul: [
          { ar: 'الحرارة تنتقل من الشمس إلى الأرض عبر الفضاء الخالي من المادة في صورة موجات كهرومغناطيسية، وتُسمى هذه الطريقة الإشعاع، وهي الطريقة الوحيدة التي تنتقل بها الحرارة دون الحاجة إلى وسط مادي.', en: 'Heat travels from the Sun to the Earth through the vacuum of space as electromagnetic waves; this method is radiation, the only method by which heat transfers without needing a material medium.' },
          { ar: 'وتختلف المواد في امتصاصها للإشعاع، فالأسطح الداكنة (السوداء) تمتص الإشعاع الحراري بدرجة أكبر وتسخن أكثر، أما الأسطح اللامعة فتعكس معظم الإشعاع ولا تسخن بدرجة كبيرة.', en: 'Materials differ in how they absorb radiation: dark (black) surfaces absorb radiant heat more and get hotter, while shiny surfaces reflect most of the radiation and heat up less.' }
        ],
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
  /* ===== p2-1-1 حالات المادة ===== */
  X.set('particles', {
    title: ['حالات المادة وحركة الجسيمات', 'States of matter and particle motion'],
    vb: '0 0 320 200',
    alt: ['جسيمات داخل إناء في الحالة الصلبة أو السائلة أو الغازية', 'Particles in a vessel in the solid, liquid or gas state'],
    body: function (st, ar) {
      var m = st.m || 'solid', s = '';
      s += K.rc(20, 24, 280, 150, { fill: '#fbfcfd', stroke: '#8a97a3', sw: 1.6, rx: 4 });
      s += K.rc(23, 118, 274, 53, { fill: m === 'gas' ? '#fbfcfd' : '#e8f1f7', stroke: 'none', rx: 2 });
      s += '<g class="p2x-ps"></g>';
      s += K.t(160, 190, ar ? ({ solid: 'صلبة: الجسيمات تهتز في مواضعها', liquid: 'سائلة: الجسيمات تتحرك وتنزلق', gas: 'غازية: حركة عشوائية سريعة' })[m] : ({ solid: 'solid: particles vibrate in place', liquid: 'liquid: particles slide past each other', gas: 'gas: fast random motion' })[m], { fs: 10, fw: 700, fill: C.line });
      return s;
    },
    init: function (el, st) {
      var m = st.m || 'solid', g = el.querySelector('.p2x-ps'), n = m === 'gas' ? 16 : m === 'liquid' ? 24 : 30, i, s = '';
      var P = [];
      for (i = 0; i < n; i++) {
        var x, y;
        if (m === 'solid') { x = 46 + (i % 6) * 38; y = 44 + Math.floor(i / 6) * 24; }
        else if (m === 'liquid') { x = 36 + (i % 6) * 42; y = 126 + Math.floor(i / 6) * 14; }
        else { x = 34 + (i * 53) % 250; y = 34 + (i * 37) % 128; }
        P.push({ x: x, y: y, hx: x, hy: y, vx: (i % 5 - 2) * 0.6 + 0.7, vy: (i % 3 - 1) * 0.5 + 0.4 });
        s += '<circle class="p2x-p" cx="' + x + '" cy="' + y + '" r="5" fill="' + (m === 'solid' ? '#2f6f9f' : m === 'liquid' ? '#1f6f5c' : '#5b5b8a') + '" opacity=".9"/>';
      }
      g.innerHTML = s;
      el.__P = P;
      el.__last = 0;
    },
    tick: function (el, sec, st) {
      var m = st.m || 'solid', P = el.__P, n = el.querySelectorAll('.p2x-p'), i;
      if (!P || !n.length) return;
      var dt = Math.min(0.05, sec - (el.__last || 0)); el.__last = sec;
      for (i = 0; i < n.length; i++) {
        var p = P[i];
        if (m === 'solid') { p.x = p.hx + 1.6 * Math.sin(sec * 9 + i); p.y = p.hy + 1.6 * Math.cos(sec * 7.5 + i); }
        else if (m === 'liquid') {
          p.x += p.vx * 26 * dt * 3; p.y += p.vy * 8 * dt * 3;
          if (p.x < 30 || p.x > 288) p.vx *= -1;
          if (p.y < 122 || p.y > 168) p.vy *= -1;
        } else {
          p.x += p.vx * 70 * dt; p.y += p.vy * 70 * dt;
          if (p.x < 28 || p.x > 292) p.vx *= -1;
          if (p.y < 30 || p.y > 168) p.vy *= -1;
        }
        n[i].setAttribute('cx', p.x.toFixed(1)); n[i].setAttribute('cy', p.y.toFixed(1));
      }
    },
    snd: function (key, val) {
      X.tone(val === 'solid' ? 220 : val === 'liquid' ? 330 : 460, 0.14, 'triangle', 0.04);
      X.hum(val === 'solid' ? 150 : val === 'liquid' ? 210 : 300, 0.014, 'particles');
    },
    quiz: [
      Q('لماذا يأخذ الغاز شكل الإناء وحجمه بينما يحتفظ السائل بحجمه؟',
        'Why does a gas take the shape and volume of its container while a liquid keeps its volume?',
        'لأن المسافات بين جسيمات الغاز كبيرة وقوى التجاذب بينها ضعيفة جدًا', 'because the gaps between gas particles are large and the attraction between them is very weak',
        'لأن جسيمات الغاز أكبر حجمًا من جسيمات السائل', 'because gas particles are bigger than liquid particles',
        'لأن جسيمات الغاز لا تتحرك', 'because gas particles do not move', 0,
        'قوى التجاذب بين جسيمات الغاز ضعيفة جدًا والمسافات كبيرة، فتتحرك بحرية وتشغل كل حجم الإناء، أما في السائل فالمسافات أصغر والجسيمات متجاورة فيبقى الحجم ثابتًا.',
        'Attraction between gas particles is very weak and the gaps are large, so they move freely and fill the container; in a liquid the gaps are smaller and the particles stay close, so the volume stays the same.'),
      Q('الجسيمات في الحالة الصلبة ..........',
        'In the solid state the particles ..........',
        'تهتز في مواضعها الثابتة ولا تنتقل من مكانها', 'vibrate in fixed positions and do not move from place to place',
        'تتحرك بحرية تامة في كل اتجاه', 'move completely freely in all directions',
        'تفقد حركتها تمامًا', 'lose their motion entirely', 0,
        'في الحالة الصلبة قوى التجاذب قوية جدًا والمسافات صغيرة، فتهتز الجسيمات حول مواضعها الثابتة دون أن تنتقل.',
        'In a solid the attraction is very strong and the gaps are small, so the particles vibrate about fixed positions without moving away.')
    ]
  });

  /* ===== p2-1-2 منحنى تسخين الماء ===== */
  X.set('heatcurve', {
    title: ['منحنى تسخين الماء', 'The heating curve of water'],
    vb: '0 0 320 220',
    alt: ['رسم بياني لدرجة الحرارة مع الزمن وكأس ماء', 'A temperature-time graph with a beaker of water'],
    body: function (st, ar) {
      var k = Math.max(0, Math.min(3, +(st.k || 0))), s = '';
      s += K.axes(46, 30, 240, 120, { xl: ar ? 'الزمن' : 'time', yl: ar ? 'درجة الحرارة' : 'temperature', ny: 4 });
      s += K.ln(46, 118, 286, 118, { stroke: '#c9a26b', sw: 1, dash: '5 5' });
      s += K.ln(46, 42, 286, 42, { stroke: '#9c3b34', sw: 1, dash: '5 5' });
      s += K.t(290, 121, '0°', { fs: 8.6, fill: C.soft, anchor: 'end' });
      s += K.t(290, 45, '100°', { fs: 8.6, fill: C.soft, anchor: 'end' });
      s += K.pa('M46 108 L86 88 L166 88 L246 42 L286 42', { stroke: C.green, sw: 2.4 });
      var pt = [[46, 108], [86, 88], [166, 88], [246, 42], [286, 42]][k];
      s += '<circle class="p2x-mk" cx="' + pt[0] + '" cy="' + pt[1] + '" r="6" fill="#a05a2c" stroke="#fff" stroke-width="1.6"/>';
      s += K.rc(200, 150, 44, 34, { fill: '#fff', stroke: '#8a97a3', sw: 1.4, rx: 3 });
      s += K.rc(203, 168, 38, 14, { fill: k === 0 ? '#dfeef8' : k === 3 ? '#cfe4f2' : '#bfe0f2', stroke: 'none' });
      if (k === 0) s += K.rc(206, 160, 10, 8, { fill: '#fff', stroke: '#c9d3da' }) + K.rc(220, 160, 10, 8, { fill: '#fff', stroke: '#c9d3da' });
      if (k === 3) for (var i = 0; i < 3; i++) s += K.ci(210 + i * 12, 160, 2.2, { fill: '#fff', stroke: '#9aa8b3', sw: .8, cls: 'p2x-vp' });
      s += K.t(222, 196, [ar ? 'ثلج' : 'ice', ar ? 'انصهار' : 'melting', ar ? 'ماء يسخن' : 'water heating', ar ? 'غليان' : 'boiling'][k], { fs: 10, fw: 700, fill: C.line });
      s += K.t(46, 210, ar ? 'المنحنى يوضح ثبات الحرارة عند الانصهار والغليان' : 'the curve shows constant temperature at melting and boiling', { fs: 9.4, fw: 600, fill: C.soft, anchor: 'start' });
      return s;
    },
    tick: function (el, sec) {
      var mk = el.querySelector('.p2x-mk');
      if (mk) mk.setAttribute('r', (5 + 1.6 * K.pulse(sec, 1.6)).toFixed(1));
      var vp = el.querySelectorAll('.p2x-vp'), i;
      for (i = 0; i < vp.length; i++) {
        var ph = ((sec * 0.6 + i * 0.3) % 1);
        vp[i].setAttribute('cy', (166 - ph * 30).toFixed(1));
        vp[i].setAttribute('opacity', (1 - ph).toFixed(2));
      }
    },
    snd: function (key, val) { X.tone(300 + (+val || 0) * 110, 0.1, 'sine', 0.04); },
    quiz: [
      Q('لماذا تبقى درجة الحرارة ثابتة أثناء انصهار الثلج؟',
        'Why does the temperature stay constant while the ice melts?',
        'لأن الطاقة الحرارية تُستهلك في تحويل الثلج إلى ماء لا في رفع الحرارة', 'because the heat energy goes into changing ice into water, not into raising the temperature',
        'لأن الثلج لا يكتسب طاقة', 'because the ice gains no energy',
        'لأن الترمومتر لا يقيس أثناء الانصهار', 'because the thermometer does not read during melting', 0,
        'عند درجة الانصهار تبقى درجة الحرارة ثابتة حتى يتم الانصهار الكامل، لأن الطاقة المكتسبة تُستخدم في تغيير الحالة.',
        'At the melting point the temperature stays constant until all the ice has melted, because the energy gained is used to change state.'),
      Q('أي جزء من المنحنى يمثل تصاعد درجة حرارة الماء السائل؟',
        'Which part of the curve shows the liquid water heating up?',
        'الجزء المائل بين 0°س و100°س', 'the sloping part between 0 and 100 C',
        'الجزء الأفقي عند 0°س', 'the flat part at 0 C',
        'الجزء الأفقي عند 100°س', 'the flat part at 100 C', 0,
        'بعد تمام الانصهار تبدأ درجة حرارة الماء في الارتفاع تدريجيًا حتى تصل إلى درجة الغليان 100°س.',
        'Once melting is complete the water temperature rises gradually until it reaches the boiling point, 100 C.')
    ]
  });
  /* ===== p2-1-3 الطاقة الداخلية ودرجة الحرارة ===== */
  X.set('specheat', {
    title: ['الحرارة النوعية والكتلة', 'Specific heat and mass'],
    vb: '0 0 320 232',
    alt: ['ميزان حرارة وكأسا ماء وزيت مع مقارنة الارتفاع الحراري', 'A thermometer and two vessels comparing temperature rise'],
    body: function (st, ar) {
      var mat = st.mat || 'oil', mass = st.mass || '1', s = '';
      var dT = mat === 'oil' ? 20 : (mass === 'half' ? 10 : 5);
      var lab = (mat === 'oil' ? (ar ? 'زيت' : 'oil') : (ar ? 'ماء' : 'water')) + ' · ' + (mass === 'half' ? (ar ? '½ كجم' : '0.5 kg') : (ar ? '1 كجم' : '1 kg'));
      s += K.rc(18, 22, 128, 108, { fill: '#fbfcfd', stroke: '#8a97a3', sw: 1.4, rx: 4 });
      s += K.rc(24, 74, 116, 50, { fill: mat === 'oil' ? '#e8d9a8' : '#dfeef8', stroke: 'none' });
      for (var i = 0; i < 8; i++) s += K.ci(34 + (i * 37) % 96, 84 + (i * 29) % 34, 1.8, { fill: mat === 'oil' ? '#a08a2c' : '#2f6f9f', op: .7, cls: 'p2x-pt' });
      s += K.t(82, 142, lab, { fs: 10, fw: 700, fill: C.ink });
      s += K.rc(196, 22, 106, 108, { fill: '#fff', stroke: '#c9d3da', sw: 1.2, rx: 4 });
      s += K.t(249, 40, ar ? 'التغير في الحرارة' : 'temperature change', { fs: 9.2, fw: 600, fill: C.line });
      var bh = Math.max(6, dT / 20 * 56);
      s += '<rect class="p2x-bar" x="222" y="' + (110 - bh).toFixed(1) + '" width="30" height="' + bh.toFixed(1) + '" fill="' + (mat === 'oil' ? '#a05a2c' : '#2f6f9f') + '" rx="2"/>';
      s += K.ln(222, 112, 276, 112, { stroke: C.line, sw: 1.4 });
      s += K.t(249, 122, '+' + dT + (ar ? '°س' : ' C'), { fs: 12, fw: 800, fill: C.green });
      s += K.t(160, 158, ar ? 'نفس كمية الحرارة ونفس المدة' : 'same heat, same time', { fs: 9.6, fw: 600, fill: C.soft });
      s += infoBox(18, 166, 284, [
        [ar ? 'المادة' : 'material', mat === 'oil' ? (ar ? 'زيت' : 'oil') : (ar ? 'ماء' : 'water')],
        [ar ? 'الكتلة' : 'mass', mass === 'half' ? (ar ? '½ كجم' : '0.5 kg') : (ar ? '1 كجم' : '1 kg')],
        [ar ? 'التغير في درجة الحرارة' : 'temperature change', '+' + dT + (ar ? '°س' : ' C'), C.green]
      ], { lh: 15, fv: 10.5 });
      return s;
    },
    tick: function (el, sec) {
      var pt = el.querySelectorAll('.p2x-pt'), i;
      for (i = 0; i < pt.length; i++) pt[i].setAttribute('transform', 'translate(' + (1.8 * Math.sin(sec * 2 + i)).toFixed(2) + ',' + (1.6 * Math.cos(sec * 1.6 + i * 1.4)).toFixed(2) + ')');
      var b = el.querySelector('.p2x-bar');
      if (b) { var h = +b.getAttribute('height'); b.setAttribute('y', (110 - h).toFixed(1)); b.setAttribute('opacity', (0.85 + 0.12 * K.pulse(sec, 2)).toFixed(2)); }
    },
    snd: function (key, val) { X.tone(val === 'oil' || val === 'half' ? 480 : 360, 0.09, 'sine', 0.035); },
    quiz: [
      Q('سُخّن 1 كجم ماء و1 كجم زيت بنفس كمية الحرارة لنفس المدة، فارتفعت حرارة الزيت أكثر. لماذا؟',
        '1 kg of water and 1 kg of oil are given the same heat for the same time and the oil gets hotter. Why?',
        'لأن الحرارة النوعية للماء أعلى من الحرارة النوعية للزيت', 'because the specific heat of water is higher than that of oil',
        'لأن الزيت كتلته أقل', 'because the oil has less mass',
        'لأن الزيت لا يكتسب حرارة', 'because the oil gains no heat', 0,
        'الحرارة النوعية للماء أعلى، فيحتاج طاقة أكبر لترتفع درجة حرارته، ولهذا يرتفع الزيت أكثر عند نفس كمية الحرارة.',
        'Water has a higher specific heat, so it needs more energy to warm up; that is why the oil rises more for the same heat.'),
      Q('سُخّن 1 كجم ماء و½ كجم ماء بنفس المصدر ونفس المدة. أي الكتلتين ترتفع حرارتها أكثر؟',
        '1 kg of water and 0.5 kg of water are heated by the same source for the same time. Which warms more?',
        'الكتلة الأصغر لأن الطاقة تتوزع على عدد أقل من الجسيمات', 'the smaller mass, because the energy is shared among fewer particles',
        'الكتلة الأكبر لأنها تحتوي ماء أكثر', 'the larger mass, because it holds more water',
        'تتساوى الكتلتان دائمًا', 'both always the same', 0,
        'عند تسخين كتلتين مختلفتين من المادة نفسها لنفس المدة بنفس المصدر، يكون التغير في درجة حرارة الكتلة الأصغر أكبر.',
        'Heating two different masses of the same substance for the same time with the same heater gives a bigger change in the smaller mass.')
    ]
  });

  /* ===== p2-1-4 طرق انتقال الحرارة ===== */
  X.set('heatways', {
    title: ['طرق انتقال الحرارة', 'Methods of heat transfer'],
    vb: '0 0 320 210',
    alt: ['ساق معدنية وسائل يتحرك فيه الحمل وأشعة حرارة', 'A metal rod, a convecting fluid and radiating heat'],
    body: function (st, ar) {
      var w = st.w || 'cond', mat = st.mat || 'metal', s = '';
      if (w === 'cond') {
        s += K.rc(40, 84, 240, 22, { fill: mat === 'metal' ? '#c9d3da' : mat === 'wood' ? '#c9a26b' : '#dfe3e6', stroke: '#6b7785', sw: 1.4, rx: 2 });
        s += K.rc(24, 74, 18, 42, { fill: '#a05a2c', rx: 2 });
        s += K.t(33, 132, ar ? 'لهب' : 'flame', { fs: 9.4, fw: 700, fill: C.soft });
        for (var i = 0; i < 6; i++) s += K.ci(70 + i * 36, 95, 3, { fill: '#9c3b34', op: 0, cls: 'p2x-h', 'data-i': i });
        s += K.t(160, 60, ar ? 'تنتقل الحرارة بالجسيمات المتجاورة' : 'heat passes particle to particle', { fs: 9.6, fw: 700, fill: C.line });
      } else if (w === 'conv') {
        s += K.rc(90, 40, 140, 120, { fill: '#eef4f8', stroke: '#8a97a3', sw: 1.4, rx: 3 });
        s += K.rc(96, 112, 128, 42, { fill: '#e6d3a8', stroke: 'none' });
        s += K.rc(70, 148, 180, 8, { fill: '#8a97a3', rx: 2 });
        s += '<path class="p2x-cf" d="M116 100 q0 -44 34 -44 q34 0 34 44 q0 44 -34 44 q-34 0 -34 -44" fill="none" stroke="#a05a2c" stroke-width="1.6" stroke-dasharray="5 4"/>';
        s += K.ar(196, 100, 196, 62, { stroke: '#a05a2c', sw: 1.6, head: 5 });
        s += K.ar(126, 100, 126, 138, { stroke: '#2f6f9f', sw: 1.6, head: 5 });
        s += K.t(160, 176, ar ? 'السائل الساخن يصعد والبارد يهبط' : 'warm fluid rises, cooler fluid sinks', { fs: 9.6, fw: 700, fill: C.line });
      } else {
        s += K.rc(20, 60, 60, 100, { fill: '#a05a2c', rx: 3 });
        s += K.t(50, 176, ar ? 'جسم ساخن' : 'hot body', { fs: 9.4, fw: 700, fill: C.soft });
        for (var j = 0; j < 5; j++) s += K.ar(84, 70 + j * 20, 240, 60 + j * 22, { stroke: '#b08a2c', sw: 1.2, head: 4, cls: 'p2x-ray' });
        s += K.rc(268, 40, 34, 120, { fill: '#dfeef8', stroke: '#8a97a3', sw: 1.2, rx: 3 });
        s += K.t(160, 190, ar ? 'انتقال الحرارة بالإشعاع دون وسط مادي' : 'radiation needs no material medium', { fs: 9.6, fw: 700, fill: C.line });
      }
      return s;
    },
    tick: function (el, sec, st) {
      var w = st.w || 'cond', i;
      if (w === 'cond') {
        var hs = el.querySelectorAll('.p2x-h');
        for (i = 0; i < hs.length; i++) {
          var ph = ((sec * 0.5 - i * 0.16) % 1 + 1) % 1;
          hs[i].setAttribute('opacity', (ph < 0.75 ? 0.85 : 0).toFixed(2));
        }
      }
      var cf = el.querySelector('.p2x-cf');
      if (cf) cf.setAttribute('stroke-dashoffset', (-sec * 26).toFixed(1));
      var rays = el.querySelectorAll('.p2x-ray');
      for (i = 0; i < rays.length; i++) rays[i].setAttribute('opacity', (0.4 + 0.45 * K.pulse(sec + i * 0.25, 2)).toFixed(2));
    },
    snd: function (key, val) {
      if (key === 'w') { X.tone(val === 'cond' ? 300 : val === 'conv' ? 400 : 520, 0.12, 'sine', 0.04); X.hum(val === 'conv' ? 190 : 150, 0.012, 'heatways'); }
      else X.tone(360, 0.07, 'triangle', 0.03);
    },
    quiz: [
      Q('ملعقة معدنية في شاي ساخن ترتفع حرارتها كلها بعد فترة. ما طريقة انتقال الحرارة فيها؟',
        'A metal spoon in hot tea becomes hot all over. How does the heat travel?',
        'التوصيل بين جسيمات المعدن المتجاورة', 'by conduction between neighbouring metal particles',
        'الحمل بحركة جسيمات المعدن', 'by convection as the metal particles move',
        'الإشعاع فقط', 'by radiation only', 0,
        'في الأجسام الصلبة تنتقل الحرارة بالتوصيل: الجسيمات المتجاورة تنقل الطاقة الحرارية إحداها إلى الأخرى دون أن تنتقل من موضعها.',
        'In solids heat travels by conduction: neighbouring particles pass the energy along without moving from their places.'),
      Q('لماذا يصعد الماء الساخن إلى أعلى في الإناء أثناء التسخين؟',
        'Why does warm water rise in a heated vessel?',
        'لأن كثافته تقل عند تسخينه فيصعد والبارد الأكثر كثافة يهبط مكانه', 'because it becomes less dense when heated, so it rises and cooler denser water sinks',
        'لأن الحرارة تدفع الجسيمات لأعلى بالقوة', 'because heat pushes the particles upward by force',
        'لأن الماء الساخن أثقل', 'because warm water is heavier', 0,
        'الحمل هو انتقال الحرارة في السوائل والغازات بحركة المادة نفسها: الساخن يقلّ كثافته فيصعد والبارد يهبط.',
        'Convection moves heat in liquids and gases by moving the material itself: warmer, less dense fluid rises and cooler fluid sinks.')
    ]
  });

})();
