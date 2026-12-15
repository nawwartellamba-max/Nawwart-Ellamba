/* الصف الأول الإعدادي — الوحدة الرابعة: نظام (الأرض - الشمس - القمر) / Unit 4: Earth, Sun and Moon */
(function () {
  var U = { n: 4, t: { ar: 'نظام (الأرض - الشمس - القمر)', en: 'The Earth, Sun and Moon System' }, l: [] };
  window.P1UNITS.push(U);

  U.l.push({
    id: 'p1-4-1',
    t: { ar: 'الأرض والنظام الشمسي', en: 'The Earth and the Solar System' },
    sim: 'planetPick',
    sec: [
      {
        h: { ar: 'المجموعة الشمسية', en: 'The solar system' },
        p: [
          { ar: 'تتكون المجموعة الشمسية من نجم هو الشمس يدور حوله 8 كواكب في مدارات بيضاوية الشكل مختلفة البُعد عن الشمس، وهذا الاختلاف في البعد يجعل الكواكب لا تتصادم مع بعضها أثناء حركتها.', en: 'The solar system consists of a star, the Sun, with 8 planets orbiting it in elliptical paths at different distances from the Sun; the difference in distance keeps the planets from colliding as they move.' }
        ],
        ul: [
          { ar: 'الكواكب الصخرية القريبة من الشمس: عطارد، والزهرة، والأرض، والمريخ، لها قشرة صخرية.', en: 'The rocky planets near the Sun are Mercury, Venus, Earth and Mars; they have a rocky crust.' },
          { ar: 'الكواكب الغازية البعيدة: المشتري، وزحل، وأورانوس، ونبتون، ليس لها قشرة وتتكون من غازات.', en: 'The distant gas planets are Jupiter, Saturn, Uranus and Neptune; they have no crust and are made of gases.' },
          { ar: 'الزهرة والمريخ لهما غلاف جوي مكون بشكل رئيسي من ثاني أكسيد الكربون، أما الأرض فغلافها الجوي مكون من النيتروجين والأكسجين بشكل رئيسي، وهي كوكب الحياة.', en: 'Venus and Mars have atmospheres mainly of carbon dioxide, while the Earth\'s atmosphere is mainly nitrogen and oxygen, and it is the planet of life.' },
          { ar: 'عطارد له قشرة رقيقة جدًا مليئة بالحفر الناتجة عن سقوط النيازك وغلاف جوي رقيق جدًا من الهيدروجين والهيليوم، ولا توجد به براكين نشطة. أما الزهرة والأرض فبهما العديد من البراكين النشطة.', en: 'Mercury has a very thin crust full of impact craters and a very thin atmosphere of hydrogen and helium, with no active volcanoes, while Venus and Earth have many active volcanoes.' },
          { ar: 'المريخ يُعرف بالكوكب الأحمر، وله آثار براكين ضخمة لكن لا يوجد به حاليًا نشاط بركاني. ونبتون يُعرف بالكوكب الأزرق، وغلافه الجوي من الهيدروجين والهيليوم بالإضافة إلى غاز الميثان الذي يلونه بلون أزرق مخضر.', en: 'Mars is the red planet, with traces of huge volcanoes but no present volcanic activity. Neptune is the blue planet; its atmosphere is hydrogen and helium plus methane, which gives it a blue-green colour.' }
        ]
      },
      {
        h: { ar: 'دوران الأرض وميل محورها', en: 'The Earth\'s rotation and the tilt of its axis' },
        p: [
          { ar: 'تدور الأرض دورة كاملة كل 24 ساعة تقريبًا حول محورها الوهمي الممتد من القطب الشمالي إلى القطب الجنوبي مارًا بمركز الأرض. ويميل محور الأرض بزاوية مقدارها 23.5 درجة عن الخط العمودي على مستوى مدارها حول الشمس، ويؤدي هذا الميل إلى اختلاف زاوية سقوط أشعة الشمس على المناطق المختلفة من سطح الأرض، وبالتالي اختلاف شدة الضوء الساقط على وحدة المساحات.', en: 'The Earth turns once every 24 hours about its imaginary axis running from the North Pole to the South Pole through its centre. The axis is tilted 23.5° from the perpendicular to the plane of its orbit, so sunlight strikes different regions at different angles and the intensity of light per unit area differs.' },
          { ar: 'ويترتب على دوران الأرض حول محورها أمام الشمس تتابع الليل والنهار والحركة الظاهرية للشمس، في حين يترتب على ميل محور الأرض ودورانها حول الشمس كل 365 يومًا تعاقب فصول السنة الأربعة.', en: 'The Earth\'s rotation on its axis gives the succession of day and night and the apparent motion of the Sun, while the tilt of the axis and the yearly orbit of 365 days give the four seasons.' }
        ]
      },
      {
        h: { ar: 'الحركة الظاهرية للشمس والظلال', en: 'The Sun\'s apparent motion and shadows' },
        p: [
          { ar: 'من المعروف أن الأرض تدور حول الشمس، إلا إنه أثناء دورة الأرض حول محورها من الغرب إلى الشرق تبدو الشمس في السماء على مدار اليوم وكأن موقعها يتغير من الشرق إلى الغرب، وهو ما يُسمى بالحركة الظاهرية للشمس.', en: 'The Earth orbits the Sun, but as it turns on its axis from west to east the Sun appears to move across the sky from east to west; this is called the Sun\'s apparent motion.' },
          { ar: 'ويلاحظ أن طول الظل المتكون عند وقت الظهيرة يكون أقل ما يمكن، لأن الارتفاع الظاهري للشمس يكون أكبر ما يمكن وقت الظهيرة، ويطول الظل عند الشروق والغروب. وقد كانت المزولة ساعة شمسية قديمة تستخدم في تحديد الوقت اعتمادًا على طول واتجاه الظل الناتج عن الحركة الظاهرية للشمس.', en: 'The shadow at noon is shortest because the Sun is highest at noon, and shadows are long at sunrise and sunset. The sundial was an old clock that told the time from the length and direction of the shadow cast by the Sun\'s apparent motion.' }
        ]
      },
      {
        h: { ar: 'تعاقب فصول السنة', en: 'The succession of the seasons' },
        p: [
          { ar: 'يؤدي ميل محور الأرض وكذلك دوران الأرض حول الشمس إلى سقوط أشعة الشمس على سطح الأرض بزوايا مختلفة، فتختلف كمية ضوء الشمس التي يستقبلها نصفا الكرة الأرضية خلال سنة كاملة تتعاقب فيها فصول السنة الأربعة على مدار 365 يومًا.', en: 'The tilt of the Earth\'s axis together with its orbit makes sunlight fall on the Earth at different angles, so the two halves of the Earth receive different amounts of sunlight over a year of 365 days in which the four seasons follow one another.' }
        ],
        ul: [
          { ar: 'الطرف الشمالي لمحور الأرض يكون مائلًا باتجاه الشمس في فصل الصيف، ومائلًا بعيدًا عنها في فصل الشتاء.', en: 'The northern end of the Earth\'s axis tilts towards the Sun in summer and away from it in winter.' },
          { ar: 'في فصلي الربيع والخريف لا يكون الطرف الشمالي لمحور الأرض مائلًا نحو الشمس ولا بعيدًا عنها.', en: 'In spring and autumn the northern end of the axis tilts neither towards nor away from the Sun.' },
          { ar: 'في فصل الصيف يكون النهار أطول من الليل، وفي الشتاء يكون النهار أقصر من الليل، وفي الربيع والخريف يتساوى تقريبًا طول النهار والليل.', en: 'In summer the day is longer than the night, in winter it is shorter, and in spring and autumn day and night are about equal.' },
          { ar: 'وتختلف مواسم زراعة وحصاد المحاصيل الزراعية في مصر باختلاف فصول السنة، فالبطيخ والخيار والكوسة محاصيل صيفية، بينما البرتقال والقمح والخس محاصيل شتوية.', en: 'Planting and harvest seasons in Egypt follow the seasons: watermelon, cucumber and courgette are summer crops, while orange, wheat and lettuce are winter crops.' }
        ]
      }
    ],
    vocab: [['solar system', 'المجموعة الشمسية'], ['planet', 'كوكب'], ['orbit', 'مدار'], ['axis', 'محور'], ['apparent motion', 'الحركة الظاهرية'], ['shadow', 'ظل'], ['season', 'فصل'], ['crust', 'قشرة'], ['atmosphere', 'الغلاف الجوي']],
    q: [
      { q: { ar: 'تتكون المجموعة الشمسية من الشمس و..............', en: 'The solar system consists of the Sun and ..........' }, o: [{ ar: '8 كواكب تدور حولها', en: '8 planets orbiting it' }, { ar: '4 كواكب فقط', en: 'only 4 planets' }, { ar: 'كوكب واحد', en: 'one planet' }], r: 0, line: { ar: 'المجموعة الشمسية نجم هو الشمس يدور حوله 8 كواكب في مدارات بيضاوية مختلفة البعد.', en: 'The solar system is the Sun with 8 planets in elliptical orbits at different distances.' } },
      { q: { ar: 'أي الكواكب التالية كوكب غازي ليس له قشرة؟', en: 'Which of these is a gas planet with no crust?' }, o: [{ ar: 'المشتري', en: 'Jupiter' }, { ar: 'عطارد', en: 'Mercury' }, { ar: 'المريخ', en: 'Mars' }], r: 0, line: { ar: 'المشتري وزحل وأورانوس ونبتون كواكب غازية ليس لها قشرة وتتكون من غازات.', en: 'Jupiter, Saturn, Uranus and Neptune are gas planets with no crust.' } },
      { q: { ar: 'الكوكب الذي يُعرف بالكوكب الأحمر هو ..............', en: 'The planet known as the red planet is ..........' }, o: [{ ar: 'المريخ', en: 'Mars' }, { ar: 'الزهرة', en: 'Venus' }, { ar: 'نبتون', en: 'Neptune' }], r: 0, line: { ar: 'المريخ يُعرف بالكوكب الأحمر، ونبتون بالكوكب الأزرق.', en: 'Mars is the red planet and Neptune the blue planet.' } },
      { q: { ar: 'الغلاف الجوي للأرض يتكون بشكل رئيسي من ..............', en: 'The Earth\'s atmosphere is mainly made of ..........' }, o: [{ ar: 'النيتروجين والأكسجين', en: 'nitrogen and oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'carbon dioxide' }, { ar: 'الهيدروجين والهيليوم', en: 'hydrogen and helium' }], r: 0, line: { ar: 'غلاف الأرض من النيتروجين والأكسجين، وهي كوكب الحياة، أما الزهرة والمريخ فغلاهما من ثاني أكسيد الكربون.', en: 'The Earth\'s atmosphere is nitrogen and oxygen; Venus and Mars have carbon dioxide.' } },
      { q: { ar: 'يميل محور الأرض بزاوية مقدارها .............. عن الخط العمودي على مستوى مدارها.', en: 'The Earth\'s axis is tilted .......... from the perpendicular to its orbital plane.' }, o: [{ ar: '23.5 درجة', en: '23.5 degrees' }, { ar: '90 درجة', en: '90 degrees' }, { ar: '5 درجات', en: '5 degrees' }], r: 0, line: { ar: 'ميل محور الأرض 23.5 درجة، وهو سبب اختلاف زاوية سقوط أشعة الشمس وتعاقب الفصول.', en: 'The 23.5° tilt causes the different angles of sunlight and the seasons.' } },
      { q: { ar: 'يترتب على دوران الأرض حول محورها أمام الشمس ..............', en: 'The Earth\'s rotation on its axis gives ..........' }, o: [{ ar: 'تتابع الليل والنهار والحركة الظاهرية للشمس', en: 'the succession of day and night and the Sun\'s apparent motion' }, { ar: 'تعاقب فصول السنة', en: 'the succession of the seasons' }, { ar: 'خسوف القمر', en: 'the lunar eclipse' }], r: 0, line: { ar: 'الدوران حول المحور يعطي الليل والنهار والحركة الظاهرية للشمس، وميل المحور مع الدوران حول الشمس يعطي الفصول.', en: 'Rotation gives day, night and the Sun\'s apparent motion; the tilt with the orbit gives the seasons.' } },
      { q: { ar: 'يكون طول ظل الجسم أقل ما يمكن ..............', en: 'A body\'s shadow is shortest ..........' }, o: [{ ar: 'وقت الظهيرة', en: 'at noon' }, { ar: 'وقت الشروق', en: 'at sunrise' }, { ar: 'وقت الغروب', en: 'at sunset' }], r: 0, line: { ar: 'الظل أقصر عند الظهيرة لأن الارتفاع الظاهري للشمس يكون أكبر ما يمكن.', en: 'The shadow is shortest at noon because the Sun is highest.' } },
      { q: { ar: 'في فصل الصيف في نصف الكرة الشمالي يكون الطرف الشمالي لمحور الأرض ..............', en: 'In summer in the northern hemisphere the northern end of the axis ..........' }, o: [{ ar: 'مائلًا باتجاه الشمس', en: 'tilts towards the Sun' }, { ar: 'مائلًا بعيدًا عن الشمس', en: 'tilts away from the Sun' }, { ar: 'عموديًا تمامًا على الشمس', en: 'exactly perpendicular to the Sun' }], r: 0, line: { ar: 'صيفًا يكون الطرف الشمالي مائلًا نحو الشمس، وشتاءً بعيدًا عنها، وفي الربيع والخريف لا يكون مائلًا نحوها ولا بعيدًا.', en: 'In summer the north end tilts towards the Sun, in winter away from it, and in spring and autumn neither.' } },
      { q: { ar: 'في فصل الشتاء ..............', en: 'In winter ..........' }, o: [{ ar: 'يكون النهار أقصر من الليل', en: 'the day is shorter than the night' }, { ar: 'يكون النهار أطول من الليل', en: 'the day is longer than the night' }, { ar: 'يتساوى النهار والليل', en: 'day and night are equal' }], r: 0, line: { ar: 'صيفًا النهار أطول، وشتاءً أقصر، وفي الربيع والخريف يتساويان تقريبًا.', en: 'In summer the day is longer, in winter shorter, and in spring and autumn they are about equal.' } }
    ]
  });

  U.l.push({
    id: 'p1-4-2',
    t: { ar: 'خسوف القمر', en: 'The Lunar Eclipse' },
    sim: 'eclipseSim',
    sec: [
      {
        h: { ar: 'القمر وأطواره', en: 'The Moon and its phases' },
        p: [
          { ar: 'القمر جسم معتم تابع للأرض، ويُعد أقرب الأجسام الفضائية إلى الأرض، ويظهر منيرًا نتيجة عكس ضوء الشمس. وتستغرق دورته حول الأرض زمنًا قدره 29.5 يومًا، وهو نفس الزمن الذي يستغرقه القمر في الدوران حول محوره، ولهذا يشاهد المراقب على سطح الأرض وجهًا واحدًا للقمر.', en: 'The Moon is a dark body orbiting the Earth and the closest space body to us; it shines by reflecting sunlight. It takes 29.5 days to orbit the Earth, the same time it takes to spin on its axis, so an observer on Earth always sees one face of the Moon.' },
          { ar: 'يبدو القمر وكأن شكله يتغير طوال الشهر العربي (القمري)، إلا أنه لا يتغير فعليًا، وإنما الذي يتغير هو الجزء الذي يمكن رؤيته من الجزء المضاء منه والذي يعكس ضوء الشمس الساقط عليه، ويُطلق على المراحل المختلفة التي يمر بها القمر خلال دورته حول الأرض مصطلح أطوار القمر.', en: 'The Moon seems to change shape through the lunar month, but it does not really change: what changes is the visible part of its sunlit side. The different stages it passes through in its orbit are called the phases of the Moon.' },
          { ar: 'عند وقوع الأرض بين القمر والشمس في منتصف الشهر العربي يظهر القمر على هيئة قرص مكتمل ويقال إنه في طور البدر.', en: 'When the Earth lies between the Moon and the Sun in the middle of the lunar month, the Moon appears as a complete disc and is said to be full.' }
        ]
      },
      {
        h: { ar: 'الظل وشبه الظل', en: 'Umbra and penumbra' },
        p: [
          { ar: 'وجود جسم معتم في مسار الأشعة الضوئية يؤدي إلى تكوين منطقة مظلمة تُعرف باسم الظل، تحيط بها منطقة يصلها جزء من الأشعة الضوئية لذلك تكون شبه مضيئة وتُعرف باسم شبه الظل. والأجسام الشفافة تنفذ الضوء خلالها فلا يتكون لها ظل، أما الأجسام المعتمة فلا تسمح بنفاذ الضوء خلالها فيتكون لها ظل.', en: 'A dark body in the path of light produces a dark region called the umbra, surrounded by a region that receives part of the light, called the penumbra. Transparent bodies let light through and cast no shadow; opaque bodies do not, so they cast a shadow.' },
          { ar: 'وكلما اقترب الجسم المعتم من مصدر الضوء كبر ظله، وكلما ابتعد عنه صغر ظله.', en: 'The closer an opaque body is to the light source the larger its shadow, and the further away the smaller it becomes.' }
        ]
      },
      {
        h: { ar: 'خسوف القمر', en: 'The lunar eclipse' },
        p: [
          { ar: 'إذا اعتبرنا أن المصباح يمثل الشمس والكرة تمثل الأرض واللوح الأبيض يمثل القمر وهو في طور البدر، فإنه عندما تقع الأرض أثناء دورانها حول الشمس على الخط الواصل بين الشمس والقمر فإنها تحجب ضوء الشمس كليًا أو جزئيًا عن القمر، وهو ما يُطلق عليه خسوف القمر.', en: 'If the lamp stands for the Sun, the ball for the Earth and the white board for the full Moon, then when the Earth comes between the Sun and the Moon during its orbit it blocks sunlight from the Moon completely or partly: this is the lunar eclipse.' }
        ],
        ul: [
          { ar: 'الخسوف الكلي: يظهر فيه القمر كقرص معتم لعدم وصول ضوء الشمس إليه.', en: 'Total eclipse: the Moon appears as a dark disc because no sunlight reaches it.' },
          { ar: 'الخسوف الجزئي: يظهر فيه القمر ناقصًا.', en: 'Partial eclipse: the Moon appears partly darkened.' },
          { ar: 'عند وقوع القمر بالكامل في منطقة شبه ظل الأرض فإنه يُرى على هيئة قرص أحمر مضاء بإضاءة خافتة، وهذا لا يُعد خسوفًا.', en: 'When the Moon lies entirely in the Earth\'s penumbra it is seen as a red disc dimly lit, and this is not counted as an eclipse.' }
        ],
        note: [{ ar: 'لماذا لا يحدث خسوف للقمر في كل طور بدر؟', en: 'Why is there not an eclipse at every full moon?' }, { ar: 'يترتب على ميل مستوى مدار القمر حول الأرض بمقدار 5 درجات عن مستوى مدار الأرض حول الشمس أن القمر لا يقع دائمًا على الخط الواصل بين الشمس والأرض في كل طور بدر، أي أنه ليس بالضرورة أن يكون القمر في حالة خسوف في كل طور بدر.', en: 'The Moon\'s orbital plane is tilted 5° from the Earth\'s orbital plane, so the Moon does not always lie exactly on the Sun-Earth line at full moon; a full moon is not necessarily eclipsed.' }]
      }
    ],
    vocab: [['moon', 'القمر'], ['phase', 'طور'], ['full moon', 'البدر'], ['new moon', 'المحاق'], ['umbra', 'الظل'], ['penumbra', 'شبه الظل'], ['lunar eclipse', 'خسوف القمر'], ['opaque', 'معتم'], ['transparent', 'شفاف']],
    q: [
      { q: { ar: 'القمر جسم .............. ويظهر منيرًا نتيجة ..............', en: 'The Moon is a .......... body and shines by ..........' }, o: [{ ar: 'معتم ـ عكس ضوء الشمس', en: 'dark — reflecting sunlight' }, { ar: 'مضيء بذاته ـ إصدار الضوء', en: 'self-luminous — giving out light' }, { ar: 'شفاف ـ نفاذ الضوء', en: 'transparent — letting light through' }], r: 0, line: { ar: 'القمر جسم معتم تابع للأرض، ويظهر منيرًا نتيجة عكس ضوء الشمس الساقط عليه.', en: 'The Moon is a dark body orbiting the Earth and shines by reflecting sunlight.' } },
      { q: { ar: 'تستغرق دورة القمر حول الأرض ..............', en: 'The Moon takes .......... to orbit the Earth' }, o: [{ ar: '29.5 يومًا', en: '29.5 days' }, { ar: '365 يومًا', en: '365 days' }, { ar: '24 ساعة', en: '24 hours' }], r: 0, line: { ar: 'دورة القمر حول الأرض 29.5 يومًا، وهو نفس زمن دورانه حول محوره لذلك نرى وجهًا واحدًا.', en: 'The Moon\'s orbit takes 29.5 days, the same as its spin, so we see one face.' } },
      { q: { ar: 'يحدث طور البدر عندما ..............', en: 'The full moon happens when ..........' }, o: [{ ar: 'تقع الأرض بين القمر والشمس في منتصف الشهر العربي', en: 'the Earth lies between the Moon and the Sun in mid-month' }, { ar: 'يقع القمر بين الشمس والأرض', en: 'the Moon lies between the Sun and the Earth' }, { ar: 'يكون القمر في طور المحاق', en: 'the Moon is new' }], r: 0, line: { ar: 'عند وقوع الأرض بين القمر والشمس في منتصف الشهر العربي يظهر القمر قرصًا مكتملًا في طور البدر.', en: 'With the Earth between the Moon and the Sun mid-month, the Moon appears full.' } },
      { q: { ar: 'المنطقة المظلمة التي تتكون خلف جسم معتم تُسمى ..............', en: 'The dark region behind an opaque body is called ..........' }, o: [{ ar: 'الظل', en: 'the umbra' }, { ar: 'شبه الظل', en: 'the penumbra' }, { ar: 'الانعكاس', en: 'reflection' }], r: 0, line: { ar: 'الظل منطقة مظلمة، ويحيط بها شبه الظل الذي يصلها جزء من الأشعة.', en: 'The umbra is the dark region, surrounded by the penumbra that receives some light.' } },
      { q: { ar: 'السبب الرئيسي لحدوث خسوف القمر هو ..............', en: 'The main cause of a lunar eclipse is ..........' }, o: [{ ar: 'وقوع الأرض بين الشمس والقمر', en: 'the Earth lying between the Sun and the Moon' }, { ar: 'وقوع القمر بين الشمس والأرض', en: 'the Moon lying between the Sun and the Earth' }, { ar: 'دوران القمر حول محوره', en: 'the Moon spinning on its axis' }], r: 0, line: { ar: 'تقع الأرض على الخط الواصل بين الشمس والقمر فتحجب ضوء الشمس كليًا أو جزئيًا عن القمر.', en: 'The Earth comes on the Sun-Moon line and blocks sunlight from the Moon partly or totally.' } },
      { q: { ar: 'في الخسوف الكلي يظهر القمر ..............', en: 'In a total lunar eclipse the Moon appears ..........' }, o: [{ ar: 'كقرص معتم لعدم وصول ضوء الشمس إليه', en: 'as a dark disc because no sunlight reaches it' }, { ar: 'كقرص أحمر مضاء بإضاءة خافتة', en: 'as a red disc dimly lit' }, { ar: 'ناقصًا فقط', en: 'only partly darkened' }], r: 0, line: { ar: 'الخسوف الكلي: قرص معتم، والجزئي: القمر ناقص، وقرص شبه الظل الأحمر ليس خسوفًا.', en: 'Total: dark disc; partial: partly darkened; the red penumbral disc is not an eclipse.' } },
      { q: { ar: 'لا يحدث خسوف للقمر في كل طور بدر لأن ..............', en: 'There is not an eclipse at every full moon because ..........' }, o: [{ ar: 'مستوى مدار القمر يميل 5 درجات عن مستوى مدار الأرض', en: 'the Moon\'s orbital plane is tilted 5° from the Earth\'s' }, { ar: 'القمر يدور حول نفسه', en: 'the Moon spins on its axis' }, { ar: 'الأرض تدور حول الشمس', en: 'the Earth orbits the Sun' }], r: 0, line: { ar: 'ميل مدار القمر 5 درجات عن مستوى مدار الأرض يجعل القمر لا يقع دائمًا على الخط الواصل بين الشمس والأرض.', en: 'The 5° tilt means the Moon is not always on the Sun-Earth line.' } },
      { q: { ar: 'يُرى القمر كقرص أحمر مضاء بإضاءة خافتة عندما يقع بالكامل في ..............', en: 'The Moon is seen as a dimly lit red disc when it lies entirely in ..........' }, o: [{ ar: 'منطقة شبه ظل الأرض', en: 'the Earth\'s penumbra' }, { ar: 'منطقة ظل الأرض', en: 'the Earth\'s umbra' }, { ar: 'ظل القمر', en: 'the Moon\'s shadow' }], r: 0, line: { ar: 'وقوع القمر بالكامل في شبه ظل الأرض يجعله يُرى أحمر بإضاءة خافتة، وهذا لا يُعد خسوفًا.', en: 'In the penumbra the Moon looks red and dim, which is not an eclipse.' } },
      { q: { ar: 'الأجسام الشفافة ..............', en: 'Transparent bodies ..........' }, o: [{ ar: 'تنفذ الضوء خلالها فلا يتكون لها ظل', en: 'let light through and cast no shadow' }, { ar: 'لا تنفذ الضوء ويتكون لها ظل', en: 'block light and cast a shadow' }, { ar: 'تعكس كل الضوء', en: 'reflect all light' }], r: 0, line: { ar: 'الأجسام الشفافة تنفذ الضوء فلا ظل لها، والمعتمة تحجب الضوء فيتكون لها ظل.', en: 'Transparent bodies let light through with no shadow; opaque bodies block it and cast one.' } }
    ]
  });

  window.P1SIM.planetPick = function (st, isAr) {
    var P = {
      mercury: { n: ['عطارد', 'Mercury'], d: 4878, t: ['كوكب صخري', 'rocky'], at: ['هيدروجين وهيليوم (رقيق جدًا)', 'hydrogen and helium (very thin)'], v: ['لا توجد براكين نشطة', 'no active volcanoes'] },
      venus: { n: ['الزهرة', 'Venus'], d: 12120, t: ['كوكب صخري', 'rocky'], at: ['ثاني أكسيد الكربون (كثيف)', 'carbon dioxide (dense)'], v: ['براكين نشطة', 'active volcanoes'] },
      earth: { n: ['الأرض', 'Earth'], d: 12756, t: ['كوكب صخري', 'rocky'], at: ['نيتروجين وأكسجين', 'nitrogen and oxygen'], v: ['براكين نشطة', 'active volcanoes'] },
      mars: { n: ['المريخ', 'Mars'], d: 6787, t: ['كوكب صخري (الأحمر)', 'rocky (red)'], at: ['ثاني أكسيد الكربون', 'carbon dioxide'], v: ['آثار براكين بلا نشاط حالي', 'old volcanoes, none active now'] },
      jupiter: { n: ['المشتري', 'Jupiter'], d: 142948, t: ['كوكب غازي', 'gas'], at: ['هيدروجين وهيليوم', 'hydrogen and helium'], v: ['لا توجد براكين', 'no volcanoes'] },
      saturn: { n: ['زحل', 'Saturn'], d: 120536, t: ['كوكب غازي', 'gas'], at: ['مثل المشتري', 'like Jupiter'], v: ['لا توجد براكين', 'no volcanoes'] },
      uranus: { n: ['أورانوس', 'Uranus'], d: 51181, t: ['كوكب غازي', 'gas'], at: ['هيدروجين وهيليوم وميثان', 'hydrogen, helium, methane'], v: ['لا توجد براكين', 'no volcanoes'] },
      neptune: { n: ['نبتون', 'Neptune'], d: 49660, t: ['كوكب غازي (الأزرق)', 'gas (blue)'], at: ['مثل أورانوس', 'like Uranus'], v: ['لا توجد براكين', 'no volcanoes'] }
    };
    var key = st.pt || 'earth', p = P[key] || P.earth;
    var svg = '<div class="stage" dir="ltr"><svg viewBox="0 0 320 150" role="img"><rect width="320" height="150" fill="#eef7fb" rx="14"/>' +
      '<circle cx="60" cy="75" r="34" fill="' + (p.t[1].indexOf('gas') === 0 ? '#9ad1f5' : '#e0a86a') + '"/>' +
      '<circle cx="60" cy="75" r="44" fill="none" stroke="#9bb7c6" stroke-dasharray="4 5"/>' +
      '<text x="190" y="60" font-size="14" fill="#251f21" text-anchor="middle">' + p.n[isAr ? 0 : 1] + '</text>' +
      '<text x="190" y="84" font-size="12" fill="#251f21" text-anchor="middle">' + (isAr ? 'القطر ' : 'Diameter ') + p.d + ' km</text></svg></div>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: خصائص كواكب المجموعة الشمسية' : 'Try it: properties of the planets') + '</p>' +
      '<div class="crow" role="group">' + Object.keys(P).map(function (k) {
        return '<button type="button" class="opt' + (k === key ? ' on' : '') + '" data-p1sim="planetPick" data-p1pick="pt" data-v="' + k + '">' + P[k].n[isAr ? 0 : 1] + '</button>';
      }).join('') + '</div>' + svg +
      '<div class="result" role="status"><p class="win">' + p.n[isAr ? 0 : 1] + ': ' + p.t[isAr ? 0 : 1] + '</p><p>' + (isAr ? 'الغلاف الجوي: ' : 'Atmosphere: ') + p.at[isAr ? 0 : 1] + ' • ' + (isAr ? 'النشاط البركاني: ' : 'Volcanoes: ') + p.v[isAr ? 0 : 1] + '</p></div></div>';
  };

  window.P1SIM.eclipseSim = function (st, isAr) {
    var mode = st.mo || 'total';
    var total = mode === 'total', partial = mode === 'partial';
    var svg = '<div class="stage" dir="ltr"><svg viewBox="0 0 340 170" role="img"><rect width="340" height="170" fill="#eef7fb" rx="14"/>' +
      '<circle cx="40" cy="85" r="22" fill="#ffc83d"/><text x="40" y="140" font-size="11" text-anchor="middle" fill="#7a5232">' + (isAr ? 'الشمس' : 'Sun') + '</text>' +
      '<circle cx="170" cy="85" r="26" fill="#2f8fe0"/><text x="170" y="140" font-size="11" text-anchor="middle" fill="#251f21">' + (isAr ? 'الأرض' : 'Earth') + '</text>' +
      '<path d="M196 55 L320 20 L320 150 L196 115 Z" fill="#3b3b4a" opacity="' + (total ? '.55' : '.35') + '"/>' +
      '<circle cx="285" cy="85" r="18" fill="' + (total ? '#3b3b4a' : (partial ? '#8a8a99' : '#e8554e')) + '"/>' +
      '<text x="285" y="140" font-size="11" text-anchor="middle" fill="#251f21">' + (isAr ? 'القمر' : 'Moon') + '</text></svg></div>';
    var txt = total ? ['القمر داخل ظل الأرض تمامًا: خسوف كلي، يظهر القمر كقرص معتم.', 'The Moon is fully in the Earth\'s umbra: a total eclipse, the Moon looks dark.']
      : partial ? ['القمر داخل ظل الأرض جزئيًا: خسوف جزئي، يظهر القمر ناقصًا.', 'The Moon is partly in the Earth\'s umbra: a partial eclipse, the Moon looks partly darkened.']
      : ['القمر في شبه ظل الأرض: يُرى قرصًا أحمر بإضاءة خافتة، وهذا لا يُعد خسوفًا.', 'The Moon is in the Earth\'s penumbra: a dim red disc, not counted as an eclipse.'];
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: خسوف القمر' : 'Try it: the lunar eclipse') + '</p>' +
      '<div class="crow" role="group">' +
      '<button type="button" class="opt' + (total ? ' on' : '') + '" data-p1sim="eclipseSim" data-p1pick="mo" data-v="total">' + (isAr ? 'خسوف كلي' : 'Total') + '</button>' +
      '<button type="button" class="opt' + (partial ? ' on' : '') + '" data-p1sim="eclipseSim" data-p1pick="mo" data-v="partial">' + (isAr ? 'خسوف جزئي' : 'Partial') + '</button>' +
      '<button type="button" class="opt' + (!total && !partial ? ' on' : '') + '" data-p1sim="eclipseSim" data-p1pick="mo" data-v="pen">' + (isAr ? 'شبه الظل' : 'Penumbra') + '</button>' +
      '</div>' + svg +
      '<div class="result" role="status"><p class="win">' + txt[isAr ? 0 : 1] + '</p><p>' + (isAr ? 'خسوف القمر يحدث عندما تقع الأرض بين الشمس والقمر فتحجب ضوء الشمس عنه.' : 'A lunar eclipse happens when the Earth lies between the Sun and the Moon and blocks sunlight.') + '</p></div></div>';
  };


  /* ---------- أسئلة إضافية: سؤال على كل نقطة في دروس الوحدة الرابعة ---------- */
  (function () {
    var U = window.P1UNITS[3];
    function add(id, list) {
      for (var i = 0; i < U.l.length; i++) if (U.l[i].id === id) U.l[i].q = U.l[i].q.concat(list);
    }
    add('p1-4-1', [
      { q: { ar: 'لماذا لا تتصادم كواكب المجموعة الشمسية أثناء حركتها؟', en: 'Why do the planets of the solar system not collide as they move?' }, o: [{ ar: 'لأنها تدور في مدارات بيضاوية مختلفة البُعد عن الشمس', en: 'because they orbit in elliptical paths at different distances from the Sun' }, { ar: 'لأنها تسير في خط مستقيم', en: 'because they move in straight lines' }, { ar: 'لأنها ثابتة في مكانها', en: 'because they are fixed in place' }], r: 0, line: { ar: 'الكواكب تدور في مدارات بيضاوية مختلفة البُعد عن الشمس، وهذا يمنع تصادمها.', en: 'Planets orbit in elliptical paths at different distances, which prevents collisions.' } },
      { q: { ar: 'أي الكواكب التالية من الكواكب الصخرية؟', en: 'Which of these planets is rocky?' }, o: [{ ar: 'عطارد', en: 'Mercury' }, { ar: 'زحل', en: 'Saturn' }, { ar: 'نبتون', en: 'Neptune' }], r: 0, line: { ar: 'الكواكب الصخرية: عطارد والزهرة والأرض والمريخ، والغازية: المشتري وزحل وأورانوس ونبتون.', en: 'Rocky planets: Mercury, Venus, Earth, Mars; gas planets: Jupiter, Saturn, Uranus, Neptune.' } },
      { q: { ar: 'أي كوكب له غلاف جوي رقيق جدًا من الهيدروجين والهيليوم وقشرة مليئة بالحفر؟', en: 'Which planet has a very thin hydrogen-helium atmosphere and a cratered crust?' }, o: [{ ar: 'عطارد', en: 'Mercury' }, { ar: 'الزهرة', en: 'Venus' }, { ar: 'الأرض', en: 'Earth' }], r: 0, line: { ar: 'عطارد له قشرة رقيقة جدًا مليئة بالحفر وغلاف جوي رقيق جدًا من الهيدروجين والهيليوم.', en: 'Mercury has a very thin cratered crust and a very thin hydrogen-helium atmosphere.' } },
      { q: { ar: 'أي الكواكب التالية به براكين نشطة حاليًا؟', en: 'Which of these planets has active volcanoes today?' }, o: [{ ar: 'الزهرة', en: 'Venus' }, { ar: 'المريخ', en: 'Mars' }, { ar: 'المشتري', en: 'Jupiter' }], r: 0, line: { ar: 'الزهرة والأرض بهما براكين نشطة، والمريخ له آثار براكين ضخمة بلا نشاط حالي، والمشتري لا براكين به.', en: 'Venus and Earth have active volcanoes; Mars has traces of huge volcanoes with no present activity; Jupiter has none.' } },
      { q: { ar: 'أي الكواكب له أكبر قطر بين كواكب المجموعة الشمسية؟', en: 'Which planet has the largest diameter?' }, o: [{ ar: 'المشتري', en: 'Jupiter' }, { ar: 'زحل', en: 'Saturn' }, { ar: 'الأرض', en: 'Earth' }], r: 0, line: { ar: 'قطر المشتري 142948 كم، وهو أكبر أقطار كواكب المجموعة الشمسية.', en: 'Jupiter\'s diameter is 142,948 km, the largest of the planets.' } },
      { q: { ar: 'كم تستغرق الأرض لتُكمل دورة كاملة حول محورها؟', en: 'How long does the Earth take to complete one rotation on its axis?' }, o: [{ ar: '24 ساعة تقريبًا', en: 'about 24 hours' }, { ar: '365 يومًا', en: '365 days' }, { ar: '29.5 يومًا', en: '29.5 days' }], r: 0, line: { ar: 'الأرض تدور دورة كاملة كل 24 ساعة تقريبًا حول محورها الوهمي، وتدور حول الشمس كل 365 يومًا.', en: 'The Earth turns once every 24 hours on its imaginary axis and orbits the Sun every 365 days.' } },
      { q: { ar: 'ماذا ينتج عن ميل محور الأرض مع دورانها حول الشمس؟', en: 'What results from the tilt of the Earth\'s axis together with its orbit?' }, o: [{ ar: 'تعاقب فصول السنة الأربعة', en: 'the succession of the four seasons' }, { ar: 'تعاقب الليل والنهار', en: 'the succession of day and night' }, { ar: 'خسوف القمر', en: 'the lunar eclipse' }], r: 0, line: { ar: 'ميل المحور مع الدوران حول الشمس كل 365 يومًا يؤدي إلى تعاقب فصول السنة.', en: 'The tilt with the 365-day orbit gives the four seasons.' } },
      { q: { ar: 'لماذا تختلف كمية ضوء الشمس التي يستقبلها نصفا الكرة الأرضية خلال السنة؟', en: 'Why do the two halves of the Earth receive different amounts of sunlight over a year?' }, o: [{ ar: 'لأن أشعة الشمس تسقط على سطح الأرض بزوايا مختلفة بسبب ميل المحور', en: 'because the tilt makes sunlight strike the Earth at different angles' }, { ar: 'لأن الشمس تغير حجمها', en: 'because the Sun changes size' }, { ar: 'لأن الأرض تتوقف عن الدوران', en: 'because the Earth stops rotating' }], r: 0, line: { ar: 'ميل المحور يجعل الأشعة تسقط بزوايا مختلفة فتختلف كمية الضوء على نصفي الكرة.', en: 'The tilt makes sunlight strike at different angles, so the two halves get different amounts.' } },
      { q: { ar: 'ما الذي كان يُستخدم في المزولة لتحديد الوقت؟', en: 'What did the sundial use to tell the time?' }, o: [{ ar: 'طول واتجاه الظل الناتج عن الحركة الظاهرية للشمس', en: 'the length and direction of the shadow from the Sun\'s apparent motion' }, { ar: 'درجة حرارة الهواء', en: 'air temperature' }, { ar: 'اتجاه الرياح', en: 'wind direction' }], r: 0, line: { ar: 'المزولة ساعة شمسية قديمة تعتمد على طول واتجاه الظل الناتج عن الحركة الظاهرية للشمس.', en: 'The sundial is an old clock using the length and direction of the shadow from the Sun\'s apparent motion.' } }
    ]);
    add('p1-4-2', [
      { q: { ar: 'لماذا نرى وجهًا واحدًا فقط من القمر؟', en: 'Why do we always see only one face of the Moon?' }, o: [{ ar: 'لتساوي زمن دورته حول الأرض مع زمن دورانه حول محوره', en: 'because its orbit time equals its spin time' }, { ar: 'لأن القمر لا يدور', en: 'because the Moon does not rotate' }, { ar: 'لأن القمر يضيء من جهة واحدة', en: 'because only one side shines' }], r: 0, line: { ar: 'دورة القمر حول الأرض 29.5 يومًا، وهو نفس زمن دورانه حول محوره، لذلك نرى وجهًا واحدًا.', en: 'The Moon orbits in 29.5 days, the same as its spin, so we see one face.' } },
      { q: { ar: 'هل يتغير شكل القمر فعليًا خلال الشهر؟', en: 'Does the Moon really change shape during the month?' }, o: [{ ar: 'لا، الذي يتغير هو الجزء المرئي من الجزء المضاء', en: 'no, what changes is the visible part of the sunlit side' }, { ar: 'نعم، يتغير شكله فعليًا', en: 'yes, its shape really changes' }, { ar: 'نعم، يصغر ثم يختفي تمامًا', en: 'yes, it shrinks and disappears' }], r: 0, line: { ar: 'يبدو أن شكل القمر يتغير، لكن الذي يتغير هو الجزء الذي يمكن رؤيته من الجزء المضاء.', en: 'The Moon only appears to change; what changes is the visible part of the lit side.' } },
      { q: { ar: 'لماذا لا يتكون ظل للأجسام الشفافة؟', en: 'Why do transparent bodies cast no shadow?' }, o: [{ ar: 'لأنها تنفذ الضوء خلالها', en: 'because they let light pass through' }, { ar: 'لأنها تعكس كل الضوء', en: 'because they reflect all light' }, { ar: 'لأنها تمتص كل الضوء', en: 'because they absorb all light' }], r: 0, line: { ar: 'الأجسام الشفافة تنفذ الضوء خلالها فلا يتكون لها ظل، والمعتمة تحجب الضوء فيتكون لها ظل.', en: 'Transparent bodies let light through so cast no shadow; opaque bodies block it and do cast one.' } },
      { q: { ar: 'كلما اقترب الجسم المعتم من مصدر الضوء ..............', en: 'The closer an opaque body is to the light source ..........' }, o: [{ ar: 'كبر ظله', en: 'the larger its shadow' }, { ar: 'صغر ظله', en: 'the smaller its shadow' }, { ar: 'اختفى ظله', en: 'the shadow disappears' }], r: 0, line: { ar: 'قرب الجسم من المصباح يكبّر الظل، وبعده يصغّره.', en: 'Nearer the lamp gives a bigger shadow; further away gives a smaller one.' } },
      { q: { ar: 'في الخسوف الجزئي يقع القمر ..............', en: 'In a partial eclipse the Moon lies ..........' }, o: [{ ar: 'داخل ظل الأرض جزئيًا', en: 'partly inside the Earth\'s umbra' }, { ar: 'داخل ظل الأرض كليًا', en: 'fully inside the Earth\'s umbra' }, { ar: 'بين الشمس والأرض', en: 'between the Sun and the Earth' }], r: 0, line: { ar: 'الخسوف الكلي: القمر كله في الظل، والجزئي: جزء منه في الظل فيظهر ناقصًا.', en: 'Total: the whole Moon in the umbra; partial: part of it, so it looks incomplete.' } },
      { q: { ar: 'ما اسم الظاهرة التي يظهر فيها القمر قرصًا أحمر بإضاءة خافتة دون أن تُعد خسوفًا؟', en: 'What is it called when the Moon appears as a dim red disc but is not counted as an eclipse?' }, o: [{ ar: 'وقوع القمر في شبه ظل الأرض', en: 'the Moon lying in the Earth\'s penumbra' }, { ar: 'الخسوف الكلي', en: 'a total eclipse' }, { ar: 'طور المحاق', en: 'the new moon phase' }], r: 0, line: { ar: 'وقوع القمر بالكامل في شبه ظل الأرض يجعله يُرى أحمر بإضاءة خافتة، وهذا لا يُعد خسوفًا.', en: 'In the penumbra the Moon looks dim red, which is not counted as an eclipse.' } },
      { q: { ar: 'ما الذي يحدد نوع الخسوف: كلي أم جزئي؟', en: 'What determines whether an eclipse is total or partial?' }, o: [{ ar: 'مقدار وقوع القمر داخل ظل الأرض', en: 'how much of the Moon lies inside the Earth\'s umbra' }, { ar: 'المسافة بين الشمس والأرض', en: 'the Sun-Earth distance' }, { ar: 'حجم القمر', en: 'the size of the Moon' }], r: 0, line: { ar: 'إذا وقع القمر بالكامل في ظل الأرض كان الخسوف كليًا، وإذا وقع جزء منه كان جزئيًا.', en: 'If the whole Moon is in the umbra it is total; if part of it, partial.' } }
    ]);
  })();
})();
