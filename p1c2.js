/* الصف الأول الإعدادي — الوحدة الثانية: مجالات القوى / Unit 2: Force Fields */
(function () {
  var U = { n: 2, t: { ar: 'مجالات القوى', en: 'Force Fields' }, l: [] };
  window.P1UNITS.push(U);

  U.l.push({
    id: 'p1-2-1',
    t: { ar: 'القوى الكهربية', en: 'Electric Forces' },
    sim: 'fieldLines',
    sec: [
      {
        h: { ar: 'الكهربية الساكنة', en: 'Static electricity' },
        p: [
          { ar: 'تسمع صوت طقطقة خفيفة عند خلع الملابس الصوفية في فصل الشتاء، وتشعر بكهربة خفيفة عند لمس مقبض معدني لباب بعد سيرك حافي القدمين على الموكيت. وعند دلك (احتكاك) أجسام من مواد معينة بأخرى مصنوعة من مواد مناسبة، فإنها تكتسب القدرة على جذب الأجسام الخفيفة، لأنها قد شُحنت بشحنات كهربية ساكنة (كهروستاتيكية)، وتستقر هذه الشحنات على سطح الجزء المدلوك فقط من الجسم ولا تنتقل إلى بقية أجزائه.', en: 'You hear a light crackle when you take off woollen clothes in winter, and you feel a small shock when you touch a metal door handle after walking barefoot on a carpet. When bodies of certain materials are rubbed against suitable materials, they gain the ability to attract light objects because they become charged with static electricity. These charges stay on the surface of the rubbed part only and do not spread through the rest of the body.' }
        ],
        ul: [
          { ar: 'الأجسام التي يمكن شحنها بشحنة كهربية ساكنة قد تكون مصنوعة من مواد غير موصلة للكهرباء مثل الخشب والورق والصوف والحرير والزجاج.', en: 'Bodies that can be charged with static electricity may be made of non-conducting materials such as wood, paper, wool, silk and glass.' },
          { ar: 'وقد تكون مصنوعة من مواد لها قدرة على توصيل الكهرباء، بشرط أن يكون الجزء المشحون منها معزولًا لمنع تسرب الشحنات الكهربية، مثل الفلزات والكربون.', en: 'They may also be made of conducting materials, provided the charged part is insulated to prevent the charges leaking away, such as metals and carbon.' },
          { ar: 'لماذا تتدلى من سيارات نقل الوقود سلاسل معدنية ملامسة للأرض؟ لتسريب الشحنات الكهربية الساكنة المتكونة على السيارة إلى الأرض.', en: 'Why do fuel tankers trail metal chains touching the ground? To leak the static charges that build up on the vehicle into the ground.' }
        ]
      },
      {
        h: { ar: 'كيف تُشحن الأجسام بالدلك؟', en: 'How rubbing charges bodies' },
        p: [
          { ar: 'عند دلك جسمين غير مشحونين ببعضهما تنتقل إلكترونات من ذرات سطح أحدهما إلى سطح الجسم الآخر، فيشحن كلاهما بشحنات كهربية متساوية ومتضادة: الجسم الذي يفقد الإلكترونات يشحن بشحنة موجبة، والجسم الذي يكتسب الإلكترونات يشحن بشحنة سالبة.', en: 'When two uncharged bodies are rubbed together, electrons move from the surface atoms of one to the surface of the other, so both become charged with equal and opposite charges: the body that loses electrons becomes positive and the body that gains electrons becomes negative.' },
          { ar: 'ويُلاحظ أن نوع الشحنة التي يكتسبها الجسم المدلوك تختلف باختلاف نوع مادة الدالك، ويوضح الجدول ترتيب بعض مواد السلسلة الكهروستاتيكية حسب سهولة فقدها للإلكترونات، فعند دلك مادة بأخرى تالية لها في السلسلة فإن المتقدمة في الترتيب تشحن بشحنة موجبة والتالية لها تشحن بشحنة سالبة.', en: 'The kind of charge a rubbed body gains depends on the material of the rubbing body. The table orders some materials of the electrostatic series by how easily they lose electrons: when a material is rubbed with one after it in the series, the earlier one becomes positive and the later one negative.' },
          { ar: 'وتُقاس الشحنات الكهربية الضعيفة بجهاز يُعرف باسم كولوم ميتر.', en: 'Weak electric charges are measured with a device called a coulomb meter.' }
        ]
      },
      {
        h: { ar: 'قوى التجاذب والتنافر بين الأجسام المشحونة', en: 'Attraction and repulsion between charged bodies' },
        p: [
          { ar: 'تؤثر الأجسام المشحونة على بعضها البعض بقوة متبادلة قد تكون قوة تجاذب أو قوة تنافر، كما ينجذب الجسم غير المشحون إلى الجسم المشحون، مثل انجذاب قصاصات الورق إلى المشط بعد دلكه.', en: 'Charged bodies exert a mutual force on one another that may be attraction or repulsion, and an uncharged body is attracted to a charged one, as paper scraps are attracted to a rubbed comb.' }
        ],
        ul: [
          { ar: 'ساقان من الأبونيت مدلوكان بالحرير يتنافران، لأن الشحنة المتكونة عليهما من النوع نفسه.', en: 'Two ebonite rods rubbed with silk repel each other because they carry the same kind of charge.' },
          { ar: 'ساقا زجاج مدلوكان بالحرير يتنافران أيضًا.', en: 'Two glass rods rubbed with silk also repel each other.' },
          { ar: 'ساق الأبونيت المدلوكة بالحرير وساق الزجاج المدلوكة بالحرير يتجاذبان، لأن شحنتيهما مختلفتان.', en: 'An ebonite rod and a glass rod, both rubbed with silk, attract each other because their charges are different.' }
        ]
      },
      {
        h: { ar: 'المجال الكهربي وخطوط القوى', en: 'The electric field and field lines' },
        p: [
          { ar: 'توصف المنطقة المحيطة بشحنة كهربية ويظهر فيها تأثيرها دون اتصال باسم المجال الكهربي، ويمكن تمثيل المجال الكهربي لشحنة كهربية بخطوط تُعرف باسم خطوط القوى الكهربية أو خطوط المجال الكهربي، وهي خطوط وهمية توضح المسار الذي تتخذه شحنة موجبة صغيرة حرة الحركة موضوعة فيه.', en: 'The region around an electric charge where its effect appears without contact is called the electric field. The field can be represented by lines called electric field lines: imaginary lines showing the path a small free positive charge would take in the field.' }
        ],
        ul: [
          { ar: 'خطوط القوى الكهربية خطوط وهمية لا تتقاطع مع بعضها البعض.', en: 'Electric field lines are imaginary and never cross one another.' },
          { ar: 'تبدأ من الشحنة الموجبة وتنتهي عند الشحنة السالبة.', en: 'They start at the positive charge and end at the negative charge.' },
          { ar: 'تنتهي خطوط القوى على أسطح الأجسام المشحونة ولا تخترقها.', en: 'Field lines end at the surfaces of charged bodies and do not pass through them.' }
        ]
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
    sim: 'magnetTest',
    sec: [
      {
        h: { ar: 'المغناطيس والمواد المغناطيسية', en: 'Magnets and magnetic materials' },
        p: [
          { ar: 'يُعتقد أن المغناطيس الطبيعي (حجر المغناطيس) اكتُشف في منطقة مغنيسيا باليونان القديمة، ومن خصائصه المميزة القدرة على جذب بعض الأجسام المعدنية، وابتدأت صناعة المغناطيسات الصناعية في القرن التاسع عشر، ومنها أشكال مختلفة: قضيب مغناطيسي، ومغناطيس على هيئة حرف U، ومغناطيس اسطواني، ومغناطيس على هيئة حدوة حصان.', en: 'The natural magnet (lodestone) is believed to have been discovered in Magnesia in ancient Greece. Its distinctive property is attracting some metal objects, and the manufacture of artificial magnets began in the nineteenth century in different shapes: a bar magnet, a U-shaped magnet, a cylindrical magnet and a horseshoe magnet.' },
          { ar: 'هناك مواد تنجذب إلى المغناطيس تُعرف بالمواد المغناطيسية مثل الحديد والنيكل والكوبالت، وأخرى لا تنجذب إليه تُعرف بالمواد غير المغناطيسية مثل النحاس والألومنيوم والذهب. فالمغناطيس لا يجذب كل المعادن.', en: 'Some materials are attracted to a magnet and are called magnetic materials, such as iron, nickel and cobalt; others are not attracted and are called non-magnetic materials, such as copper, aluminium and gold. A magnet does not attract every metal.' }
        ]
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
        p: [
          { ar: 'كما أن للشحنة الكهربية مجالًا كهربيًا يمتد خلال الفراغ حولها ويؤثر بقوة على الأجسام المشحونة عن بُعد، فإن للمغناطيس مجالًا مغناطيسيًا يمتد خلال الفراغ من حوله ويؤثر على المواد المغناطيسية الموضوعة فيه عن بُعد بقوة مغناطيسية، ويُعبَّر عن المجال المغناطيسي بخطوط وهمية تُسمى خطوط المجال المغناطيسي.', en: 'Just as an electric charge has an electric field extending through the space around it and acting on charged bodies at a distance, a magnet has a magnetic field extending through the space around it and acting on magnetic materials at a distance. The field is represented by imaginary lines called magnetic field lines.' }
        ],
        ul: [
          { ar: 'خطوط المجال المغناطيسي خطوط وهمية لا تتقاطع مع بعضها البعض.', en: 'Magnetic field lines are imaginary and never cross one another.' },
          { ar: 'تبدأ من القطب الشمالي للمغناطيس وتنتهي عند القطب الجنوبي.', en: 'They start at the north pole of the magnet and end at the south pole.' },
          { ar: 'تتزاحم خطوط المجال عند القطبين وتتباعد عنهما.', en: 'The lines crowd together at the two poles and spread apart away from them.' }
        ],
        note: [{ ar: 'تعريف', en: 'Definition' }, { ar: 'المجال المغناطيسي هو المنطقة المحيطة بالمغناطيس والتي تظهر فيها تأثيرات القوى المغناطيسية.', en: 'The magnetic field is the region around a magnet in which the effects of magnetic forces appear.' }]
      },
      {
        h: { ar: 'تطبيق من الحياة', en: 'Everyday application' },
        p: [
          { ar: 'يستخدم خبراء الأدلة الجنائية والطب الشرعي في التحقيقات الجنائية فرشاة مغناطيسية وبرادة حديد في الكشف عن البصمات غير الواضحة، حيث تُمرَّر الفرشاة فوق الأسطح التي عليها البصمات غير الواضحة فتلتصق بعض برادة الحديد بآثار البصمات مما يجعلها مرئية.', en: 'Forensic experts use a magnetic brush and iron filings to reveal faint fingerprints: the brush is passed over the surface and iron filings cling to the fingerprint traces, making them visible.' }
        ]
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

  window.P1SIM.magnetTest = function (st, isAr) {
    var mats = {
      fe: { n: ['حديد', 'iron'], m: true }, ni: { n: ['نيكل', 'nickel'], m: true }, co: { n: ['كوبالت', 'cobalt'], m: true },
      cu: { n: ['نحاس', 'copper'], m: false }, al: { n: ['ألومنيوم', 'aluminium'], m: false }, au: { n: ['ذهب', 'gold'], m: false }, wood: { n: ['خشب', 'wood'], m: false }
    };
    var key = st.mt || 'fe', m = mats[key] || mats.fe;
    var svg = '<div class="stage" dir="ltr"><svg viewBox="0 0 320 160" role="img"><rect width="320" height="160" fill="#eef7fb" rx="14"/>' +
      '<rect x="70" y="60" width="120" height="40" rx="8" fill="#e8554e"/><rect x="70" y="60" width="30" height="40" rx="8" fill="#2f8fe0"/>' +
      '<text x="85" y="86" font-size="14" fill="#fff" text-anchor="middle">S</text><text x="175" y="86" font-size="14" fill="#fff" text-anchor="middle">N</text>' +
      '<rect x="230" y="58" width="52" height="44" rx="8" fill="' + (m.m ? '#f08a24' : '#b9c6cf') + '"/>' +
      '<text x="256" y="85" font-size="12" fill="#fff" text-anchor="middle">' + (isAr ? (m.m ? 'ينجذب' : 'لا ينجذب') : (m.m ? 'attract' : 'no')) + '</text>' +
      (m.m ? '<path d="M215 80 h-20" stroke="#19b5a5" stroke-width="3" stroke-dasharray="5 4"/>' : '') + '</svg></div>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: أي المواد ينجذب إلى المغناطيس؟' : 'Try it: which materials does a magnet attract?') + '</p>' +
      '<div class="crow" role="group">' + Object.keys(mats).map(function (k) {
        return '<button type="button" class="opt' + (k === key ? ' on' : '') + '" data-p1sim="magnetTest" data-p1pick="mt" data-v="' + k + '">' + mats[k].n[isAr ? 0 : 1] + '</button>';
      }).join('') + '</div>' + svg +
      '<div class="result" role="status"><p class="win">' + m.n[isAr ? 0 : 1] + ': ' + (isAr ? (m.m ? 'مادة مغناطيسية تنجذب إلى المغناطيس.' : 'مادة غير مغناطيسية لا تنجذب إلى المغناطيس.') : (m.m ? 'magnetic material, attracted to the magnet.' : 'non-magnetic material, not attracted.')) + '</p><p>' +
      (isAr ? 'المواد المغناطيسية: الحديد والنيكل والكوبالت. والمواد غير المغناطيسية: النحاس والألومنيوم والذهب والخشب.' : 'Magnetic: iron, nickel, cobalt. Non-magnetic: copper, aluminium, gold, wood.') + '</p></div></div>';
  };

  U.l.push({
    id: 'p1-2-3',
    t: { ar: 'قوى الجاذبية', en: 'Gravitational Forces' },
    sim: 'gravityCalc',
    sec: [
      {
        h: { ar: 'قوة الجاذبية وقوى المجال', en: 'Gravity and field forces' },
        p: [
          { ar: 'القوة التي تسحب (تجذب) جميع الأجسام لأسفل باتجاه مركز الأرض هي قوة الجاذبية الأرضية، وهي التي تجعل الشخص المتزلج على الرمال في وادي الريان يهبط من أعلى الكثبان باتجاه الأرض.', en: 'The force that pulls all bodies downward towards the centre of the Earth is the Earth\'s gravitational force; it is what brings a sand-boarder down the dunes at Wadi El-Rayan.' },
          { ar: 'والقوى بشكل عام إما أن تكون قوى تلامس تؤثر على الأجسام عند تلامسها ببعضها مثل قوى التصادم وقوى المرونة وقوى الاحتكاك، أو قوى مجال تؤثر على بُعد معين مثل قوى الجاذبية والقوى الكهروستاتيكية والقوى المغناطيسية.', en: 'Forces are either contact forces, which act when bodies touch, such as collision, elastic and friction forces, or field forces, which act at a distance, such as gravitational, electrostatic and magnetic forces.' }
        ],
        note: [{ ar: 'تعريف', en: 'Definition' }, { ar: 'الحيز الذي تؤثر فيه قوة الجاذبية الأرضية على الأجسام المادية الموجودة فيه بقوة جذب نحو مركز الأرض يُعرف بمجال الجاذبية الأرضية.', en: 'The region in which the Earth\'s gravity pulls material bodies towards the Earth\'s centre is called the Earth\'s gravitational field.' }]
      },
      {
        h: { ar: 'قوة الجاذبية بين أي جسمين', en: 'Gravity between any two bodies' },
        p: [
          { ar: 'اكتشف العالم نيوتن أن كل الأجسام المادية في الكون تجذب بعضها البعض، وتقديرًا لإسهاماته العلمية أُطلق اسمه على وحدة قياس القوة (النيوتن). وقوة الجاذبية ليست فقط بين الأرض والأجسام الموجودة في مجال جاذبيتها، بل تكون بين أي جسمين.', en: 'Newton discovered that all material bodies in the universe attract one another, and the unit of force (the newton) is named after him. Gravity is not only between the Earth and bodies in its field: it acts between any two bodies.' },
          { ar: 'وقوة الجاذبية قوة متبادلة بين جسمين تؤثر بنفس المقدار على كل منهما في اتجاهين متضادين، وتزداد بزيادة كتلتي الجسمين وتقل بزيادة مربع المسافة بين مركزي الجسمين.', en: 'Gravity is a mutual force between two bodies: it acts with the same magnitude on each of them in opposite directions, increases as the masses of the two bodies increase, and decreases as the square of the distance between their centres increases.' },
          { ar: 'ورغم ضعف قوة الجاذبية مقارنة بباقي القوى في الكون إلا أن تأثيراتها مهمة جدًا، فهي المسؤولة عن استقرار الأجسام وسقوط الأمطار وكل الأجسام باتجاه الأرض.', en: 'Although gravity is weak compared with the other forces in the universe, its effects matter greatly: it is responsible for the stability of bodies and for rain and all bodies falling towards the Earth.' }
        ],
        ul: [
          { ar: 'ظاهرة المد والجزر من النتائج المترتبة على وجود قوة تجاذب بين القمر والأرض، وتُلاحظ بوضوح في خليج فندي بكندا حيث يصل الفرق بين ارتفاع الماء وانحساره إلى 19 مترًا.', en: 'The tides result from the attraction between the Moon and the Earth, and are very clear in the Bay of Fundy in Canada, where the difference between high and low water reaches 19 metres.' },
          { ar: 'يحدث المد والجزر مرتين كل يوم (مرة كل 12 ساعة)، ويكون في أعلى نشاطه عندما يكون القمر محاقًا أو بدرًا.', en: 'Tides happen twice a day (once every 12 hours) and are strongest at new moon and full moon.' },
          { ar: 'يمكن استخدام ظاهرة المد والجزر في توليد الكهرباء كأحد مصادر الطاقة المتجددة، ويُستفاد منها طبيعيًا في تطهير المسطحات المائية من الشوائب.', en: 'Tides can be used to generate electricity as a renewable source, and they naturally clean water bodies of impurities.' },
          { ar: 'الثقوب السوداء مناطق في الفضاء تتكون عندما ينكمش نجم ضخم في نهاية حياته، وتتميز بجاذبية هائلة لدرجة أن الضوء لا يستطيع الهروب منها.', en: 'Black holes are regions of space formed when a huge star collapses at the end of its life; their gravity is so strong that light cannot escape.' }
        ]
      },
      {
        h: { ar: 'الحركة المدارية', en: 'Orbital motion' },
        p: [
          { ar: 'يحدث دوران أي جسم في مسار منحني في الفضاء حول جسم آخر مركزي، وتُعرف هذه الحركة بالحركة المدارية، مثل حركة القمر حول الأرض وحركة الأرض حول الشمس وحركة الأقمار الصناعية حول الأرض، وتعتمد هذه الحركة على قوة الجاذبية.', en: 'A body moving in a curved path in space around a central body performs orbital motion: the Moon around the Earth, the Earth around the Sun, and satellites around the Earth. This motion depends on gravitational force.' }
        ]
      },
      {
        h: { ar: 'الكتلة والوزن', en: 'Mass and weight' },
        p: [
          { ar: 'كتلة الجسم هي مقدار ما يحتويه من مادة، بينما وزن الجسم هو قوة جذب الأرض له. ووزن الجسم يُحسب من العلاقة: الوزن (نيوتن) = الكتلة (كجم) × شدة مجال الجاذبية (نيوتن/كجم)، وشدة مجال الجاذبية الأرضية تساوي 10 نيوتن/كجم تقريبًا، أي أن كل كتلة مقدارها 1 كجم عند سطح الأرض تجذبها الأرض نحو مركزها بقوة مقدارها 10 نيوتن تقريبًا.', en: 'The mass of a body is the amount of matter it contains, while its weight is the Earth\'s pull on it. Weight (N) = mass (kg) × gravitational field strength (N/kg). The Earth\'s field strength is about 10 N/kg, so each kilogram near the Earth\'s surface is pulled towards the centre with a force of about 10 N.' }
        ],
        ul: [
          { ar: 'الكتلة لا تختلف باختلاف مكان الجسم، أما الوزن فيختلف من مكان لآخر.', en: 'Mass does not change with place, while weight does.' },
          { ar: 'شدة مجال جاذبية القمر عند سطحه تعادل 1/6 شدة مجال جاذبية الأرض عند سطحها، لذلك يكون وزن الجسم على القمر أقل من وزنه على الأرض.', en: 'The Moon\'s surface field strength is about 1/6 of the Earth\'s, so a body weighs less on the Moon.' },
          { ar: 'شدة مجال جاذبية الأرض تقل كلما ابتعدنا عن مركز الأرض، ووزن الجسم يتغير من كوكب إلى آخر نتيجة لتغير شدة مجال جاذبيته.', en: 'The Earth\'s field strength decreases with distance from its centre, and a body\'s weight changes from one planet to another because each has a different field strength.' }
        ]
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

  window.P1SIM.gravityCalc = function (st, isAr) {
    var places = { earth: { n: ['الأرض', 'Earth'], g: 10 }, moon: { n: ['القمر', 'Moon'], g: 1.6 } };
    var key = st.pl || 'earth', pl = places[key] || places.earth;
    var m = st.m == null ? 5 : st.m;
    var w = Math.round(m * pl.g * 10) / 10;
    var svg = '<div class="stage" dir="ltr"><svg viewBox="0 0 320 170" role="img"><rect width="320" height="170" fill="#eef7fb" rx="14"/>' +
      '<circle cx="160" cy="150" r="110" fill="' + (key === 'earth' ? '#19b5a5' : '#b9c6cf') + '" opacity=".25"/>' +
      '<circle cx="160" cy="60" r="20" fill="#f08a24"/><text x="160" y="66" font-size="12" fill="#fff" text-anchor="middle">' + m + 'kg</text>' +
      '<path d="M160 84 v46" stroke="#e8554e" stroke-width="3" marker-end="url(#a)"/>' +
      '<defs><marker id="a" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#e8554e"/></marker></defs>' +
      '<text x="172" y="120" font-size="13" fill="#e8554e">' + w + ' N</text></svg></div>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: احسب الوزن من الكتلة' : 'Try it: work out the weight from the mass') + '</p>' +
      '<div class="crow" role="group">' + Object.keys(places).map(function (k) {
        return '<button type="button" class="opt' + (k === key ? ' on' : '') + '" data-p1sim="gravityCalc" data-p1pick="pl" data-v="' + k + '">' + places[k].n[isAr ? 0 : 1] + ' (g = ' + places[k].g + ')</button>';
      }).join('') + '</div>' +
      '<div class="crow" role="group">' + [1, 2, 5, 10].map(function (x) {
        return '<button type="button" class="opt' + (x === m ? ' on' : '') + '" data-p1sim="gravityCalc" data-p1pick="m" data-v="' + x + '">' + x + ' kg</button>';
      }).join('') + '</div>' + svg +
      '<div class="result" role="status"><p class="win">' + (isAr ? 'الوزن = الكتلة × شدة مجال الجاذبية = ' : 'Weight = mass × field strength = ') + m + ' × ' + pl.g + ' = ' + w + ' N</p><p>' +
      (isAr ? 'الكتلة لا تتغير، لكن الوزن يتغير بتغير شدة مجال الجاذبية. وشدة مجال جاذبية القمر تعادل 1/6 شدة مجال جاذبية الأرض.' : 'Mass stays the same, but weight changes with field strength. The Moon\'s field strength is about 1/6 of the Earth\'s.') + '</p></div></div>';
  };

  window.P1SIM.fieldLines = function (st, isAr) {
    var cfg = {
      pos: { t: ['شحنة موجبة', 'positive charge'], d: 'pos' },
      neg: { t: ['شحنة سالبة', 'negative charge'], d: 'neg' },
      opp: { t: ['شحنتان مختلفتان', 'two opposite charges'], d: 'opp' },
      same: { t: ['شحنتان متشابهتان', 'two like charges'], d: 'same' },
      plates: { t: ['لوحان مختلفان', 'two opposite plates'], d: 'plates' }
    };
    var key = st.cf || 'pos', c = cfg[key] || cfg.pos;
    var svg = '<div class="stage" dir="ltr"><svg viewBox="0 0 320 200" role="img"><rect width="320" height="200" fill="#eef7fb" rx="14"/>';
    function lines(cx, cy, n, len, out) {
      var s = '';
      for (var i = 0; i < n; i++) {
        var a = i * 2 * Math.PI / n;
        var x1 = cx + Math.cos(a) * 16, y1 = cy + Math.sin(a) * 16;
        var x2 = cx + Math.cos(a) * len, y2 = cy + Math.sin(a) * len;
        s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + out + '" stroke-width="1.6"/>';
      }
      return s;
    }
    if (c.d === 'pos' || c.d === 'neg') {
      var cx = 160, cy = 100, col = c.d === 'pos' ? '#e8554e' : '#2f8fe0';
      svg += lines(cx, cy, 10, 70, '#7c5cff');
      svg += '<circle cx="160" cy="100" r="16" fill="' + col + '"/><text x="160" y="106" font-size="18" fill="#fff" text-anchor="middle">' + (c.d === 'pos' ? '+' : '-') + '</text>';
    } else if (c.d === 'opp') {
      svg += '<circle cx="90" cy="100" r="16" fill="#e8554e"/><text x="90" y="106" font-size="18" fill="#fff" text-anchor="middle">+</text>';
      svg += '<circle cx="230" cy="100" r="16" fill="#2f8fe0"/><text x="230" y="106" font-size="18" fill="#fff" text-anchor="middle">-</text>';
      for (var i = 0; i < 5; i++) {
        var y = 60 + i * 20;
        svg += '<path d="M106 ' + y + ' Q160 ' + (y + (y - 100) * .35).toFixed(1) + ' 214 ' + y + '" fill="none" stroke="#7c5cff" stroke-width="1.6"/>';
      }
    } else if (c.d === 'same') {
      svg += '<circle cx="90" cy="100" r="16" fill="#e8554e"/><text x="90" y="106" font-size="18" fill="#fff" text-anchor="middle">+</text>';
      svg += '<circle cx="230" cy="100" r="16" fill="#e8554e"/><text x="230" y="106" font-size="18" fill="#fff" text-anchor="middle">+</text>';
      svg += lines(90, 100, 8, 60, '#7c5cff') + lines(230, 100, 8, 60, '#7c5cff');
    } else {
      svg += '<rect x="50" y="40" width="8" height="120" fill="#e8554e"/><rect x="262" y="40" width="8" height="120" fill="#2f8fe0"/>';
      for (var j = 0; j < 7; j++) {
        var yy = 48 + j * 17;
        svg += '<line x1="60" y1="' + yy + '" x2="260" y2="' + yy + '" stroke="#7c5cff" stroke-width="1.6"/>';
      }
      svg += '<text x="40" y="110" font-size="16" fill="#e8554e" text-anchor="middle">+</text><text x="280" y="110" font-size="16" fill="#2f88e0" text-anchor="middle">-</text>';
    }
    svg += '</svg></div>';
    var note = {
      pos: ['الخطوط تبدأ من الشحنة الموجبة وتتجه إلى الخارج.', 'Lines start at the positive charge and point outward.'],
      neg: ['الخطوط تتجه إلى الشحنة السالبة من الخارج.', 'Lines point inward to the negative charge.'],
      opp: ['الخطوط تبدأ من الموجب وتنتهي عند السالب.', 'Lines start at the positive and end at the negative charge.'],
      same: ['الخطوط تتنافر بين الشحنتين ولا تتقاطع.', 'The lines push apart between the two like charges and never cross.'],
      plates: ['خطوط متوازية منتظمة بين اللوحين من الموجب إلى السالب.', 'Parallel regular lines run from the positive plate to the negative one.']
    }[key];
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: شكل خطوط المجال الكهربي' : 'Try it: the shape of the electric field lines') + '</p>' +
      '<div class="crow" role="group">' + Object.keys(cfg).map(function (k) {
        return '<button type="button" class="opt' + (k === key ? ' on' : '') + '" data-p1sim="fieldLines" data-p1pick="cf" data-v="' + k + '">' + cfg[k].t[isAr ? 0 : 1] + '</button>';
      }).join('') + '</div>' + svg +
      '<div class="result" role="status"><p class="win">' + note[isAr ? 0 : 1] + '</p><p>' + (isAr ? 'خطوط القوى وهمية لا تتقاطع، وتنتهي عند أسطح الأجسام المشحونة ولا تخترقها.' : 'Field lines are imaginary, never cross, and end at charged surfaces without passing through them.') + '</p></div></div>';
  };

})();
