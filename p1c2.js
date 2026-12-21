/* الصف الأول الإعدادي — الوحدة الثانية: مجالات القوى / Unit 2: Force Fields */
(function () {
  var U = { n: 2, t: { ar: 'مجالات القوى', en: 'Force Fields' }, l: [] };
  window.P1UNITS.push(U);

  U.l.push({
    id: 'p1-2-1',
    t: { ar: 'القوى الكهربية', en: 'Electric Forces' },
    sim: 'fieldLines', simAt: 2,
    sec: [
      {
        h: { ar: 'الكهربية الساكنة', en: 'Static electricity' },
        ul: [
          { ar: 'تسمع صوت طقطقة خفيفة عند خلع الملابس الصوفية في فصل الشتاء، وتشعر بكهربة خفيفة عند لمس مقبض معدني لباب بعد سيرك حافي القدمين على الموكيت.', en: 'You hear a light crackle when you take off woollen clothes in winter, and you feel a small shock when you touch a metal door handle after walking barefoot on a carpet.' },
          { ar: 'وعند دلك (احتكاك) أجسام من مواد معينة بأخرى مصنوعة من مواد مناسبة، فإنها تكتسب القدرة على جذب الأجسام الخفيفة، لأنها قد شُحنت بشحنات كهربية ساكنة (كهروستاتيكية)،', en: 'When bodies of certain materials are rubbed against suitable materials, they gain the ability to attract light objects because they become charged with static' },
          { ar: 'وتستقر هذه الشحنات على سطح الجزء المدلوك فقط من الجسم ولا تنتقل إلى بقية أجزائه.', en: 'electricity. These charges stay on the surface of the rubbed part only and do not spread through the rest of the body.' },
          { ar: 'الأجسام التي يمكن شحنها بشحنة كهربية ساكنة قد تكون مصنوعة من مواد غير موصلة للكهرباء مثل الخشب والورق والصوف والحرير والزجاج.', en: 'Bodies that can be charged with static electricity may be made of non-conducting materials such as wood, paper, wool, silk and glass.' },
          { ar: 'وقد تكون مصنوعة من مواد لها قدرة على توصيل الكهرباء، بشرط أن يكون الجزء المشحون منها معزولًا لمنع تسرب الشحنات الكهربية، مثل الفلزات والكربون.', en: 'They may also be made of conducting materials, provided the charged part is insulated to prevent the charges leaking away, such as metals and carbon.' },
          { ar: 'لماذا تتدلى من سيارات نقل الوقود سلاسل معدنية ملامسة للأرض؟ لتسريب الشحنات الكهربية الساكنة المتكونة على السيارة إلى الأرض.', en: 'Why do fuel tankers trail metal chains touching the ground? To leak the static charges that build up on the vehicle into the ground.' }
        ],
      },
      {
        h: { ar: 'كيف تُشحن الأجسام بالدلك؟', en: 'How rubbing charges bodies' },
        ul: [
          { ar: 'عند دلك جسمين غير مشحونين ببعضهما تنتقل إلكترونات من ذرات سطح أحدهما إلى سطح الجسم الآخر، فيشحن كلاهما بشحنات كهربية متساوية ومتضادة: الجسم الذي يفقد الإلكترونات يشحن بشحنة موجبة، والجسم الذي يكتسب الإلكترونات يشحن بشحنة سالبة.', en: 'When two uncharged bodies are rubbed together, electrons move from the surface atoms of one to the surface of the other, so both become charged with equal and opposite charges: the body that loses electrons becomes positive and the body that gains electrons becomes negative.' },
          { ar: 'ويُلاحظ أن نوع الشحنة التي يكتسبها الجسم المدلوك تختلف باختلاف نوع مادة الدالك، ويوضح الجدول ترتيب بعض مواد السلسلة الكهروستاتيكية حسب سهولة فقدها للإلكترونات، فعند دلك مادة بأخرى تالية لها في السلسلة فإن المتقدمة في الترتيب تشحن بشحنة موجبة والتالية لها تشحن بشحنة سالبة.', en: 'The kind of charge a rubbed body gains depends on the material of the rubbing body. The table orders some materials of the electrostatic series by how easily they lose electrons: when a material is rubbed with one after it in the series, the earlier one becomes positive and the later one negative.' },
          { ar: 'وتُقاس الشحنات الكهربية الضعيفة بجهاز يُعرف باسم كولوم ميتر.', en: 'Weak electric charges are measured with a device called a coulomb meter.' }
        ],
      },
      {
        h: { ar: 'قوى التجاذب والتنافر بين الأجسام المشحونة', en: 'Attraction and repulsion between charged bodies' },
        ul: [
          { ar: 'تؤثر الأجسام المشحونة على بعضها البعض بقوة متبادلة قد تكون قوة تجاذب أو قوة تنافر، كما ينجذب الجسم غير المشحون إلى الجسم المشحون،', en: 'Charged bodies exert a mutual force on one another that may be attraction or repulsion, and an uncharged body is attracted to a charged one, as paper scraps are attracted to a rubbed' },
          { ar: 'مثل انجذاب قصاصات الورق إلى المشط بعد دلكه.', en: 'comb.' },
          { ar: 'ساقان من الأبونيت مدلوكان بالحرير يتنافران، لأن الشحنة المتكونة عليهما من النوع نفسه.', en: 'Two ebonite rods rubbed with silk repel each other because they carry the same kind of charge.' },
          { ar: 'ساقا زجاج مدلوكان بالحرير يتنافران أيضًا.', en: 'Two glass rods rubbed with silk also repel each other.' },
          { ar: 'ساق الأبونيت المدلوكة بالحرير وساق الزجاج المدلوكة بالحرير يتجاذبان، لأن شحنتيهما مختلفتان.', en: 'An ebonite rod and a glass rod, both rubbed with silk, attract each other because their charges are different.' }
        ],
      },
      {
        h: { ar: 'المجال الكهربي وخطوط القوى', en: 'The electric field and field lines' },
        ul: [
          { ar: 'توصف المنطقة المحيطة بشحنة كهربية ويظهر فيها تأثيرها دون اتصال باسم المجال الكهربي، ويمكن تمثيل المجال الكهربي لشحنة كهربية بخطوط تُعرف باسم خطوط القوى الكهربية أو خطوط المجال الكهربي،', en: 'The region around an electric charge where its effect appears without contact is called the electric field.' },
          { ar: 'وهي خطوط وهمية توضح المسار الذي تتخذه شحنة موجبة صغيرة حرة الحركة موضوعة فيه.', en: 'The field can be represented by lines called electric field lines: imaginary lines showing the path a small free positive charge would take in the field.' },
          { ar: 'خطوط القوى الكهربية خطوط وهمية لا تتقاطع مع بعضها البعض.', en: 'Electric field lines are imaginary and never cross one another.' },
          { ar: 'تبدأ من الشحنة الموجبة وتنتهي عند الشحنة السالبة.', en: 'They start at the positive charge and end at the negative charge.' },
          { ar: 'تنتهي خطوط القوى على أسطح الأجسام المشحونة ولا تخترقها.', en: 'Field lines end at the surfaces of charged bodies and do not pass through them.' }
        ],
      },
      {
        h: { ar: 'تطبيقات وأجهزة', en: 'Applications and instruments' },
        p: [
          { ar: 'الكشاف الكهربي (الإلكتروسكوب) يُستخدم في الاستدلال على الحالة الكهربية لجسم، وتحديد نوع شحنة جسم مشحون، ومقارنة مقدار الشحنات الموجودة على الأجسام المشحونة المختلفة.', en: 'The electroscope is used to detect whether a body is charged, to identify the kind of charge on a charged body, and to compare the amounts of charge on different charged bodies.' }
        ],
        ul: [
          { ar: 'الطلاء الكهروستاتيكي: يتم شحن الجسم المراد طلاؤه بشحنة سالبة ورذاذ الطلاء بشحنة موجبة، فيحدث تجاذب بين الجسم والرذاذ فيجعل طبقة الطلاء منتظمة ويقلل من إهدار مادة الطلاء.', en: 'Electrostatic painting: the body to be painted is charged negative and the paint spray positive, so attraction makes the paint layer even and reduces wasted paint.' },
          { ar: 'مانعة الصواعق: ساق معدنية طرفها السفلي مثبت في لوح معدني مدفون في التربة وطرفها العلوي مدبب تمر من خلاله الشحنات الكهربية المتراكمة على السحب القريبة إلى الأرض دون أضرار للمبنى.', en: 'The lightning conductor: a metal rod whose lower end is fixed in a metal plate buried in the soil and whose upper end is pointed; charges built up on nearby clouds pass through it to the ground without damaging the building.' },
          { ar: 'عالم الفيزياء الفرنسي كولوم وضع قانونًا يصف القوى الكهربية بين الجسيمات المشحونة يُعرف بقانون كولوم أو قانون التربيع العكسي، وأُطلق اسمه على وحدة قياس كمية الشحنة الكهربية (الكولوم).', en: 'The French physicist Coulomb put forward a law describing the electric forces between charged particles, known as Coulomb\'s law or the inverse square law, and the unit of electric charge (the coulomb) is named after him.' }
        ]
      }
    ],
    vocab: [['static electricity', 'الكهربية الساكنة'], ['charge', 'شحنة'], ['electric field', 'المجال الكهربي'], ['field lines', 'خطوط القوى'], ['electroscope', 'الكشاف الكهربي'], ['attraction', 'تجاذب'], ['repulsion', 'تنافر'], ['insulator', 'مادة عازلة'], ['conductor', 'مادة موصلة']],
    q: [
      { q: { ar: 'تكتسب الأجسام القدرة على جذب الأجسام الخفيفة بعد دلكها لأنها ..............', en: 'Bodies gain the ability to attract light objects after rubbing because they ..........' }, o: [{ ar: 'شُحنت بشحنات كهربية ساكنة', en: 'become charged with static electricity' }, { ar: 'ارتفعت درجة حرارتها', en: 'become hotter' }, { ar: 'فقدت كتلتها', en: 'lose mass' }], r: 0, line: { ar: 'الدلك يشحن الجسم بشحنات كهربية ساكنة تستقر على سطح الجزء المدلوك.', en: 'Rubbing charges the body with static electricity that stays on the rubbed surface.' } },
      { q: { ar: 'عند دلك جسمين غير مشحونين، الجسم الذي يفقد إلكترونات ..............', en: 'When two uncharged bodies are rubbed, the body that loses electrons ..........' }, o: [{ ar: 'يشحن بشحنة موجبة', en: 'becomes positively charged' }, { ar: 'يشحن بشحنة سالبة', en: 'becomes negatively charged' }, { ar: 'يبقى متعادلًا', en: 'stays neutral' }], r: 0, line: { ar: 'فقدان الإلكترونات يجعل الجسم موجبًا، واكتسابها يجعله سالبًا، والشحنتان متساويتان ومتضادتان.', en: 'Losing electrons makes a body positive, gaining them makes it negative, and the two charges are equal and opposite.' } },
      { q: { ar: 'ساقان من الأبونيت مدلوكان بالحرير: القوة بينهما ..............', en: 'Two ebonite rods rubbed with silk: the force between them is ..........' }, o: [{ ar: 'تنافر', en: 'repulsion' }, { ar: 'تجاذب', en: 'attraction' }, { ar: 'لا توجد قوة', en: 'no force' }], r: 0, line: { ar: 'الساقان تحملان الشحنة نفسها فتتنافران.', en: 'The two rods carry the same charge, so they repel.' } },
      { q: { ar: 'خطوط القوى الكهربية ..............', en: 'Electric field lines ..........' }, o: [{ ar: 'خطوط وهمية لا تتقاطع، تبدأ من الشحنة الموجبة وتنتهي عند السالبة', en: 'are imaginary, never cross, start at the positive charge and end at the negative' }, { ar: 'خطوط حقيقية تتقاطع عند الشحنة', en: 'are real lines that cross at the charge' }, { ar: 'تبدأ من الشحنة السالبة وتنتهي عند الموجبة', en: 'start at the negative charge and end at the positive' }], r: 0, line: { ar: 'خطوط القوى وهمية لا تتقاطع، وتبدأ من الموجب وتنتهي عند السالب وتنتهي عند أسطح الأجسام المشحونة.', en: 'Field lines are imaginary and never cross; they start at the positive charge, end at the negative, and end at charged surfaces.' } },
      { q: { ar: 'يُستخدم الكشاف الكهربي في ..............', en: 'The electroscope is used to ..........' }, o: [{ ar: 'الاستدلال على الحالة الكهربية لجسم وتحديد نوع شحنته', en: 'detect whether a body is charged and identify the kind of charge' }, { ar: 'قياس شدة التيار الكهربي', en: 'measure electric current' }, { ar: 'قياس درجة الحرارة', en: 'measure temperature' }], r: 0, line: { ar: 'الكشاف الكهربي يستدل على الحالة الكهربية ويحدد نوع الشحنة ويقارن مقادير الشحنات.', en: 'The electroscope detects charge, identifies its kind and compares amounts of charge.' } },
      { q: { ar: 'في الطلاء الكهروستاتيكي، شحنة الجسم المراد طلاؤه .............. وشحنة رذاذ الطلاء ..............', en: 'In electrostatic painting, the body is charged .......... and the paint spray ..........' }, o: [{ ar: 'سالبة ـ موجبة', en: 'negative — positive' }, { ar: 'موجبة ـ سالبة', en: 'positive — negative' }, { ar: 'موجبة ـ موجبة', en: 'positive — positive' }], r: 0, line: { ar: 'اختلاف الشحنتين يحدث تجاذبًا يجعل طبقة الطلاء منتظمة ويقلل الإهدار.', en: 'Opposite charges attract, giving an even paint layer and less waste.' } },
      { q: { ar: 'مانعة الصواعق تحمي المباني لأن طرفها العلوي ..............', en: 'A lightning conductor protects buildings because its upper end ..........' }, o: [{ ar: 'مدبب تمر من خلاله الشحنات إلى الأرض', en: 'is pointed and lets charges pass to the ground' }, { ar: 'معزول عن الأرض', en: 'is insulated from the ground' }, { ar: 'مصنوع من الخشب', en: 'is made of wood' }], r: 0, line: { ar: 'الساق المعدنية تنقل الشحنات المتراكمة على السحب القريبة إلى الأرض دون أضرار.', en: 'The metal rod carries charges from nearby clouds to the ground without damage.' } },
      { q: { ar: 'المجال الكهربي هو ..............', en: 'The electric field is ..........' }, o: [{ ar: 'المنطقة المحيطة بشحنة ويظهر فيها تأثيرها دون اتصال', en: 'the region around a charge where its effect appears without contact' }, { ar: 'مسار الإلكترونات داخل السلك', en: 'the path of electrons inside a wire' }, { ar: 'قوة الجذب بين الكتل', en: 'the attraction between masses' }], r: 0, line: { ar: 'المجال الكهربي يوصف بالمنطقة المحيطة بالشحنة ويظهر فيها تأثيرها دون اتصال.', en: 'The electric field is the region around a charge where its effect appears without contact.' } }
    ]
  });

  U.l.push({
    id: 'p1-2-2',
    t: { ar: 'القوى المغناطيسية', en: 'Magnetic Forces' },
    sim: 'magnetTest', simAt: 1,
    sec: [
      {
        h: { ar: 'المغناطيس والمواد المغناطيسية', en: 'Magnets and magnetic materials' },
        ul: [
          { ar: 'يُعتقد أن المغناطيس الطبيعي (حجر المغناطيس) اكتُشف في منطقة مغنيسيا باليونان القديمة، ومن خصائصه المميزة القدرة على جذب بعض الأجسام المعدنية، وابتدأت صناعة المغناطيسات الصناعية في القرن التاسع عشر، ومنها أشكال مختلفة: قضيب مغناطيسي، ومغناطيس على هيئة حرف U، ومغناطيس اسطواني، ومغناطيس على هيئة حدوة حصان.', en: 'The natural magnet (lodestone) is believed to have been discovered in Magnesia in ancient Greece. Its distinctive property is attracting some metal objects, and the manufacture of artificial magnets began in the nineteenth century in different shapes: a bar magnet, a U-shaped magnet, a cylindrical magnet and a horseshoe magnet.' },
          { ar: 'هناك مواد تنجذب إلى المغناطيس تُعرف بالمواد المغناطيسية مثل الحديد والنيكل والكوبالت، وأخرى لا تنجذب إليه تُعرف بالمواد غير المغناطيسية مثل النحاس والألومنيوم والذهب. فالمغناطيس لا يجذب كل المعادن.', en: 'Some materials are attracted to a magnet and are called magnetic materials, such as iron, nickel and cobalt; others are not attracted and are called non-magnetic materials, such as copper, aluminium and gold. A magnet does not attract every metal.' }
        ],
      },
      {
        h: { ar: 'قطبا المغناطيس', en: 'The poles of a magnet' },
        p: [
          { ar: 'قوة جذب المغناطيس تكون أكبر قيمة لها عند طرفيه، واللذان يُعرفان باسم قطبي المغناطيس، وتقل بالاقتراب من منتصف المغناطيس.', en: 'The attracting force of a magnet is greatest at its two ends, called the poles of the magnet, and it decreases towards the middle.' }
        ],
        ul: [
          { ar: 'عند تعليق مغناطيس ليتحرك بشكل حر فإن قطبه الشمالي N يشير تقريبًا إلى القطب الشمالي الجغرافي للأرض، بينما يشير قطبه الجنوبي S إلى القطب الجنوبي الجغرافي للأرض، لأن الأرض تعمل كمغناطيس ضخم يؤثر على المغناطيس فيجعله يأخذ دائمًا اتجاهًا ثابتًا.', en: 'When a magnet hangs freely, its north pole N points roughly to the Earth\'s geographic North Pole and its south pole S to the geographic South Pole, because the Earth acts as a huge magnet that always turns the magnet to a fixed direction.' },
          { ar: 'عند تجزئة المغناطيس الواحد إلى عدة أجزاء فإن كل جزء منه يُكوِّن مغناطيسًا جديدًا له قطبان أحدهما شمالي والآخر جنوبي، أي أنه لا يمكن الحصول على قطب مغناطيسي منفرد.', en: 'When a magnet is broken into pieces, each piece becomes a new magnet with a north pole and a south pole: a single isolated magnetic pole cannot be obtained.' },
          { ar: 'البوصلة أداة قديمة تُستخدم لتحديد الاتجاهات الجغرافية الأساسية الأربعة للأرض، وهي عبارة عن إبرة مغناطيسية حرة الحركة مثبتة عند محورها وموضوعة داخل علبة من النحاس أو البلاستيك.', en: 'The compass is an old instrument used to find the four main geographic directions. It is a freely moving magnetic needle fixed at its axis inside a case of copper or plastic.' }
        ]
      },
      {
        h: { ar: 'قانون التجاذب والتنافر', en: 'The law of attraction and repulsion' },
        p: [
          { ar: 'الأقطاب المغناطيسية المتشابهة تتنافر، والأقطاب المغناطيسية المختلفة تتجاذب. فتقريب قطبين مختلفين لمغناطيسين يحدث تجاذبًا، وتقريب قطبين متشابهين يحدث تنافرًا.', en: 'Like magnetic poles repel each other and unlike magnetic poles attract. Bringing two different poles together gives attraction, and bringing two like poles together gives repulsion.' }
        ]
      },
      {
        h: { ar: 'المجال المغناطيسي وخطوطه', en: 'The magnetic field and its lines' },
        ul: [
          { ar: 'كما أن للشحنة الكهربية مجالًا كهربيًا يمتد خلال الفراغ حولها ويؤثر بقوة على الأجسام المشحونة عن بُعد، فإن للمغناطيس مجالًا مغناطيسيًا يمتد خلال الفراغ من حوله ويؤثر على المواد المغناطيسية الموضوعة فيه عن بُعد بقوة مغناطيسية، ويُعبَّر عن المجال المغناطيسي بخطوط وهمية تُسمى خطوط المجال المغناطيسي.', en: 'Just as an electric charge has an electric field extending through the space around it and acting on charged bodies at a distance, a magnet has a magnetic field extending through the space around it and acting on magnetic materials at a distance. The field is represented by imaginary lines called magnetic field lines.' },
          { ar: 'خطوط المجال المغناطيسي خطوط وهمية لا تتقاطع مع بعضها البعض.', en: 'Magnetic field lines are imaginary and never cross one another.' },
          { ar: 'تبدأ من القطب الشمالي للمغناطيس وتنتهي عند القطب الجنوبي.', en: 'They start at the north pole of the magnet and end at the south pole.' },
          { ar: 'تتزاحم خطوط المجال عند القطبين وتتباعد عنهما.', en: 'The lines crowd together at the two poles and spread apart away from them.' }
        ],
        note: [{ ar: 'تعريف', en: 'Definition' }, { ar: 'المجال المغناطيسي هو المنطقة المحيطة بالمغناطيس والتي تظهر فيها تأثيرات القوى المغناطيسية.', en: 'The magnetic field is the region around a magnet in which the effects of magnetic forces appear.' }]
      },
      {
        h: { ar: 'تطبيق من الحياة', en: 'Everyday application' },
        ul: [
          { ar: 'يستخدم خبراء الأدلة الجنائية والطب الشرعي في التحقيقات الجنائية فرشاة مغناطيسية وبرادة حديد في الكشف عن البصمات غير الواضحة،', en: 'Forensic experts use a magnetic brush and iron filings to reveal faint fingerprints: the brush is passed over the surface and iron filings cling to the fingerprint traces, making them' },
          { ar: 'حيث تُمرَّر الفرشاة فوق الأسطح التي عليها البصمات غير الواضحة فتلتصق بعض برادة الحديد بآثار البصمات مما يجعلها مرئية.', en: 'visible.' }
        ],
      }
    ],
    vocab: [['magnet', 'مغناطيس'], ['lodestone', 'حجر المغناطيس'], ['magnetic material', 'مادة مغناطيسية'], ['poles', 'قطبا المغناطيس'], ['attraction', 'تجاذب'], ['repulsion', 'تنافر'], ['magnetic field', 'المجال المغناطيسي'], ['compass', 'بوصلة'], ['iron filings', 'برادة الحديد']],
    q: [
      { q: { ar: 'أي المواد التالية مادة مغناطيسية تنجذب إلى المغناطيس؟', en: 'Which of these materials is magnetic and is attracted to a magnet?' }, o: [{ ar: 'النيكل', en: 'Nickel' }, { ar: 'النحاس', en: 'Copper' }, { ar: 'الذهب', en: 'Gold' }], r: 0, line: { ar: 'المواد المغناطيسية هي الحديد والنيكل والكوبالت، أما النحاس والألومنيوم والذهب فغير مغناطيسية.', en: 'The magnetic materials are iron, nickel and cobalt; copper, aluminium and gold are not magnetic.' } },
      { q: { ar: 'تكون قوة جذب المغناطيس أكبر ما يمكن عند ..............', en: 'The attracting force of a magnet is greatest at ..........' }, o: [{ ar: 'طرفيه (قطبيه)', en: 'its two ends (the poles)' }, { ar: 'منتصفه', en: 'its middle' }, { ar: 'كل أجزائه بالتساوي', en: 'all parts equally' }], r: 0, line: { ar: 'قوة الجذب أكبر عند القطبين وتقل بالاقتراب من المنتصف.', en: 'The force is greatest at the poles and decreases towards the middle.' } },
      { q: { ar: 'الأقطاب المغناطيسية المتشابهة .............. والمختلفة ..............', en: 'Like magnetic poles .......... and unlike poles ..........' }, o: [{ ar: 'تتنافر ـ تتجاذب', en: 'repel — attract' }, { ar: 'تتجاذب ـ تتنافر', en: 'attract — repel' }, { ar: 'لا تؤثر على بعضها', en: 'do not affect each other' }], r: 0, line: { ar: 'قانون التجاذب والتنافر: المتشابهة تتنافر والمختلفة تتجاذب.', en: 'The law: like poles repel, unlike poles attract.' } },
      { q: { ar: 'عند تجزئة المغناطيس إلى عدة أجزاء، كل جزء ..............', en: 'When a magnet is broken into pieces, each piece ..........' }, o: [{ ar: 'يصبح مغناطيسًا له قطبان شمالي وجنوبي', en: 'becomes a magnet with a north pole and a south pole' }, { ar: 'يفقد خواصه المغناطيسية', en: 'loses its magnetic properties' }, { ar: 'يحمل قطبًا واحدًا فقط', en: 'carries only one pole' }], r: 0, line: { ar: 'لا يمكن الحصول على قطب مغناطيسي منفرد؛ كل جزء يكون مغناطيسًا كاملًا.', en: 'An isolated magnetic pole cannot be obtained; every piece becomes a complete magnet.' } },
      { q: { ar: 'خطوط المجال المغناطيسي ..............', en: 'Magnetic field lines ..........' }, o: [{ ar: 'تبدأ من القطب الشمالي وتنتهي عند القطب الجنوبي', en: 'start at the north pole and end at the south pole' }, { ar: 'تبدأ من القطب الجنوبي وتنتهي عند الشمالي', en: 'start at the south pole and end at the north pole' }, { ar: 'تتقاطع عند القطبين', en: 'cross at the poles' }], r: 0, line: { ar: 'خطوط المجال وهمية لا تتقاطع، تبدأ من القطب الشمالي وتنتهي عند الجنوبي وتتزاحم عند القطبين.', en: 'Field lines are imaginary, never cross, start at the north pole, end at the south pole and crowd at the poles.' } },
      { q: { ar: 'المجال المغناطيسي هو ..............', en: 'The magnetic field is ..........' }, o: [{ ar: 'المنطقة المحيطة بالمغناطيس والتي تظهر فيها تأثيرات القوى المغناطيسية', en: 'the region around a magnet where magnetic force effects appear' }, { ar: 'الجزء المعدني من المغناطيس', en: 'the metal part of the magnet' }, { ar: 'المسافة بين القطبين', en: 'the distance between the poles' }], r: 0, line: { ar: 'المجال المغناطيسي منطقة حول المغناطيس تظهر فيها تأثيرات القوى المغناطيسية.', en: 'The magnetic field is the region around a magnet where magnetic effects appear.' } },
      { q: { ar: 'عند تعليق مغناطيس تعليقًا حرًّا فإن قطبه الشمالي يشير تقريبًا إلى ..............', en: 'When a magnet hangs freely, its north pole points roughly to ..........' }, o: [{ ar: 'القطب الشمالي الجغرافي للأرض', en: 'the Earth\'s geographic North Pole' }, { ar: 'القطب الجنوبي الجغرافي للأرض', en: 'the Earth\'s geographic South Pole' }, { ar: 'الشرق دائمًا', en: 'the east always' }], r: 0, line: { ar: 'الأرض تعمل كمغناطيس ضخم، فيأخذ المغناطيس الحر اتجاهًا ثابتًا: الشمالي نحو الشمال الجغرافي.', en: 'The Earth acts as a huge magnet, so a free magnet takes a fixed direction with its north pole towards geographic north.' } },
      { q: { ar: 'المغناطيس يجذب ..............', en: 'A magnet attracts ..........' }, o: [{ ar: 'المواد المغناطيسية فقط مثل الحديد والنيكل والكوبالت', en: 'only magnetic materials such as iron, nickel and cobalt' }, { ar: 'كل المعادن', en: 'all metals' }, { ar: 'كل المواد الصلبة', en: 'all solids' }], r: 0, line: { ar: 'المغناطيس لا يجذب كل المعادن: النحاس والألومنيوم والذهب غير مغناطيسية.', en: 'A magnet does not attract every metal: copper, aluminium and gold are not magnetic.' } }
    ]
  });

  /* ---------- تجربة تفاعلية: اختبر المواد بالمغناطيس واكسره ---------- */
  (function () {
    var OBJ = [
      { t: ['مسمار حديد', 'iron nail'], m: true },
      { t: ['مشبك نيكل', 'nickel clip'], m: true },
      { t: ['سلك نحاس', 'copper wire'], m: false },
      { t: ['ملعقة ألومنيوم', 'aluminium spoon'], m: false },
      { t: ['خاتم ذهب', 'gold ring'], m: false }
    ];
    function magnet(x, y, w) {
      var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="34" rx="6" fill="#e8554e"/>';
      s += '<rect x="' + x + '" y="' + y + '" width="' + (w / 2) + '" height="34" rx="6" fill="#2f8fe0"/>';
      s += '<text x="' + (x + w * .25) + '" y="' + (y + 23) + '" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">N</text>';
      s += '<text x="' + (x + w * .75) + '" y="' + (y + 23) + '" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">S</text>';
      return s;
    }
    function objShape(i, x, y) {
      if (i === 0) return '<rect x="' + (x - 3) + '" y="' + (y - 22) + '" width="6" height="40" fill="#7a7a86"/><circle cx="' + x + '" cy="' + (y - 24) + '" r="9" fill="#9a9aa6"/>';
      if (i === 1) return '<path d="M' + (x - 12) + ' ' + (y + 12) + ' q0 -26 12 -26 q12 0 12 26" fill="none" stroke="#9a9aa6" stroke-width="6"/>';
      if (i === 2) return '<path d="M' + (x - 20) + ' ' + y + ' q20 -18 40 0" fill="none" stroke="#c87a3a" stroke-width="6"/>';
      if (i === 3) return '<ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="20" fill="#cfd3d6"/><rect x="' + (x - 2) + '" y="' + (y + 18) + '" width="4" height="14" fill="#cfd3d6"/>';
      return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="none" stroke="#e0b32a" stroke-width="6"/>';
    }
    function view(st, isAr) {
      var o = st.o == null ? 0 : st.o, near = st.near || 0, brk = st.brk || 1, isM = OBJ[o].m;
      var s = '<svg viewBox="0 0 320 170" role="img"><rect width="320" height="170" rx="16" fill="#eef7fb"/>';
      var pull = near && isM;
      s += '<g class="p1s-slide" style="transform:translate(' + (pull ? 46 : 0) + 'px,0)">' + objShape(o, 84, 86) + '</g>';
      s += magnet(186, 68, 96);
      if (pull) s += '<path d="M120 86 L166 86" stroke="#19b5a5" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#p1ar4)"/>';
      s += '<defs><marker id="p1ar4" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#19b5a5"/></marker></defs>';
      s += '<text x="84" y="140" font-size="12" text-anchor="middle" fill="#585254">' + OBJ[o].t[isAr ? 0 : 1] + '</text>';
      if (brk > 1) {
        var n = brk, w = Math.floor(120 / n), i;
        for (i = 0; i < n; i++) {
          var x = 100 + i * (w + 6);
          s += '<rect x="' + x + '" y="12" width="' + w + '" height="20" rx="4" fill="#e8554e"/>';
          s += '<rect x="' + x + '" y="12" width="' + (w / 2) + '" height="20" rx="4" fill="#2f8fe0"/>';
          s += '<text x="' + (x + w * .25) + '" y="27" font-size="10" fill="#fff" text-anchor="middle">N</text>';
          s += '<text x="' + (x + w * .75) + '" y="27" font-size="10" fill="#fff" text-anchor="middle">S</text>';
        }
      }
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>';
    }
    function out(st, isAr) {
      var o = st.o == null ? 0 : st.o, near = st.near || 0, brk = st.brk || 1, isM = OBJ[o].m, head = '<div class="result">';
      if (brk > 1) {
        return head + '<p class="win">' + (isAr ? 'كل جزء مغناطيس كامل بقطبين' : 'Every piece is a complete magnet with two poles') + '</p><p>' + (isAr ? 'عند تجزئة المغناطيس إلى عدة أجزاء يُكوّن كل جزء مغناطيسًا جديدًا له قطبان: شمالي وجنوبي.' : 'When a magnet is broken into pieces, each piece becomes a new magnet with a north pole and a south pole.') + '</p>' +
          '<p>' + (isAr ? 'لا يمكن الحصول على قطب مغناطيسي منفرد مهما صغُر الجزء.' : 'No single magnetic pole can be obtained, however small the piece.') + '</p></div>';
      }
      if (!near) {
        return head + '<p class="win">' + (isAr ? 'اضغط «قرّب المغناطيس» لتعرف هل تنجذب المادة' : 'Press “bring the magnet” to see whether the material is attracted') + '</p><p>' + (isAr ? 'المغناطيس لا يجذب كل المعادن: الحديد والنيكل والكوبالت مواد مغناطيسية، والنحاس والألومنيوم والذهب ليست كذلك.' : 'A magnet does not attract every metal: iron, nickel and cobalt are magnetic, while copper, aluminium and gold are not.') + '</p></div>';
      }
      return head + '<p class="win">' + (isM ? (isAr ? 'تنجذب: مادة مغناطيسية' : 'Attracted: a magnetic material') : (isAr ? 'لا تنجذب: مادة غير مغناطيسية' : 'Not attracted: a non-magnetic material')) + '</p>' +
        '<p>' + (isM ? (isAr ? OBJ[o].t[0] + ' من المواد المغناطيسية التي تنجذب إلى المغناطيس، مثل الحديد والنيكل والكوبالت.' : OBJ[o].t[1] + ' is a magnetic material that is attracted to a magnet, like iron, nickel and cobalt.')
          : (isAr ? OBJ[o].t[0] + ' من المواد غير المغناطيسية، فالمغناطيس لا يجذب النحاس ولا الألومنيوم ولا الذهب.' : OBJ[o].t[1] + ' is a non-magnetic material: a magnet attracts neither copper, nor aluminium, nor gold.')) + '</p>' +
        '<p>' + (isAr ? 'قوة جذب المغناطيس أكبر ما تكون عند طرفيه (قطبيه) وتقل عند منتصفه.' : 'The magnetic force is strongest at the two ends (the poles) and weaker at the middle.') + '</p></div>';
    }
    function ob(i, on, isAr) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="magnetTest" data-p1pick="o,near" data-v="' + i + ',0">' + OBJ[i].t[isAr ? 0 : 1] + '</button>'; }
    var sim = function (st, isAr) {
      var o = st.o == null ? 0 : st.o, near = st.near || 0, brk = st.brk || 1;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: قرّب المغناطيس من المواد واكسر المغناطيس' : 'Try it: bring the magnet near materials, and break the magnet') + '</p>' +
        '<div class="crow">' + [0, 1, 2, 3, 4].map(function (x) { return ob(x, x === o, isAr); }).join('') + '</div>' +
        '<div class="crow">' + '<button type="button" class="opt' + (near ? ' on' : '') + '" data-p1sim="magnetTest" data-p1pick="near" data-v="' + (near ? 0 : 1) + '">' + (isAr ? 'قرّب المغناطيس' : 'bring the magnet') + '</button>' +
        '<button type="button" class="opt" data-p1sim="magnetTest" data-p1pick="brk" data-v="' + (brk === 1 ? 2 : brk === 2 ? 4 : 1) + '">' + (isAr ? (brk === 1 ? 'اكسر المغناطيس' : 'أعِد المغناطيس') : (brk === 1 ? 'break the magnet' : 'whole magnet again')) + '</button></div>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    window.P1SIM.magnetTest = sim;
  })();


  U.l.push({
    id: 'p1-2-3',
    t: { ar: 'قوى الجاذبية', en: 'Gravitational Forces' },
    sim: 'gravityCalc', simAt: 3,
    sec: [
      {
        h: { ar: 'قوة الجاذبية وقوى المجال', en: 'Gravity and field forces' },
        ul: [
          { ar: 'القوة التي تسحب (تجذب) جميع الأجسام لأسفل باتجاه مركز الأرض هي قوة الجاذبية الأرضية،', en: 'The force that pulls all bodies downward towards the centre of the Earth is the Earth\'s gravitational force; it is what brings a sand-boarder down the dunes at Wadi' },
          { ar: 'وهي التي تجعل الشخص المتزلج على الرمال في وادي الريان يهبط من أعلى الكثبان باتجاه الأرض.', en: 'El-Rayan.' },
          { ar: 'والقوى بشكل عام إما أن تكون قوى تلامس تؤثر على الأجسام عند تلامسها ببعضها مثل قوى التصادم وقوى المرونة وقوى الاحتكاك،', en: 'Forces are either contact forces, which act when bodies touch, such as collision, elastic and friction forces, or field forces, which act at a distance, such as gravitational, electrostatic' },
          { ar: 'أو قوى مجال تؤثر على بُعد معين مثل قوى الجاذبية والقوى الكهروستاتيكية والقوى المغناطيسية.', en: 'and magnetic forces.' }
        ],
        note: [{ ar: 'تعريف', en: 'Definition' }, { ar: 'الحيز الذي تؤثر فيه قوة الجاذبية الأرضية على الأجسام المادية الموجودة فيه بقوة جذب نحو مركز الأرض يُعرف بمجال الجاذبية الأرضية.', en: 'The region in which the Earth\'s gravity pulls material bodies towards the Earth\'s centre is called the Earth\'s gravitational field.' }]
      },
      {
        h: { ar: 'قوة الجاذبية بين أي جسمين', en: 'Gravity between any two bodies' },
        ul: [
          { ar: 'اكتشف العالم نيوتن أن كل الأجسام المادية في الكون تجذب بعضها البعض، وتقديرًا لإسهاماته العلمية أُطلق اسمه على وحدة قياس القوة (النيوتن). وقوة الجاذبية ليست فقط بين الأرض والأجسام الموجودة في مجال جاذبيتها، بل تكون بين أي جسمين.', en: 'Newton discovered that all material bodies in the universe attract one another, and the unit of force (the newton) is named after him. Gravity is not only between the Earth and bodies in its field: it acts between any two bodies.' },
          { ar: 'وقوة الجاذبية قوة متبادلة بين جسمين تؤثر بنفس المقدار على كل منهما في اتجاهين متضادين، وتزداد بزيادة كتلتي الجسمين وتقل بزيادة مربع المسافة بين مركزي الجسمين.', en: 'Gravity is a mutual force between two bodies: it acts with the same magnitude on each of them in opposite directions, increases as the masses of the two bodies increase, and decreases as the square of the distance between their centres increases.' },
          { ar: 'ورغم ضعف قوة الجاذبية مقارنة بباقي القوى في الكون إلا أن تأثيراتها مهمة جدًا، فهي المسؤولة عن استقرار الأجسام وسقوط الأمطار وكل الأجسام باتجاه الأرض.', en: 'Although gravity is weak compared with the other forces in the universe, its effects matter greatly: it is responsible for the stability of bodies and for rain and all bodies falling towards the Earth.' },
          { ar: 'ظاهرة المد والجزر من النتائج المترتبة على وجود قوة تجاذب بين القمر والأرض، وتُلاحظ بوضوح في خليج فندي بكندا حيث يصل الفرق بين ارتفاع الماء وانحساره إلى 19 مترًا.', en: 'The tides result from the attraction between the Moon and the Earth, and are very clear in the Bay of Fundy in Canada, where the difference between high and low water reaches 19 metres.' },
          { ar: 'يحدث المد والجزر مرتين كل يوم (مرة كل 12 ساعة)، ويكون في أعلى نشاطه عندما يكون القمر محاقًا أو بدرًا.', en: 'Tides happen twice a day (once every 12 hours) and are strongest at new moon and full moon.' },
          { ar: 'يمكن استخدام ظاهرة المد والجزر في توليد الكهرباء كأحد مصادر الطاقة المتجددة، ويُستفاد منها طبيعيًا في تطهير المسطحات المائية من الشوائب.', en: 'Tides can be used to generate electricity as a renewable source, and they naturally clean water bodies of impurities.' },
          { ar: 'الثقوب السوداء مناطق في الفضاء تتكون عندما ينكمش نجم ضخم في نهاية حياته، وتتميز بجاذبية هائلة لدرجة أن الضوء لا يستطيع الهروب منها.', en: 'Black holes are regions of space formed when a huge star collapses at the end of its life; their gravity is so strong that light cannot escape.' }
        ],
      },
      {
        h: { ar: 'الحركة المدارية', en: 'Orbital motion' },
        ul: [
          { ar: 'يحدث دوران أي جسم في مسار منحني في الفضاء حول جسم آخر مركزي، وتُعرف هذه الحركة بالحركة المدارية، مثل حركة القمر حول الأرض وحركة الأرض حول الشمس وحركة الأقمار الصناعية حول الأرض،', en: 'A body moving in a curved path in space around a central body performs orbital motion: the Moon around the Earth, the Earth around the Sun, and satellites around the' },
          { ar: 'وتعتمد هذه الحركة على قوة الجاذبية.', en: 'Earth. This motion depends on gravitational force.' }
        ],
      },
      {
        h: { ar: 'الكتلة والوزن', en: 'Mass and weight' },
        ul: [
          { ar: 'كتلة الجسم هي مقدار ما يحتويه من مادة، بينما وزن الجسم هو قوة جذب الأرض له.', en: 'The mass of a body is the amount of matter it contains, while its weight is the Earth\'s pull on it.' },
          { ar: 'ووزن الجسم يُحسب من العلاقة: الوزن (نيوتن) = الكتلة (كجم) × شدة مجال الجاذبية (نيوتن/كجم)، وشدة مجال الجاذبية الأرضية تساوي 10 نيوتن/كجم تقريبًا،', en: 'Weight (N) = mass (kg) × gravitational field strength (N/kg).' },
          { ar: 'أي أن كل كتلة مقدارها 1 كجم عند سطح الأرض تجذبها الأرض نحو مركزها بقوة مقدارها 10 نيوتن تقريبًا.', en: 'The Earth\'s field strength is about 10 N/kg, so each kilogram near the Earth\'s surface is pulled towards the centre with a force of about 10 N.' },
          { ar: 'الكتلة لا تختلف باختلاف مكان الجسم، أما الوزن فيختلف من مكان لآخر.', en: 'Mass does not change with place, while weight does.' },
          { ar: 'شدة مجال جاذبية القمر عند سطحه تعادل 1/6 شدة مجال جاذبية الأرض عند سطحها، لذلك يكون وزن الجسم على القمر أقل من وزنه على الأرض.', en: 'The Moon\'s surface field strength is about 1/6 of the Earth\'s, so a body weighs less on the Moon.' },
          { ar: 'شدة مجال جاذبية الأرض تقل كلما ابتعدنا عن مركز الأرض، ووزن الجسم يتغير من كوكب إلى آخر نتيجة لتغير شدة مجال جاذبيته.', en: 'The Earth\'s field strength decreases with distance from its centre, and a body\'s weight changes from one planet to another because each has a different field strength.' }
        ],
      }
    ],
    vocab: [['gravity', 'الجاذبية'], ['gravitational field', 'مجال الجاذبية'], ['field strength', 'شدة المجال'], ['mass', 'الكتلة'], ['weight', 'الوزن'], ['newton', 'نيوتن'], ['orbital motion', 'الحركة المدارية'], ['tides', 'المد والجزر'], ['black hole', 'الثقب الأسود']],
    q: [
      { q: { ar: 'القوة التي تسحب جميع الأجسام لأسفل باتجاه مركز الأرض هي ..............', en: 'The force that pulls all bodies downward towards the Earth\'s centre is ..........' }, o: [{ ar: 'قوة الجاذبية الأرضية', en: 'the Earth\'s gravitational force' }, { ar: 'القوة المغناطيسية', en: 'the magnetic force' }, { ar: 'قوة الاحتكاك', en: 'friction' }], r: 0, line: { ar: 'قوة الجاذبية الأرضية تسحب الأجسام باتجاه مركز الأرض.', en: 'The Earth\'s gravity pulls bodies towards its centre.' } },
      { q: { ar: 'أي القوى التالية قوة مجال؟', en: 'Which of these is a field force?' }, o: [{ ar: 'قوة الجاذبية', en: 'gravitational force' }, { ar: 'قوة الاحتكاك', en: 'friction' }, { ar: 'قوة التصادم', en: 'collision force' }], r: 0, line: { ar: 'قوى المجال تؤثر عن بُعد مثل الجاذبية والكهروستاتيكية والمغناطيسية، أما الاحتكاك والتصادم والمرونة فقوى تلامس.', en: 'Field forces act at a distance (gravity, electrostatic, magnetic); friction, collision and elasticity are contact forces.' } },
      { q: { ar: 'قوة الجاذبية بين جسمين تكون متبادلة، أي أنها ..............', en: 'Gravity between two bodies is mutual, meaning it ..........' }, o: [{ ar: 'تؤثر بنفس المقدار على كل منهما في اتجاهين متضادين', en: 'acts with the same magnitude on each in opposite directions' }, { ar: 'تؤثر على الجسم الأكبر فقط', en: 'acts only on the larger body' }, { ar: 'تؤثر في اتجاه واحد فقط', en: 'acts in one direction only' }], r: 0, line: { ar: 'قوة الجاذبية متبادلة تؤثر بنفس المقدار على الجسمين في اتجاهين متضادين.', en: 'Gravity is mutual and equal in magnitude on both bodies, in opposite directions.' } },
      { q: { ar: 'تقل قوة الجاذبية بين جسمين ..............', en: 'The gravitational force between two bodies decreases ..........' }, o: [{ ar: 'بزيادة مربع المسافة بين مركزيهما', en: 'as the square of the distance between their centres increases' }, { ar: 'بزيادة كتلتيهما', en: 'as their masses increase' }, { ar: 'باقترابهما من بعضهما', en: 'as they get closer' }], r: 0, line: { ar: 'تزداد قوة الجاذبية بزيادة الكتلتين وتقل بزيادة مربع المسافة بين المركزين.', en: 'Gravity increases with mass and decreases with the square of the distance between centres.' } },
      { q: { ar: 'وزن جسم كتلته 5 كجم على سطح الأرض (g = 10 نيوتن/كجم) يساوي ..............', en: 'The weight of a 5 kg body on Earth (g = 10 N/kg) is ..........' }, o: [{ ar: '50 نيوتن', en: '50 N' }, { ar: '5 نيوتن', en: '5 N' }, { ar: '10 نيوتن', en: '10 N' }], r: 0, line: { ar: 'الوزن = الكتلة × شدة مجال الجاذبية = 5 × 10 = 50 نيوتن.', en: 'Weight = mass × field strength = 5 × 10 = 50 N.' } },
      { q: { ar: 'أي مما يلي لا يتغير بتغير مكان الجسم؟', en: 'Which of these does not change with the body\'s position?' }, o: [{ ar: 'الكتلة', en: 'mass' }, { ar: 'الوزن', en: 'weight' }, { ar: 'شدة مجال الجاذبية المؤثرة عليه', en: 'the gravitational field strength acting on it' }], r: 0, line: { ar: 'الكتلة مقدار ما يحتويه الجسم من مادة ولا تتغير، أما الوزن فيتغير بتغير شدة مجال الجاذبية.', en: 'Mass is the amount of matter and does not change; weight changes with field strength.' } },
      { q: { ar: 'إذا كانت شدة مجال جاذبية القمر 1/6 شدة مجال جاذبية الأرض، فإن وزن الجسم على القمر ..............', en: 'If the Moon\'s field strength is 1/6 of the Earth\'s, a body\'s weight on the Moon is ..........' }, o: [{ ar: 'أقل من وزنه على الأرض', en: 'less than its weight on Earth' }, { ar: 'أكبر من وزنه على الأرض', en: 'greater than its weight on Earth' }, { ar: 'مساوٍ لوزنه على الأرض', en: 'equal to its weight on Earth' }], r: 0, line: { ar: 'الوزن يتناسب مع شدة مجال الجاذبية، وشدة مجال جاذبية القمر أقل، فيكون الوزن أقل.', en: 'Weight is proportional to field strength; the Moon\'s is smaller, so weight is less.' } },
      { q: { ar: 'ظاهرة المد والجزر تحدث بسبب ..............', en: 'The tides happen because of ..........' }, o: [{ ar: 'قوة التجاذب بين القمر والأرض', en: 'the attraction between the Moon and the Earth' }, { ar: 'دوران الأرض حول نفسها فقط', en: 'the Earth\'s rotation only' }, { ar: 'قوة الرياح', en: 'wind force' }], r: 0, line: { ar: 'المد والجزر من نتائج قوة التجاذب بين القمر والأرض، ويحدث مرتين كل يوم.', en: 'Tides result from the Moon-Earth attraction and happen twice a day.' } },
      { q: { ar: 'الحركة المدارية هي دوران جسم ..............', en: 'Orbital motion is a body moving ..........' }, o: [{ ar: 'في مسار منحني حول جسم آخر مركزي', en: 'in a curved path around a central body' }, { ar: 'في خط مستقيم بعيدًا عن الأرض', en: 'in a straight line away from the Earth' }, { ar: 'في مكانه دون حركة', en: 'in place without moving' }], r: 0, line: { ar: 'مثل حركة القمر حول الأرض والأرض حول الشمس والأقمار الصناعية حول الأرض.', en: 'Like the Moon around the Earth, the Earth around the Sun, and satellites around the Earth.' } }
    ]
  });

  /* ---------- تجربة تفاعلية: ميزان الوزن بين الأرض والقمر ---------- */
  (function () {
    var G_E = 10;
    function g(pl) { return pl === 1 ? G_E / 6 : G_E; }
    function r1(n) { return (Math.round(n * 10) / 10).toString(); }
    function view(st, isAr) {
      var m = st.m == null ? 5 : st.m, pl = st.pl || 0, W = m * g(pl);
      var ang = -80 + Math.min(1, W / 100) * 160;
      var s = '<svg viewBox="0 0 320 190" role="img"><rect width="320" height="190" rx="16" fill="#eef7fb"/>';
      s += '<circle cx="160" cy="80" r="52" fill="#fff" stroke="#251f21" stroke-width="3"/>';
      for (var i = 0; i <= 10; i++) {
        var a = (-90 + i * 18) * Math.PI / 180;
        s += '<line x1="' + (160 + Math.cos(a) * 42).toFixed(1) + '" y1="' + (80 + Math.sin(a) * 42).toFixed(1) + '" x2="' + (160 + Math.cos(a) * 50).toFixed(1) + '" y2="' + (80 + Math.sin(a) * 50).toFixed(1) + '" stroke="#9bb7c6" stroke-width="2"/>';
      }
      s += '<g style="transform-box:view-box;transform-origin:160px 80px;transform:rotate(' + ang.toFixed(1) + 'deg);transition:transform .45s ease"><line x1="160" y1="80" x2="160" y2="36" stroke="#e8554e" stroke-width="4" stroke-linecap="round"/></g>';
      s += '<circle cx="160" cy="80" r="5" fill="#251f21"/>';
      s += '<text x="160" y="104" font-size="13" font-weight="700" text-anchor="middle" fill="#0f8c80">' + r1(W) + (isAr ? ' نيوتن' : ' N') + '</text>';
      s += '<text x="160" y="150" font-size="12" text-anchor="middle" fill="#585254">' + (isAr ? 'شدة مجال الجاذبية = ' : 'gravity field strength = ') + r1(g(pl)) + (isAr ? ' نيوتن/كجم' : ' N/kg') + '</text>';
      s += '<rect x="136" y="158" width="48" height="24" rx="6" fill="#f08a24"/><text x="160" y="175" font-size="12" font-weight="700" fill="#fff" text-anchor="middle">' + m + (isAr ? ' كجم' : ' kg') + '</text>';
      s += '<text x="40" y="30" font-size="13" font-weight="700" fill="#0f8c80">' + (pl === 1 ? (isAr ? 'على القمر' : 'on the Moon') : (isAr ? 'على الأرض' : 'on Earth')) + '</text>';
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>';
    }
    function out(st, isAr) {
      var m = st.m == null ? 5 : st.m, pl = st.pl || 0, We = m * G_E, Wm = m * G_E / 6, W = pl === 1 ? Wm : We;
      var calc = pl === 1
        ? (isAr ? 'شدة مجال جاذبية القمر = سُدس شدة مجال جاذبية الأرض، فالوزن = ' + r1(We) + ' ÷ 6 = ' + r1(Wm) + ' نيوتن.' : 'The Moon field strength is one sixth of the Earth field, so the weight = ' + r1(We) + ' ÷ 6 = ' + r1(Wm) + ' N.')
        : (isAr ? 'الوزن = الكتلة × شدة مجال الجاذبية = ' + m + ' × ' + r1(g(0)) + ' = ' + r1(W) + ' نيوتن.' : 'Weight = mass × gravity field strength = ' + m + ' × ' + r1(g(0)) + ' = ' + r1(W) + ' N.');
      return '<div class="result"><p class="win">' + (isAr ? 'الكتلة ' + m + ' كجم • الوزن على ' + (pl === 1 ? 'القمر' : 'الأرض') + ' = ' + r1(W) + ' نيوتن' : 'Mass ' + m + ' kg • weight on the ' + (pl === 1 ? 'Moon' : 'Earth') + ' = ' + r1(W) + ' N') + '</p>' +
        '<p>' + calc + '</p>' +
        '<p>' + (isAr ? 'نفس الكتلة تزن ' + r1(We) + ' نيوتن على الأرض و' + r1(Wm) + ' نيوتن على القمر، لأن شدة مجال جاذبية القمر تُعادل سُدس شدة مجال جاذبية الأرض: الكتلة لا تتغير أما الوزن فيتغير من مكان لآخر.' : 'The same mass weighs ' + r1(We) + ' N on Earth and ' + r1(Wm) + ' N on the Moon, because the Moon gravity field is one sixth of the Earth field: the mass stays the same while the weight changes from place to place.') + '</p></div>';
    }
    function pb(pl, on, isAr) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="gravityCalc" data-p1pick="pl" data-v="' + pl + '">' + (pl === 1 ? (isAr ? 'على القمر' : 'on the Moon') : (isAr ? 'على الأرض' : 'on Earth')) + '</button>'; }
    var sim = function (st, isAr) {
      var m = st.m == null ? 5 : st.m, pl = st.pl || 0;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: غيّر الكتلة والمكان واقرأ الوزن' : 'Try it: change the mass and the place, and read the weight') + '</p>' +
        '<label class="p1s-rngrow"><span>' + (isAr ? 'الكتلة (كجم)' : 'mass (kg)') + ': <b data-p1lbl>' + m + '</b></span>' +
        '<input type="range" class="p1s-rng" min="1" max="10" step="1" value="' + m + '" data-p1sim="gravityCalc" data-p1rng="m" aria-label="' + (isAr ? 'الكتلة بالكيلوجرام' : 'mass in kilograms') + '"></label>' +
        '<div class="crow">' + pb(0, pl === 0, isAr) + pb(1, pl === 1, isAr) + '</div>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    sim.lbl = function (st) { return String(st.m == null ? 5 : st.m); };
    window.P1SIM.gravityCalc = sim;
  })();


  /* ---------- تجربة تفاعلية: دلك الساقين الكهربية الساكنة ---------- */
  (function () {
    var MAT = [['أبونيت', 'ebonite'], ['زجاج', 'glass']];
    function rod(x, mat, charge, isAr, lift) {
      var s = '<g class="p1s-slide" style="transform:translate(' + (lift ? 0 : 0) + 'px,0)">';
      s += '<rect x="' + x + '" y="46" width="16" height="96" rx="8" fill="' + (mat === 0 ? '#5b4a3a' : '#bfe8ff') + '" stroke="#251f21" stroke-width="2"/>';
      if (charge) {
        for (var i = 0; i < 4; i++) {
          s += '<text x="' + (x + 8) + '" y="' + (62 + i * 22) + '" font-size="15" font-weight="700" text-anchor="middle" fill="' + (charge === '+' ? '#e8554e' : '#2f8fe0') + '">' + charge + '</text>';
        }
      }
      s += '<text x="' + (x + 8) + '" y="160" font-size="12" text-anchor="middle" fill="#585254">' + MAT[mat][isAr ? 0 : 1] + '</text></g>';
      return s;
    }
    function view(st, isAr) {
      var a = st.a == null ? 0 : st.a, b = st.b == null ? 0 : st.b, step = st.step || 0, paper = st.paper || 0;
      var same = a === b, near = step >= 2;
      var s = '<svg viewBox="0 0 320 180" role="img"><rect width="320" height="180" rx="16" fill="#eef7fb"/>';
      var chA = step >= 1 ? (same ? '-' : '-') : '', chB = step >= 1 ? (same ? '-' : '+') : '';
      s += rod(near ? 96 : 78, a, chA, isAr);
      s += rod(near ? 208 : 226, b, chB, isAr);
      if (near) {
        if (same) {
          s += '<path d="M118 96 L82 96" stroke="#e8554e" stroke-width="3" marker-end="url(#p1ar2)"/><path d="M202 96 L238 96" stroke="#e8554e" stroke-width="3" marker-end="url(#p1ar2)"/>';
        } else {
          s += '<path d="M118 96 L156 96" stroke="#19b5a5" stroke-width="3" marker-end="url(#p1ar3)"/><path d="M202 96 L164 96" stroke="#19b5a5" stroke-width="3" marker-end="url(#p1ar3)"/>';
        }
      }
      if (paper) {
        var i, px;
        for (i = 0; i < 7; i++) {
          px = 30 + i * 8;
          s += '<rect x="' + px + '" y="' + (112 + (i % 3) * 6) + '" width="7" height="6" rx="1" fill="#fff" stroke="#9bb7c6"/>';
        }
        if (step >= 1) s += '<path d="M74 120 L92 118" stroke="#f08a24" stroke-width="2" stroke-dasharray="4 3"/>';
        s += '<text x="46" y="104" font-size="11" text-anchor="middle" fill="#585254">' + (isAr ? 'قصاصات ورق' : 'paper bits') + '</text>';
      }
      s += '<defs><marker id="p1ar2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#e8554e"/></marker>' +
        '<marker id="p1ar3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#19b5a5"/></marker></defs>';
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>' +
        '<p class="p1s-legend">' + (isAr ? 'الإشارة هنا توضح فقط هل الشحنتان من النوع نفسه أم مختلفتان.' : 'The sign here only shows whether the two charges are of the same kind or different.') + '</p>';
    }
    function out(st, isAr) {
      var a = st.a == null ? 0 : st.a, b = st.b == null ? 0 : st.b, step = st.step || 0, paper = st.paper || 0;
      var same = a === b, head = '<div class="result">';
      if (step === 0) {
        return head + '<p class="win">' + (isAr ? 'اضغط «ادلك بالحرير» ثم «قرّب الساقين»' : 'Press “rub with silk”, then “bring the rods together”') + '</p><p>' + (isAr ? 'الدلك ينقل إلكترونات من سطح جسم إلى سطح الجسم الآخر، فيُشحن كل منهما بشحنتين متساويتين في المقدار ومتضادتين في النوع.' : 'Rubbing moves electrons from the surface of one body to the other, so each is charged with equal but opposite charges.') + '</p></div>';
      }
      if (step === 1) {
        return head + '<p class="win">' + (isAr ? 'الساقان مشحونتان بالدلك' : 'Both rods are now charged by rubbing') + '</p><p>' + (isAr ? 'الجسم الذي فقد إلكترونات شُحن موجبًا، والجسم الذي اكتسبها شُحن سالبًا، والشحنتان متساويتان في المقدار.' : 'The body that lost electrons becomes positive and the one that gained them becomes negative, with equal amounts.') + '</p>' +
          '<p>' + (isAr ? 'الشحنة تستقر على سطح الجزء المدلوك فقط من الجسم ولا تنتقل إلى بقية أجزائه.' : 'The charge stays on the surface of the rubbed part only and does not spread to the rest of the body.') + '</p></div>';
      }
      return head + '<p class="win">' + (same ? (isAr ? 'تنافر: الشحنتان من النوع نفسه' : 'Repulsion: the two charges are of the same kind') : (isAr ? 'تجاذب: الشحنتان مختلفتان' : 'Attraction: the two charges are different')) + '</p>' +
        '<p>' + (same ? (isAr ? 'ساقان من المادة نفسها مدلوكتان بالحرير تحملان شحنتين من النوع نفسه فتتنافران، كما في ساقي الأبونيت وساقي الزجاج.' : 'Two rods of the same material rubbed with silk carry the same kind of charge and repel, as with two ebonite rods or two glass rods.')
          : (isAr ? 'ساق الأبونيت المدلوكة بالحرير وساق الزجاج المدلوكة بالحرير تحملان شحنتين مختلفتين فتتجاذبان.' : 'An ebonite rod rubbed with silk and a glass rod rubbed with silk carry different charges and attract.')) + '</p>' +
        (paper ? '<p>' + (isAr ? 'قصاصات الورق غير مشحونة، لكن الجسم المشحون يجذب الأجسام الخفيفة غير المشحونة، مثل انجذاب قصاصات الورق إلى المشط بعد دلكه.' : 'The paper bits are uncharged, yet a charged body attracts light uncharged bodies, like paper bits jumping to a comb after rubbing.') + '</p>' : '') + '</div>';
    }
    function mb(key, val, label, on) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="fieldLines" data-p1pick="' + key + '" data-v="' + val + '">' + label + '</button>'; }
    var sim = function (st, isAr) {
      var a = st.a == null ? 0 : st.a, b = st.b == null ? 0 : st.b, step = st.step || 0, paper = st.paper || 0;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: ادلك الساقين وقرّبهما من بعض' : 'Try it: rub the two rods and bring them together') + '</p>' +
        '<div class="crow">' + MAT.map(function (m, i) { return mb('a,step', i + ',0', (isAr ? 'الأولى: ' : 'first: ') + m[isAr ? 0 : 1], a === i); }).join('') + '</div>' +
        '<div class="crow">' + MAT.map(function (m, i) { return mb('b,step', i + ',0', (isAr ? 'الثانية: ' : 'second: ') + m[isAr ? 0 : 1], b === i); }).join('') + '</div>' +
        '<div class="crow">' + mb('step', 1, isAr ? 'ادلك بالحرير' : 'rub with silk', step === 1) + mb('step', 2, isAr ? 'قرّب الساقين' : 'bring them together', step === 2) + mb('paper', paper ? 0 : 1, isAr ? 'قصاصات ورق' : 'paper bits', !!paper) + '</div>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    window.P1SIM.fieldLines = sim;
  })();



  /* ---------- أسئلة إضافية: سؤال على كل نقطة في دروس الوحدة الثانية ---------- */
  (function () {
    var U = window.P1UNITS[1];
    function add(id, list) {
      for (var i = 0; i < U.l.length; i++) if (U.l[i].id === id) U.l[i].q = U.l[i].q.concat(list);
    }
    add('p1-2-1', [
      { q: { ar: 'تسمع طقطقة عند خلع الملابس الصوفية في الشتاء، وهذا مثال على ..............', en: 'A crackle when taking off woollen clothes in winter is an example of ..........' }, o: [{ ar: 'الكهربية الساكنة', en: 'static electricity' }, { ar: 'التيار الكهربي', en: 'electric current' }, { ar: 'المجال المغناطيسي', en: 'a magnetic field' }], r: 0, line: { ar: 'الدلك يشحن الأجسام بشحنات كهربية ساكنة تسبب الطقطقة والكهربة الخفيفة.', en: 'Rubbing charges bodies with static electricity, causing crackles and small shocks.' } },
      { q: { ar: 'أين تستقر الشحنات الكهربية الساكنة على الجسم؟', en: 'Where do static charges settle on a body?' }, o: [{ ar: 'على سطح الجزء المدلوك فقط', en: 'on the surface of the rubbed part only' }, { ar: 'في مركز الجسم', en: 'at the centre of the body' }, { ar: 'تنتقل إلى كل أجزاء الجسم', en: 'they spread through the whole body' }], r: 0, line: { ar: 'تستقر الشحنات على سطح الجزء المدلوك فقط ولا تنتقل إلى بقية أجزائه.', en: 'Charges stay on the rubbed surface and do not spread through the body.' } },
      { q: { ar: 'يمكن شحن جسم معدني بشحنة ساكنة بشرط ..............', en: 'A metal body can be charged statically provided that ..........' }, o: [{ ar: 'يكون الجزء المشحون منه معزولًا', en: 'its charged part is insulated' }, { ar: 'يكون مبللًا بالماء', en: 'it is wet' }, { ar: 'يكون متصلًا بالأرض', en: 'it is earthed' }], r: 0, line: { ar: 'الفلزات والكربون يمكن شحنها بشرط عزل الجزء المشحون لمنع تسرب الشحنات.', en: 'Metals and carbon can be charged if the charged part is insulated to stop leakage.' } },
      { q: { ar: 'لماذا تتدلى سلاسل معدنية من سيارات نقل الوقود حتى تلامس الأرض؟', en: 'Why do fuel tankers trail metal chains touching the ground?' }, o: [{ ar: 'لتفريغ الشحنات الكهربية الساكنة المتكونة على السيارة في الأرض', en: 'to leak the static charges built up on the vehicle into the ground' }, { ar: 'لزيادة سرعة السيارة', en: 'to make the vehicle faster' }, { ar: 'لتقليل استهلاك البنزين', en: 'to reduce fuel use' }], r: 0, line: { ar: 'السلاسل تسمح بتسرب الشحنات المتكونة إلى الأرض.', en: 'The chains let built-up charges leak to the ground.' } },
      { q: { ar: 'عند دلك جسمين غير مشحونين، تكون الشحنتان المتكونتان ..............', en: 'When two uncharged bodies are rubbed, the charges produced are ..........' }, o: [{ ar: 'متساويتين في المقدار ومتضادتين في النوع', en: 'equal in size and opposite in kind' }, { ar: 'متساويتين في النوع', en: 'equal in kind' }, { ar: 'غير مرتبطتين ببعضهما', en: 'unrelated to each other' }], r: 0, line: { ar: 'تنتقل إلكترونات من سطح أحدهما إلى الآخر فيشحن كلاهما بشحنات متساوية ومتضادة.', en: 'Electrons move from one surface to the other, giving equal and opposite charges.' } },
      { q: { ar: 'يُقاس مقدار الشحنات الكهربية الضعيفة بجهاز يُسمى ..............', en: 'Weak electric charges are measured with a device called ..........' }, o: [{ ar: 'كولوم ميتر', en: 'a coulomb meter' }, { ar: 'إلكتروسكوب', en: 'an electroscope' }, { ar: 'أميتر', en: 'an ammeter' }], r: 0, line: { ar: 'الشحنات الضعيفة تُقاس بجهاز كولوم ميتر.', en: 'Weak charges are measured with a coulomb meter.' } },
      { q: { ar: 'جسم غير مشحون يقترب من جسم مشحون، ماذا يحدث؟', en: 'An uncharged body is brought near a charged body. What happens?' }, o: [{ ar: 'ينجذب إليه', en: 'it is attracted to it' }, { ar: 'يتنافر معه', en: 'it is repelled' }, { ar: 'لا يتأثر', en: 'nothing happens' }], r: 0, line: { ar: 'الجسم غير المشحون ينجذب إلى الجسم المشحون، مثل قصاصات الورق والمشط.', en: 'An uncharged body is attracted to a charged one, as paper scraps to a comb.' } },
      { q: { ar: 'ساق زجاج مدلوكة بالحرير وساق أبونيت مدلوكة بالحرير: القوة بينهما ..............', en: 'A glass rod and an ebonite rod, both rubbed with silk: the force between them is ..........' }, o: [{ ar: 'تجاذب', en: 'attraction' }, { ar: 'تنافر', en: 'repulsion' }, { ar: 'لا توجد قوة', en: 'no force' }], r: 0, line: { ar: 'شحنتاهما مختلفتان فيتتجاذبان، بينما الساقان من المادة نفسها تتنافران.', en: 'Their charges differ so they attract, while two rods of the same material repel.' } },
      { q: { ar: 'إلى أي جهة تتجه الإلكترونات عند إمرارها في مجال كهربي بين لوحين أحدهما موجب والآخر سالب؟', en: 'Which way do electrons move in an electric field between a positive and a negative plate?' }, o: [{ ar: 'نحو اللوح الموجب', en: 'towards the positive plate' }, { ar: 'نحو اللوح السالب', en: 'towards the negative plate' }, { ar: 'لا تتحرك', en: 'they do not move' }], r: 0, line: { ar: 'الإلكترونات سالبة فتنجذب نحو اللوح الموجب، والبروتونات نحو السالب، والنيوترونات لا تتأثر.', en: 'Negative electrons move to the positive plate, protons to the negative one, and neutrons are unaffected.' } },
      { q: { ar: 'في الطلاء الكهروستاتيكي، ما فائدة اختلاف شحنة الجسم ورذاذ الطلاء؟', en: 'In electrostatic painting, what is the benefit of opposite charges on the body and the spray?' }, o: [{ ar: 'التجاذب يجعل طبقة الطلاء منتظمة ويقلل إهدار مادة الطلاء', en: 'attraction makes the paint layer even and reduces wasted paint' }, { ar: 'يجعل الطلاء أغلى', en: 'it makes the paint more expensive' }, { ar: 'يمنع جفاف الطلاء', en: 'it stops the paint drying' }], r: 0, line: { ar: 'التجاذب بين الشحنتين المختلفتين يجعل طبقة الطلاء منتظمة ويقلل الإهدار.', en: 'Attraction between the opposite charges gives an even layer and less waste.' } },
      { q: { ar: 'مانعة الصواعق تحمي المبنى لأن الشحنات المتراكمة على السحب القريبة ..............', en: 'A lightning conductor protects a building because charges on nearby clouds ..........' }, o: [{ ar: 'تمر عبر الساق المعدنية إلى الأرض', en: 'pass through the metal rod to the ground' }, { ar: 'تعود إلى السحاب', en: 'return to the cloud' }, { ar: 'تتجمع في المبنى', en: 'collect in the building' }], r: 0, line: { ar: 'الساق المعدنية طرفها العلوي مدبب وطرفها السفلي في لوح مدفون، فتمر الشحنات إلى الأرض دون أضرار.', en: 'The rod is pointed on top and buried at the base, so charges pass to the ground harmlessly.' } },
      { q: { ar: 'من العالم الذي أُطلق اسمه على وحدة قياس كمية الشحنة الكهربية؟', en: 'Whose name is used for the unit of electric charge?' }, o: [{ ar: 'كولوم', en: 'Coulomb' }, { ar: 'نيوتن', en: 'Newton' }, { ar: 'أمبير', en: 'Ampere' }], r: 0, line: { ar: 'كولوم وضع قانون القوى الكهربية، وأُطلق اسمه على وحدة الشحنة (الكولوم).', en: 'Coulomb described the electric force law, and the charge unit (coulomb) bears his name.' } }
    ]);
    add('p1-2-2', [
      { q: { ar: 'أين اكتُشف المغناطيس الطبيعي (حجر المغناطيس)؟', en: 'Where was the natural magnet (lodestone) discovered?' }, o: [{ ar: 'في منطقة مغنيسيا باليونان القديمة', en: 'in Magnesia in ancient Greece' }, { ar: 'في مصر القديمة', en: 'in ancient Egypt' }, { ar: 'في الصين', en: 'in China' }], r: 0, line: { ar: 'يُعتقد أن حجر المغناطيس اكتُشف في منطقة مغنيسيا باليونان القديمة.', en: 'Lodestone is believed to have been found in Magnesia in ancient Greece.' } },
      { q: { ar: 'أي المواد التالية لا تنجذب إلى المغناطيس؟', en: 'Which of these materials is not attracted to a magnet?' }, o: [{ ar: 'الألومنيوم', en: 'aluminium' }, { ar: 'الحديد', en: 'iron' }, { ar: 'الكوبالت', en: 'cobalt' }], r: 0, line: { ar: 'المواد المغناطيسية: الحديد والنيكل والكوبالت، وغير المغناطيسية: النحاس والألومنيوم والذهب.', en: 'Magnetic: iron, nickel, cobalt; non-magnetic: copper, aluminium, gold.' } },
      { q: { ar: 'البوصلة عبارة عن .............. حرة الحركة مثبتة عند محورها.', en: 'A compass is a freely moving .......... fixed at its axis.' }, o: [{ ar: 'إبرة مغناطيسية', en: 'magnetic needle' }, { ar: 'ساق من النحاس', en: 'copper rod' }, { ar: 'قرص معدني', en: 'metal disc' }], r: 0, line: { ar: 'البوصلة إبرة مغناطيسية حرة الحركة داخل علبة من النحاس أو البلاستيك.', en: 'A compass is a freely moving magnetic needle inside a copper or plastic case.' } },
      { q: { ar: 'لماذا يأخذ المغناطيس الحر اتجاهًا ثابتًا دائمًا؟', en: 'Why does a free magnet always take a fixed direction?' }, o: [{ ar: 'لأن الأرض تعمل كمغناطيس ضخم يؤثر عليه', en: 'because the Earth acts as a huge magnet acting on it' }, { ar: 'لأن الهواء يدفعه', en: 'because the air pushes it' }, { ar: 'لأنه خفيف الوزن', en: 'because it is light' }], r: 0, line: { ar: 'الأرض مغناطيس ضخم يجعل المغناطيس الحر يأخذ اتجاهًا ثابتًا.', en: 'The Earth is a huge magnet that turns a free magnet to a fixed direction.' } },
      { q: { ar: 'إذا كسرت مغناطيسًا إلى نصفين، فإن كل نصف ..............', en: 'If you break a magnet in two, each half ..........' }, o: [{ ar: 'يصبح مغناطيسًا له قطب شمالي وقطب جنوبي', en: 'becomes a magnet with a north and a south pole' }, { ar: 'يحمل قطبًا شماليًا فقط', en: 'carries only a north pole' }, { ar: 'يفقد مغناطيسيته', en: 'loses its magnetism' }], r: 0, line: { ar: 'كل جزء يُكوِّن مغناطيسًا جديدًا له قطبان، ولا يمكن الحصول على قطب منفرد.', en: 'Each piece becomes a magnet with two poles; a single pole cannot be obtained.' } },
      { q: { ar: 'تتزاحم خطوط المجال المغناطيسي .............. وتتباعد ..............', en: 'Magnetic field lines crowd .......... and spread out ..........' }, o: [{ ar: 'عند القطبين ـ بعيدًا عنهما', en: 'at the poles — away from them' }, { ar: 'في المنتصف ـ عند القطبين', en: 'in the middle — at the poles' }, { ar: 'عند القطب الجنوبي فقط ـ عند الشمالي', en: 'only at the south pole — at the north' }], r: 0, line: { ar: 'خطوط المجال تتزاحم عند القطبين حيث القوة أقوى وتتباعد بعيدًا عنهما.', en: 'Field lines crowd at the poles where the force is strongest and spread away from them.' } },
      { q: { ar: 'كيف تُستخدم برادة الحديد والفرشاة المغناطيسية في التحقيقات الجنائية؟', en: 'How are iron filings and a magnetic brush used in forensic work?' }, o: [{ ar: 'تلتصق البرادة بآثار البصمات غير الواضحة فتجعلها مرئية', en: 'the filings cling to faint fingerprint traces and make them visible' }, { ar: 'تزيل البصمات من الأسطح', en: 'they remove fingerprints from surfaces' }, { ar: 'تقيس قوة المجال المغناطيسي', en: 'they measure magnetic field strength' }], r: 0, line: { ar: 'تمرير الفرشاة فوق الأسطح يجعل بعض برادة الحديد تلتصق بآثار البصمات فتُظهرها.', en: 'Passing the brush makes iron filings cling to fingerprint traces, revealing them.' } },
      { q: { ar: 'ما وجه التشابه بين المجال الكهربي والمجال المغناطيسي؟', en: 'What do the electric and magnetic fields have in common?' }, o: [{ ar: 'كلاهما يمتد في الفراغ حول المصدر ويؤثر عن بُعد، ويُعبَّر عنه بخطوط وهمية', en: 'both extend through the space around their source, act at a distance and are shown by imaginary lines' }, { ar: 'كلاهما يؤثر على المواد المغناطيسية فقط', en: 'both act only on magnetic materials' }, { ar: 'كلاهما يحتاج تلامسًا', en: 'both need contact' }], r: 0, line: { ar: 'المجال الكهربي يمتد حول الشحنة ويؤثر على المشحون، والمغناطيسي حول المغناطيس ويؤثر على المواد المغناطيسية، وكلاهما يُعبَّر عنه بخطوط وهمية.', en: 'The electric field surrounds a charge and acts on charged bodies; the magnetic field surrounds a magnet and acts on magnetic materials; both are shown by imaginary lines.' } }
    ]);
    add('p1-2-3', [
      { q: { ar: 'أي القوى التالية قوة تلامس؟', en: 'Which of these is a contact force?' }, o: [{ ar: 'قوة الاحتكاك', en: 'friction' }, { ar: 'قوة الجاذبية', en: 'gravity' }, { ar: 'القوة المغناطيسية', en: 'magnetic force' }], r: 0, line: { ar: 'قوى التلامس: التصادم والمرونة والاحتكاك، وقوى المجال: الجاذبية والكهروستاتيكية والمغناطيسية.', en: 'Contact forces are collision, elasticity and friction; field forces are gravity, electrostatic and magnetic.' } },
      { q: { ar: 'مجال الجاذبية الأرضية هو ..............', en: 'The Earth\'s gravitational field is ..........' }, o: [{ ar: 'الحيز الذي تؤثر فيه قوة الجاذبية على الأجسام نحو مركز الأرض', en: 'the region where gravity pulls bodies towards the Earth\'s centre' }, { ar: 'الغلاف الجوي حول الأرض', en: 'the atmosphere around the Earth' }, { ar: 'المسافة بين الأرض والقمر', en: 'the distance between the Earth and the Moon' }], r: 0, line: { ar: 'مجال الجاذبية الأرضية هو الحيز الذي تؤثر فيه الجاذبية على الأجسام بقوة جذب نحو المركز.', en: 'The Earth\'s gravitational field is the region where gravity pulls bodies towards the centre.' } },
      { q: { ar: 'إلى أي اتجاه يشير السهم في خطوط مجال الجاذبية الأرضية؟', en: 'Which way does the arrow point on the Earth\'s gravitational field lines?' }, o: [{ ar: 'في اتجاه تأثير قوة الجاذبية على الجسم', en: 'in the direction of the gravitational force on the body' }, { ar: 'في اتجاه حركة الجسم', en: 'in the direction the body moves' }, { ar: 'في اتجاه الشمال دائمًا', en: 'always north' }], r: 0, line: { ar: 'خطوط مجال الجاذبية يُشير اتجاه السهم فيها إلى اتجاه تأثير قوة الجاذبية.', en: 'The arrow shows the direction of the gravitational force.' } },
      { q: { ar: 'إذا زادت كتلة أحد جسمين وزادت المسافة بينهما في الوقت نفسه، فماذا يحدث لقوة الجاذبية بينهما؟', en: 'If one mass increases and the distance between the bodies also increases, what happens to the gravitational force?' }, o: [{ ar: 'تزداد بزيادة الكتلة وتقل بزيادة مربع المسافة، والمحصلة تعتمد على مقدار التغيرين', en: 'it rises with mass and falls with the square of the distance, so the result depends on both changes' }, { ar: 'تزداد دائمًا', en: 'it always increases' }, { ar: 'تقل دائمًا', en: 'it always decreases' }], r: 0, line: { ar: 'قوة الجاذبية تزداد بزيادة الكتلتين وتقل بزيادة مربع المسافة بين المركزين.', en: 'Gravity increases with mass and decreases with the square of the distance between centres.' } },
      { q: { ar: 'في أي حالة يكون المد والجزر في أعلى نشاطه؟', en: 'When are the tides strongest?' }, o: [{ ar: 'عندما يكون القمر محاقًا أو بدرًا', en: 'at new moon or full moon' }, { ar: 'عندما يكون القمر تربيعًا أول', en: 'at first quarter' }, { ar: 'في منتصف النهار دائمًا', en: 'always at noon' }], r: 0, line: { ar: 'المد والجزر يحدث مرتين يوميًا ويكون في أعلى نشاطه عند المحاق أو البدر.', en: 'Tides occur twice a day and are strongest at new or full moon.' } },
      { q: { ar: 'كم مرة يحدث المد والجزر في اليوم الواحد؟', en: 'How many times a day do tides occur?' }, o: [{ ar: 'مرتين (مرة كل 12 ساعة)', en: 'twice (once every 12 hours)' }, { ar: 'مرة واحدة', en: 'once' }, { ar: 'أربع مرات', en: 'four times' }], r: 0, line: { ar: 'يحدث المد والجزر مرتين كل يوم، مرة كل 12 ساعة.', en: 'Tides occur twice a day, once every 12 hours.' } },
      { q: { ar: 'الثقوب السوداء تتميز بجاذبية هائلة لدرجة أن ..............', en: 'Black holes have gravity so strong that ..........' }, o: [{ ar: 'الضوء لا يستطيع الهروب منها', en: 'light cannot escape them' }, { ar: 'الأجسام تطفو فوقها', en: 'bodies float on them' }, { ar: 'لا تؤثر على أي جسم', en: 'they affect nothing' }], r: 0, line: { ar: 'الثقوب السوداء مناطق تتكون عند انكماش نجم ضخم، وجاذبيتها هائلة فلا يهرب منها الضوء.', en: 'Black holes form when a huge star collapses; their gravity is so strong that light cannot escape.' } },
      { q: { ar: 'ما الذي يعتمد عليه دوران الأقمار الصناعية حول الأرض؟', en: 'What does a satellite\'s orbit around the Earth depend on?' }, o: [{ ar: 'قوة الجاذبية الأرضية', en: 'the Earth\'s gravitational force' }, { ar: 'قوة الرياح', en: 'wind force' }, { ar: 'المجال المغناطيسي فقط', en: 'only the magnetic field' }], r: 0, line: { ar: 'الحركة المدارية تعتمد على قوة الجاذبية، كالقمر حول الأرض والأقمار الصناعية حولها.', en: 'Orbital motion depends on gravity, like the Moon and satellites around the Earth.' } },
      { q: { ar: 'ما وحدة قياس الكتلة وما وحدة قياس الوزن؟', en: 'What are the units of mass and of weight?' }, o: [{ ar: 'الكتلة بالكيلوجرام والوزن بالنيوتن', en: 'mass in kilograms and weight in newtons' }, { ar: 'الكتلة بالنيوتن والوزن بالكيلوجرام', en: 'mass in newtons and weight in kilograms' }, { ar: 'كلاهما بالنيوتن', en: 'both in newtons' }], r: 0, line: { ar: 'الكتلة مقدار ما يحتويه الجسم من مادة وتُقاس بالكيلوجرام، والوزن قوة جذب الأرض ويُقاس بالنيوتن.', en: 'Mass is the amount of matter, measured in kilograms; weight is the Earth\'s pull, measured in newtons.' } },
      { q: { ar: 'جسم كتلته 20 كجم على سطح الأرض (g = 10 نيوتن/كجم)، فما وزنه؟', en: 'A 20 kg body on Earth (g = 10 N/kg) weighs ..........' }, o: [{ ar: '200 نيوتن', en: '200 N' }, { ar: '20 نيوتن', en: '20 N' }, { ar: '2 نيوتن', en: '2 N' }], r: 0, line: { ar: 'الوزن = الكتلة × شدة مجال الجاذبية = 20 × 10 = 200 نيوتن.', en: 'Weight = mass × field strength = 20 × 10 = 200 N.' } }
    ]);
  })();
})();



/* ===== ترقية التجارب: حركة مستمرة + صوت + سؤالان لكل تجربة ===== */
/* ===== محرّك تجارب الإعدادي: حركة مستمرة + صوت + سؤالان لكل تجربة =====
   نسخة كاملة داخل كل ملف، بحراسة حتى لا يتعرّف المحرّك مرتين. */
(function () {
  var NS = 'p1x', PK = 'p1', SIMG = 'P1SIM', XG = 'P1X';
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
  var X = window.P1X;
  if (!X) return;
  var K = X.K, C = X.C, Q = X.Q;
  function dist(e) { var cap = [2, 8, 18, 32], out = [], left = e; for (var i = 0; i < 4; i++) { var c = Math.min(cap[i], left); out.push(c); left -= c; } return out; }
  function btn(sim, key, val, label, on) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="' + sim + '" data-p1pick="' + key + '" data-v="' + val + '">' + K.esc(label) + '</button>'; }
  function row(label, inner) { return '<div class="choice"><span class="clabel">' + K.esc(label) + '</span><div class="crow">' + inner + '</div></div>'; }
  /* إلكترونات مدارية: الحركة تُحسب في كل إطار من data-* */
  function orb(cx, cy, r, a0, sp, rad, col) {
    return '<circle class="p1x-el" data-cx="' + cx + '" data-cy="' + cy + '" data-r="' + r + '" data-a="' + a0.toFixed(3) + '" data-sp="' + sp + '" cx="' + (cx + Math.cos(a0) * r).toFixed(1) + '" cy="' + (cy + Math.sin(a0) * r).toFixed(1) + '" r="' + rad + '" fill="' + col + '"/>';
  }
  function spin(el, sec) {
    var n = el.querySelectorAll('.p1x-el'), i, e, cx, cy, r, a;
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
  /* ===== p1-2-1 المغناطيسية ===== */
  var OBJ = [['مسمار حديد', 'iron nail', 1], ['مشبك نيكل', 'nickel clip', 1], ['سلك نحاس', 'copper wire', 0], ['ملعقة ألومنيوم', 'aluminium spoon', 0], ['خاتم ذهب', 'gold ring', 0]];
  function barMagnet(x, y, w, h, brk) {
    var s = '', i, ww = brk > 1 ? Math.floor((w - (brk - 1) * 6) / brk) : w;
    for (i = 0; i < (brk > 1 ? brk : 1); i++) {
      var xx = x + i * (ww + 6);
      s += K.rc(xx, y, ww, h / 2, { fill: '#2f6f9f', stroke: '#46596a', sw: 1, rx: 2 });
      s += K.rc(xx, y + h / 2, ww, h / 2, { fill: '#9c3b34', stroke: '#46596a', sw: 1, rx: 2 });
      s += K.t(xx + ww / 2, y + h / 2 - 3, 'N', { fs: 10, fw: 800, fill: '#fff' });
      s += K.t(xx + ww / 2, y + h - 4, 'S', { fs: 10, fw: 800, fill: '#fff' });
    }
    return s;
  }
  function objShape(i, x, y, col) {
    if (i === 0) return K.rc(x - 2, y - 16, 4, 30, { fill: col }) + K.ci(x, y - 18, 6, { fill: col });
    if (i === 1) return K.pa('M' + (x - 9) + ' ' + (y + 10) + ' q0 -20 9 -20 q9 0 9 20', { stroke: col, sw: 4 });
    if (i === 2) return K.pa('M' + (x - 15) + ' ' + y + ' q15 -13 30 0', { stroke: '#a05a2c', sw: 4 });
    if (i === 3) return '<ellipse cx="' + x + '" cy="' + y + '" rx="9" ry="15" fill="#8a97a3"/><rect x="' + (x - 1.5) + '" y="' + (y + 14) + '" width="3" height="11" fill="#8a97a3"/>';
    return K.ci(x, y, 9, { stroke: '#a08a2c', sw: 4 });
  }
  X.set('magnetTest', {
    title: ['المغناطيسية: المواد المغناطيسية وتجزئة المغناطيس', 'Magnetism: magnetic materials and breaking a magnet'],
    vb: '0 0 320 200',
    alt: ['مغناطيس قضيبي يقترب من جسم معدني', 'A bar magnet approaching a metal object'],
    body: function (st, ar) {
      var o = st.o == null ? 0 : st.o, near = st.near || 0, brk = st.brk || 1, mag = OBJ[o][2], s = '';
      s += K.ln(16, 150, 304, 150, { stroke: '#c9d3da', sw: 1.4 });
      s += '<g class="p1x-obj">' + objShape(o, 84, 138, mag ? '#6b7785' : '#8a97a3') + '</g>';
      s += K.t(84, 176, ar ? OBJ[o][0] : OBJ[o][1], { fs: 10.5, fw: 700, fill: C.ink });
      if (brk > 1) {
        s += barMagnet(150, 30, 150, 30, brk);
        s += '<text class="p1x-ann" x="225" y="80" font-size="10" font-weight="700" fill="' + C.line + '" text-anchor="middle">' + (ar ? 'كل قطعة مغناطيس كامل بقطبين' : 'each piece is a full magnet with two poles') + '</text>';
        for (var i = 0; i < brk; i++) s += K.ar(160 + i * 45, 92, 160 + i * 45, 114, { stroke: C.soft, sw: 1, head: 4 });
      } else {
        s += '<g class="p1x-mag">' + barMagnet(190, 128, 104, 30, 1) + '</g>';
        if (near && mag) {
          s += '<path class="p1x-fl" d="M186 120 q-40 -34 -84 -16" fill="none" stroke="' + C.green + '" stroke-width="1.4" stroke-dasharray="5 4"/>';
          s += '<path class="p1x-fl" d="M186 132 q-40 10 -84 2" fill="none" stroke="' + C.green + '" stroke-width="1.4" stroke-dasharray="5 4"/>';
        }
      }
      s += '<text class="p1x-ann" x="242" y="118" font-size="9.4" font-weight="700" fill="' + C.soft + '">' + (ar ? 'المغناطيس' : 'magnet') + '</text>';
      return s;
    },
    tick: function (el, sec, st) {
      var near = st.near || 0, mag = OBJ[st.o == null ? 0 : st.o][2], brk = st.brk || 1;
      var o = el.querySelector('.p1x-obj'), m = el.querySelector('.p1x-mag');
      var pull = near && mag ? 1 : 0;
      if (o) o.setAttribute('transform', 'translate(' + (pull ? (46 + 2 * K.pulse(sec, 1.4)).toFixed(1) : (1.2 * Math.sin(sec * 1.6)).toFixed(1)) + ',0)');
      if (m && brk === 1) m.setAttribute('transform', 'translate(' + (near ? -4 : 3 * Math.sin(sec * 0.9)).toFixed(1) + ',0)');
      var fl = el.querySelectorAll('.p1x-fl'), i;
      for (i = 0; i < fl.length; i++) fl[i].setAttribute('stroke-dashoffset', (-sec * 26).toFixed(1));
      K.op(el, '.p1x-ann', Math.min(1, sec * 2).toFixed(2));
    },
    snd: function (key, val) {
      if (key === 'near') { if (val === '1') X.tone(300, 0.16, 'triangle', 0.05, 220); else X.tone(240, 0.1, 'triangle', 0.03); }
      else if (key === 'brk') X.tone(520, 0.09, 'square', 0.03, 380);
      else X.tone(440, 0.06, 'sine', 0.03);
    },
    quiz: [
      Q('قرّبت مغناطيسًا من سلك نحاس وملعقة ألومنيوم فلم ينجذب أي منهما. ما الاستنتاج الصحيح؟',
        'A magnet was brought near a copper wire and an aluminium spoon and attracted neither. What follows?',
        'المغناطيس لا يجذب كل المعادن، فالنحاس والألومنيوم غير مغناطيسيين', 'a magnet does not attract every metal: copper and aluminium are not magnetic',
        'المغناطيس ضعيف فيجب تقريبه أكثر', 'the magnet is weak, so it must be brought closer',
        'كل المعادن تنجذب إلى المغناطيس', 'all metals are attracted to a magnet', 0,
        'المواد المغناطيسية هي الحديد والنيكل والكوبالت، أما النحاس والألومنيوم والذهب فلا تنجذب إلى المغناطيس.',
        'The magnetic materials are iron, nickel and cobalt; copper, aluminium and gold are not attracted.'),
      Q('كسّرت مغناطيسًا قضيبيًا إلى قطعتين. ماذا يحدث لكل قطعة؟',
        'A bar magnet is broken into two pieces. What happens to each piece?',
        'تصبح مغناطيسًا كاملًا له قطبان شمالي وجنوبي', 'each becomes a complete magnet with a north and a south pole',
        'تحمل كل قطعة قطبًا واحدًا فقط', 'each piece carries a single pole only',
        'تفقد القطعتان مغناطيسيتهما', 'both pieces lose their magnetism', 0,
        'عند تجزئة المغناطيس يُكوّن كل جزء مغناطيسًا جديدًا له قطبان، ولا يمكن الحصول على قطب مغناطيسي منفرد.',
        'Breaking a magnet makes every piece a new magnet with two poles; a single magnetic pole cannot be obtained.')
    ]
  });

  /* ===== p1-2-2 الوزن والكتلة ===== */
  X.set('gravityCalc', {
    title: ['الوزن والكتلة في مجال الجاذبية', 'Weight and mass in a gravitational field'],
    vb: '0 0 320 210',
    alt: ['ميزان نابضي معلق به ثقل ومؤشر يدور', 'A spring balance holding a mass with a turning pointer'],
    lbl: function (st) { return String(st.m == null ? 5 : st.m); },
    body: function (st, ar) {
      var m = st.m == null ? 5 : st.m, pl = st.pl || 0, g = pl === 1 ? 10 / 6 : 10, W = m * g, s = '';
      var ang = -70 + Math.min(1, W / 100) * 140;
      s += K.ln(40, 22, 280, 22, { stroke: C.line, sw: 2 });
      s += K.ln(160, 22, 160, 40, { stroke: C.line, sw: 1.6 });
      s += K.ci(172, 74, 34, { fill: '#fff', stroke: C.line, sw: 1.6 });
      for (var i = 0; i <= 10; i++) {
        var a = (-140 + i * 28) * Math.PI / 180;
        s += K.ln((172 + Math.cos(a) * 26).toFixed(1), (74 + Math.sin(a) * 26).toFixed(1), (172 + Math.cos(a) * 32).toFixed(1), (74 + Math.sin(a) * 32).toFixed(1), { stroke: C.soft, sw: 1 });
      }
      s += '<g class="p1x-nd"><line x1="172" y1="74" x2="172" y2="40" stroke="' + C.red + '" stroke-width="3" stroke-linecap="round"/></g>';
      s += K.ci(172, 74, 3.6, { fill: C.ink });
      s += K.t(172, 122, W.toFixed(1) + (ar ? ' نيوتن' : ' N'), { fs: 15, fw: 800, fill: C.green });
      s += K.rc(150, 132, 44, 26, { fill: '#e8edf1', stroke: C.line, sw: 1.4, rx: 3 });
      s += K.t(172, 149, m + (ar ? ' كجم' : ' kg'), { fs: 11, fw: 700, fill: C.ink });
      s += K.ln(172, 158, 172, 184, { stroke: C.red, sw: 1.6 });
      s += K.ar(172, 172, 172, 196, { stroke: C.red, sw: 1.8, head: 6 });
      s += K.t(190, 190, ar ? 'الوزن' : 'weight', { fs: 10, fw: 700, fill: C.red, anchor: 'start' });
      s += infoBox(10, 12, 112, [[ar ? 'شدة المجال' : 'field strength', (pl === 1 ? '1.7' : '10') + (ar ? ' نيوتن/كجم' : ' N/kg')]], { lh: 16, fv: 10.5 });
      s += K.t(276, 40, pl === 1 ? (ar ? 'القمر' : 'Moon') : (ar ? 'الأرض' : 'Earth'), { fs: 11, fw: 800, fill: C.line, anchor: 'middle' });
      return s;
    },
    tick: function (el, sec, st) {
      var m = st.m == null ? 5 : st.m, pl = st.pl || 0, W = m * (pl === 1 ? 10 / 6 : 10);
      var target = -70 + Math.min(1, W / 100) * 140, nd = el.querySelector('.p1x-nd');
      if (nd) {
        var cur = nd.getAttribute('data-a');
        if (cur == null) { cur = -70; }
        cur = +cur + (target - +cur) * 0.12 + Math.sin(sec * 9) * Math.exp(-sec * 1.2) * 1.2;
        nd.setAttribute('data-a', cur);
        nd.setAttribute('transform', 'rotate(' + cur.toFixed(2) + ' 172 74)');
      }
      var kg = el.querySelector('.p1x-kg');
      if (kg) kg.setAttribute('transform', 'translate(0,' + (0.8 * Math.sin(sec * 1.5)).toFixed(2) + ')');
    },
    snd: function (key, val) {
      if (key === 'pl') { X.tone(val === '1' ? 300 : 460, 0.12, 'sine', 0.045); }
      else X.tone(400, 0.05, 'sine', 0.025);
    },
    quiz: [
      Q('كتلة جسم 6 كجم. ما وزنه على الأرض إذا كانت شدة مجال الجاذبية 10 نيوتن/كجم؟',
        'A body has a mass of 6 kg. What is its weight on Earth if the field strength is 10 N/kg?',
        '60 نيوتن', '60 N', '6 نيوتن', '6 N', '16 نيوتن', '16 N', 0,
        'الوزن = الكتلة × شدة مجال الجاذبية = 6 × 10 = 60 نيوتن.',
        'Weight = mass × gravitational field strength = 6 × 10 = 60 N.'),
      Q('ينقل جسم من الأرض إلى القمر. ما الذي يتغير وما الذي يبقى ثابتًا؟',
        'A body is taken from Earth to the Moon. What changes and what stays the same?',
        'الوزن يتغير والكتلة تبقى كما هي', 'the weight changes and the mass stays the same',
        'الكتلة تتغير والوزن يبقى كما هو', 'the mass changes and the weight stays the same',
        'كلاهما يتغير', 'both change', 0,
        'شدة مجال جاذبية القمر سُدس شدة مجال جاذبية الأرض، فالوزن يقل إلى السدس أما الكتلة فلا تتغير بتغير المكان.',
        'The Moon field strength is one sixth of the Earth field, so the weight falls to a sixth while the mass does not change with place.')
    ]
  });

  /* ===== p1-2-3 الكهربية الساكنة ===== */
  function rodShape(x, y, neg) {
    var s = K.rc(x, y, 22, 96, { fill: '#d9dee3', stroke: '#6b7785', sw: 1.4, rx: 3 });
    s += K.rc(x + 3, y + 40, 16, 56, { fill: '#eef2f5', stroke: 'none', rx: 2 });
    s += '<g class="p1x-ch">';
    for (var i = 0; i < 4; i++) s += K.t(x + 11, y + 52 + i * 13, neg ? '−' : '+', { fs: 12, fw: 800, fill: neg ? C.blue : C.red });
    s += '</g>';
    s += K.rc(x + 2, y + 96, 18, 10, { fill: '#8a97a3', rx: 2 });
    return s;
  }
  X.set('fieldLines', {
    title: ['الكهربية الساكنة: الدلك والتنافر والتجاذب', 'Static electricity: rubbing, repulsion and attraction'],
    vb: '0 0 320 216',
    alt: ['ساقان مشحونتان على حاملين وبينهما خطوط قوى', 'Two charged rods on stands with field lines between them'],
    body: function (st, ar) {
      var a = st.a == null ? 0 : st.a, b = st.b == null ? 0 : st.b, step = st.step || 0, paper = st.paper || 0;
      var same = a === b, s = '', i;
      s += K.ln(12, 152, 308, 152, { stroke: '#c9d3da', sw: 1.4 });
      s += '<g class="p1x-ra">' + rodShape(0, 46, 1) + '</g>';
      s += '<g class="p1x-rb">' + rodShape(0, 46, !same) + '</g>';
      if (step >= 2) {
        var col = same ? C.red : C.green;
        for (i = 0; i < 3; i++) {
          s += '<path class="p1x-fl" d="M' + (128 + i * 6) + ' ' + (64 + i * 14) + ' q' + (32 - i * 4) + ' ' + (same ? -8 : 8) + ' ' + (64 - i * 12) + ' 0" fill="none" stroke="' + col + '" stroke-width="1.3" stroke-dasharray="4 4"/>';
        }
        s += K.t(160, 34, same ? (ar ? 'تنافر' : 'repulsion') : (ar ? 'تجاذب' : 'attraction'), { fs: 11.5, fw: 800, fill: col });
      }
      if (paper) {
        s += K.t(46, 176, ar ? 'قصاصات ورق' : 'paper bits', { fs: 9.6, fw: 700, fill: C.soft });
        for (i = 0; i < 6; i++) s += '<rect class="p1x-pp" x="' + (20 + i * 12) + '" y="182" width="7" height="5" rx="1" fill="#fff" stroke="#8a97a3" stroke-width="1"/>';
      }
      s += K.t(56, 210, ar ? 'الساق الأولى' : 'first rod', { fs: 9.6, fw: 600, fill: C.soft });
      s += K.t(252, 210, ar ? 'الساق الثانية' : 'second rod', { fs: 9.6, fw: 600, fill: C.soft });
      return s;
    },
    tick: function (el, sec, st) {
      var same = (st.a == null ? 0 : st.a) === (st.b == null ? 0 : st.b), step = st.step || 0;
      var ra = el.querySelector('.p1x-ra'), rb = el.querySelector('.p1x-rb');
      var push = step >= 2 ? (same ? -10 - 3 * K.pulse(sec, 1.2) : 9 + 3 * K.pulse(sec, 1.2)) : 0;
      if (ra) ra.setAttribute('transform', 'translate(' + (step >= 2 ? 66 - push : 84) + ',0)');
      if (rb) rb.setAttribute('transform', 'translate(' + (step >= 2 ? 214 + push : 196) + ',0)');
      var fl = el.querySelectorAll('.p1x-fl'), i;
      for (i = 0; i < fl.length; i++) fl[i].setAttribute('stroke-dashoffset', (-sec * 22).toFixed(1));
      var pp = el.querySelectorAll('.p1x-pp');
      for (i = 0; i < pp.length; i++) {
        var ph = ((sec * 0.7 + i * 0.17) % 1), lift = step >= 1 ? Math.sin(ph * Math.PI) * 22 : 0;
        pp[i].setAttribute('transform', 'translate(' + (step >= 1 ? Math.sin(ph * Math.PI) * 8 : 0).toFixed(1) + ',' + (-lift).toFixed(1) + ')');
      }
      K.op(el, '.p1x-ch', step >= 1 ? '1' : '0.15');
    },
    snd: function (key) {
      if (key === 'step') X.tone(600, 0.12, 'triangle', 0.04, 420);
      else if (key === 'paper') X.tone(360, 0.08, 'sine', 0.035);
      else X.tone(500, 0.07, 'sine', 0.03);
    },
    quiz: [
      Q('دلكت ساقًا من الأبونيت بالحرير فصارت سالبة. ماذا حدث للإلكترونات؟',
        'An ebonite rod rubbed with silk becomes negative. What happened to the electrons?',
        'انتقلت إلكترونات من الحرير إلى الساق فشُحنت الساق سالبًا', 'electrons moved from the silk to the rod, so the rod became negative',
        'انتقلت بروتونات من الساق إلى الحرير', 'protons moved from the rod to the silk',
        'لم تنتقل أي شحنات، والشحنة تخيلية', 'no charge moved at all', 0,
        'الدلك ينقل إلكترونات من سطح جسم إلى سطح الجسم الآخر: الجسم الذي اكتسبها يشحن سالبًا والذي فقدها يشحن موجبًا بمقدار مساوٍ.',
        'Rubbing moves electrons from the surface of one body to the other: the gainer becomes negative and the loser positive by an equal amount.'),
      Q('قرّبت ساقين مشحونتين بالسالب من بعضهما. ما الذي يحدث ولماذا؟',
        'Two negatively charged rods are brought together. What happens, and why?',
        'تتنافران لأن الشحنتين من النوع نفسه', 'they repel because the two charges are of the same kind',
        'تتجاذبان لأن الشحنتين مختلفتان', 'they attract because the charges are different',
        'لا يحدث شيء لأن الشحنتين متساويتان', 'nothing, because the charges are equal', 0,
        'الشحنتان المتماثلتان تتنافران، والشحنتان المختلفتان تتجاذبان، وهذا ما يوضحه تقريب الساقين.',
        'Like charges repel and unlike charges attract, which is what bringing the two rods together shows.')
    ]
  });

})();
