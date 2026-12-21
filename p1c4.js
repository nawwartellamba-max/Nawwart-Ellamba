/* الصف الأول الإعدادي — الوحدة الرابعة: نظام (الأرض - الشمس - القمر) / Unit 4: Earth, Sun and Moon */
(function () {
  var U = { n: 4, t: { ar: 'نظام (الأرض - الشمس - القمر)', en: 'The Earth, Sun and Moon System' }, l: [] };
  window.P1UNITS.push(U);

  U.l.push({
    id: 'p1-4-1',
    t: { ar: 'الأرض والنظام الشمسي', en: 'The Earth and the Solar System' },
    sim: 'planetPick', simAt: 2,
    sec: [
      {
        h: { ar: 'المجموعة الشمسية', en: 'The solar system' },
        ul: [
          { ar: 'تتكون المجموعة الشمسية من نجم هو الشمس يدور حوله 8 كواكب في مدارات بيضاوية الشكل مختلفة البُعد عن الشمس،', en: 'The solar system consists of a star, the Sun, with 8 planets orbiting it in elliptical paths at different distances from the Sun; the difference in distance keeps the planets from colliding' },
          { ar: 'وهذا الاختلاف في البعد يجعل الكواكب لا تتصادم مع بعضها أثناء حركتها.', en: 'as they move.' },
          { ar: 'الكواكب الصخرية القريبة من الشمس: عطارد، والزهرة، والأرض، والمريخ، لها قشرة صخرية.', en: 'The rocky planets near the Sun are Mercury, Venus, Earth and Mars; they have a rocky crust.' },
          { ar: 'الكواكب الغازية البعيدة: المشتري، وزحل، وأورانوس، ونبتون، ليس لها قشرة وتتكون من غازات.', en: 'The distant gas planets are Jupiter, Saturn, Uranus and Neptune; they have no crust and are made of gases.' },
          { ar: 'الزهرة والمريخ لهما غلاف جوي مكون بشكل رئيسي من ثاني أكسيد الكربون، أما الأرض فغلافها الجوي مكون من النيتروجين والأكسجين بشكل رئيسي، وهي كوكب الحياة.', en: 'Venus and Mars have atmospheres mainly of carbon dioxide, while the Earth\'s atmosphere is mainly nitrogen and oxygen, and it is the planet of life.' },
          { ar: 'عطارد له قشرة رقيقة جدًا مليئة بالحفر الناتجة عن سقوط النيازك وغلاف جوي رقيق جدًا من الهيدروجين والهيليوم، ولا توجد به براكين نشطة. أما الزهرة والأرض فبهما العديد من البراكين النشطة.', en: 'Mercury has a very thin crust full of impact craters and a very thin atmosphere of hydrogen and helium, with no active volcanoes, while Venus and Earth have many active volcanoes.' },
          { ar: 'المريخ يُعرف بالكوكب الأحمر، وله آثار براكين ضخمة لكن لا يوجد به حاليًا نشاط بركاني. ونبتون يُعرف بالكوكب الأزرق، وغلافه الجوي من الهيدروجين والهيليوم بالإضافة إلى غاز الميثان الذي يلونه بلون أزرق مخضر.', en: 'Mars is the red planet, with traces of huge volcanoes but no present volcanic activity. Neptune is the blue planet; its atmosphere is hydrogen and helium plus methane, which gives it a blue-green colour.' }
        ],
      },
      {
        h: { ar: 'دوران الأرض وميل محورها', en: 'The Earth\'s rotation and the tilt of its axis' },
        ul: [
          { ar: 'تدور الأرض دورة كاملة كل 24 ساعة تقريبًا حول محورها الوهمي الممتد من القطب الشمالي إلى القطب الجنوبي مارًا بمركز الأرض.', en: 'The Earth turns once every 24 hours about its imaginary axis running from the North Pole to the South Pole through its centre.' },
          { ar: 'ويميل محور الأرض بزاوية مقدارها 23.5 درجة عن الخط العمودي على مستوى مدارها حول الشمس، ويؤدي هذا الميل إلى اختلاف زاوية سقوط أشعة الشمس على المناطق المختلفة من سطح الأرض،', en: 'The axis is tilted 23.5° from the perpendicular to the plane of its orbit, so sunlight strikes different regions at different angles and the intensity of light per unit area' },
          { ar: 'وبالتالي اختلاف شدة الضوء الساقط على وحدة المساحات.', en: 'differs.' },
          { ar: 'ويترتب على دوران الأرض حول محورها أمام الشمس تتابع الليل والنهار والحركة الظاهرية للشمس،', en: 'The Earth\'s rotation on its axis gives the succession of day and night and the apparent motion of the Sun, while the tilt of the axis and the yearly orbit of 365 days give the four' },
          { ar: 'في حين يترتب على ميل محور الأرض ودورانها حول الشمس كل 365 يومًا تعاقب فصول السنة الأربعة.', en: 'seasons.' }
        ],
      },
      {
        h: { ar: 'الحركة الظاهرية للشمس والظلال', en: 'The Sun\'s apparent motion and shadows' },
        ul: [
          { ar: 'من المعروف أن الأرض تدور حول الشمس، إلا إنه أثناء دورة الأرض حول محورها من الغرب إلى الشرق تبدو الشمس في السماء على مدار اليوم وكأن موقعها يتغير من الشرق إلى الغرب،', en: 'The Earth orbits the Sun, but as it turns on its axis from west to east the Sun appears to move across the sky from east to west; this is called the Sun\'s apparent' },
          { ar: 'وهو ما يُسمى بالحركة الظاهرية للشمس.', en: 'motion.' },
          { ar: 'ويلاحظ أن طول الظل المتكون عند وقت الظهيرة يكون أقل ما يمكن، لأن الارتفاع الظاهري للشمس يكون أكبر ما يمكن وقت الظهيرة، ويطول الظل عند الشروق والغروب.', en: 'The shadow at noon is shortest because the Sun is highest at noon, and shadows are long at sunrise and sunset.' },
          { ar: 'وقد كانت المزولة ساعة شمسية قديمة تستخدم في تحديد الوقت اعتمادًا على طول واتجاه الظل الناتج عن الحركة الظاهرية للشمس.', en: 'The sundial was an old clock that told the time from the length and direction of the shadow cast by the Sun\'s apparent motion.' }
        ],
      },
      {
        h: { ar: 'تعاقب فصول السنة', en: 'The succession of the seasons' },
        ul: [
          { ar: 'يؤدي ميل محور الأرض وكذلك دوران الأرض حول الشمس إلى سقوط أشعة الشمس على سطح الأرض بزوايا مختلفة،', en: 'The tilt of the Earth\'s axis together with its orbit makes sunlight fall on the Earth at different angles, so the two halves of the Earth receive different amounts of sunlight over a year' },
          { ar: 'فتختلف كمية ضوء الشمس التي يستقبلها نصفا الكرة الأرضية خلال سنة كاملة تتعاقب فيها فصول السنة الأربعة على مدار 365 يومًا.', en: 'of 365 days in which the four seasons follow one another.' },
          { ar: 'الطرف الشمالي لمحور الأرض يكون مائلًا باتجاه الشمس في فصل الصيف، ومائلًا بعيدًا عنها في فصل الشتاء.', en: 'The northern end of the Earth\'s axis tilts towards the Sun in summer and away from it in winter.' },
          { ar: 'في فصلي الربيع والخريف لا يكون الطرف الشمالي لمحور الأرض مائلًا نحو الشمس ولا بعيدًا عنها.', en: 'In spring and autumn the northern end of the axis tilts neither towards nor away from the Sun.' },
          { ar: 'في فصل الصيف يكون النهار أطول من الليل، وفي الشتاء يكون النهار أقصر من الليل، وفي الربيع والخريف يتساوى تقريبًا طول النهار والليل.', en: 'In summer the day is longer than the night, in winter it is shorter, and in spring and autumn day and night are about equal.' },
          { ar: 'وتختلف مواسم زراعة وحصاد المحاصيل الزراعية في مصر باختلاف فصول السنة، فالبطيخ والخيار والكوسة محاصيل صيفية، بينما البرتقال والقمح والخس محاصيل شتوية.', en: 'Planting and harvest seasons in Egypt follow the seasons: watermelon, cucumber and courgette are summer crops, while orange, wheat and lettuce are winter crops.' }
        ],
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
    sim: 'eclipseSim', simAt: 2,
    sec: [
      {
        h: { ar: 'القمر وأطواره', en: 'The Moon and its phases' },
        ul: [
          { ar: 'القمر جسم معتم تابع للأرض، ويُعد أقرب الأجسام الفضائية إلى الأرض، ويظهر منيرًا نتيجة عكس ضوء الشمس.', en: 'The Moon is a dark body orbiting the Earth and the closest space body to us; it shines by reflecting sunlight.' },
          { ar: 'وتستغرق دورته حول الأرض زمنًا قدره 29.5 يومًا، وهو نفس الزمن الذي يستغرقه القمر في الدوران حول محوره، ولهذا يشاهد المراقب على سطح الأرض وجهًا واحدًا للقمر.', en: 'It takes 29.5 days to orbit the Earth, the same time it takes to spin on its axis, so an observer on Earth always sees one face of the Moon.' },
          { ar: 'يبدو القمر وكأن شكله يتغير طوال الشهر العربي (القمري)، إلا أنه لا يتغير فعليًا، وإنما الذي يتغير هو الجزء الذي يمكن رؤيته من الجزء المضاء منه والذي يعكس ضوء الشمس الساقط عليه،', en: 'The Moon seems to change shape through the lunar month, but it does not really change: what changes is the visible part of its sunlit side.' },
          { ar: 'ويُطلق على المراحل المختلفة التي يمر بها القمر خلال دورته حول الأرض مصطلح أطوار القمر.', en: 'The different stages it passes through in its orbit are called the phases of the Moon.' },
          { ar: 'عند وقوع الأرض بين القمر والشمس في منتصف الشهر العربي يظهر القمر على هيئة قرص مكتمل ويقال إنه في طور البدر.', en: 'When the Earth lies between the Moon and the Sun in the middle of the lunar month, the Moon appears as a complete disc and is said to be full.' }
        ],
      },
      {
        h: { ar: 'الظل وشبه الظل', en: 'Umbra and penumbra' },
        ul: [
          { ar: 'وجود جسم معتم في مسار الأشعة الضوئية يؤدي إلى تكوين منطقة مظلمة تُعرف باسم الظل، تحيط بها منطقة يصلها جزء من الأشعة الضوئية لذلك تكون شبه مضيئة وتُعرف باسم شبه الظل.', en: 'A dark body in the path of light produces a dark region called the umbra, surrounded by a region that receives part of the light, called the penumbra.' },
          { ar: 'والأجسام الشفافة تنفذ الضوء خلالها فلا يتكون لها ظل، أما الأجسام المعتمة فلا تسمح بنفاذ الضوء خلالها فيتكون لها ظل.', en: 'Transparent bodies let light through and cast no shadow; opaque bodies do not, so they cast a shadow.' },
          { ar: 'وكلما اقترب الجسم المعتم من مصدر الضوء كبر ظله، وكلما ابتعد عنه صغر ظله.', en: 'The closer an opaque body is to the light source the larger its shadow, and the further away the smaller it becomes.' }
        ],
      },
      {
        h: { ar: 'خسوف القمر', en: 'The lunar eclipse' },
        ul: [
          { ar: 'إذا اعتبرنا أن المصباح يمثل الشمس والكرة تمثل الأرض واللوح الأبيض يمثل القمر وهو في طور البدر،', en: 'If the lamp stands for the Sun, the ball for the Earth and the white board for the full Moon, then when the Earth comes between the Sun and the Moon during its orbit it blocks sunlight from' },
          { ar: 'فإنه عندما تقع الأرض أثناء دورانها حول الشمس على الخط الواصل بين الشمس والقمر فإنها تحجب ضوء الشمس كليًا أو جزئيًا عن القمر، وهو ما يُطلق عليه خسوف القمر.', en: 'the Moon completely or partly: this is the lunar eclipse.' },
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

  /* ---------- تجربة تفاعلية: المزولة وحركة الشمس الظاهرية ---------- */
  (function () {
    function sunPos(h) {
      var t = (h - 6) / 12;
      return { x: 34 + t * 252, y: 150 - Math.sin(t * Math.PI) * 120 };
    }
    function view(st, isAr) {
      var h = st.h == null ? 12 : st.h, p = sunPos(h), base = 160, gy = 152;
      var t = (h - 6) / 12, alt = Math.sin(t * Math.PI);
      var len = 16 + (1 - alt) * 74, dir = h < 12 ? 1 : h > 12 ? -1 : 0;
      var s = '<svg viewBox="0 0 320 190" role="img"><rect width="320" height="190" rx="16" fill="#eaf6fd"/>';
      s += '<rect y="152" width="320" height="38" fill="#d8c9a8"/>';
      s += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="15" fill="#ffd34d"/>';
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        s += '<line x1="' + (p.x + Math.cos(a) * 19).toFixed(1) + '" y1="' + (p.y + Math.sin(a) * 19).toFixed(1) + '" x2="' + (p.x + Math.cos(a) * 25).toFixed(1) + '" y2="' + (p.y + Math.sin(a) * 25).toFixed(1) + '" stroke="#ffc928" stroke-width="2"/>';
      }
      s += '<polygon points="' + base + ',' + gy + ' ' + (base + dir * len).toFixed(1) + ',' + gy + ' ' + (base + dir * len + 12).toFixed(1) + ',158 ' + (base + 12) + ',158" fill="#8a7a5a" opacity=".35"/>';
      s += '<rect x="' + (base - 4) + '" y="' + (gy - 64) + '" width="8" height="64" fill="#8a5a2b"/>';
      s += '<circle cx="' + base + '" cy="' + (gy - 64) + '" r="5" fill="#f08a24"/>';
      s += '<text x="' + base + '" y="176" font-size="11" text-anchor="middle" fill="#585254">' + (isAr ? 'المزولة' : 'sundial') + '</text>';
      s += '<text x="20" y="20" font-size="12" font-weight="700" fill="#0f8c80">' + (isAr ? 'الساعة ' : 'time ') + h + ':00</text>';
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>';
    }
    function out(st, isAr) {
      var h = st.h == null ? 12 : st.h, head = '<div class="result">';
      if (h === 12) {
        return head + '<p class="win">' + (isAr ? 'وقت الظهيرة: أقصر ظل' : 'Noon: the shortest shadow') + '</p><p>' + (isAr ? 'عند الظهيرة يكون الارتفاع الظاهري للشمس أكبر ما يمكن، لذلك يكون طول الظل أقل ما يمكن.' : 'At noon the apparent height of the Sun is greatest, so the shadow is shortest.') + '</p>' +
          '<p>' + (isAr ? 'كانت المزولة ساعة شمسية قديمة تحدد الوقت من طول الظل واتجاهه.' : 'The sundial was an old clock that told the time from the length and direction of the shadow.') + '</p></div>';
      }
      return head + '<p class="win">' + (isAr ? (h < 12 ? 'قبل الظهيرة: الشمس من الشرق والظل طويل نحو الغرب' : 'بعد الظهيرة: الشمس نحو الغرب والظل طويل نحو الشرق') : (h < 12 ? 'Before noon: the Sun is in the east and the shadow falls long towards the west' : 'After noon: the Sun is towards the west and the shadow falls long towards the east')) + '</p>' +
        '<p>' + (isAr ? 'كلما قل الارتفاع الظاهري للشمس (عند الشروق والغروب) طال الظل، وكلما زاد ارتفاعها قصر الظل.' : 'The lower the apparent height of the Sun (at sunrise and sunset), the longer the shadow, and the higher the Sun the shorter the shadow.') + '</p>' +
        '<p>' + (isAr ? 'تبدو الشمس متحركة من الشرق إلى الغرب بسبب دوران الأرض حول محورها من الغرب إلى الشرق، وهو ما يُسمى الحركة الظاهرية للشمس.' : 'The Sun seems to move from east to west because the Earth spins on its axis from west to east, and this is called the apparent motion of the Sun.') + '</p></div>';
    }
    var sim = function (st, isAr) {
      var h = st.h == null ? 12 : st.h;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: حرّك الشمس وشاهد طول الظل' : 'Try it: move the Sun and watch the shadow') + '</p>' +
        '<label class="p1s-rngrow"><span>' + (isAr ? 'الساعة' : 'hour') + ': <b data-p1lbl>' + h + ':00</b></span>' +
        '<input type="range" class="p1s-rng" min="6" max="18" step="1" value="' + h + '" data-p1sim="planetPick" data-p1rng="h" aria-label="' + (isAr ? 'ساعة اليوم' : 'hour of the day') + '"></label>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    sim.lbl = function (st) { return (st.h == null ? 12 : st.h) + ':00'; };
    window.P1SIM.planetPick = sim;
  })();


  /* ---------- تجربة تفاعلية: المصباح والكرة واللوح — اصنع خسوفًا ---------- */
  (function () {
    var UMB = 40, PEN = 64, RM = 24, MX = 280, MY = 130;
    function view(st, isAr) {
      var d = st.d == null ? 0 : st.d, ey = 130 + d * 0.9, off = Math.abs(d * 0.9);
      var s = '<svg viewBox="0 0 320 260" role="img"><rect width="320" height="260" rx="16" fill="#1d2b45"/>';
      s += '<circle cx="26" cy="130" r="20" fill="#ffd34d"/><text x="26" y="172" font-size="10" text-anchor="middle" fill="#ffe9a3">' + (isAr ? 'الشمس' : 'Sun') + '</text>';
      s += '<polygon points="150,' + (ey - 30) + ' ' + MX + ',' + (ey - PEN) + ' ' + MX + ',' + (ey + PEN) + ' 150,' + (ey + 30) + '" fill="#f4f6ff" opacity=".16"/>';
      s += '<polygon points="150,' + (ey - 30) + ' ' + MX + ',' + (ey - UMB) + ' ' + MX + ',' + (ey + UMB) + ' 150,' + (ey + 30) + '" fill="#0b1020" opacity=".85" id="p1umbP"/>';
      s += '<defs><clipPath id="p1clU"><polygon points="150,' + (ey - 30) + ' ' + MX + ',' + (ey - UMB) + ' ' + MX + ',' + (ey + UMB) + ' 150,' + (ey + 30) + '"/></clipPath>' +
        '<clipPath id="p1clP"><polygon points="150,' + (ey - 30) + ' ' + MX + ',' + (ey - PEN) + ' ' + MX + ',' + (ey + PEN) + ' 150,' + (ey + 30) + '"/></clipPath></defs>';
      s += '<circle cx="' + MX + '" cy="' + MY + '" r="' + RM + '" fill="#fdfbf2"/>';
      s += '<circle cx="' + MX + '" cy="' + MY + '" r="' + RM + '" fill="#b8323a" opacity=".45" clip-path="url(#p1clP)"/>';
      s += '<circle cx="' + MX + '" cy="' + MY + '" r="' + RM + '" fill="#241a1c" clip-path="url(#p1clU)"/>';
      s += '<circle cx="150" cy="' + ey + '" r="30" fill="#3aa655" stroke="#2d7a3d" stroke-width="2"/>';
      s += '<text x="150" y="' + (ey + 4) + '" font-size="11" text-anchor="middle" fill="#eafff0">' + (isAr ? 'الأرض' : 'Earth') + '</text>';
      s += '<text x="' + MX + '" y="' + (MY + RM + 18) + '" font-size="11" text-anchor="middle" fill="#ffe9a3">' + (isAr ? 'القمر (بدر)' : 'Moon (full)') + '</text>';
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>' +
        '<p class="p1s-legend">' + (isAr ? 'المنطقة الداكنة ظل الأرض، والمنطقة الفاتحة شبه الظل.' : 'The dark cone is the Earth shadow, the pale cone is the penumbra.') + '</p>';
    }
    function state(d) {
      var off = Math.abs(d * 0.9);
      if (off + RM <= UMB) return 'total';
      if (off < UMB + RM) return 'partial';
      if (off < PEN + RM) return 'pen';
      return 'none';
    }
    function out(st, isAr) {
      var d = st.d == null ? 0 : st.d, k = state(d), head = '<div class="result">';
      if (k === 'total') return head + '<p class="win">' + (isAr ? 'خسوف كلي' : 'A total lunar eclipse') + '</p><p>' + (isAr ? 'وقعت الأرض على الخط الواصل بين الشمس والقمر فحجبت ضوء الشمس كله عن القمر، فيظهر القمر قرصًا معتمًا.' : 'The Earth lies on the line between the Sun and the Moon and blocks all the sunlight from the Moon, so the Moon looks like a dark disc.') + '</p>' +
        '<p>' + (isAr ? 'يحدث ذلك والقمر في طور البدر في منتصف الشهر العربي.' : 'This happens while the Moon is full, in the middle of the lunar month.') + '</p></div>';
      if (k === 'partial') return head + '<p class="win">' + (isAr ? 'خسوف جزئي' : 'A partial lunar eclipse') + '</p><p>' + (isAr ? 'حجبت الأرض جزءًا من ضوء الشمس عن القمر فيظهر القمر ناقصًا.' : 'The Earth blocks part of the sunlight from the Moon, so the Moon appears incomplete.') + '</p>' +
        '<p>' + (isAr ? 'حرّك الكرة حتى تصبح على الخط تمامًا بين الشمس والقمر لترى الخسوف الكلي.' : 'Move the ball until it is exactly on the line between the Sun and the Moon to see a total eclipse.') + '</p></div>';
      if (k === 'pen') return head + '<p class="win">' + (isAr ? 'ليس خسوفًا: القمر في شبه الظل' : 'Not an eclipse: the Moon is in the penumbra') + '</p><p>' + (isAr ? 'عند وقوع القمر بالكامل في منطقة شبه ظل الأرض يُرى قرصًا أحمر مضاءً بإضاءة خافتة، وهذا لا يُعد خسوفًا.' : 'When the Moon is entirely inside the Earth penumbra it is seen as a red disc faintly lit, and this is not counted as an eclipse.') + '</p></div>';
      return head + '<p class="win">' + (isAr ? 'القمر بدر مضيء: لا خسوف' : 'The Moon is a bright full moon: no eclipse') + '</p><p>' + (isAr ? 'الأرض بعيدة عن الخط الواصل بين الشمس والقمر، فيصل ضوء الشمس كله إلى القمر.' : 'The Earth is away from the line between the Sun and the Moon, so all the sunlight reaches the Moon.') + '</p>' +
        '<p>' + (isAr ? 'كلما اقتربت الأرض من الخط الواصل بين الشمس والقمر اقترب الخسوف من الكلي.' : 'The closer the Earth moves to the line between the Sun and the Moon, the closer the eclipse comes to total.') + '</p></div>';
    }
    var sim = function (st, isAr) {
      var d = st.d == null ? 0 : st.d;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: حرّك الكرة (الأرض) بين المصباح واللوح' : 'Try it: move the ball (Earth) between the lamp and the board') + '</p>' +
        '<label class="p1s-rngrow"><span>' + (isAr ? 'موضع الأرض' : 'Earth position') + ': <b data-p1lbl>' + d + '</b></span>' +
        '<input type="range" class="p1s-rng" min="-100" max="100" step="5" value="' + d + '" data-p1sim="eclipseSim" data-p1rng="d" aria-label="' + (isAr ? 'موضع الأرض' : 'Earth position') + '"></label>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    sim.lbl = function (st) { return String(st.d == null ? 0 : st.d); };
    window.P1SIM.eclipseSim = sim;
  })();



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
  /* ===== p1-4-1 المزولة وحركة الشمس الظاهرية ===== */
  X.set('planetPick', {
    title: ['المزولة وحركة الشمس الظاهرية', 'The sundial and the Sun\'s apparent motion'],
    vb: '0 0 320 200',
    alt: ['شمس تتحرك في قوس مع ساق وظلها على الأرض', 'The Sun moving along an arc with a stick and its shadow'],
    lbl: function (st) { return (st.h == null ? 12 : st.h) + ':00'; },
    body: function (st, ar) {
      var h = st.h == null ? 12 : st.h, t = (h - 6) / 12, alt = Math.sin(t * Math.PI);
      var sx = 30 + t * 260, sy = 148 - alt * 112, base = 160, gy = 152;
      var len = 14 + (1 - alt) * 78, dir = h < 12 ? 1 : h > 12 ? -1 : 0;
      var s = '';
      s += K.rc(0, gy, 320, 48, { fill: '#efe9dc' });
      s += K.ln(10, gy, 310, gy, { stroke: '#b9a98a', sw: 1.4 });
      s += '<path d="M20 148 Q160 -34 300 148" fill="none" stroke="#c9d3da" stroke-width="1" stroke-dasharray="4 5"/>';
      if (dir) {
        s += '<polygon points="' + base + ',' + gy + ' ' + (base + dir * len).toFixed(1) + ',' + gy + ' ' + (base + dir * (len + 12)).toFixed(1) + ',' + (gy + 7) + ' ' + (base + 10) + ',' + (gy + 7) + '" fill="#8a7a5a" opacity=".3"/>';
        s += K.t(base + dir * (len * 0.55), gy + 22, ar ? 'طول الظل' : 'shadow length', { fs: 9, fw: 600, fill: C.soft });
      } else {
        s += K.ci(base, gy + 3, 3, { fill: '#8a7a5a', op: .5 });
        s += K.t(base + 26, gy + 22, ar ? 'أقصر ظل عند الظهيرة' : 'shortest shadow at noon', { fs: 9, fw: 600, fill: C.soft });
      }
      s += K.rc(base - 3, gy - 66, 6, 66, { fill: '#8a5a2b', rx: 1 });
      s += K.ci(base, gy - 66, 4.5, { fill: '#a05a2c' });
      s += K.ci(sx, sy, 13, { fill: '#d9b45c', stroke: '#a08a2c', sw: 1.2 });
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        s += K.ln((sx + Math.cos(a) * 16).toFixed(1), (sy + Math.sin(a) * 16).toFixed(1), (sx + Math.cos(a) * 21).toFixed(1), (sy + Math.sin(a) * 21).toFixed(1), { stroke: '#b08a2c', sw: 1.4, cls: 'p1x-ray' });
      }
      s += K.ar(sx, sy + 24, base, gy - 68, { stroke: '#b08a2c', sw: 1, head: 4, dash: '4 4' });
      s += K.t(160, 26, (ar ? 'الساعة ' : 'time ') + h + ':00', { fs: 11, fw: 800, fill: C.line });
      s += K.t(base, gy + 34, ar ? 'المزولة' : 'sundial', { fs: 9.4, fw: 700, fill: C.line });
      return s;
    },
    tick: function (el, sec) {
      var rays = el.querySelectorAll('.p1x-ray'), i;
      for (i = 0; i < rays.length; i++) rays[i].setAttribute('opacity', (0.55 + 0.35 * K.pulse(sec + i * 0.2, 2.4)).toFixed(2));
    },
    snd: function () { X.tone(420, 0.05, 'sine', 0.02); },
    quiz: [
      Q('في أي وقت يكون ظل الساق (المزولة) أقصر ما يمكن؟',
        'At which time is the sundial shadow shortest?',
        'عند الظهيرة', 'at noon',
        'عند شروق الشمس', 'at sunrise',
        'عند غروب الشمس', 'at sunset', 0,
        'عند الظهيرة يكون الارتفاع الظاهري للشمس أكبر ما يمكن، فيكون طول الظل أقل ما يمكن.',
        'At noon the Sun\'s apparent height is greatest, so the shadow is shortest.'),
      Q('لماذا يتغير اتجاه الظل من الشروق إلى الغروب؟',
        'Why does the shadow change direction from sunrise to sunset?',
        'لأن الشمس الظاهرية تتحرك في السماء من الشرق إلى الغرب', 'because the Sun appears to move across the sky from east to west',
        'لأن الساق تتحرك على الأرض', 'because the stick moves on the ground',
        'لأن الأرض تدور حول الشمس مرة كل يوم', 'because the Earth goes round the Sun once a day', 0,
        'الحركة الظاهرية للشمس من الشرق إلى الغرب هي التي تغيّر اتجاه الظل وطوله على مدار اليوم.',
        'The Sun\'s apparent motion from east to west is what changes the direction and length of the shadow during the day.')
    ]
  });

  /* ===== p1-4-2 خسوف القمر ===== */
  X.set('eclipseSim', {
    title: ['خسوف القمر: ظل الأرض وشبه الظل', 'Lunar eclipse: the Earth\'s shadow and penumbra'],
    vb: '0 0 320 250',
    alt: ['شمس والأرض والقمر يعبر ظل الأرض', 'The Sun, the Earth and the Moon crossing the Earth shadow'],
    lbl: function (st) { return String(st.d == null ? 0 : st.d); },
    body: function (st, ar) {
      var d = st.d == null ? 0 : st.d, ey = 130 + d * 0.9, UMB = 40, PEN = 64, RM = 24, MX = 280, MY = 130;
      var off = Math.abs(d * 0.9), s = '';
      s += K.rc(0, 0, 320, 250, { fill: '#f4f7fb' });
      s += K.ci(28, 130, 20, { fill: '#d9b45c', stroke: '#a08a2c', sw: 1.2 });
      for (var i = 0; i < 6; i++) {
        var a = -0.9 + i * 0.36;
        s += K.ln((28 + Math.cos(a) * 24).toFixed(1), (130 + Math.sin(a) * 24).toFixed(1), (150 + Math.cos(a) * 150).toFixed(1), (ey + Math.sin(a) * 76).toFixed(1), { stroke: '#d8cba8', sw: .9, op: .55, cls: 'p1x-ray' });
      }
      s += '<polygon points="150,' + (ey - 30) + ' 280,' + (ey - PEN) + ' 280,' + (ey + PEN) + ' 150,' + (ey + 30) + '" fill="#c9d3da" opacity=".35"/>';
      s += '<polygon points="150,' + (ey - 30) + ' 280,' + (ey - UMB) + ' 280,' + (ey + UMB) + ' 150,' + (ey + 30) + '" fill="#6b7785" opacity=".45"/>';
      s += K.t(214, (ey - PEN - 6).toFixed(1), ar ? 'شبه الظل' : 'penumbra', { fs: 9, fw: 700, fill: C.line });
      s += K.t(214, (ey + 4).toFixed(1), ar ? 'ظل الأرض' : 'umbra', { fs: 9, fw: 700, fill: '#fff' });
      s += K.ci(150, ey, 30, { fill: '#dfe9f2', stroke: '#2f6f9f', sw: 2 });
      s += K.t(150, ey + 4, ar ? 'الأرض' : 'Earth', { fs: 9.6, fw: 700, fill: C.ink });
      s += '<g class="p1x-moon"><circle cx="280" cy="130" r="24" fill="#fbf8ef" stroke="#b9b2a0" stroke-width="1.4"/><circle cx="272" cy="122" r="4" fill="#e6e0d2"/><circle cx="288" cy="138" r="3" fill="#e6e0d2"/></g>';
      s += K.t(280, 172, ar ? 'القمر' : 'Moon', { fs: 9.6, fw: 700, fill: C.line });
      s += K.ar(240, 214, 240, 190, { stroke: C.line, sw: 1.2, head: 4 });
      s += K.t(240, 228, ar ? 'مسار القمر' : 'Moon path', { fs: 9, fw: 600, fill: C.soft });
      var kind = (off + RM <= UMB) ? (ar ? 'خسوف كلي' : 'total eclipse') : (off < UMB + RM) ? (ar ? 'خسوف جزئي' : 'partial eclipse') : (off < PEN + RM) ? (ar ? 'شبه ظل' : 'penumbral') : (ar ? 'لا خسوف' : 'no eclipse');
      s += K.t(160, 20, kind, { fs: 12, fw: 800, fill: (off + RM <= UMB) ? C.red : (off < PEN + RM) ? C.warm : C.soft });
      return s;
    },
    tick: function (el, sec) {
      var m = el.querySelector('.p1x-moon');
      if (m) m.setAttribute('transform', 'translate(' + (0.8 * Math.sin(sec * 0.8)).toFixed(2) + ',' + (1.2 * Math.cos(sec * 0.6)).toFixed(2) + ')');
      var rays = el.querySelectorAll('.p1x-ray'), i;
      for (i = 0; i < rays.length; i++) rays[i].setAttribute('opacity', (0.35 + 0.3 * K.pulse(sec + i * 0.3, 3)).toFixed(2));
    },
    snd: function () { X.tone(300, 0.1, 'sine', 0.03, 240); },
    quiz: [
      Q('يحدث خسوف القمر عندما ..........',
        'A lunar eclipse happens when ..........',
        'تقع الأرض بين الشمس والقمر فيدخل القمر في ظل الأرض', 'the Earth comes between the Sun and the Moon, so the Moon enters the Earth shadow',
        'يقع القمر بين الشمس والأرض', 'the Moon comes between the Sun and the Earth',
        'يدور القمر حول نفسه', 'the Moon spins on its axis', 0,
        'في خسوف القمر تكون الأرض في المنتصف، فيعبر القمر منطقة ظل الأرض أو شبه ظلها فيختفي ضوءه تدريجيًا.',
        'In a lunar eclipse the Earth is in the middle, and the Moon crosses the umbra or penumbra so its light fades.'),
      Q('ما الفرق بين ظل الأرض وشبه الظل في هذا النموذج؟',
        'In this model, what is the difference between the umbra and the penumbra?',
        'الظل منطقة لا يصلها ضوء الشمس، وشبه الظل يصلها جزء من الضوء', 'the umbra gets no sunlight while the penumbra gets some of it',
        'الظل منطقة يصلها ضوء الشمس كاملًا', 'the umbra gets full sunlight',
        'لا فرق بينهما', 'there is no difference', 0,
        'الظل هو المنطقة التي يحجب فيها الجسم ضوء الشمس كله، وشبه الظل يصلها جزء من الضوء فقط، ولهذا يبدو الخسوف الجزئي أخف من الكلي.',
        'The umbra is fully shaded while the penumbra receives part of the sunlight, which is why a partial eclipse looks lighter than a total one.')
    ]
  });

})();
