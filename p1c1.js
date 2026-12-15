/* الصف الأول الإعدادي — الوحدة الأولى: المادة / Unit 1: Matter */
(function () {
  var U = { n: 1, t: { ar: 'المادة', en: 'Matter' }, l: [] };
  window.P1UNITS.push(U);
  U.l.push({
        id: 'p1-1-1',
        t: { ar: 'تركيب الذرة', en: 'Structure of the Atom' },
        sim: 'atomBuild',
        sec: [
          {
            h: { ar: 'الذرة وحدة بناء المادة', en: 'The atom is the building unit of matter' },
            p: [
              { ar: 'المادة هي كل ما له كتلة ويشغل حيزًا. وتمثال أبو الهول وأهرامات الجيزة كلاهما مكوّن من صخر الحجر الجيري الذي يتركب أساسًا من مادة كربونات الكالسيوم، وهذه المادة نفسها تتركب من وحدات أصغر.', en: 'Matter is everything that has mass and occupies space. The Sphinx and the pyramids of Giza are both made of limestone rock, which is mainly made of calcium carbonate, and that substance itself is made of smaller units.' },
              { ar: 'وتعددت محاولات اكتشاف بنية الذرة: اعتقد الفلاسفة اليونانيون في العصور القديمة أن المادة تتكون من أجزاء صغيرة غير قابلة للتجزئة أطلقوا عليها اسم ذرات، وفي أوائل القرن التاسع عشر وضع العالم دالتون أول نظرية علمية عن الذرة أوضح فيها عدم قابليتها للانقسام، ويُعد نموذج رذرفورد (1909) أول نموذج للذرة على أساس تجريبي.', en: 'There were many attempts to discover the structure of the atom. Ancient Greek philosophers believed that matter is made of small parts that cannot be divided, and they called them atoms. In the early nineteenth century Dalton put forward the first scientific theory of the atom, explaining that it cannot be divided. Rutherford\'s model (1909) is the first model of the atom based on experiment.' }
            ],
            note: [{ ar: 'الخلاصة', en: 'Conclusion' }, { ar: 'الذرة هي وحدة بناء وتركيب جميع المواد.', en: 'The atom is the building unit of all matter.' }]
          },
          {
            h: { ar: 'الجسيمات دون الذرية', en: 'Subatomic particles' },
            p: [
              { ar: 'توصل العلماء إلى أن هناك حيزًا صغيرًا جدًا في الذرة يحتوي على نوعين من الجسيمات هما البروتونات والنيوترونات، وأطلق على هذا الحيز اسم النواة، وتدور حولها الإلكترونات بسرعات فائقة في مستويات للطاقة. وتُعد البروتونات والنيوترونات والإلكترونات جسيمات دون ذرية.', en: 'Scientists found that a very small region inside the atom contains two kinds of particles: protons and neutrons. This region is called the nucleus, and electrons move around it at very high speeds in energy levels. Protons, neutrons and electrons are called subatomic particles.' }
            ],
            tbl: {
              head: [{ ar: 'الجسيم', en: 'Particle' }, { ar: 'الرمز', en: 'Symbol' }, { ar: 'الشحنة الكهربية', en: 'Electric charge' }, { ar: 'الكتلة', en: 'Mass' }],
              rows: [
                [{ ar: 'البروتون', en: 'Proton' }, 'p', '+1', { ar: '1 وحدة كتلة ذرية', en: '1 atomic mass unit' }],
                [{ ar: 'النيوترون', en: 'Neutron' }, 'n', '0', { ar: '1 وحدة كتلة ذرية', en: '1 atomic mass unit' }],
                [{ ar: 'الإلكترون', en: 'Electron' }, 'e', '-1', { ar: 'صغيرة جدًا تُهمل', en: 'Very small, neglected' }]
              ]
            },
            note: [{ ar: 'لماذا؟', en: 'Why?' }, { ar: 'نواة الذرة موجبة الشحنة لأنها تحتوي على بروتونات موجبة ونيوترونات متعادلة، وتتركز كتلة الذرة في النواة لأن كتلة الإلكترونات صغيرة جدًا مقارنة بكتلة البروتونات والنيوترونات فتُهمل عند حساب كتلة الذرة.', en: 'The nucleus is positively charged because it contains positive protons and neutral neutrons. The mass of the atom is concentrated in the nucleus because the mass of electrons is very small compared with protons and neutrons, so it is neglected when calculating the mass of the atom.' }]
          },
          {
            h: { ar: 'مستويات الطاقة', en: 'Energy levels' },
            p: [
              { ar: 'تدور الإلكترونات، كل حسب طاقته، حول النواة في مستويات رئيسية للطاقة يرمز لرقمها بالرمز n، ويعبر عنها بالأحرف K و L و M و N. وعدد الإلكترونات اللازم لتشبع أي مستوى طاقة يُحسب من العلاقة 2n² حيث n رقم مستوى الطاقة الرئيسي.', en: 'Electrons move around the nucleus, each according to its energy, in main energy levels. The number of the level is written n, and the levels are given the letters K, L, M and N. The number of electrons needed to fill any energy level is calculated from 2n², where n is the number of the main energy level.' }
            ],
            ul: [
              { ar: 'مستوى الطاقة الأول K: يتشبع بـ 2 إلكترون (2 × 1²).', en: 'First energy level K: filled with 2 electrons (2 × 1²).' },
              { ar: 'مستوى الطاقة الثاني L: يتشبع بـ 8 إلكترونات (2 × 2²).', en: 'Second energy level L: filled with 8 electrons (2 × 2²).' },
              { ar: 'مستوى الطاقة الثالث M: يتشبع بـ 18 إلكترونًا (2 × 3²).', en: 'Third energy level M: filled with 18 electrons (2 × 3²).' },
              { ar: 'مستوى الطاقة الرابع N: يتشبع بـ 32 إلكترونًا (2 × 4²).', en: 'Fourth energy level N: filled with 32 electrons (2 × 4²).' },
              { ar: 'يملأ مستوى الطاقة الأول أولًا، ثم تتابع مستويات الطاقة الأعلى، ومستوى الطاقة الخارجي لأي ذرة لا يحتوي على أكثر من 8 إلكترونات.', en: 'The first energy level fills first, then the higher levels in order, and the outermost energy level of any atom never holds more than 8 electrons.' }
            ]
          },
          {
            h: { ar: 'رموز العناصر والعدد الذري والعدد الكتلي', en: 'Element symbols, atomic number and mass number' },
            p: [
              { ar: 'اتفق العلماء على التعبير عن العناصر برموز تسهل التعامل معها خاصة في المعادلات الكيميائية. وقد يكون رمز العنصر حرفًا واحدًا يُكتب capital، أو مكونًا من حرفين الأول يُكتب capital والثاني small، ويُعبر رمز العنصر عن اسمه باللغة اللاتينية.', en: 'Scientists agreed to express elements by symbols that make them easy to use, especially in chemical equations. The symbol may be one capital letter, or two letters where the first is capital and the second is small. The symbol comes from the element\'s Latin name.' },
              { ar: 'ويُسمى عدد البروتونات العدد الذري ويُرمز له بالرمز Z ويُكتب أسفل يسار رمز العنصر، أما مجموع أعداد البروتونات والنيوترونات في نواة الذرة فيمثل عدد النيوكلونات ويُسمى العدد الكتلي ويُرمز له بالرمز A ويُكتب أعلى يسار رمز العنصر. والفرق بين العدد الكتلي والعدد الذري يساوي عدد النيوترونات.', en: 'The number of protons is called the atomic number, written Z at the bottom left of the element symbol. The total number of protons and neutrons in the nucleus is called the mass number, written A at the top left of the symbol. The difference between the mass number and the atomic number equals the number of neutrons.' }
            ],
            ul: [
              { ar: 'في أي ذرة: عدد البروتونات الموجبة يساوي عدد الإلكترونات السالبة، لذلك تكون الذرة متعادلة كهربيًا.', en: 'In any atom, the number of positive protons equals the number of negative electrons, so the atom is electrically neutral.' },
              { ar: 'عدد النيوترونات = العدد الكتلي A − العدد الذري Z.', en: 'Number of neutrons = mass number A − atomic number Z.' },
              { ar: 'تطبيق من الحياة: الأسمدة مركبات كيميائية تستخدم في تحسين الإنتاج الزراعي، ومن أهم أنواعها سماد NPK الذي يحتوي على النيتروجين N اللازم لاخضرار أوراق النبات، والفوسفور P اللازم لتقوية الجذور، والبوتاسيوم K اللازم للنمو الصحي للنبات.', en: 'Everyday application: fertilizers are chemical compounds used to improve crops. One of the most important is NPK fertilizer, which contains nitrogen N for green leaves, phosphorus P for strong roots, and potassium K for healthy growth.' }
            ]
          },
          {
            h: { ar: 'النظائر', en: 'Isotopes' },
            p: [
              { ar: 'لاحظ العلماء أن ذرات العنصر الواحد قد يوجد لها صور مختلفة تتفق في العدد الذري وتختلف في العدد الكتلي، لاختلاف عدد النيوترونات في أنويتها، وتُعرف هذه الصور بنظائر العنصر.', en: 'Scientists noticed that atoms of the same element may have different forms that agree in atomic number and differ in mass number, because the number of neutrons in their nuclei differs. These forms are called the isotopes of the element.' }
            ],
            ul: [
              { ar: 'بروتيوم: 1 بروتون و0 نيوترون، وهو نظير الهيدروجين الوحيد الذي لا توجد نيوترونات في نواته.', en: 'Protium: 1 proton and 0 neutrons, the only hydrogen isotope with no neutrons in its nucleus.' },
              { ar: 'ديوتيريوم: 1 بروتون و1 نيوترون.', en: 'Deuterium: 1 proton and 1 neutron.' },
              { ar: 'تريتيوم: 1 بروتون و2 نيوترون.', en: 'Tritium: 1 proton and 2 neutrons.' }
            ]
          }
        ],
        vocab: [['atom', 'ذرة'], ['proton', 'بروتون'], ['neutron', 'نيوترون'], ['electron', 'إلكترون'], ['nucleus', 'النواة'], ['energy level', 'مستوى طاقة'], ['atomic number', 'العدد الذري'], ['mass number', 'العدد الكتلي'], ['isotope', 'نظير'], ['nucleon', 'نيوكلون']],
        q: [
          { q: { ar: 'المادة هي ..............', en: 'Matter is ..........' }, o: [{ ar: 'كل ما له كتلة ويشغل حيزًا', en: 'everything that has mass and occupies space' }, { ar: 'كل ما يمكن رؤيته بالعين', en: 'everything we can see' }, { ar: 'كل ما له لون ووزن', en: 'everything that has colour and weight' }], r: 0, line: { ar: 'المادة هي كل ما له كتلة ويشغل حيزًا.', en: 'Matter is everything that has mass and occupies space.' } },
          { q: { ar: 'ما أصغر مكونات الذرة دون الذرية من حيث الكتلة؟', en: 'Which subatomic particle has the smallest mass?' }, o: [{ ar: 'الإلكترونات', en: 'Electrons' }, { ar: 'البروتونات', en: 'Protons' }, { ar: 'النيوترونات', en: 'Neutrons' }], r: 0, line: { ar: 'كتلة الإلكترونات صغيرة جدًا وتُهمل عند حساب كتلة الذرة.', en: 'The mass of electrons is very small and is neglected when calculating the mass of the atom.' } },
          { q: { ar: 'لماذا توصف نواة الذرة بأنها موجبة الشحنة؟', en: 'Why is the nucleus of the atom described as positively charged?' }, o: [{ ar: 'لأنها تحتوي على بروتونات موجبة ونيوترونات متعادلة', en: 'Because it contains positive protons and neutral neutrons' }, { ar: 'لأنها تحتوي على إلكترونات سالبة', en: 'Because it contains negative electrons' }, { ar: 'لأنها تحتوي على نيوترونات فقط', en: 'Because it contains neutrons only' }], r: 0, line: { ar: 'البروتونات موجبة والنيوترونات متعادلة، فمجموع شحنة النواة موجب.', en: 'Protons are positive and neutrons are neutral, so the total charge of the nucleus is positive.' } },
          { q: { ar: 'أين تتركز كتلة الذرة؟', en: 'Where is the mass of the atom concentrated?' }, o: [{ ar: 'في النواة', en: 'In the nucleus' }, { ar: 'في الإلكترونات', en: 'In the electrons' }, { ar: 'في مستويات الطاقة', en: 'In the energy levels' }], r: 0, line: { ar: 'كتلة البروتونات والنيوترونات في النواة أكبر بكثير من كتلة الإلكترونات.', en: 'The mass of protons and neutrons in the nucleus is much larger than the mass of electrons.' } },
          { q: { ar: 'كم عدد الإلكترونات التي يتشبع بها مستوى الطاقة الثاني (n = 2)؟', en: 'How many electrons fill the second energy level (n = 2)?' }, o: [{ ar: '8 إلكترونات', en: '8 electrons' }, { ar: '2 إلكترون', en: '2 electrons' }, { ar: '18 إلكترونًا', en: '18 electrons' }], r: 0, line: { ar: 'عدد الإلكترونات اللازم لتشبع المستوى = 2n² = 2 × 4 = 8.', en: 'The number of electrons needed to fill a level = 2n² = 2 × 4 = 8.' } },
          { q: { ar: 'العدد الذري لأي عنصر يساوي عدد ..............', en: 'The atomic number of an element equals the number of ..........' }, o: [{ ar: 'البروتونات', en: 'protons' }, { ar: 'النيوترونات', en: 'neutrons' }, { ar: 'النيوكلونات', en: 'nucleons' }], r: 0, line: { ar: 'العدد الذري Z هو عدد البروتونات في نواة الذرة.', en: 'The atomic number Z is the number of protons in the nucleus.' } },
          { q: { ar: 'ذرة عنصر عددها الكتلي 23 وعددها الذري 11، فما عدد النيوترونات في نواتها؟', en: 'An atom has mass number 23 and atomic number 11. How many neutrons are in its nucleus?' }, o: [{ ar: '12 نيوترونًا', en: '12 neutrons' }, { ar: '11 نيوترونًا', en: '11 neutrons' }, { ar: '23 نيوترونًا', en: '23 neutrons' }], r: 0, line: { ar: 'عدد النيوترونات = A − Z = 23 − 11 = 12.', en: 'Number of neutrons = A − Z = 23 − 11 = 12.' } },
          { q: { ar: 'نظائر العنصر الواحد تتفق في .............. وتختلف في ..............', en: 'Isotopes of the same element agree in .......... and differ in ..........' }, o: [{ ar: 'العدد الذري ـ العدد الكتلي', en: 'the atomic number — the mass number' }, { ar: 'العدد الكتلي ـ العدد الذري', en: 'the mass number — the atomic number' }, { ar: 'عدد الإلكترونات ـ عدد البروتونات', en: 'the number of electrons — the number of protons' }], r: 0, line: { ar: 'تتفق النظائر في العدد الذري وتختلف في العدد الكتلي لاختلاف عدد النيوترونات.', en: 'Isotopes agree in atomic number and differ in mass number because the number of neutrons differs.' } },
          { q: { ar: 'أي العناصر التالية يُكتب رمزه بحرفين من اسمه باللاتينية؟', en: 'Which element has a symbol of two letters taken from its Latin name?' }, o: [{ ar: 'الحديد Fe', en: 'Iron, Fe' }, { ar: 'الكربون C', en: 'Carbon, C' }, { ar: 'النيتروجين N', en: 'Nitrogen, N' }], r: 0, line: { ar: 'رمز الحديد Fe مأخوذ من اسمه اللاتيني Ferrum، ويكتب الحرف الأول capital والثاني small.', en: 'The symbol Fe comes from the Latin name Ferrum: first letter capital, second small.' } }
        ]
  });

  U.l.push({
    id: 'p1-1-2',
    t: { ar: 'الجدول الدوري لتصنيف العناصر', en: 'The Periodic Table of Elements' },
    sim: 'periodicPick',
    sec: [
      {
        h: { ar: 'من جدول مندليف إلى الجدول الحديث', en: 'From Mendeleev\'s table to the modern table' },
        p: [
          { ar: 'تعددت محاولات العلماء لتصنيف العناصر لتسهيل دراستها واستنباط العلاقات بين العناصر وخواصها الفيزيائية والكيميائية. ويُعد الجدول الدوري لمندليف أول جدول دوري حقيقي لتصنيف العناصر، وقد رتب فيه العناصر تصاعديًا حسب كتلتها الذرية دون تدرج منتظم عند الانتقال من يسار الجدول إلى يمينه في الصفوف الأفقية، واكتشف أن خواصها تتكرر بشكل دوري مع بداية كل صف جديد.', en: 'Scientists made many attempts to classify the elements to make them easier to study and to relate them to their physical and chemical properties. Mendeleev\'s periodic table is the first true periodic table. He arranged the elements in increasing order of their atomic masses, without a regular step when moving from left to right in the horizontal rows, and he found that their properties repeat periodically at the start of each new row.' },
          { ar: 'وبعد اكتشاف رذرفورد للبروتونات، اكتشف موزلي أن دورية خواص العناصر ترتبط بأعدادها الذرية وليس بكتلها الذرية، فعدّل جدول مندليف ورتب العناصر تصاعديًا حسب أعدادها الذرية، بحيث يزيد العدد الذري لكل عنصر عن العنصر الذي يسبقه في نفس الدورة بمقدار واحد صحيح، وأضاف مجموعة الغازات الخاملة وعناصر أخرى جديدة اكتُشفت بعد إعداد مندليف لجدوله.', en: 'After Rutherford discovered protons, Moseley found that the periodic repetition of element properties is related to atomic numbers, not atomic masses. He modified Mendeleev\'s table, arranging the elements in increasing order of atomic number so that each element has an atomic number one greater than the element before it in the same period, and he added the noble gases and other new elements discovered after Mendeleev made his table.' }
        ],
        ul: [
          { ar: 'ديمترى مندليف عالم روسي نشر جدوله الدوري للعناصر عام 1869 وقام بتنقيحه بعد ذلك، وتم تكريمه بعد 48 سنة من وفاته بإطلاق اسمه على أحد العناصر المكتشفة وهو مندليفيوم Md.', en: 'Dmitri Mendeleev was a Russian scientist who published his periodic table in 1869 and revised it afterwards. He was honoured 48 years after his death by naming a discovered element after him: mendelevium, Md.' }
        ]
      },
      {
        h: { ar: 'عناصر الجدول الدوري الحديث', en: 'The elements of the modern periodic table' },
        p: [
          { ar: 'الجدول الدوري الحديث مكوّن من 7 دورات أفقية و18 مجموعة رأسية يشغلها 118 عنصرًا، وقد أُعيد ترتيب العناصر فيه تصاعديًا بتدرج منتظم حسب أعدادها الذرية وطريقة ملء مستويات الطاقة الفرعية بالإلكترونات.', en: 'The modern periodic table has 7 horizontal periods and 18 vertical groups holding 118 elements. The elements are arranged in increasing order of atomic number with a regular step, following the way sublevels are filled with electrons.' }
        ],
        ul: [
          { ar: 'الفئة s في يسار الجدول: فلزات الأقلاء في المجموعة 1، وفلزات الأقلاء الأرضية في المجموعة 2.', en: 'The s block on the left: alkali metals in group 1 and alkaline earth metals in group 2.' },
          { ar: 'الفئة p في يمين الجدول: تضم مجموعات عديدة أغلبها لافلزات.', en: 'The p block on the right: several groups, mostly nonmetals.' },
          { ar: 'الفئة d في منتصف الجدول: كلها فلزات وتسمى العناصر الانتقالية.', en: 'The d block in the middle: all metals, called the transition elements.' },
          { ar: 'الفئة f أسفل الجدول: اللانثانيدات والأكتينيدات، وكلها فلزات.', en: 'The f block at the bottom: the lanthanides and actinides, all metals.' },
          { ar: 'المجموعة الأخيرة (18) هي مجموعة الغازات النبيلة، والمجموعة قبل الأخيرة (17) هي مجموعة الهالوجينات.', en: 'The last group (18) is the noble gases, and the group before it (17) is the halogens.' }
        ]
      },
      {
        h: { ar: 'موقع العنصر في الجدول يعكس توزيعه الإلكتروني', en: 'An element position reflects its electron distribution' },
        p: [
          { ar: 'الجدول الدوري يعكس التوزيع الإلكتروني وخواص الذرات، وموقع العنصر فيه يحدده عدد مستويات الطاقة المشغولة بالإلكترونات في ذرته (رقم الدورة) وعدد إلكترونات مستوى الطاقة الأخير فيه (رقم المجموعة).', en: 'The periodic table reflects the electron distribution and the properties of atoms. An element position is determined by the number of energy levels occupied by electrons (the period number) and the number of electrons in the outermost energy level (the group number).' }
        ],
        ul: [
          { ar: 'ينتهي التوزيع الإلكتروني لمعظم الفلزات بعدد 1 أو 2 أو 3 إلكترون، بينما ينتهي التوزيع الإلكتروني لمعظم اللافلزات بعدد 5 أو 6 أو 7 إلكترونات.', en: 'The electron distribution of most metals ends with 1, 2 or 3 electrons, while that of most nonmetals ends with 5, 6 or 7 electrons.' },
          { ar: 'لا يمكن التعرف على أشباه الفلزات من أعداد إلكترونات مستوى الطاقة الخارجي فيها.', en: 'Metalloids cannot be recognised from the number of electrons in their outermost energy level.' },
          { ar: 'تُسمى إلكترونات مستوى الطاقة الأخير إلكترونات التكافؤ، وتُمثل بنقاط حول رمز العنصر على الجوانب الأربعة فرادى أولًا ثم يبدأ الازدواج، فيما يعرف بتمثيل لويس.', en: 'The electrons of the outermost energy level are called valence electrons. They are shown as dots around the element symbol, single dots first and then pairs, in what is called the Lewis representation.' },
          { ar: 'تكافؤ عناصر المجموعات 1 و2 يساوي رقم المجموعة، بينما تكافؤ عناصر المجموعات من 15 إلى 17 يساوي (8 − عدد إلكترونات مستوى الطاقة الأخير).', en: 'The valency of elements in groups 1 and 2 equals the group number, while the valency of elements in groups 15 to 17 equals (8 − the number of electrons in the outermost level).' }
        ],
        note: [{ ar: 'تذكر', en: 'Remember' }, { ar: 'عناصر المجموعة الواحدة متشابهة في الخواص الكيميائية.', en: 'Elements of the same group have similar chemical properties.' }]
      },
      {
        h: { ar: 'تدرج الخواص في الجدول', en: 'How properties change across the table' },
        p: [
          { ar: 'يزداد النشاط الكيميائي في مجموعة الأقلاء والأقلاء الأرضية بزيادة العدد الذري، ويكون النشاط الكيميائي لفلزات الأقلاء الأرضية أقل من نشاط فلزات الأقلاء النشطة جدًا، بينما يقل النشاط الكيميائي في مجموعة الهالوجينات بزيادة العدد الذري.', en: 'In the alkali and alkaline earth groups, chemical activity increases with atomic number. Alkaline earth metals are less active than the very active alkali metals, while in the halogen group chemical activity decreases as atomic number increases.' }
        ],
        ul: [
          { ar: 'أنصاف أقطار ذرات عناصر المجموعة الواحدة تزداد بزيادة العدد الذري.', en: 'The atomic radii of elements in the same group increase with atomic number.' },
          { ar: 'درجات انصهار وغليان فلزات الأقلاء تقل بزيادة العدد الذري، بينما درجات انصهار وغليان الهالوجينات تزداد بزيادة العدد الذري.', en: 'Melting and boiling points of alkali metals decrease with atomic number, while those of the halogens increase with atomic number.' },
          { ar: 'معظم العناصر تتواجد في الحالة الصلبة، والعنصران اللذان يوجدان في الحالة السائلة هما الزئبق (فلز) والبروم (لافلز).', en: 'Most elements are solids. The two elements that are liquids are mercury (a metal) and bromine (a nonmetal).' },
          { ar: 'أشباه الفلزات تقع بين الفلزات واللافلزات في الجدول، ومنها: بورون B، سيليكون Si، جرمانيوم Ge، زرنيخ As، أنتيمون Sb، تيلوريوم Te.', en: 'Metalloids lie between metals and nonmetals in the table: boron B, silicon Si, germanium Ge, arsenic As, antimony Sb and tellurium Te.' }
        ]
      }
    ],
    vocab: [['periodic table', 'الجدول الدوري'], ['period', 'دورة'], ['group', 'مجموعة'], ['alkali metals', 'فلزات الأقلاء'], ['alkaline earth metals', 'فلزات الأقلاء الأرضية'], ['transition elements', 'العناصر الانتقالية'], ['noble gases', 'الغازات النبيلة'], ['halogens', 'الهالوجينات'], ['metalloids', 'أشباه الفلزات'], ['valence electrons', 'إلكترونات التكافؤ'], ['valency', 'التكافؤ']],
    q: [
      { q: { ar: 'رتب مندليف العناصر في جدوله الدوري تصاعديًا حسب ..............', en: 'Mendeleev arranged the elements in his periodic table in increasing order of ..........' }, o: [{ ar: 'الكتل الذرية', en: 'atomic masses' }, { ar: 'الأعداد الذرية', en: 'atomic numbers' }, { ar: 'أعداد النيوترونات', en: 'numbers of neutrons' }], r: 0, line: { ar: 'جدول مندليف رُتب حسب الكتل الذرية، ثم عدّله موزلي ليكون حسب الأعداد الذرية.', en: 'Mendeleev used atomic masses; Moseley modified it to use atomic numbers.' } },
      { q: { ar: 'يتكون الجدول الدوري الحديث من ..............', en: 'The modern periodic table consists of ..........' }, o: [{ ar: '7 دورات و18 مجموعة', en: '7 periods and 18 groups' }, { ar: '18 دورة و7 مجموعات', en: '18 periods and 7 groups' }, { ar: '7 دورات و7 مجموعات', en: '7 periods and 7 groups' }], r: 0, line: { ar: 'الجدول الحديث: 7 دورات أفقية و18 مجموعة رأسية يشغلها 118 عنصرًا.', en: 'The modern table has 7 horizontal periods and 18 vertical groups holding 118 elements.' } },
      { q: { ar: 'تقع العناصر الانتقالية في .............. الجدول الدوري.', en: 'The transition elements lie in the .......... of the periodic table.' }, o: [{ ar: 'منتصف', en: 'middle' }, { ar: 'يمين', en: 'right side' }, { ar: 'أسفل', en: 'bottom' }], r: 0, line: { ar: 'الفئة d في منتصف الجدول وكلها فلزات تسمى العناصر الانتقالية.', en: 'The d block in the middle contains only metals, called transition elements.' } },
      { q: { ar: 'رقم دورة العنصر في الجدول الدوري يساوي ..............', en: 'The period number of an element equals ..........' }, o: [{ ar: 'عدد مستويات الطاقة المشغولة بالإلكترونات', en: 'the number of energy levels occupied by electrons' }, { ar: 'عدد إلكترونات مستوى الطاقة الأخير', en: 'the number of electrons in the outermost level' }, { ar: 'عدد النيوترونات في النواة', en: 'the number of neutrons in the nucleus' }], r: 0, line: { ar: 'رقم الدورة = عدد مستويات الطاقة المشغولة، ورقم المجموعة = عدد إلكترونات المستوى الأخير.', en: 'Period number = number of occupied levels; group number = outermost electrons.' } },
      { q: { ar: 'عنصر توزيعه الإلكتروني 2 , 8 , 7، في أي مجموعة يقع؟', en: 'An element has the electron distribution 2, 8, 7. In which group does it lie?' }, o: [{ ar: 'المجموعة 17', en: 'Group 17' }, { ar: 'المجموعة 7', en: 'Group 7' }, { ar: 'المجموعة 15', en: 'Group 15' }], r: 0, line: { ar: 'عدد إلكترونات المستوى الأخير 7، وعدد مستويات الطاقة المشغولة 3، فيقع في الدورة الثالثة والمجموعة 17 (الهالوجينات).', en: 'Seven outermost electrons and three occupied levels: period 3, group 17 (halogens).' } },
      { q: { ar: 'تكافؤ عنصر في المجموعة 16 وعدد إلكترونات مستواه الأخير 6 يساوي ..............', en: 'The valency of an element in group 16 with 6 outermost electrons equals ..........' }, o: [{ ar: '2', en: '2' }, { ar: '6', en: '6' }, { ar: '8', en: '8' }], r: 0, line: { ar: 'تكافؤ عناصر المجموعات من 15 إلى 17 = 8 − عدد إلكترونات المستوى الأخير = 8 − 6 = 2.', en: 'For groups 15 to 17, valency = 8 − outermost electrons = 8 − 6 = 2.' } },
      { q: { ar: 'أي العناصر التالية يوجد في الحالة السائلة عند درجة حرارة الغرفة؟', en: 'Which element is liquid at room temperature?' }, o: [{ ar: 'البروم', en: 'Bromine' }, { ar: 'الكلور', en: 'Chlorine' }, { ar: 'الصوديوم', en: 'Sodium' }], r: 0, line: { ar: 'العنصران السائلان في الجدول هما الزئبق (فلز) والبروم (لافلز).', en: 'The two liquid elements are mercury (a metal) and bromine (a nonmetal).' } },
      { q: { ar: 'درجات انصهار وغليان فلزات الأقلاء .............. بزيادة العدد الذري.', en: 'The melting and boiling points of alkali metals .......... as atomic number increases.' }, o: [{ ar: 'تقل', en: 'decrease' }, { ar: 'تزداد', en: 'increase' }, { ar: 'لا تتغير', en: 'do not change' }], r: 0, line: { ar: 'درجات انصهار وغليان فلزات الأقلاء تقل بزيادة العدد الذري، أما الهالوجينات فتزداد.', en: 'Alkali metal melting and boiling points decrease with atomic number; halogens increase.' } },
      { q: { ar: 'إلكترونات التكافؤ هي ..............', en: 'Valence electrons are ..........' }, o: [{ ar: 'إلكترونات مستوى الطاقة الأخير', en: 'the electrons of the outermost energy level' }, { ar: 'إلكترونات مستوى الطاقة الأول', en: 'the electrons of the first energy level' }, { ar: 'النيوترونات الموجودة في النواة', en: 'the neutrons inside the nucleus' }], r: 0, line: { ar: 'تُسمى إلكترونات مستوى الطاقة الأخير إلكترونات التكافؤ وتُمثل بنقاط في تمثيل لويس.', en: 'Outermost electrons are valence electrons, shown as dots in the Lewis representation.' } }
    ]
  });

  window.P1SIM.periodicPick = function (st, isAr) {
    var els = {
      Li: { z: 3, d: [2, 1], g: 1, v: 1, t: ['فلز قلوي', 'alkali metal'] },
      C: { z: 6, d: [2, 4], g: 14, v: 4, t: ['لافلز', 'nonmetal'] },
      O: { z: 8, d: [2, 6], g: 16, v: 2, t: ['لافلز', 'nonmetal'] },
      Na: { z: 11, d: [2, 8, 1], g: 1, v: 1, t: ['فلز قلوي', 'alkali metal'] },
      Cl: { z: 17, d: [2, 8, 7], g: 17, v: 1, t: ['هالوجين (لافلز)', 'halogen (nonmetal)'] },
      Ar: { z: 18, d: [2, 8, 8], g: 18, v: 0, t: ['غاز نبيل', 'noble gas'] }
    };
    var key = st.el || 'Na', e = els[key] || els.Na;
    var order = ['Li', 'C', 'O', 'Na', 'Cl', 'Ar'];
    var shells = '<div class="stage" dir="ltr"><svg viewBox="0 0 300 200" role="img"><rect width="300" height="200" fill="#eef7fb" rx="14"/>';
    shells += '<circle cx="150" cy="100" r="18" fill="#e8554e" opacity=".85"/><text x="150" y="105" font-size="12" fill="#fff" text-anchor="middle">' + e.z + 'p</text>';
    e.d.forEach(function (c, i) {
      var r = 36 + i * 30;
      shells += '<circle cx="150" cy="100" r="' + r + '" fill="none" stroke="#9bb7c6" stroke-width="1.5" stroke-dasharray="4 5"/>';
      for (var j = 0; j < c; j++) {
        var a = j * 2 * Math.PI / c + i * .5;
        shells += '<circle cx="' + (150 + Math.cos(a) * r).toFixed(1) + '" cy="' + (100 + Math.sin(a) * r).toFixed(1) + '" r="4.5" fill="#2f8fe0"/>';
      }
    });
    shells += '</svg></div>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: اختر عنصرًا واقرأ موقعه وتكافؤه' : 'Try it: pick an element and read its position and valency') + '</p>' +
      '<div class="crow" role="group">' + order.map(function (k) {
        return '<button type="button" class="opt' + (k === key ? ' on' : '') + '" data-p1sim="periodicPick" data-p1pick="el" data-v="' + k + '">' + k + '</button>';
      }).join('') + '</div>' + shells +
      '<div class="result" role="status"><p class="win">' + key + ' (' + (isAr ? 'العدد الذري ' : 'Z = ') + e.z + ') • ' + (isAr ? 'التوزيع الإلكتروني: ' : 'Electrons: ') + e.d.join(' , ') +
      ' • ' + (isAr ? 'الدورة ' : 'Period ') + e.d.length + ' • ' + (isAr ? 'المجموعة ' : 'Group ') + e.g +
      ' • ' + (isAr ? 'التكافؤ ' : 'Valency ') + e.v + ' • ' + e.t[isAr ? 0 : 1] + '</p><p>' +
      (isAr ? 'رقم الدورة = عدد مستويات الطاقة المشغولة، ورقم المجموعة = عدد إلكترونات المستوى الأخير.' : 'Period = number of occupied levels; group = electrons in the outermost level.') + '</p></div></div>';
  };

  U.l.push({
    id: 'p1-1-3',
    t: { ar: 'المادة وخصائصها', en: 'Matter and Its Properties' },
    sim: 'matterSort',
    sec: [
      {
        h: { ar: 'تصنيف المواد: مخاليط ومواد نقية', en: 'Classifying matter: mixtures and pure substances' },
        p: [
          { ar: 'يمكن تصنيف المواد بسؤالين: هل يمكن فصل مكوناتها بطرق فيزيائية؟ وهل يمكن تمييز مكوناتها بالعين المجردة؟ فإذا أمكن فصل مكوناتها بطرق فيزيائية فهي مخلوط، وإن لم يكن فهي مادة نقية، والمواد النقية إما مركبات تُفصل بطرق كيميائية أو عناصر لا يمكن تحليلها إلى ما هو أبسط منها.', en: 'Matter can be classified with two questions: can its components be separated by physical methods, and can they be told apart with the naked eye? If the components can be separated physically, it is a mixture; if not, it is a pure substance, and pure substances are either compounds, separated by chemical methods, or elements that cannot be broken down into anything simpler.' }
        ],
        ul: [
          { ar: 'المخاليط مواد مكونة من مادتين أو أكثر غير متحدة كيميائيًا، ويمكن فصل مكوناتها بطرق فيزيائية مثل الترشيح والفصل المغناطيسي والتبخير والتكثيف.', en: 'Mixtures are made of two or more substances that are not chemically combined, and their components can be separated by physical methods such as filtration, magnetic separation, evaporation and condensation.' },
          { ar: 'محلول ملح الطعام في الماء مخلوط متجانس، ويمكن فصل مكوناته بالتبخير والتكثيف.', en: 'Salt solution in water is a homogeneous mixture whose components can be separated by evaporation and condensation.' },
          { ar: 'مخلوط الرمل في الماء مخلوط غير متجانس، ويمكن فصل مكوناته بالترشيح.', en: 'Sand in water is a heterogeneous mixture whose components can be separated by filtration.' },
          { ar: 'المركبات مواد تتكون نتيجة الاتحاد الكيميائي بين عنصرين أو أكثر بنسب كتلية ثابتة، ويمكن فصل مكوناتها بطرق كيميائية، فمركب أكسيد الزئبق يمكن فصل مكوناته بالتسخين إلى عنصري الأكسجين والزئبق.', en: 'Compounds form by chemical combination of two or more elements in fixed mass ratios, and their components can be separated by chemical methods. Mercury oxide, for example, is separated by heating into the elements oxygen and mercury.' },
          { ar: 'العناصر مثل الزئبق والأكسجين هي أبسط صورة نقية للمادة، ولا يمكن تحليلها إلى ما هو أبسط منها سواء بالطرق الفيزيائية أو الكيميائية.', en: 'Elements such as mercury and oxygen are the simplest pure form of matter and cannot be broken down into anything simpler, physically or chemically.' }
        ],
        note: [{ ar: 'مثال من الكتاب', en: 'From the book' }, { ar: 'يُستخدم جهاز إيوديومتر هوفمان في الحصول على غازي الهيدروجين والأكسجين بالتحليل الكهربي للماء المحمض بحمض الكبريتيك، وهذا يوضح أن الماء مركب يمكن فصله كيميائيًا.', en: 'Hofmann\'s voltameter is used to obtain hydrogen and oxygen by the electrolysis of water acidified with sulphuric acid, which shows that water is a compound that can be separated chemically.' }]
      },
      {
        h: { ar: 'جزيئات العناصر وجزيئات المركبات', en: 'Molecules of elements and of compounds' },
        p: [
          { ar: 'تتكون جزيئات بعض العناصر من ذرة واحدة (أحادية الذرة)، وبعضها من ذرتين (ثنائية الذرة) مثل جزيء الأكسجين O₂، وبعضها من ثلاث ذرات مثل جزيء الأوزون O₃. أما جزيئات المركبات فتتكون من ذرات عناصر مختلفة، وقد يصل عدد الذرات في الجزيء الواحد من بعض المركبات العضوية إلى عدة آلاف كما في بوليمرات البلاستيك وهيموجلوبين الدم وفيتامين د.', en: 'The molecules of some elements are made of one atom (monatomic), some of two atoms (diatomic) such as the oxygen molecule O₂, and some of three atoms such as ozone O₃. Molecules of compounds are made of atoms of different elements, and in some organic compounds the number of atoms in one molecule may reach several thousand, as in plastic polymers, blood haemoglobin and vitamin D.' }
        ],
        ul: [
          { ar: 'يُعبَّر عن المركب الكيميائي بصيغة مختصرة تُعرف بالصيغة الجزيئية، وهي صيغة رمزية تعبر عن نوع وعدد ذرات العناصر المكونة للجزيء.', en: 'A compound is expressed by a short formula called the molecular formula, which shows the kind and number of atoms of the elements making up the molecule.' },
          { ar: 'تعرف المركبات العضوية باسم مركبات الكربون، حيث يوجد فيها عنصر الكربون مرتبطًا بذرات هيدروجين، وقد يرتبط بذرات أخرى كالأكسجين والنيتروجين.', en: 'Organic compounds are known as carbon compounds: carbon is bonded to hydrogen atoms, and may also bond to other atoms such as oxygen and nitrogen.' },
          { ar: 'مثال: الأزرق المصري صبغ كيميائي استخدمه قدماء المصريين في تلوين البرديات والتماثيل، ومازال يُستخدم في تلوين واجهات المنازل بقرى النوبة.', en: 'Example: Egyptian blue is a chemical pigment used by the ancient Egyptians to colour papyri and statues, and it is still used on house fronts in the villages of Nubia.' }
        ]
      },
      {
        h: { ar: 'الخواص الفيزيائية والخواص الكيميائية', en: 'Physical and chemical properties' },
        p: [
          { ar: 'الخواص الفيزيائية للمواد يمكن ملاحظتها وقياس بعضها، بينما الخواص الكيميائية لا تظهر إلا عند حدوث تفاعل كيميائي يؤدي إلى تغير شكل وتركيب المادة.', en: 'Physical properties of matter can be observed and some can be measured, while chemical properties appear only when a chemical reaction changes the form and composition of the matter.' }
        ],
        ul: [
          { ar: 'أمثلة على خواص فيزيائية: اختلاف لزوجة الماء عن لزوجة العسل، واختلاف كثافة الفلين عن كثافة الحديد.', en: 'Physical properties: water and honey differ in viscosity; cork and iron differ in density.' },
          { ar: 'أمثلة على خواص كيميائية: اختلاف لون شريط دوار الشمس في الليمون عن لونه في معجون الأسنان، واختلاف تأثير الحرارة على قالب الزبد ولوح الأيروجل، واختلاف لون الراسب الناتج من إضافة كاشف واحد إلى محلولين مختلفين.', en: 'Chemical properties: litmus paper changes colour differently in lemon and in toothpaste; heat affects butter and an aerogel tile differently; adding one reagent to two different solutions gives different precipitate colours.' },
          { ar: 'نستنتج الاستخدام المناسب للمادة من خواصها: النيتروجين غاز لافلزي لا يتأثر نسبيًا بتغير درجة الحرارة ولا يتفاعل مع المطاط فيُستخدم في ملء إطارات السيارات بدلًا من الهواء، وسبيكة الألومنيوم والتيتانيوم أخف من الألومنيوم وتحتفظ بمتانتها في درجات الحرارة المرتفعة فتُستخدم في صناعة هياكل الطائرات الحربية، وسبيكة الأستانليس ستيل لا تصدأ في الظروف العادية فتُستخدم في صناعة أواني الطهي.', en: 'A material\'s use follows from its properties: nitrogen is a nonmetal gas little affected by temperature change and does not react with rubber, so it fills car tyres instead of air; aluminium-titanium alloy is lighter than aluminium and keeps its strength at high temperatures, so it is used for warplane frames; stainless steel does not rust under ordinary conditions, so it is used for cooking pots.' },
          { ar: 'الأيروجل مادة شفافة منخفضة الكثافة يدخل الهواء في تركيبها بنسبة 99.8%، وتُعد أخف المواد الصلبة المعروفة حتى الآن مع شدة المتانة وقدرة عزل كبيرة جدًا، لذا تُستخدم في صنع جواكت علماء الأبحاث بالقارة القطبية الجنوبية بديلًا لفراء الدب القطبي.', en: 'Aerogel is a transparent material of very low density containing 99.8% air. It is the lightest known solid, very strong and a very good insulator, so it is used in the jackets of research scientists in Antarctica instead of polar bear fur.' }
        ]
      }
    ],
    vocab: [['mixture', 'مخلوط'], ['homogeneous', 'متجانس'], ['heterogeneous', 'غير متجانس'], ['pure substance', 'مادة نقية'], ['element', 'عنصر'], ['compound', 'مركب'], ['molecule', 'جزيء'], ['molecular formula', 'الصيغة الجزيئية'], ['organic compound', 'مركب عضوي'], ['physical property', 'خاصية فيزيائية'], ['chemical property', 'خاصية كيميائية']],
    q: [
      { q: { ar: 'المخلوط مادة مكونة من مادتين أو أكثر ..............', en: 'A mixture is made of two or more substances that are ..........' }, o: [{ ar: 'غير متحدة كيميائيًا ويمكن فصلها بطرق فيزيائية', en: 'not chemically combined and separable by physical methods' }, { ar: 'متحدة كيميائيًا بنسب كتلية ثابتة', en: 'chemically combined in fixed mass ratios' }, { ar: 'لا يمكن فصلها بأي طريقة', en: 'impossible to separate by any method' }], r: 0, line: { ar: 'المخاليط لا تتحدة كيميائيًا، وتُفصل بالترشيح والفصل المغناطيسي والتبخير والتكثيف.', en: 'Mixtures are not chemically combined and are separated by filtration, magnetic separation, evaporation and condensation.' } },
      { q: { ar: 'مخلوط الرمل في الماء .............. ويمكن فصل مكوناته بـ ..............', en: 'Sand in water is a .......... mixture, separated by ..........' }, o: [{ ar: 'غير متجانس ـ الترشيح', en: 'heterogeneous — filtration' }, { ar: 'متجانس ـ التبخير', en: 'homogeneous — evaporation' }, { ar: 'متجانس ـ الترشيح', en: 'homogeneous — filtration' }], r: 0, line: { ar: 'الرمل في الماء مخلوط غير متجانس تُفصل مكوناته بالترشيح، أما محلول الملح فمتجانس يُفصل بالتبخير والتكثيف.', en: 'Sand in water is heterogeneous and separated by filtration; salt solution is homogeneous and separated by evaporation and condensation.' } },
      { q: { ar: 'العنصر هو ..............', en: 'An element is ..........' }, o: [{ ar: 'أبسط صورة نقية للمادة لا يمكن تحليلها إلى ما هو أبسط منها', en: 'the simplest pure form of matter, which cannot be broken down further' }, { ar: 'اتحاد كيميائي بين عنصرين أو أكثر', en: 'a chemical combination of two or more elements' }, { ar: 'مادتان غير متحدتين كيميائيًا', en: 'two substances not chemically combined' }], r: 0, line: { ar: 'العناصر مثل الزئبق والأكسجين لا يمكن تحليلها بالطرق الفيزيائية أو الكيميائية.', en: 'Elements such as mercury and oxygen cannot be broken down physically or chemically.' } },
      { q: { ar: 'يمكن فصل مكونات مركب أكسيد الزئبق بـ ..............', en: 'The components of mercury oxide can be separated by ..........' }, o: [{ ar: 'التسخين إلى أكسجين وزئبق', en: 'heating into oxygen and mercury' }, { ar: 'الترشيح', en: 'filtration' }, { ar: 'الفصل المغناطيسي', en: 'magnetic separation' }], r: 0, line: { ar: 'المركبات تُفصل بطرق كيميائية، وأكسيد الزئبق يُفصل بالتسخين إلى عنصري الأكسجين والزئبق.', en: 'Compounds are separated chemically; mercury oxide is separated by heating into oxygen and mercury.' } },
      { q: { ar: 'جزيء الأوزون يتكون من ..............', en: 'An ozone molecule is made of ..........' }, o: [{ ar: 'ثلاث ذرات من نفس العنصر', en: 'three atoms of the same element' }, { ar: 'ذرتين من عنصرين مختلفين', en: 'two atoms of different elements' }, { ar: 'ذرة واحدة', en: 'one atom' }], r: 0, line: { ar: 'جزيء الأكسجين O₂ ثنائي الذرة، وجزيء الأوزون O₃ ثلاثي الذرات، وكلاهما من العنصر نفسه.', en: 'Oxygen O₂ is diatomic and ozone O₃ has three atoms; both are the same element.' } },
      { q: { ar: 'الصيغة الجزيئية تعبر عن ..............', en: 'The molecular formula shows ..........' }, o: [{ ar: 'نوع وعدد ذرات العناصر المكونة للجزيء', en: 'the kind and number of atoms of the elements in the molecule' }, { ar: 'كتلة الجزيء بالجرام', en: 'the mass of the molecule in grams' }, { ar: 'عدد جزيئات المادة', en: 'the number of molecules in the substance' }], r: 0, line: { ar: 'الصيغة الجزيئية صيغة رمزية تعبر عن نوع وعدد ذرات العناصر المكونة للجزيء.', en: 'The molecular formula shows the kind and number of atoms making up the molecule.' } },
      { q: { ar: 'أي مما يلي خاصية كيميائية؟', en: 'Which of these is a chemical property?' }, o: [{ ar: 'تكوّن فقاعات غازية عند إضافة الخل إلى كربونات الكالسيوم', en: 'bubbles of gas form when vinegar is added to calcium carbonate' }, { ar: 'اللون الأبيض للمادة', en: 'the white colour of the substance' }, { ar: 'عدم ذوبانها في الماء', en: 'it does not dissolve in water' }], r: 0, line: { ar: 'الخواص الكيميائية لا تظهر إلا عند تفاعل كيميائي يغير شكل المادة وتركيبها.', en: 'Chemical properties appear only in a chemical reaction that changes the form and composition of matter.' } },
      { q: { ar: 'يُستخدم النيتروجين في ملء إطارات السيارات بدلًا من الهواء لأنه ..............', en: 'Nitrogen fills car tyres instead of air because it ..........' }, o: [{ ar: 'لافلزي لا يتأثر نسبيًا بتغير درجة الحرارة ولا يتفاعل مع المطاط', en: 'is a nonmetal little affected by temperature and does not react with rubber' }, { ar: 'أخف من الهواء وغير قابل للاشتعال', en: 'is lighter than air and not flammable' }, { ar: 'يوصل الكهرباء', en: 'conducts electricity' }], r: 0, line: { ar: 'خواص النيتروجين هي التي تحدد استخدامه في الإطارات.', en: 'Nitrogen\'s properties are what make it suitable for tyres.' } },
      { q: { ar: 'المركبات العضوية هي مركبات تحتوي على عنصر .............. مرتبطًا بالهيدروجين.', en: 'Organic compounds contain the element .......... bonded to hydrogen.' }, o: [{ ar: 'الكربون', en: 'carbon' }, { ar: 'النيتروجين', en: 'nitrogen' }, { ar: 'الأكسجين', en: 'oxygen' }], r: 0, line: { ar: 'المركبات العضوية تُعرف باسم مركبات الكربون.', en: 'Organic compounds are known as carbon compounds.' } }
    ]
  });

  window.P1SIM.matterSort = function (st, isAr) {
    var items = [
      { k: 'salt', n: ['ملح الطعام في الماء', 'salt in water'], c: 'mix', why: ['مخلوط متجانس، يُفصل بالتبخير والتكثيف.', 'Homogeneous mixture, separated by evaporation and condensation.'] },
      { k: 'sand', n: ['رمل في الماء', 'sand in water'], c: 'mix', why: ['مخلوط غير متجانس، يُفصل بالترشيح.', 'Heterogeneous mixture, separated by filtration.'] },
      { k: 'mercury', n: ['الزئبق', 'mercury'], c: 'el', why: ['عنصر: أبسط صورة نقية، لا يمكن تحليله إلى ما هو أبسط.', 'Element: the simplest pure form, cannot be broken down further.'] },
      { k: 'oxide', n: ['أكسيد الزئبق', 'mercury oxide'], c: 'comp', why: ['مركب: يُفصل بالتسخين إلى أكسجين وزئبق.', 'Compound: separated by heating into oxygen and mercury.'] },
      { k: 'water', n: ['الماء', 'water'], c: 'comp', why: ['مركب: يُحلل كهربيًا إلى هيدروجين وأكسجين.', 'Compound: electrolysed into hydrogen and oxygen.'] },
      { k: 'ozone', n: ['الأوزون O₃', 'ozone O₃'], c: 'el', why: ['عنصر: ثلاث ذرات من العنصر نفسه.', 'Element: three atoms of the same element.'] }
    ];
    var key = st.it || 'salt', it = items[0];
    items.forEach(function (x) { if (x.k === key) it = x; });
    var names = { mix: ['مخلوط', 'mixture'], el: ['عنصر', 'element'], comp: ['مركب', 'compound'] };
    var svg = '<div class="stage" dir="ltr"><svg viewBox="0 0 300 120" role="img"><rect width="300" height="120" fill="#eef7fb" rx="14"/>' +
      '<rect x="20" y="24" width="76" height="70" rx="10" fill="#fff" stroke="#19b5a5" stroke-width="2"/><text x="58" y="66" font-size="14" text-anchor="middle" fill="#19b5a5">' + (isAr ? 'مخلوط' : 'mixture') + '</text>' +
      '<rect x="112" y="24" width="76" height="70" rx="10" fill="#fff" stroke="#f08a24" stroke-width="2"/><text x="150" y="66" font-size="14" text-anchor="middle" fill="#f08a24">' + (isAr ? 'عنصر' : 'element') + '</text>' +
      '<rect x="204" y="24" width="76" height="70" rx="10" fill="#fff" stroke="#7c5cff" stroke-width="2"/><text x="242" y="66" font-size="14" text-anchor="middle" fill="#7c5cff">' + (isAr ? 'مركب' : 'compound') + '</text>' +
      '<circle cx="' + (it.c === 'mix' ? 58 : it.c === 'el' ? 150 : 242) + '" cy="100" r="8" fill="#e8554e"/></svg></div>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: صنّف المادة' : 'Try it: classify the substance') + '</p>' +
      '<div class="crow" role="group">' + items.map(function (x) {
        return '<button type="button" class="opt' + (x.k === key ? ' on' : '') + '" data-p1sim="matterSort" data-p1pick="it" data-v="' + x.k + '">' + x.n[isAr ? 0 : 1] + '</button>';
      }).join('') + '</div>' + svg +
      '<div class="result" role="status"><p class="win">' + it.n[isAr ? 0 : 1] + ': ' + names[it.c][isAr ? 0 : 1] + '</p><p>' + it.why[isAr ? 0 : 1] + '</p></div></div>';
  };

  U.l.push({
    id: 'p1-1-4',
    t: { ar: 'الروابط الكيميائية', en: 'Chemical Bonds' },
    sim: 'bondType',
    sec: [
      {
        h: { ar: 'لماذا تختلف خواص المواد؟', en: 'Why do substances differ in their properties?' },
        p: [
          { ar: 'تختلف جزيئات المواد من حولنا في نوع وعدد الذرات وطريقة ارتباطها ببعضها، ويؤدي اختلاف ترابط الذرات ببعضها إلى اختلاف الخواص الفيزيائية والكيميائية لجزيئات المواد الناتجة عنه. فمركبا كلوريد الصوديوم NaCl وكلوريد الهيدروجين HCl يحتويان على الكلور، لكن كلوريد الصوديوم صلب لا يتفاعل مع محلول الصودا الكاوية، بينما كلوريد الهيدروجين غاز يتفاعل معه، لأن طريقة الترابط مختلفة.', en: 'The molecules of substances differ in the kind and number of their atoms and in the way those atoms are bonded. Different bonding gives different physical and chemical properties. Sodium chloride NaCl and hydrogen chloride HCl both contain chlorine, yet sodium chloride is a solid that does not react with caustic soda solution while hydrogen chloride is a gas that does react, because the bonding is different.' },
          { ar: 'ومن أنواع الترابط الكيميائي: الترابط الأيوني والترابط التساهمي.', en: 'The types of chemical bond include the ionic bond and the covalent bond.' }
        ]
      },
      {
        h: { ar: 'الترابط الأيوني', en: 'The ionic bond' },
        p: [
          { ar: 'تتحول الذرات إلى أيونات موجبة أو أيونات سالبة بفقد أو اكتساب إلكترونات للوصول إلى التوزيع الإلكتروني المستقر لأقرب غاز نبيل في العدد الذري بالجدول الدوري.', en: 'Atoms turn into positive or negative ions by losing or gaining electrons to reach the stable electron distribution of the nearest noble gas in atomic number.' }
        ],
        ul: [
          { ar: 'عند تفاعل معظم الفلزات مع اللافلزات تميل ذرة العنصر الفلزي إلى فقد إلكترونات تكافؤها مكونة أيونًا موجبًا (كاتيون) يحمل عددًا من الشحنات الموجبة مساويًا لعدد الإلكترونات المفقودة.', en: 'When most metals react with nonmetals, the metal atom tends to lose its valence electrons and forms a positive ion (cation) whose positive charge equals the number of electrons lost.' },
          { ar: 'تكتسب ذرة العنصر اللافلزي إلكترونًا أو أكثر حسب تكافؤها مكونة أيونًا سالبًا (أنيون) يحمل عددًا من الشحنات السالبة مساويًا لعدد الإلكترونات المكتسبة.', en: 'The nonmetal atom gains one or more electrons according to its valency and forms a negative ion (anion) whose negative charge equals the number of electrons gained.' },
          { ar: 'يكون التوزيع الإلكتروني لكل من الكاتيون والأنيون مشابهًا للتوزيع الإلكتروني لأقرب غاز نبيل إليهما.', en: 'Both the cation and the anion end up with an electron distribution like that of their nearest noble gas.' },
          { ar: 'مثال: ذرة الصوديوم (11 إلكترونًا: 2, 8, 1) تفقد إلكترونًا واحدًا فتكون أيون صوديوم Na⁺ بـ 10 إلكترونات مثل النيون، وذرة الكلور (17 إلكترونًا: 2, 8, 7) تكتسب إلكترونًا فتكون أيون كلوريد Cl⁻ بـ 18 إلكترونًا مثل الأرجون.', en: 'Example: a sodium atom (11 electrons: 2, 8, 1) loses one electron to become Na+ with 10 electrons like neon, and a chlorine atom (17 electrons: 2, 8, 7) gains one electron to become Cl- with 18 electrons like argon.' },
          { ar: 'يُطلق على التجاذب الكهربي بين الكاتيون والأنيون اسم الترابط الأيوني، ويوصف المركب المتكون منهما بالمركب الأيوني، ويكون متعادل الشحنة لتساوي أعداد الشحنات الموجبة والسالبة فيه.', en: 'The electric attraction between the cation and the anion is called the ionic bond. The resulting compound is an ionic compound, and it is electrically neutral because the numbers of positive and negative charges are equal.' }
        ]
      },
      {
        h: { ar: 'الترابط التساهمي', en: 'The covalent bond' },
        p: [
          { ar: 'ذرة الهيدروجين تحتاج إلى إلكترون واحد ليكون لها نفس التوزيع الإلكتروني للهيليوم، وذرة الكلور تحتاج إلى إلكترون واحد أيضًا ليكون لها نفس التوزيع الإلكتروني للأرجون، فتشارك كل ذرة منهما بإلكترون التكافؤ المفرد لتكوين رابطة تساهمية أحادية، ويدور زوج الإلكترونات المكون للرابطة حول الذرتين في جزيء المركب التساهمي.', en: 'A hydrogen atom needs one electron to reach the electron distribution of helium, and a chlorine atom also needs one electron to reach that of argon, so each atom shares its single valence electron to form a single covalent bond, and the shared electron pair moves around both atoms in the covalent molecule.' },
          { ar: 'ينشأ الترابط التساهمي بين ذرتين لعنصر لافلزي واحد، أو بين ذرتين لعنصرين لافلزيين مختلفين، وقد تكون الرابطة التساهمية أحادية أو ثنائية أو ثلاثية، وتُعبِّر الشرطة بين الذرتين عن الرابطة التساهمية.', en: 'A covalent bond arises between two atoms of the same nonmetal element, or between two atoms of different nonmetal elements. The covalent bond may be single, double or triple, and the dash between the two atoms stands for the covalent bond.' }
        ],
        ul: [
          { ar: 'جزيء الهيدروجين H2: رابطة تساهمية أحادية، وجزيء الأكسجين O2: رابطة ثنائية، وجزيء النيتروجين N2: رابطة ثلاثية.', en: 'Hydrogen H2 has a single covalent bond, oxygen O2 a double bond, and nitrogen N2 a triple bond.' },
          { ar: 'في جزيء الماء H2O تشارك ذرة الأكسجين بإلكترونين مع ذرتي هيدروجين، فتتكون رابطان تساهميتان أحاديتان.', en: 'In a water molecule H2O the oxygen atom shares two electrons with two hydrogen atoms, forming two single covalent bonds.' }
        ]
      },
      {
        h: { ar: 'خواص المركبات الأيونية والتساهمية', en: 'Properties of ionic and covalent compounds' },
        p: [
          { ar: 'معظم المركبات الأيونية تذوب في الماء، ومحاليلها المائية ومصهوراتها توصل التيار الكهربي، وتكون درجات انصهارها وغليانها مرتفعة. أما المركبات التساهمية فمعظمها لا يذوب في الماء وعادةً لا توصل التيار الكهربي، ودرجات انصهارها وغليانها منخفضة.', en: 'Most ionic compounds dissolve in water, their solutions and melts conduct electricity, and their melting and boiling points are high. Most covalent compounds do not dissolve in water, usually do not conduct electricity, and have low melting and boiling points.' }
        ]
      },
      {
        h: { ar: 'خواص ذرة الكربون', en: 'Properties of the carbon atom' },
        p: [
          { ar: 'يحتوي مستوى الطاقة الأخير في ذرة الكربون على 4 إلكترونات مفردة، وتتميز ذرات الكربون عن باقي ذرات العناصر بقدرتها على الارتباط مع بعضها في المركبات العضوية على هيئة سلاسل متصلة أو سلاسل متفرعة أو في شكل حلقي.', en: 'The outermost level of a carbon atom has 4 single electrons. Carbon atoms are distinguished by their ability to bond with one another in organic compounds as straight chains, branched chains or rings.' },
          { ar: 'ويُعتبر جزيء الميثان CH4 أبسط جزيء لمركب عضوي، وفيه ترتبط ذرة كربون بأربع ذرات هيدروجين بروابط تساهمية أحادية.', en: 'The methane molecule CH4 is the simplest organic molecule: one carbon atom bonded to four hydrogen atoms by single covalent bonds.' }
        ]
      }
    ],
    vocab: [['ionic bond', 'الترابط الأيوني'], ['covalent bond', 'الترابط التساهمي'], ['cation', 'أيون موجب (كاتيون)'], ['anion', 'أيون سالب (أنيون)'], ['valence electrons', 'إلكترونات التكافؤ'], ['single bond', 'رابطة أحادية'], ['double bond', 'رابطة ثنائية'], ['triple bond', 'رابطة ثلاثية'], ['ionic compound', 'مركب أيوني'], ['covalent compound', 'مركب تساهمي']],
    q: [
      { q: { ar: 'ينشأ الترابط الأيوني نتيجة ..............', en: 'An ionic bond arises from ..........' }, o: [{ ar: 'التجاذب الكهربي بين الكاتيون والأنيون', en: 'the electric attraction between a cation and an anion' }, { ar: 'تشارك ذرتين بإلكترونين', en: 'two atoms sharing electrons' }, { ar: 'ارتباط ذرتي هيدروجين', en: 'two hydrogen atoms joining' }], r: 0, line: { ar: 'الترابط الأيوني هو التجاذب الكهربي بين أيون موجب وأيون سالب.', en: 'The ionic bond is the electric attraction between a positive ion and a negative ion.' } },
      { q: { ar: 'ذرة الصوديوم (2, 8, 1) عند تكوين أيون الصوديوم ..............', en: 'A sodium atom (2, 8, 1) forming a sodium ion ..........' }, o: [{ ar: 'تفقد إلكترونًا واحدًا فتكون أيونًا موجبًا', en: 'loses one electron and becomes a positive ion' }, { ar: 'تكتسب إلكترونًا واحدًا فتكون أيونًا سالبًا', en: 'gains one electron and becomes a negative ion' }, { ar: 'تفقد سبعة إلكترونات', en: 'loses seven electrons' }], r: 0, line: { ar: 'الفلز يفقد إلكترونات تكافؤه فيكون كاتيون، والصوديوم يفقد الإلكترون الوحيد في مستواه الأخير.', en: 'A metal loses its valence electrons and becomes a cation; sodium loses the single electron in its outer level.' } },
      { q: { ar: 'أيون الكلوريد Cl- يحتوي على .............. إلكترونًا.', en: 'The chloride ion Cl- contains .......... electrons.' }, o: [{ ar: '18', en: '18' }, { ar: '17', en: '17' }, { ar: '16', en: '16' }], r: 0, line: { ar: 'ذرة الكلور 17 إلكترونًا، وتكتسب إلكترونًا واحدًا فيصبح أيون الكلوريد 18 إلكترونًا مثل الأرجون.', en: 'A chlorine atom has 17 electrons; gaining one gives 18, like argon.' } },
      { q: { ar: 'الرابطة في جزيء الهيدروجين H2 رابطة ..............', en: 'The bond in a hydrogen molecule H2 is ..........' }, o: [{ ar: 'تساهمية أحادية', en: 'a single covalent bond' }, { ar: 'أيونية', en: 'ionic' }, { ar: 'تساهمية ثلاثية', en: 'a triple covalent bond' }], r: 0, line: { ar: 'تشارك كل ذرة هيدروجين بإلكترونها المفرد فتتكون رابطة تساهمية أحادية.', en: 'Each hydrogen atom shares its single electron, making one single covalent bond.' } },
      { q: { ar: 'أي المركبات التالية أيوني؟', en: 'Which of these compounds is ionic?' }, o: [{ ar: 'كلوريد الصوديوم NaCl', en: 'sodium chloride NaCl' }, { ar: 'الميثان CH4', en: 'methane CH4' }, { ar: 'كلوريد الهيدروجين HCl', en: 'hydrogen chloride HCl' }], r: 0, line: { ar: 'كلوريد الصوديوم مركب أيوني ناتج من فلز ولافلز، أما HCl وCH4 فمركبان تساهميان.', en: 'Sodium chloride is ionic, formed from a metal and a nonmetal; HCl and CH4 are covalent.' } },
      { q: { ar: 'المركبات الأيونية ..............', en: 'Ionic compounds ..........' }, o: [{ ar: 'درجات انصهارها وغليانها مرتفعة وتوصل محاليلها التيار', en: 'have high melting and boiling points and their solutions conduct electricity' }, { ar: 'درجات انصهارها منخفضة ولا توصل التيار', en: 'have low melting points and do not conduct electricity' }, { ar: 'لا تذوب في الماء أبدًا', en: 'never dissolve in water' }], r: 0, line: { ar: 'معظم المركبات الأيونية تذوب في الماء، ومحاليلها ومصهوراتها توصل التيار، ودرجات انصهارها وغليانها مرتفعة.', en: 'Most ionic compounds dissolve in water, their solutions and melts conduct, and their melting and boiling points are high.' } },
      { q: { ar: 'يحتوي مستوى الطاقة الأخير في ذرة الكربون على .............. إلكترونات مفردة.', en: 'The outermost level of a carbon atom has .......... single electrons.' }, o: [{ ar: '4', en: '4' }, { ar: '2', en: '2' }, { ar: '6', en: '6' }], r: 0, line: { ar: 'ذرة الكربون 2, 4، ولذلك تكون أربع روابط تساهمية كما في الميثان.', en: 'Carbon is 2, 4, so it forms four covalent bonds, as in methane.' } },
      { q: { ar: 'أبسط جزيء لمركب عضوي هو ..............', en: 'The simplest organic molecule is ..........' }, o: [{ ar: 'الميثان CH4', en: 'methane CH4' }, { ar: 'الماء H2O', en: 'water H2O' }, { ar: 'الأكسجين O2', en: 'oxygen O2' }], r: 0, line: { ar: 'الميثان أبسط مركب عضوي: ذرة كربون ترتبط بأربع ذرات هيدروجين بروابط تساهمية أحادية.', en: 'Methane is the simplest organic compound: carbon bonded to four hydrogens by single covalent bonds.' } }
    ]
  });

  window.P1SIM.bondType = function (st, isAr) {
    var pairs = {
      nacl: { a: 'Na', b: 'Cl', t: 'ionic', txt: ['الفلز يفقد إلكترونًا واللافلز يكتسبه، فيتكون أيونان متجاذبان كهربيًا.', 'The metal loses an electron and the nonmetal gains it, giving two ions held by electric attraction.'] },
      hcl: { a: 'H', b: 'Cl', t: 'cov', txt: ['كل ذرة تشارك بإلكترونها المفرد، فيدور الزوج المشترك حول الذرتين.', 'Each atom shares its single electron, and the shared pair moves around both atoms.'] },
      o2: { a: 'O', b: 'O', t: 'cov', txt: ['ذرتا لافلز من العنصر نفسه تشاركان بإلكترونين لكل ذرة، فتكون الرابطة ثنائية.', 'Two atoms of the same nonmetal each share two electrons, giving a double bond.'] },
      n2: { a: 'N', b: 'N', t: 'cov', txt: ['ذرتا نيتروجين تشاركان بثلاثة إلكترونات لكل ذرة، فتكون الرابطة ثلاثية.', 'Two nitrogen atoms each share three electrons, giving a triple bond.'] },
      h2: { a: 'H', b: 'H', t: 'cov', txt: ['ذرتا هيدروجين تشاركان بإلكترون واحد لكل ذرة، فتكون رابطة أحادية.', 'Two hydrogen atoms share one electron each, giving a single bond.'] },
      mgo: { a: 'Mg', b: 'O', t: 'ionic', txt: ['الماغنسيوم فلز يفقد إلكترونين والأكسجين لافلز يكتسبهما.', 'Magnesium is a metal that loses two electrons and oxygen is a nonmetal that gains them.'] }
    };
    var key = st.pr || 'nacl', pr = pairs[key] || pairs.nacl;
    var label = { ionic: ['ترابط أيوني', 'ionic bond'], cov: ['ترابط تساهمي', 'covalent bond'] };
    var svg = '<div class="stage" dir="ltr"><svg viewBox="0 0 300 130" role="img"><rect width="300" height="130" fill="#eef7fb" rx="14"/>' +
      '<circle cx="90" cy="65" r="26" fill="#f08a24" opacity=".85"/><text x="90" y="71" font-size="16" fill="#fff" text-anchor="middle">' + pr.a + '</text>' +
      '<circle cx="210" cy="65" r="26" fill="#2f8fe0" opacity=".85"/><text x="210" y="71" font-size="16" fill="#fff" text-anchor="middle">' + pr.b + '</text>' +
      (pr.t === 'ionic' ? '<path d="M120 65 h60" stroke="#e8554e" stroke-width="3" stroke-dasharray="6 5"/><text x="150" y="55" font-size="12" text-anchor="middle" fill="#e8554e">+ -</text>'
        : '<circle cx="150" cy="65" r="9" fill="#19b5a5"/><circle cx="150" cy="65" r="3" fill="#fff"/>') + '</svg></div>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: ما نوع الترابط بين الذرتين؟' : 'Try it: what bond joins the two atoms?') + '</p>' +
      '<div class="crow" role="group">' + Object.keys(pairs).map(function (k) {
        var q = pairs[k];
        return '<button type="button" class="opt' + (k === key ? ' on' : '') + '" data-p1sim="bondType" data-p1pick="pr" data-v="' + k + '">' + q.a + ' + ' + q.b + '</button>';
      }).join('') + '</div>' + svg +
      '<div class="result" role="status"><p class="win">' + pr.a + ' + ' + pr.b + ': ' + label[pr.t][isAr ? 0 : 1] + '</p><p>' + pr.txt[isAr ? 0 : 1] + '</p></div></div>';
  };

  /* ---------- تجربة تفاعلية: بناء ذرة ---------- */
  window.P1SIM.atomBuild = function (st, isAr) {
    var p = st.p == null ? 1 : st.p, n = st.n == null ? 0 : st.n;
    var e = p;
    var shells = [2, 8, 18, 32], left = e, counts = [];
    for (var i = 0; i < shells.length; i++) { var c = Math.min(shells[i], left); counts.push(c); left -= c; }
    var names = { 1: ['هيدروجين', 'Hydrogen'], 2: ['هيليوم', 'Helium'], 3: ['ليثيوم', 'Lithium'], 4: ['بريليوم', 'Beryllium'], 5: ['بورون', 'Boron'], 6: ['كربون', 'Carbon'], 7: ['نيتروجين', 'Nitrogen'], 8: ['أكسجين', 'Oxygen'], 9: ['فلور', 'Fluorine'], 10: ['نيون', 'Neon'], 11: ['صوديوم', 'Sodium'], 12: ['ماغنسيوم', 'Magnesium'], 13: ['ألومنيوم', 'Aluminium'], 14: ['سيليكون', 'Silicon'], 15: ['فوسفور', 'Phosphorus'], 16: ['كبريت', 'Sulphur'], 17: ['كلور', 'Chlorine'], 18: ['أرجون', 'Argon'], 19: ['بوتاسيوم', 'Potassium'], 20: ['كالسيوم', 'Calcium'] };
    var nm = names[p] ? names[p][isAr ? 0 : 1] : '';
    var svg = '<svg viewBox="0 0 340 300" role="img"><rect width="340" height="300" fill="#eef7fb" rx="14"/>';
    svg += '<circle cx="170" cy="150" r="26" fill="#e8554e" opacity=".85"/>';
    for (var k = 0; k < Math.min(p, 8); k++) { var a = k * Math.PI / 4; svg += '<circle cx="' + (170 + Math.cos(a) * 13).toFixed(1) + '" cy="' + (150 + Math.sin(a) * 13).toFixed(1) + '" r="6" fill="#fff"/>'; }
    for (var m = 0; m < Math.min(n, 8); m++) { var b = m * Math.PI / 4 + .4; svg += '<circle cx="' + (170 + Math.cos(b) * 13).toFixed(1) + '" cy="' + (150 + Math.sin(b) * 13).toFixed(1) + '" r="6" fill="#19b5a5"/>'; }
    var radii = [48, 82, 116, 148];
    counts.forEach(function (c, idx) {
      if (!c) return;
      svg += '<circle cx="170" cy="150" r="' + radii[idx] + '" fill="none" stroke="#9bb7c6" stroke-width="1.5" stroke-dasharray="4 5"/>';
      for (var j = 0; j < c; j++) {
        var ang = (j * 2 * Math.PI / c) + idx * .6;
        svg += '<circle cx="' + (170 + Math.cos(ang) * radii[idx]).toFixed(1) + '" cy="' + (150 + Math.sin(ang) * radii[idx]).toFixed(1) + '" r="5.5" fill="#2f8fe0"/>';
      }
    });
    svg += '</svg>';
    var btnRow = function (key, val, label) { return '<button type="button" class="opt" data-p1sim="atomBuild" data-p1pick="' + key + '" data-v="' + val + '">' + label + '</button>'; };
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: ابنِ ذرة وتعرّف على عددها الذري والكتلي' : 'Try it: build an atom and read its atomic and mass numbers') + '</p>' +
      '<div class="crow" role="group">' + btnRow('p', Math.max(1, p - 1), isAr ? 'بروتون أقل' : 'Fewer protons') + btnRow('p', Math.min(20, p + 1), isAr ? 'بروتون أكثر' : 'More protons') + '</div>' +
      '<div class="crow" role="group">' + btnRow('n', Math.max(0, n - 1), isAr ? 'نيوترون أقل' : 'Fewer neutrons') + btnRow('n', Math.min(30, n + 1), isAr ? 'نيوترون أكثر' : 'More neutrons') + '</div>' +
      '<div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + (isAr ? 'عدد البروتونات (العدد الذري Z) = ' : 'Protons (atomic number Z) = ') + p + ' • ' + (isAr ? 'عدد النيوترونات = ' : 'Neutrons = ') + n + ' • ' + (isAr ? 'العدد الكتلي A = ' : 'Mass number A = ') + (p + n) + (nm ? ' • ' + nm : '') + '</p><p>' + (isAr ? 'عدد الإلكترونات = عدد البروتونات، لذلك الذرة متعادلة كهربيًا. توزيع الإلكترونات: ' : 'Electrons equal protons, so the atom is neutral. Electron distribution: ') + counts.filter(function (c) { return c; }).join(' , ') + '</p></div></div>';
  };

  /* ---------- أسئلة إضافية: سؤال على كل نقطة في دروس الوحدة الأولى ---------- */
  (function () {
    var U = window.P1UNITS[0];
    function add(id, list) {
      for (var i = 0; i < U.l.length; i++) if (U.l[i].id === id) U.l[i].q = U.l[i].q.concat(list);
    }
    add('p1-1-1', [
      { q: { ar: 'الذرة تتكون من جسيمات أصغر منها تُسمى ..............', en: 'The atom is made of smaller particles called ..........' }, o: [{ ar: 'الجسيمات دون الذرية', en: 'subatomic particles' }, { ar: 'الجزيئات', en: 'molecules' }, { ar: 'العناصر', en: 'elements' }], r: 0, line: { ar: 'البروتونات والنيوترونات والإلكترونات جسيمات دون ذرية.', en: 'Protons, neutrons and electrons are subatomic particles.' } },
      { q: { ar: 'لماذا تكون الذرة متعادلة كهربيًا؟', en: 'Why is the atom electrically neutral?' }, o: [{ ar: 'لأن عدد البروتونات الموجبة يساوي عدد الإلكترونات السالبة', en: 'Because the number of positive protons equals the number of negative electrons' }, { ar: 'لأن عدد النيوترونات يساوي عدد البروتونات', en: 'Because the number of neutrons equals the number of protons' }, { ar: 'لأن النواة متعادلة', en: 'Because the nucleus is neutral' }], r: 0, line: { ar: 'عدد البروتونات الموجبة يساوي عدد الإلكترونات السالبة في أي ذرة.', en: 'In any atom the positive protons equal the negative electrons.' } },
      { q: { ar: 'ذرة عنصر عددها الذري 17 وعدد النيوترونات فيها 18، فما عددها الكتلي؟', en: 'An atom has atomic number 17 and 18 neutrons. What is its mass number?' }, o: [{ ar: '35', en: '35' }, { ar: '17', en: '17' }, { ar: '18', en: '18' }], r: 0, line: { ar: 'العدد الكتلي = عدد البروتونات + عدد النيوترونات = 17 + 18 = 35.', en: 'Mass number = protons + neutrons = 17 + 18 = 35.' } },
      { q: { ar: 'ذرة عددها الكتلي 40 وعدد النيوترونات فيها 20، فما عدد الإلكترونات فيها؟', en: 'An atom has mass number 40 and 20 neutrons. How many electrons does it have?' }, o: [{ ar: '20 إلكترونًا', en: '20 electrons' }, { ar: '40 إلكترونًا', en: '40 electrons' }, { ar: '60 إلكترونًا', en: '60 electrons' }], r: 0, line: { ar: 'العدد الذري = 40 − 20 = 20، وعدد الإلكترونات يساوي عدد البروتونات.', en: 'Atomic number = 40 − 20 = 20, and electrons equal protons.' } },
      { q: { ar: 'أي مستويات الطاقة يتشبع بـ 18 إلكترونًا؟', en: 'Which energy level is filled with 18 electrons?' }, o: [{ ar: 'الثالث (2 × 3²)', en: 'the third (2 × 3²)' }, { ar: 'الثاني (2 × 2²)', en: 'the second (2 × 2²)' }, { ar: 'الأول (2 × 1²)', en: 'the first (2 × 1²)' }], r: 0, line: { ar: 'عدد الإلكترونات اللازم لتشبع المستوى = 2n²، وللمستوى الثالث 2 × 9 = 18.', en: 'A level holds 2n² electrons; the third holds 2 × 9 = 18.' } },
      { q: { ar: 'ذرة تحتوي على 11 إلكترونًا، كيف تتوزع إلكتروناتها على مستويات الطاقة؟', en: 'An atom has 11 electrons. How are they distributed over the energy levels?' }, o: [{ ar: '2 , 8 , 1', en: '2, 8, 1' }, { ar: '2 , 9', en: '2, 9' }, { ar: '8 , 3', en: '8, 3' }], r: 0, line: { ar: 'يملأ المستوى الأول بـ2 ثم الثاني بـ8 ثم يبدأ الثالث بالباقي، ومستوى الطاقة الخارجي لا يزيد عن 8.', en: 'The first level takes 2, the second 8, and the rest go to the third; the outer level never holds more than 8.' } },
      { q: { ar: 'يُشتق رمز العنصر من اسمه باللغة ..............', en: 'An element symbol comes from its name in ..........' }, o: [{ ar: 'اللاتينية', en: 'Latin' }, { ar: 'الإنجليزية', en: 'English' }, { ar: 'العربية', en: 'Arabic' }], r: 0, line: { ar: 'يُعبر رمز العنصر عن اسمه باللغة اللاتينية، حتى لو اختلف اسمه في الإنجليزية.', en: 'The symbol expresses the Latin name, even when the English name differs.' } },
      { q: { ar: 'ما الفرق بين العدد الذري والعدد الكتلي؟', en: 'What is the difference between the atomic number and the mass number?' }, o: [{ ar: 'العدد الذري عدد البروتونات، والعدد الكتلي مجموع البروتونات والنيوترونات', en: 'The atomic number is the number of protons; the mass number is protons plus neutrons' }, { ar: 'العدد الذري عدد النيوترونات، والعدد الكتلي عدد الإلكترونات', en: 'The atomic number is neutrons; the mass number is electrons' }, { ar: 'لا فرق بينهما', en: 'There is no difference' }], r: 0, line: { ar: 'العدد الذري Z عدد البروتونات، والعدد الكتلي A مجموع البروتونات والنيوترونات (النيوكلونات).', en: 'Z is the proton count; A is protons plus neutrons (nucleons).' } },
      { q: { ar: 'أي نظائر الهيدروجين لا توجد نيوترونات في نواته؟', en: 'Which hydrogen isotope has no neutrons in its nucleus?' }, o: [{ ar: 'البروتيوم', en: 'Protium' }, { ar: 'الديوتيريوم', en: 'Deuterium' }, { ar: 'التريتيوم', en: 'Tritium' }], r: 0, line: { ar: 'البروتيوم: بروتون واحد وصفر نيوترون، والديوتيريوم نيوترون واحد، والتريتيوم نيوترونان.', en: 'Protium has one proton and no neutrons; deuterium one neutron; tritium two.' } },
      { q: { ar: 'لماذا تُهمل كتلة الإلكترونات عند حساب كتلة الذرة؟', en: 'Why is the mass of electrons neglected when calculating the mass of the atom?' }, o: [{ ar: 'لأنها صغيرة جدًا مقارنة بكتلة البروتونات والنيوترونات', en: 'Because it is very small compared with protons and neutrons' }, { ar: 'لأن الإلكترونات لا كتلة لها', en: 'Because electrons have no mass' }, { ar: 'لأنها توجد خارج الذرة', en: 'Because they lie outside the atom' }], r: 0, line: { ar: 'كتلة الإلكترونات صغيرة جدًا بالنسبة لكتلة البروتونات أو النيوترونات فتُهمل.', en: 'Electron mass is tiny compared with protons or neutrons, so it is neglected.' } },
      { q: { ar: 'في سماد NPK، أي عنصر لازم لاخضرار أوراق النبات؟', en: 'In NPK fertilizer, which element is needed for green leaves?' }, o: [{ ar: 'النيتروجين N', en: 'nitrogen N' }, { ar: 'الفوسفور P', en: 'phosphorus P' }, { ar: 'البوتاسيوم K', en: 'potassium K' }], r: 0, line: { ar: 'النيتروجين لاخضرار الأوراق، والفوسفور لتقوية الجذور، والبوتاسيوم للنمو الصحي.', en: 'Nitrogen for green leaves, phosphorus for strong roots, potassium for healthy growth.' } },
      { q: { ar: 'ذرة عنصر بها 16 بروتونًا و16 نيوترونًا، فما عدد النيوكلونات في نواتها؟', en: 'An atom has 16 protons and 16 neutrons. How many nucleons are in its nucleus?' }, o: [{ ar: '32 نيوكلونًا', en: '32 nucleons' }, { ar: '16 نيوكلونًا', en: '16 nucleons' }, { ar: '8 نيوكلونات', en: '8 nucleons' }], r: 0, line: { ar: 'النيوكلونات هي مجموع البروتونات والنيوترونات = 16 + 16 = 32.', en: 'Nucleons are protons plus neutrons = 16 + 16 = 32.' } }
    ]);
    add('p1-1-1', [
      { q: { ar: 'ما الذي يُعد وحدة بناء وتركيب جميع المواد؟', en: 'What is the building unit of all matter?' }, o: [{ ar: 'الذرة', en: 'the atom' }, { ar: 'الخلية', en: 'the cell' }, { ar: 'الجزيء الكبير', en: 'a large molecule' }], r: 0, line: { ar: 'الذرة هي وحدة بناء وتركيب جميع المواد.', en: 'The atom is the building unit of all matter.' } },
      { q: { ar: 'جزيء كربونات الكالسيوم يتكون من ..............', en: 'A calcium carbonate molecule is made of ..........' }, o: [{ ar: 'ذرات', en: 'atoms' }, { ar: 'خلايا', en: 'cells' }, { ar: 'أنسجة', en: 'tissues' }], r: 0, line: { ar: 'كل جزيء من كربونات الكالسيوم يتكون من ذرات، والذرة وحدة بناء المادة.', en: 'Each calcium carbonate molecule is made of atoms, and the atom is the building unit of matter.' } }
    ]);
    add('p1-1-2', [
      { q: { ar: 'الجدول الدوري يعكس .............. وخواص الذرات.', en: 'The periodic table reflects .......... and the properties of atoms.' }, o: [{ ar: 'التوزيع الإلكتروني', en: 'the electron distribution' }, { ar: 'عدد النيوترونات', en: 'the number of neutrons' }, { ar: 'كتلة الذرة فقط', en: 'only the atomic mass' }], r: 0, line: { ar: 'الجدول الدوري يعكس التوزيع الإلكتروني وخواص الذرات.', en: 'The periodic table reflects the electron distribution and the properties of atoms.' } },
      { q: { ar: 'لماذا تتشابه عناصر المجموعة الواحدة في الخواص الكيميائية؟', en: 'Why do elements of the same group have similar chemical properties?' }, o: [{ ar: 'لتساوي عدد إلكترونات مستوى الطاقة الأخير في ذراتها', en: 'because they have the same number of electrons in the outermost level' }, { ar: 'لتساوي عدد النيوترونات في أنويتها', en: 'because they have the same number of neutrons' }, { ar: 'لتساوي كتلتها الذرية', en: 'because their atomic masses are equal' }], r: 0, line: { ar: 'عناصر المجموعة الواحدة متشابهة في الخواص الكيميائية، والتكافؤ يعتمد على إلكترونات المستوى الأخير.', en: 'Elements of a group share chemical properties, and valency depends on the outermost electrons.' } },
      { q: { ar: 'عنصر توزيعه الإلكتروني 2 , 8 , 2: في أي دورة وأي مجموعة يقع، وما تكافؤه؟', en: 'An element has the distribution 2, 8, 2. Which period and group, and what is its valency?' }, o: [{ ar: 'الدورة 3 والمجموعة 2 وتكافؤه 2', en: 'period 3, group 2, valency 2' }, { ar: 'الدورة 2 والمجموعة 3 وتكافؤه 3', en: 'period 2, group 3, valency 3' }, { ar: 'الدورة 3 والمجموعة 12 وتكافؤه 12', en: 'period 3, group 12, valency 12' }], r: 0, line: { ar: 'رقم الدورة = عدد المستويات المشغولة (3)، ورقم المجموعة = إلكترونات المستوى الأخير (2) وهي تساوي التكافؤ في المجموعتين 1 و2.', en: 'Period = occupied levels (3); group = outermost electrons (2), which equals the valency in groups 1 and 2.' } },
      { q: { ar: 'الفئة f أسفل الجدول الدوري تضم ..............', en: 'The f block at the bottom of the table contains ..........' }, o: [{ ar: 'اللانثانيدات والأكتينيدات', en: 'the lanthanides and actinides' }, { ar: 'الغازات النبيلة', en: 'the noble gases' }, { ar: 'الهالوجينات', en: 'the halogens' }], r: 0, line: { ar: 'الفئة f أسفل الجدول: اللانثانيدات والأكتينيدات، وكلها فلزات.', en: 'The f block holds the lanthanides and actinides, all metals.' } },
      { q: { ar: 'أين تقع أشباه الفلزات في الجدول الدوري؟', en: 'Where do metalloids lie in the periodic table?' }, o: [{ ar: 'بين الفلزات واللافلزات', en: 'between metals and nonmetals' }, { ar: 'في أسفل الجدول فقط', en: 'only at the bottom' }, { ar: 'في المجموعة الأولى', en: 'in group 1' }], r: 0, line: { ar: 'أشباه الفلزات تقع بين الفلزات واللافلزات، ومنها السيليكون والجرمانيوم.', en: 'Metalloids lie between metals and nonmetals, such as silicon and germanium.' } },
      { q: { ar: 'لماذا لا يمكن التعرف على أشباه الفلزات من عدد إلكترونات مستوى الطاقة الخارجي؟', en: 'Why can metalloids not be identified from their outermost electron count?' }, o: [{ ar: 'لأن أعداد إلكترونات مستواها الأخير لا تميزها عن غيرها', en: 'because their outermost electron counts do not distinguish them' }, { ar: 'لأنها لا تحتوي إلكترونات تكافؤ', en: 'because they have no valence electrons' }, { ar: 'لأنها غازات', en: 'because they are gases' }], r: 0, line: { ar: 'ينتهي توزيع الفلزات بـ1 أو 2 أو 3 واللافلزات بـ5 أو 6 أو 7، أما أشباه الفلزات فلا يمكن التعرف عليها من عدد إلكترونات المستوى الخارجي.', en: 'Metals end with 1-3 and nonmetals with 5-7 outermost electrons; metalloids cannot be identified that way.' } },
      { q: { ar: 'أي مجموعة تُعرف باسم الهالوجينات؟', en: 'Which group is known as the halogens?' }, o: [{ ar: 'المجموعة 17 (قبل الأخيرة)', en: 'group 17 (the one before last)' }, { ar: 'المجموعة 18 (الأخيرة)', en: 'group 18 (the last)' }, { ar: 'المجموعة 1', en: 'group 1' }], r: 0, line: { ar: 'المجموعة الأخيرة (18) الغازات النبيلة، وقبل الأخيرة (17) الهالوجينات.', en: 'Group 18 is the noble gases and group 17 the halogens.' } },
      { q: { ar: 'في مجموعة الهالوجينات، النشاط الكيميائي .............. بزيادة العدد الذري.', en: 'In the halogen group, chemical activity .......... as atomic number increases.' }, o: [{ ar: 'يقل', en: 'decreases' }, { ar: 'يزداد', en: 'increases' }, { ar: 'لا يتغير', en: 'does not change' }], r: 0, line: { ar: 'النشاط يقل في الهالوجينات بزيادة العدد الذري، ويزداد في الأقلاء والأقلاء الأرضية.', en: 'Halogen activity decreases with atomic number, while alkali and alkaline earth activity increases.' } },
      { q: { ar: 'أي مما يلي يمثل فلزات الأقلاء الأرضية؟', en: 'Which represents the alkaline earth metals?' }, o: [{ ar: 'المجموعة 2', en: 'group 2' }, { ar: 'المجموعة 1', en: 'group 1' }, { ar: 'المجموعة 17', en: 'group 17' }], r: 0, line: { ar: 'فلزات الأقلاء في المجموعة 1، وفلزات الأقلاء الأرضية في المجموعة 2.', en: 'Alkali metals are group 1 and alkaline earth metals group 2.' } },
      { q: { ar: 'ينتهي التوزيع الإلكتروني لمعظم اللافلزات بعدد .............. إلكترون.', en: 'The electron distribution of most nonmetals ends with .......... electrons.' }, o: [{ ar: '5 أو 6 أو 7', en: '5, 6 or 7' }, { ar: '1 أو 2 أو 3', en: '1, 2 or 3' }, { ar: '8 فقط', en: '8 only' }], r: 0, line: { ar: 'معظم الفلزات تنتهي بـ1 أو 2 أو 3، ومعظم اللافلزات بـ5 أو 6 أو 7.', en: 'Most metals end with 1-3 and most nonmetals with 5-7.' } },
      { q: { ar: 'عنصر يقع في الدورة 2 والمجموعة 1، ما توزيعه الإلكتروني المتوقع؟', en: 'An element lies in period 2, group 1. What is its expected electron distribution?' }, o: [{ ar: '2 , 1', en: '2, 1' }, { ar: '2 , 8 , 1', en: '2, 8, 1' }, { ar: '1', en: '1' }], r: 0, line: { ar: 'الدورة 2 تعني مستويين مشغولين، والمجموعة 1 تعني إلكترونًا واحدًا في المستوى الأخير.', en: 'Period 2 means two occupied levels; group 1 means one outermost electron.' } }
    ]);
    add('p1-1-3', [
      { q: { ar: 'كيف نفصل مكونات محلول ملح الطعام في الماء؟', en: 'How do we separate the components of salt solution?' }, o: [{ ar: 'بالتبخير والتكثيف', en: 'by evaporation and condensation' }, { ar: 'بالترشيح', en: 'by filtration' }, { ar: 'بالفصل المغناطيسي', en: 'by magnetic separation' }], r: 0, line: { ar: 'محلول الملح مخلوط متجانس يُفصل بالتبخير والتكثيف، والرمل في الماء بالترشيح.', en: 'Salt solution is a homogeneous mixture separated by evaporation and condensation; sand in water by filtration.' } },
      { q: { ar: 'هل يمكن فصل مكونات المركب بالترشيح؟ ولماذا؟', en: 'Can a compound be separated by filtration? Why?' }, o: [{ ar: 'لا، لأن مكوناته متحدة كيميائيًا وتُفصل بطرق كيميائية', en: 'No, its components are chemically combined and need chemical methods' }, { ar: 'نعم، لأنها مخلوط', en: 'Yes, because it is a mixture' }, { ar: 'نعم، لأنها عناصر', en: 'Yes, because they are elements' }], r: 0, line: { ar: 'المركبات مواد متحدة كيميائيًا بنسب كتلية ثابتة، وتُفصل بطرق كيميائية.', en: 'Compounds are chemically combined in fixed mass ratios and are separated chemically.' } },
      { q: { ar: 'لماذا يُعد الماء مركبًا وليس مخلوطًا؟', en: 'Why is water a compound, not a mixture?' }, o: [{ ar: 'لأن عنصري الهيدروجين والأكسجين متحدان كيميائيًا بنسب ثابتة، ويمكن فصلهما بالتحليل الكهربي', en: 'because hydrogen and oxygen are chemically combined in fixed ratios and can be separated by electrolysis' }, { ar: 'لأنه سائل شفاف', en: 'because it is a clear liquid' }, { ar: 'لأنه يذوب فيه الملح', en: 'because salt dissolves in it' }], r: 0, line: { ar: 'الماء مركب يُحلل كهربيًا إلى هيدروجين وأكسجين، وهذا يوضح أنه اتحاد كيميائي.', en: 'Water is electrolysed into hydrogen and oxygen, showing a chemical combination.' } },
      { q: { ar: 'جزيء الماء H₂O يتكون من ..............', en: 'A water molecule H₂O is made of ..........' }, o: [{ ar: '3 ذرات من عنصرين', en: '3 atoms of two elements' }, { ar: 'ذرتين من عنصر واحد', en: '2 atoms of one element' }, { ar: '3 ذرات من عنصر واحد', en: '3 atoms of one element' }], r: 0, line: { ar: 'الصيغة H₂O تعني ذرتي هيدروجين وذرة أكسجين، أي 3 ذرات من عنصرين.', en: 'H₂O means two hydrogen atoms and one oxygen atom: 3 atoms of two elements.' } },
      { q: { ar: 'الصيغة الجزيئية CO₂ تعني ..............', en: 'The formula CO₂ means ..........' }, o: [{ ar: 'ذرة كربون وذرتي أكسجين', en: 'one carbon atom and two oxygen atoms' }, { ar: 'ذرتي كربون وذرة أكسجين', en: 'two carbon atoms and one oxygen atom' }, { ar: 'ذرة كربون وذرة أكسجين', en: 'one carbon atom and one oxygen atom' }], r: 0, line: { ar: 'الصيغة تعبر عن نوع وعدد ذرات العناصر في الجزيء.', en: 'The formula shows the kind and number of atoms in the molecule.' } },
      { q: { ar: 'اختلاف لزوجة الماء عن لزوجة العسل خاصية ..............', en: 'Water and honey differing in viscosity is a .......... property.' }, o: [{ ar: 'فيزيائية', en: 'physical' }, { ar: 'كيميائية', en: 'chemical' }, { ar: 'ليست خاصية', en: 'not a property' }], r: 0, line: { ar: 'اللزوجة والكثافة خواص فيزيائية تُلاحظ وتُقاس.', en: 'Viscosity and density are physical properties that can be observed and measured.' } },
      { q: { ar: 'أي مما يلي خاصية كيميائية للحديد؟', en: 'Which is a chemical property of iron?' }, o: [{ ar: 'الصدأ عند تعرضه للهواء والرطوبة', en: 'rusting when exposed to air and moisture' }, { ar: 'لونه الفضي', en: 'its silver colour' }, { ar: 'كثافته العالية', en: 'its high density' }], r: 0, line: { ar: 'الخواص الكيميائية لا تظهر إلا عند تفاعل يغير شكل المادة وتركيبها، مثل الصدأ.', en: 'Chemical properties appear only in a reaction that changes the matter, such as rusting.' } },
      { q: { ar: 'لماذا تُستخدم سبيكة الألومنيوم والتيتانيوم في هياكل الطائرات؟', en: 'Why is aluminium-titanium alloy used in aircraft frames?' }, o: [{ ar: 'لأنها أخف من الألومنيوم وتحتفظ بمتانتها في درجات الحرارة المرتفعة', en: 'because it is lighter than aluminium and keeps its strength at high temperatures' }, { ar: 'لأنها تغلي عند درجة حرارة منخفضة', en: 'because it boils at a low temperature' }, { ar: 'لأنها لا توصل الكهرباء', en: 'because it does not conduct electricity' }], r: 0, line: { ar: 'خواص السبيكة (خفة ومتانة عند الحرارة) هي التي تحدد استخدامها.', en: 'The alloy\'s lightness and high-temperature strength determine its use.' } },
      { q: { ar: 'الأيروجل مادة .............. ويدخل الهواء في تركيبها بنسبة ..............', en: 'Aerogel is a .......... material containing .......... air.' }, o: [{ ar: 'شفافة منخفضة الكثافة ـ 99.8%', en: 'transparent, very low density — 99.8%' }, { ar: 'معتمة عالية الكثافة ـ 50%', en: 'opaque, high density — 50%' }, { ar: 'سائلة ـ 90%', en: 'liquid — 90%' }], r: 0, line: { ar: 'الأيروجل مادة شفافة منخفضة الكثافة يدخل الهواء في تركيبها بنسبة 99.8%.', en: 'Aerogel is transparent and of very low density, 99.8% air.' } },
      { q: { ar: 'ما الذي يميز المركبات العضوية؟', en: 'What distinguishes organic compounds?' }, o: [{ ar: 'احتواؤها على الكربون مرتبطًا بذرات هيدروجين', en: 'they contain carbon bonded to hydrogen atoms' }, { ar: 'احتواؤها على الأكسجين فقط', en: 'they contain only oxygen' }, { ar: 'أنها كلها غازات', en: 'they are all gases' }], r: 0, line: { ar: 'المركبات العضوية تُعرف بمركبات الكربون، وفيه يرتبط الكربون بالهيدروجين وقد يرتبط بغيره.', en: 'Organic compounds are carbon compounds in which carbon bonds to hydrogen and possibly others.' } }
    ]);
    add('p1-1-4', [
      { q: { ar: 'لماذا تختلف خواص كلوريد الصوديوم وكلوريد الهيدروجين رغم احتوائهما على الكلور؟', en: 'Why do sodium chloride and hydrogen chloride differ although both contain chlorine?' }, o: [{ ar: 'لاختلاف طريقة ترابط الذرات فيهما', en: 'because the atoms are bonded differently' }, { ar: 'لأن أحدهما لا يحتوي كلورًا', en: 'because one contains no chlorine' }, { ar: 'لاختلاف عدد الإلكترونات في الكلور', en: 'because chlorine has different electron counts' }], r: 0, line: { ar: 'اختلاف ترابط الذرات يؤدي إلى اختلاف الخواص الفيزيائية والكيميائية.', en: 'Different bonding gives different physical and chemical properties.' } },
      { q: { ar: 'ذرة الماغنسيوم (2, 8, 2) عند تكوين الأيون ..............', en: 'A magnesium atom (2, 8, 2) forming its ion ..........' }, o: [{ ar: 'تفقد إلكترونين وتصبح أيونًا موجبًا بشحنة 2+', en: 'loses two electrons and becomes a 2+ ion' }, { ar: 'تكتسب إلكترونين وتصبح أيونًا سالبًا', en: 'gains two electrons and becomes negative' }, { ar: 'تفقد 8 إلكترونات', en: 'loses eight electrons' }], r: 0, line: { ar: 'الفلز يفقد إلكترونات تكافؤه، والماغنسيوم يفقد الإلكترونين في مستواه الأخير.', en: 'A metal loses its valence electrons; magnesium loses the two in its outer level.' } },
      { q: { ar: 'ذرة الأكسجين (2, 6) تكتسب إلكترونين فتتحول إلى ..............', en: 'An oxygen atom (2, 6) gains two electrons and becomes ..........' }, o: [{ ar: 'أيون سالب O²⁻', en: 'the negative ion O²⁻' }, { ar: 'أيون موجب O²⁺', en: 'the positive ion O²⁺' }, { ar: 'ذرة متعادلة', en: 'a neutral atom' }], r: 0, line: { ar: 'اللافلز يكتسب إلكترونات حسب تكافؤه فيكون أنيونًا، والأكسجين تكافؤه 2.', en: 'A nonmetal gains electrons according to its valency and becomes an anion; oxygen\'s valency is 2.' } },
      { q: { ar: 'لماذا يكون المركب الأيوني متعادل الشحنة؟', en: 'Why is an ionic compound electrically neutral?' }, o: [{ ar: 'لتساوي أعداد الشحنات الموجبة والسالبة فيه', en: 'because the positive and negative charges are equal in number' }, { ar: 'لأن الأيونات لا شحنة لها', en: 'because the ions carry no charge' }, { ar: 'لأن النواة متعادلة', en: 'because the nucleus is neutral' }], r: 0, line: { ar: 'المركب الأيوني متعادل الشحنة لتساوي أعداد الشحنات الموجبة والسالبة.', en: 'An ionic compound is neutral because positive and negative charges are equal.' } },
      { q: { ar: 'الرابطة في جزيء النيتروجين N₂ ..............', en: 'The bond in a nitrogen molecule N₂ is ..........' }, o: [{ ar: 'تساهمية ثلاثية', en: 'a triple covalent bond' }, { ar: 'تساهمية أحادية', en: 'a single covalent bond' }, { ar: 'أيونية', en: 'ionic' }], r: 0, line: { ar: 'الهيدروجين أحادية، والأكسجين ثنائية، والنيتروجين ثلاثية.', en: 'Hydrogen is single, oxygen double and nitrogen triple.' } },
      { q: { ar: 'لماذا يشارك الهيدروجين والكلور بإلكترون واحد لكل منهما في HCl؟', en: 'Why do hydrogen and chlorine each share one electron in HCl?' }, o: [{ ar: 'لأن كل ذرة تحتاج إلكترونًا واحدًا للوصول إلى توزيع غاز نبيل', en: 'because each atom needs one electron to reach a noble-gas distribution' }, { ar: 'لأن كتلتيهما متساوية', en: 'because their masses are equal' }, { ar: 'لأنهما فلزان', en: 'because both are metals' }], r: 0, line: { ar: 'الهيدروجين يحتاج إلكترونًا ليصبح مثل الهيليوم، والكلور يحتاج إلكترونًا ليصبح مثل الأرجون.', en: 'Hydrogen needs one electron to be like helium and chlorine one to be like argon.' } },
      { q: { ar: 'أي المركبات التالية تساهمي؟', en: 'Which of these compounds is covalent?' }, o: [{ ar: 'الميثان CH₄', en: 'methane CH₄' }, { ar: 'كلوريد الصوديوم NaCl', en: 'sodium chloride NaCl' }, { ar: 'أكسيد الماغنسيوم MgO', en: 'magnesium oxide MgO' }], r: 0, line: { ar: 'الميثان مركب تساهمي، أما NaCl وMgO فمركبان أيونيان.', en: 'Methane is covalent; NaCl and MgO are ionic.' } },
      { q: { ar: 'معظم المركبات التساهمية ..............', en: 'Most covalent compounds ..........' }, o: [{ ar: 'لا تذوب في الماء ودرجات انصهارها وغليانها منخفضة', en: 'do not dissolve in water and have low melting and boiling points' }, { ar: 'تذوب في الماء وتوصل محاليلها التيار', en: 'dissolve in water and conduct when dissolved' }, { ar: 'درجات انصهارها مرتفعة جدًا', en: 'have very high melting points' }], r: 0, line: { ar: 'المركبات التساهمية معظمها لا يذوب في الماء وعادة لا يوصل التيار، ودرجات انصهارها وغليانها منخفضة.', en: 'Most covalent compounds do not dissolve in water, usually do not conduct, and melt and boil at low temperatures.' } },
      { q: { ar: 'يظهر الكربون في المركبات العضوية على هيئة ..............', en: 'In organic compounds carbon appears as ..........' }, o: [{ ar: 'سلاسل متصلة أو متفرعة أو حلقية', en: 'straight chains, branched chains or rings' }, { ar: 'ذرات منفردة دائمًا', en: 'always single atoms' }, { ar: 'أيونات فقط', en: 'only ions' }], r: 0, line: { ar: 'ذرات الكربون ترتبط مع بعضها في سلاسل متصلة أو متفرعة أو في شكل حلقي.', en: 'Carbon atoms bond to one another in straight chains, branched chains or rings.' } },
      { q: { ar: 'كم رابطة تساهمية في جزيء الميثان، وما نوعها؟', en: 'How many covalent bonds are in a methane molecule, and of what kind?' }, o: [{ ar: 'أربع روابط أحادية', en: 'four single bonds' }, { ar: 'رابطة واحدة', en: 'one bond' }, { ar: 'رابطتان ثنائيتان', en: 'two double bonds' }], r: 0, line: { ar: 'في الميثان ترتبط ذرة الكربون بأربع ذرات هيدروجين بروابط تساهمية أحادية.', en: 'In methane one carbon bonds to four hydrogens with single covalent bonds.' } }
    ]);
  })();
})();
