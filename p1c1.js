/* الصف الأول الإعدادي — الوحدة الأولى: المادة / Unit 1: Matter */
(function () {
  var U = { n: 1, t: { ar: 'المادة', en: 'Matter' }, l: [] };
  window.P1UNITS.push(U);
  U.l.push({
        id: 'p1-1-1',
        t: { ar: 'تركيب الذرة', en: 'Structure of the Atom' },
        sim: 'atomBuild', simAt: 2,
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
              { ar: 'اتفق العلماء على التعبير عن العناصر برموز تسهل التعامل معها خاصة في المعادلات الكيميائية. وقد يكون رمز العنصر حرفًا واحدًا يُكتب كبيرًا، أو مكونًا من حرفين الأول يُكتب كبيرًا والثاني يُكتب صغيرًا، ويُعبر رمز العنصر عن اسمه باللغة اللاتينية.', en: 'Scientists agreed to express elements by symbols that make them easy to use, especially in chemical equations. The symbol may be one capital letter, or two letters where the first is capital and the second is small. The symbol comes from the element\'s Latin name.' },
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
          { q: { ar: 'أي العناصر التالية يُكتب رمزه بحرفين من اسمه باللاتينية؟', en: 'Which element has a symbol of two letters taken from its Latin name?' }, o: [{ ar: 'الحديد Fe', en: 'Iron, Fe' }, { ar: 'الكربون C', en: 'Carbon, C' }, { ar: 'النيتروجين N', en: 'Nitrogen, N' }], r: 0, line: { ar: 'رمز الحديد Fe مأخوذ من اسمه اللاتيني Ferrum، ويكتب الحرف الأول كبيرًا والثاني صغيرًا.', en: 'The symbol Fe comes from the Latin name Ferrum: first letter capital, second small.' } }
        ]
  });

  U.l.push({
    id: 'p1-1-2',
    t: { ar: 'الجدول الدوري لتصنيف العناصر', en: 'The Periodic Table of Elements' },
    sim: 'periodicPick', simAt: 2,
    sec: [
      {
        h: { ar: 'من جدول مندليف إلى الجدول الحديث', en: 'From Mendeleev\'s table to the modern table' },
        ul: [
          { ar: 'تعددت محاولات العلماء لتصنيف العناصر لتسهيل دراستها واستنباط العلاقات بين العناصر وخواصها الفيزيائية والكيميائية. ويُعد الجدول الدوري لمندليف أول جدول دوري حقيقي لتصنيف العناصر، وقد رتب فيه العناصر تصاعديًا حسب كتلتها الذرية دون تدرج منتظم عند الانتقال من يسار الجدول إلى يمينه في الصفوف الأفقية، واكتشف أن خواصها تتكرر بشكل دوري مع بداية كل صف جديد.', en: 'Scientists made many attempts to classify the elements to make them easier to study and to relate them to their physical and chemical properties. Mendeleev\'s periodic table is the first true periodic table. He arranged the elements in increasing order of their atomic masses, without a regular step when moving from left to right in the horizontal rows, and he found that their properties repeat periodically at the start of each new row.' },
          { ar: 'وبعد اكتشاف رذرفورد للبروتونات، اكتشف موزلي أن دورية خواص العناصر ترتبط بأعدادها الذرية وليس بكتلها الذرية، فعدّل جدول مندليف ورتب العناصر تصاعديًا حسب أعدادها الذرية، بحيث يزيد العدد الذري لكل عنصر عن العنصر الذي يسبقه في نفس الدورة بمقدار واحد صحيح، وأضاف مجموعة الغازات الخاملة وعناصر أخرى جديدة اكتُشفت بعد إعداد مندليف لجدوله.', en: 'After Rutherford discovered protons, Moseley found that the periodic repetition of element properties is related to atomic numbers, not atomic masses. He modified Mendeleev\'s table, arranging the elements in increasing order of atomic number so that each element has an atomic number one greater than the element before it in the same period, and he added the noble gases and other new elements discovered after Mendeleev made his table.' },
          { ar: 'ديمترى مندليف عالم روسي نشر جدوله الدوري للعناصر عام 1869 وقام بتنقيحه بعد ذلك، وتم تكريمه بعد 48 سنة من وفاته بإطلاق اسمه على أحد العناصر المكتشفة وهو مندليفيوم Md.', en: 'Dmitri Mendeleev was a Russian scientist who published his periodic table in 1869 and revised it afterwards. He was honoured 48 years after his death by naming a discovered element after him: mendelevium, Md.' }
        ],
      },
      {
        h: { ar: 'عناصر الجدول الدوري الحديث', en: 'The elements of the modern periodic table' },
        ul: [
          { ar: 'الجدول الدوري الحديث مكوّن من 7 دورات أفقية و18 مجموعة رأسية يشغلها 118 عنصرًا،', en: 'The modern periodic table has 7 horizontal periods and 18 vertical groups holding 118 elements.' },
          { ar: 'وقد أُعيد ترتيب العناصر فيه تصاعديًا بتدرج منتظم حسب أعدادها الذرية وطريقة ملء مستويات الطاقة الفرعية بالإلكترونات.', en: 'The elements are arranged in increasing order of atomic number with a regular step, following the way sublevels are filled with electrons.' },
          { ar: 'الفئة s في يسار الجدول: فلزات الأقلاء في المجموعة 1، وفلزات الأقلاء الأرضية في المجموعة 2.', en: 'The s block on the left: alkali metals in group 1 and alkaline earth metals in group 2.' },
          { ar: 'الفئة p في يمين الجدول: تضم مجموعات عديدة أغلبها لافلزات.', en: 'The p block on the right: several groups, mostly nonmetals.' },
          { ar: 'الفئة d في منتصف الجدول: كلها فلزات وتسمى العناصر الانتقالية.', en: 'The d block in the middle: all metals, called the transition elements.' },
          { ar: 'الفئة f أسفل الجدول: اللانثانيدات والأكتينيدات، وكلها فلزات.', en: 'The f block at the bottom: the lanthanides and actinides, all metals.' },
          { ar: 'المجموعة الأخيرة (18) هي مجموعة الغازات النبيلة، والمجموعة قبل الأخيرة (17) هي مجموعة الهالوجينات.', en: 'The last group (18) is the noble gases, and the group before it (17) is the halogens.' }
        ],
      },
      {
        h: { ar: 'موقع العنصر في الجدول يعكس توزيعه الإلكتروني', en: 'An element position reflects its electron distribution' },
        ul: [
          { ar: 'الجدول الدوري يعكس التوزيع الإلكتروني وخواص الذرات، وموقع العنصر فيه يحدده عدد مستويات الطاقة المشغولة بالإلكترونات في ذرته (رقم الدورة) وعدد إلكترونات مستوى الطاقة الأخير فيه (رقم المجموعة).', en: 'The periodic table reflects the electron distribution and the properties of atoms. An element position is determined by the number of energy levels occupied by electrons (the period number) and the number of electrons in the outermost energy level (the group number).' },
          { ar: 'ينتهي التوزيع الإلكتروني لمعظم الفلزات بعدد 1 أو 2 أو 3 إلكترون، بينما ينتهي التوزيع الإلكتروني لمعظم اللافلزات بعدد 5 أو 6 أو 7 إلكترونات.', en: 'The electron distribution of most metals ends with 1, 2 or 3 electrons, while that of most nonmetals ends with 5, 6 or 7 electrons.' },
          { ar: 'لا يمكن التعرف على أشباه الفلزات من أعداد إلكترونات مستوى الطاقة الخارجي فيها.', en: 'Metalloids cannot be recognised from the number of electrons in their outermost energy level.' },
          { ar: 'تُسمى إلكترونات مستوى الطاقة الأخير إلكترونات التكافؤ، وتُمثل بنقاط حول رمز العنصر على الجوانب الأربعة فرادى أولًا ثم يبدأ الازدواج، فيما يعرف بتمثيل لويس.', en: 'The electrons of the outermost energy level are called valence electrons. They are shown as dots around the element symbol, single dots first and then pairs, in what is called the Lewis representation.' },
          { ar: 'تكافؤ عناصر المجموعات 1 و2 يساوي رقم المجموعة، بينما تكافؤ عناصر المجموعات من 15 إلى 17 يساوي (8 − عدد إلكترونات مستوى الطاقة الأخير).', en: 'The valency of elements in groups 1 and 2 equals the group number, while the valency of elements in groups 15 to 17 equals (8 − the number of electrons in the outermost level).' }
        ],
        note: [{ ar: 'تذكر', en: 'Remember' }, { ar: 'عناصر المجموعة الواحدة متشابهة في الخواص الكيميائية.', en: 'Elements of the same group have similar chemical properties.' }]
      },
      {
        h: { ar: 'تدرج الخواص في الجدول', en: 'How properties change across the table' },
        ul: [
          { ar: 'يزداد النشاط الكيميائي في مجموعة الأقلاء والأقلاء الأرضية بزيادة العدد الذري، ويكون النشاط الكيميائي لفلزات الأقلاء الأرضية أقل من نشاط فلزات الأقلاء النشطة جدًا،', en: 'In the alkali and alkaline earth groups, chemical activity increases with atomic number.' },
          { ar: 'بينما يقل النشاط الكيميائي في مجموعة الهالوجينات بزيادة العدد الذري.', en: 'Alkaline earth metals are less active than the very active alkali metals, while in the halogen group chemical activity decreases as atomic number increases.' },
          { ar: 'أنصاف أقطار ذرات عناصر المجموعة الواحدة تزداد بزيادة العدد الذري.', en: 'The atomic radii of elements in the same group increase with atomic number.' },
          { ar: 'درجات انصهار وغليان فلزات الأقلاء تقل بزيادة العدد الذري، بينما درجات انصهار وغليان الهالوجينات تزداد بزيادة العدد الذري.', en: 'Melting and boiling points of alkali metals decrease with atomic number, while those of the halogens increase with atomic number.' },
          { ar: 'معظم العناصر تتواجد في الحالة الصلبة، والعنصران اللذان يوجدان في الحالة السائلة هما الزئبق (فلز) والبروم (لافلز).', en: 'Most elements are solids. The two elements that are liquids are mercury (a metal) and bromine (a nonmetal).' },
          { ar: 'أشباه الفلزات تقع بين الفلزات واللافلزات في الجدول، ومنها: بورون B، سيليكون Si، جرمانيوم Ge، زرنيخ As، أنتيمون Sb، تيلوريوم Te.', en: 'Metalloids lie between metals and nonmetals in the table: boron B, silicon Si, germanium Ge, arsenic As, antimony Sb and tellurium Te.' }
        ],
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

  /* ---------- تجربة تفاعلية: حدد موقع العنصر في الجدول الدوري ---------- */
  (function () {
    var ELS = {
      Li: { z: 3, d: [2, 1], g: 1, v: 1, t: ['فلز قلوي', 'alkali metal'] },
      C: { z: 6, d: [2, 4], g: 14, v: 4, t: ['لافلز', 'nonmetal'] },
      O: { z: 8, d: [2, 6], g: 16, v: 2, t: ['لافلز', 'nonmetal'] },
      Na: { z: 11, d: [2, 8, 1], g: 1, v: 1, t: ['فلز قلوي', 'alkali metal'] },
      Cl: { z: 17, d: [2, 8, 7], g: 17, v: 1, t: ['هالوجين (لافلز)', 'halogen (nonmetal)'] },
      Ar: { z: 18, d: [2, 8, 8], g: 18, v: 0, t: ['غاز نبيل', 'noble gas'] }
    };
    var ORDER = ['Li', 'C', 'O', 'Na', 'Cl', 'Ar'], GROUPS = [1, 2, 13, 14, 15, 16, 17, 18];
    function lewis(v, sym) {
      var pos = [[0, -22], [24, 0], [0, 22], [-24, 0]], s = '<svg viewBox="-46 -46 92 92" width="92" height="92" role="img"><circle r="34" fill="#e8f9f6" stroke="#19b5a5" stroke-width="2"/>';
      s += '<text y="7" font-size="18" font-weight="700" text-anchor="middle" fill="#251f21">' + sym + '</text>';
      for (var i = 0; i < v; i++) {
        var side = i % 4, pair = Math.floor(i / 4);
        var dx = pos[side][0], dy = pos[side][1];
        var ox = side === 1 ? -5 : side === 3 ? 5 : 0, oy = side === 0 ? 5 : side === 2 ? -5 : 0;
        s += '<circle cx="' + (dx + (pair ? ox : -ox)) + '" cy="' + (dy + (pair ? oy : -oy)) + '" r="3.6" fill="#2f8fe0"/>';
      }
      return s + '</svg>';
    }
    function view(st, isAr) {
      var k = st.el || 'Na', e = ELS[k] || ELS.Na;
      var s = '<svg viewBox="0 0 320 210" role="img"><rect width="320" height="210" rx="16" fill="#eef7fb"/>';
      s += '<circle cx="120" cy="105" r="20" fill="#e8554e" opacity=".9"/><text x="120" y="110" font-size="12" fill="#fff" text-anchor="middle">' + e.z + '</text>';
      e.d.forEach(function (c, i) {
        var r = 40 + i * 30;
        s += '<circle cx="120" cy="105" r="' + r + '" fill="none" stroke="#9bb7c6" stroke-width="1.5" stroke-dasharray="4 5"/>';
        for (var j = 0; j < c; j++) {
          var a = j * 2 * Math.PI / c + i * .5;
          s += '<circle cx="' + (120 + Math.cos(a) * r).toFixed(1) + '" cy="' + (105 + Math.sin(a) * r).toFixed(1) + '" r="4.5" fill="#2f8fe0"/>';
        }
      });
      s += '<g transform="translate(255,105)">' + lewis(e.v, k) + '</g>';
      s += '<text x="255" y="185" font-size="11" fill="#585254" text-anchor="middle">' + (isAr ? 'تمثيل لويس' : 'Lewis dots') + '</text>';
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>' +
        '<p class="p1s-legend">' + (isAr ? 'التوزيع الإلكتروني: ' + e.d.join(' , ') + ' — النقاط حول الرمز هي إلكترونات التكافؤ (إلكترونات المستوى الأخير).' : 'Electron distribution: ' + e.d.join(' , ') + ' — the dots around the symbol are the valence electrons (outermost level).') + '</p>';
    }
    function out(st, isAr) {
      var k = st.el || 'Na', e = ELS[k] || ELS.Na, pd = st.pd || 0, gp = st.gp || 0;
      var head = '<div class="result">';
      if (!pd || !gp) return head + '<p class="win">' + (isAr ? 'اختر الدورة والمجموعة ثم شاهد النتيجة' : 'Pick the period and the group, then check') + '</p><p>' + (isAr ? 'رقم الدورة = عدد مستويات الطاقة المشغولة، ورقم المجموعة = عدد إلكترونات المستوى الأخير.' : 'Period = number of occupied energy levels; group = electrons in the outermost level.') + '</p></div>';
      var ok = pd === e.d.length && gp === e.g;
      return head + '<p class="win">' + (ok ? (isAr ? 'صح: ' + k + ' في الدورة ' + e.d.length + ' والمجموعة ' + e.g : 'Correct: ' + k + ' is in period ' + e.d.length + ', group ' + e.g) : (isAr ? 'مش صح: ' + k + ' في الدورة ' + e.d.length + ' والمجموعة ' + e.g : 'Not right: ' + k + ' is in period ' + e.d.length + ', group ' + e.g)) + '</p>' +
        '<p>' + (isAr ? 'توزيعه الإلكتروني ' + e.d.join(' , ') + '، فعدد مستويات الطاقة المشغولة ' + e.d.length + ' (الدورة) وإلكترونات المستوى الأخير ' + e.d[e.d.length - 1] + ' (المجموعة).' : 'Its distribution is ' + e.d.join(' , ') + ': ' + e.d.length + ' occupied levels (the period) and ' + e.d[e.d.length - 1] + ' outermost electrons (the group).') + '</p>' +
        '<p>' + (isAr ? 'التكافؤ ' + e.v + ' — ' + (e.g === 1 || e.g === 2 ? 'تكافؤ عناصر المجموعتين 1 و2 يساوي رقم المجموعة.' : e.g === 18 ? 'الغاز النبيل مستوى طاقته الأخير ممتلئ فلا تكافؤ له.' : 'تكافؤ عناصر المجموعات من 15 إلى 17 = 8 − عدد إلكترونات المستوى الأخير.') + ' وهو ' + e.t[isAr ? 0 : 1] + '.' : 'Valency ' + e.v + ' — ' + (e.g === 1 || e.g === 2 ? 'for groups 1 and 2 the valency equals the group number.' : e.g === 18 ? 'a noble gas has a full outer level, so no valency.' : 'for groups 15 to 17, valency = 8 − outermost electrons.') + ' It is a ' + e.t[1] + '.') + '</p></div>';
    }
    function eb(k, on) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="periodicPick" data-p1pick="el,pd,gp" data-v="' + k + ',0,0">' + k + '</button>'; }
    function gb(val, on, isAr) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="periodicPick" data-p1pick="gp" data-v="' + val + '">' + (isAr ? 'مجموعة ' : 'group ') + val + '</button>'; }
    function pb(val, on, isAr) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="periodicPick" data-p1pick="pd" data-v="' + val + '">' + (isAr ? 'دورة ' : 'period ') + val + '</button>'; }
    var sim = function (st, isAr) {
      var k = st.el || 'Na', pd = st.pd || 0, gp = st.gp || 0;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: حدد دورة العنصر ومجموعته' : 'Try it: place the element in its period and group') + '</p>' +
        '<div class="crow">' + ORDER.map(function (x) { return eb(x, x === k); }).join('') + '</div>' +
        '<div class="crow">' + [1, 2, 3].map(function (x) { return pb(x, x === pd, isAr); }).join('') + '</div>' +
        '<div class="crow">' + GROUPS.map(function (x) { return gb(x, x === gp, isAr); }).join('') + '</div>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    window.P1SIM.periodicPick = sim;
  })();


  U.l.push({
    id: 'p1-1-3',
    t: { ar: 'المادة وخصائصها', en: 'Matter and Its Properties' },
    sim: 'matterSort', simAt: 0,
    sec: [
      {
        h: { ar: 'تصنيف المواد: مخاليط ومواد نقية', en: 'Classifying matter: mixtures and pure substances' },
        ul: [
          { ar: 'يمكن تصنيف المواد بسؤالين: هل يمكن فصل مكوناتها بطرق فيزيائية؟ وهل يمكن تمييز مكوناتها بالعين المجردة؟ فإذا أمكن فصل مكوناتها بطرق فيزيائية فهي مخلوط، وإن لم يكن فهي مادة نقية، والمواد النقية إما مركبات تُفصل بطرق كيميائية أو عناصر لا يمكن تحليلها إلى ما هو أبسط منها.', en: 'Matter can be classified with two questions: can its components be separated by physical methods, and can they be told apart with the naked eye? If the components can be separated physically, it is a mixture; if not, it is a pure substance, and pure substances are either compounds, separated by chemical methods, or elements that cannot be broken down into anything simpler.' },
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
        ul: [
          { ar: 'تتكون جزيئات بعض العناصر من ذرة واحدة (أحادية الذرة)، وبعضها من ذرتين (ثنائية الذرة) مثل جزيء الأكسجين O₂، وبعضها من ثلاث ذرات مثل جزيء الأوزون O₃.', en: 'The molecules of some elements are made of one atom (monatomic), some of two atoms (diatomic) such as the oxygen molecule O₂, and some of three atoms such as ozone O₃.' },
          { ar: 'أما جزيئات المركبات فتتكون من ذرات عناصر مختلفة، وقد يصل عدد الذرات في الجزيء الواحد من بعض المركبات العضوية إلى عدة آلاف كما في بوليمرات البلاستيك وهيموجلوبين الدم وفيتامين', en: 'Molecules of compounds are made of atoms of different elements, and in some organic compounds the number of atoms in one molecule may reach several thousand, as in plastic polymers, blood' },
          { ar: 'د.', en: 'haemoglobin and vitamin D.' },
          { ar: 'يُعبَّر عن المركب الكيميائي بصيغة مختصرة تُعرف بالصيغة الجزيئية، وهي صيغة رمزية تعبر عن نوع وعدد ذرات العناصر المكونة للجزيء.', en: 'A compound is expressed by a short formula called the molecular formula, which shows the kind and number of atoms of the elements making up the molecule.' },
          { ar: 'تعرف المركبات العضوية باسم مركبات الكربون، حيث يوجد فيها عنصر الكربون مرتبطًا بذرات هيدروجين، وقد يرتبط بذرات أخرى كالأكسجين والنيتروجين.', en: 'Organic compounds are known as carbon compounds: carbon is bonded to hydrogen atoms, and may also bond to other atoms such as oxygen and nitrogen.' },
          { ar: 'مثال: الأزرق المصري صبغ كيميائي استخدمه قدماء المصريين في تلوين البرديات والتماثيل، ومازال يُستخدم في تلوين واجهات المنازل بقرى النوبة.', en: 'Example: Egyptian blue is a chemical pigment used by the ancient Egyptians to colour papyri and statues, and it is still used on house fronts in the villages of Nubia.' }
        ],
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

  /* ---------- تجربة تفاعلية: افصل مكونات المخلوط ---------- */
  (function () {
    var MX = [
      { t: ['رمل وماء', 'sand and water'], hom: false, right: 1, parts: ['الرمل', 'الماء'] },
      { t: ['ملح وماء', 'salt and water'], hom: true, right: 2, parts: ['الملح', 'الماء'] },
      { t: ['برادة حديد ورمل', 'iron filings and sand'], hom: false, right: 3, parts: ['الحديد', 'الرمل'] },
      { t: ['أكسيد الزئبق', 'mercury oxide'], hom: null, right: 4, parts: ['الزئبق', 'الأكسجين'] }
    ];
    var ME = ['', 'ترشيح', 'تبخير وتكثيف', 'فصل مغناطيسي', 'تسخين'];
    var MEE = ['', 'filtration', 'evaporation and condensation', 'magnetic separation', 'heating'];
    function beaker(mi) {
      var s = '<svg viewBox="0 0 160 150" role="img">';
      s += '<path d="M30 20 L30 120 Q30 132 42 132 L118 132 Q130 132 130 120 L130 20" fill="#fff" stroke="#9bb7c6" stroke-width="4"/>';
      s += '<path d="M34 60 L34 120 Q34 128 42 128 L118 128 Q126 128 126 120 L126 60 Z" fill="#bfe8ff"/>';
      var i;
      if (mi === 0) { for (i = 0; i < 26; i++) s += '<circle cx="' + (42 + (i * 37) % 76) + '" cy="' + (86 + (i * 53) % 38) + '" r="2.6" fill="#c8a165"/>'; }
      if (mi === 1) { for (i = 0; i < 22; i++) s += '<circle cx="' + (44 + (i * 41) % 72) + '" cy="' + (74 + (i * 29) % 48) + '" r="1.7" fill="#fff"/>'; }
      if (mi === 2) { for (i = 0; i < 20; i++) s += '<rect x="' + (44 + (i * 43) % 68) + '" y="' + (88 + (i * 31) % 34) + '" width="4" height="1.6" fill="#3a3a3a"/>'; for (i = 0; i < 18; i++) s += '<circle cx="' + (46 + (i * 47) % 66) + '" cy="' + (92 + (i * 37) % 30) + '" r="2.4" fill="#c8a165"/>'; }
      if (mi === 3) { s += '<path d="M34 100 L126 100 L126 128 Q126 128 118 128 L42 128 Q34 128 34 120 Z" fill="#e07a3a"/>'; }
      return '<div class="stage" dir="ltr">' + s + '</svg></div>';
    }
    function result(mi) {
      var s = '<svg viewBox="0 0 200 150" role="img">', i;
      if (mi === 0) {
        s += '<path d="M60 20 L140 20 L110 80 L90 80 Z" fill="#eef7fb" stroke="#9bb7c6" stroke-width="3"/>';
        s += '<rect x="88" y="80" width="24" height="34" fill="#eef7fb" stroke="#9bb7c6" stroke-width="3"/>';
        s += '<circle cx="100" cy="66" r="2.6" fill="#c8a165"/><circle cx="108" cy="60" r="2.6" fill="#c8a165"/><circle cx="94" cy="58" r="2.6" fill="#c8a165"/>';
        s += '<rect x="84" y="116" width="32" height="24" rx="4" fill="#bfe8ff" stroke="#9bb7c6" stroke-width="3"/>';
      } else if (mi === 1) {
        s += '<rect x="50" y="104" width="100" height="26" rx="4" fill="#bfe8ff" stroke="#9bb7c6" stroke-width="3"/>';
        s += '<path d="M56 100 q9 -16 18 -2 q9 -16 18 -2 q9 -16 18 -2 q9 -16 18 -2" fill="none" stroke="#8fd3ef" stroke-width="3"/>';
        s += '<g transform="translate(100,64)"><rect x="-28" y="-18" width="56" height="34" rx="6" fill="#fff" stroke="#9bb7c6" stroke-width="3"/><rect x="-21" y="-12" width="15" height="11" fill="#e6f6fb"/><rect x="-2" y="-12" width="15" height="11" fill="#e6f6fb"/></g>';
        for (i = 0; i < 14; i++) s += '<rect x="' + (56 + (i * 29) % 84) + '" y="' + (110 + (i * 17) % 14) + '" width="4" height="4" fill="#fff"/>';
      } else if (mi === 2) {
        s += '<path d="M40 34 q20 -18 40 0 L120 34 q-20 18 -40 0 Z" fill="#e8554e"/><rect x="78" y="34" width="4" height="24" fill="#3a3a3a"/>';
        s += '<rect x="120" y="60" width="44" height="8" rx="4" fill="#3a3a3a"/>';
        s += '<rect x="128" y="68" width="26" height="10" fill="#c8a165"/>';
      } else {
        s += '<path d="M30 118 L60 58 L170 58" fill="none" stroke="#9bb7c6" stroke-width="3"/>';
        s += '<circle cx="60" cy="118" r="10" fill="#e07a3a"/><circle cx="82" cy="118" r="6" fill="#e07a3a"/><circle cx="44" cy="116" r="5" fill="#e07a3a"/>';
        s += '<circle cx="120" cy="78" r="5" fill="#bfe8ff" stroke="#2f8fe0" stroke-width="2"/><circle cx="142" cy="68" r="4" fill="#bfe8ff" stroke="#2f8fe0" stroke-width="2"/>';
      }
      return '<div class="stage" dir="ltr">' + s + '</svg></div>';
    }
    function view(st, isAr) {
      var mi = st.mx == null ? 0 : st.mx, m = st.m || 0, mx = MX[mi], ok = m && m === mx.right;
      var h = '<div class="p1s-row2"><div>' + beaker(mi) + '<p class="p1s-cap">' + (isAr ? 'قبل' : 'before') + ': ' + mx.t[isAr ? 0 : 1] + '</p></div>';
      if (m) h += '<div>' + (ok ? result(mi) : beaker(mi)) + '<p class="p1s-cap">' + (isAr ? 'بعد' : 'after') + ': ' + (ok ? (isAr ? mx.parts[0] + ' + ' + mx.parts[1] : (mi === 0 ? 'sand + water' : mi === 1 ? 'salt + water' : mi === 2 ? 'iron + sand' : 'mercury + oxygen')) : (isAr ? 'لم يتغير شيء' : 'nothing changed')) + '</p></div>';
      return h + '</div>';
    }
    function out(st, isAr) {
      var mi = st.mx == null ? 0 : st.mx, m = st.m || 0, mx = MX[mi];
      var head = '<div class="result">';
      if (!m) return head + '<p class="win">' + (isAr ? 'اختر طريقة الفصل المناسبة' : 'Choose the right separation method') + '</p><p>' + (isAr ? 'المخلوط تُفصل مكوناته بطرق فيزيائية، والمركب يُفصل بطرق كيميائية.' : 'A mixture is separated by physical methods; a compound by chemical methods.') + '</p></div>';
      var ok = m === mx.right;
      var why = [
        isAr ? 'الرمل لا يذوب في الماء فهو مخلوط غير متجانس، ويفصله الترشيح: يبقى الرمل على ورقة الترشيح ويمر الماء.' : 'Sand does not dissolve, so this heterogeneous mixture is separated by filtration: the sand stays on the filter paper and the water passes through.',
        isAr ? 'الملح ذائب في الماء فهو مخلوط متجانس يمر مع الماء خلال ورقة الترشيح، لذلك يُفصل بالتبخير والتكثيف: يتبخر الماء ويتبقى الملح، ثم يتكثف البخار ماءً.' : 'Salt is dissolved, a homogeneous mixture that passes through filter paper with the water, so it is separated by evaporation and condensation: the water evaporates, the salt stays behind, and the vapour condenses back to water.',
        isAr ? 'الحديد مادة مغناطيسية والرمل ليس كذلك، فيفصل المغناطيس برادة الحديد ويترك الرمل.' : 'Iron is magnetic and sand is not, so a magnet pulls out the iron filings and leaves the sand.',
        isAr ? 'أكسيد الزئبق مركب وليس مخلوطًا، فلا تُفصل مكوناته بطرق فيزيائية بل بالتسخين إلى عنصري الزئبق والأكسجين.' : 'Mercury oxide is a compound, not a mixture, so its components are separated chemically by heating into the elements mercury and oxygen.'
      ][mi];
      var wrong = [
        '',
        isAr ? 'الترشيح يفصل المخلوط غير المتجانس فقط.' : 'Filtration only separates a heterogeneous mixture.',
        isAr ? 'التبخير يفصل مخلوطًا متجانسًا مثل محلول الملح.' : 'Evaporation separates a homogeneous mixture such as salt solution.',
        isAr ? 'المغناطيس يجذب المواد المغناطيسية فقط مثل الحديد.' : 'A magnet only attracts magnetic materials such as iron.',
        isAr ? 'التسخين طريقة كيميائية تُستخدم لفصل المركبات لا المخاليط.' : 'Heating is a chemical method for compounds, not for mixtures.'
      ][m];
      var kind = mx.hom === null
        ? (isAr ? 'أكسيد الزئبق مركب: مادة نقية تتحد عناصرها كيميائيًا بنسب كتلية ثابتة.' : 'Mercury oxide is a compound: a pure substance whose elements are chemically combined in fixed mass ratios.')
        : mx.hom ? (isAr ? 'هذا المخلوط متجانس: مكوناته لا تُميز بالعين المجردة.' : 'This mixture is homogeneous: its components cannot be told apart by eye.')
          : (isAr ? 'هذا المخلوط غير متجانس: مكوناته تُميز بالعين المجردة.' : 'This mixture is heterogeneous: its components can be told apart by eye.');
      return head + '<p class="win">' + (ok ? (isAr ? 'صح: ' + ME[m] : 'Correct: ' + MEE[m]) : (isAr ? 'مش مناسب: ' + ME[m] : 'Not suitable: ' + MEE[m])) + '</p>' +
        '<p>' + (ok ? why : wrong) + '</p><p>' + kind + '</p></div>';
    }
    function mb(mi, on, isAr) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="matterSort" data-p1pick="mx,m" data-v="' + mi + ',0">' + MX[mi].t[isAr ? 0 : 1] + '</button>'; }
    function meb(val, on, isAr) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="matterSort" data-p1pick="m" data-v="' + val + '">' + (isAr ? ME[val] : MEE[val]) + '</button>'; }
    var sim = function (st, isAr) {
      var mi = st.mx == null ? 0 : st.mx, m = st.m || 0;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: اختر المخلوط ثم طريقة الفصل' : 'Try it: pick a mixture, then a separation method') + '</p>' +
        '<div class="crow">' + [0, 1, 2, 3].map(function (x) { return mb(x, x === mi, isAr); }).join('') + '</div>' +
        '<div class="crow">' + [1, 2, 3, 4].map(function (x) { return meb(x, x === m, isAr); }).join('') + '</div>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    window.P1SIM.matterSort = sim;
  })();


  U.l.push({
    id: 'p1-1-4',
    t: { ar: 'الروابط الكيميائية', en: 'Chemical Bonds' },
    sim: 'bondType', simAt: 2,
    sec: [
      {
        h: { ar: 'لماذا تختلف خواص المواد؟', en: 'Why do substances differ in their properties?' },
        ul: [
          { ar: 'تختلف جزيئات المواد من حولنا في نوع وعدد الذرات وطريقة ارتباطها ببعضها،', en: 'The molecules of substances differ in the kind and number of their atoms and in the way those atoms are bonded.' },
          { ar: 'ويؤدي اختلاف ترابط الذرات ببعضها إلى اختلاف الخواص الفيزيائية والكيميائية لجزيئات المواد الناتجة عنه.', en: 'Different bonding gives different physical and chemical properties.' },
          { ar: 'فمركبا كلوريد الصوديوم NaCl وكلوريد الهيدروجين HCl يحتويان على الكلور، لكن كلوريد الصوديوم صلب لا يتفاعل مع محلول الصودا الكاوية، بينما كلوريد الهيدروجين غاز يتفاعل معه،', en: 'Sodium chloride NaCl and hydrogen chloride HCl both contain chlorine, yet sodium chloride is a solid that does not react with caustic soda solution while hydrogen chloride is a gas that' },
          { ar: 'لأن طريقة الترابط مختلفة.', en: 'does react, because the bonding is different.' },
          { ar: 'ومن أنواع الترابط الكيميائي: الترابط الأيوني والترابط التساهمي.', en: 'The types of chemical bond include the ionic bond and the covalent bond.' }
        ],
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
        ul: [
          { ar: 'ذرة الهيدروجين تحتاج إلى إلكترون واحد ليكون لها نفس التوزيع الإلكتروني للهيليوم، وذرة الكلور تحتاج إلى إلكترون واحد أيضًا ليكون لها نفس التوزيع الإلكتروني للأرجون،', en: 'A hydrogen atom needs one electron to reach the electron distribution of helium, and a chlorine atom also needs one electron to reach that of argon, so each atom shares its single valence' },
          { ar: 'فتشارك كل ذرة منهما بإلكترون التكافؤ المفرد لتكوين رابطة تساهمية أحادية، ويدور زوج الإلكترونات المكون للرابطة حول الذرتين في جزيء المركب التساهمي.', en: 'electron to form a single covalent bond, and the shared electron pair moves around both atoms in the covalent molecule.' },
          { ar: 'ينشأ الترابط التساهمي بين ذرتين لعنصر لافلزي واحد، أو بين ذرتين لعنصرين لافلزيين مختلفين، وقد تكون الرابطة التساهمية أحادية أو ثنائية أو ثلاثية،', en: 'A covalent bond arises between two atoms of the same nonmetal element, or between two atoms of different nonmetal elements.' },
          { ar: 'وتُعبِّر الشرطة بين الذرتين عن الرابطة التساهمية.', en: 'The covalent bond may be single, double or triple, and the dash between the two atoms stands for the covalent bond.' },
          { ar: 'جزيء الهيدروجين H2: رابطة تساهمية أحادية، وجزيء الأكسجين O2: رابطة ثنائية، وجزيء النيتروجين N2: رابطة ثلاثية.', en: 'Hydrogen H2 has a single covalent bond, oxygen O2 a double bond, and nitrogen N2 a triple bond.' },
          { ar: 'في جزيء الماء H2O تشارك ذرة الأكسجين بإلكترونين مع ذرتي هيدروجين، فتتكون رابطان تساهميتان أحاديتان.', en: 'In a water molecule H2O the oxygen atom shares two electrons with two hydrogen atoms, forming two single covalent bonds.' }
        ],
      },
      {
        h: { ar: 'خواص المركبات الأيونية والتساهمية', en: 'Properties of ionic and covalent compounds' },
        ul: [
          { ar: 'معظم المركبات الأيونية تذوب في الماء، ومحاليلها المائية ومصهوراتها توصل التيار الكهربي، وتكون درجات انصهارها وغليانها مرتفعة.', en: 'Most ionic compounds dissolve in water, their solutions and melts conduct electricity, and their melting and boiling points are high.' },
          { ar: 'أما المركبات التساهمية فمعظمها لا يذوب في الماء وعادةً لا توصل التيار الكهربي، ودرجات انصهارها وغليانها منخفضة.', en: 'Most covalent compounds do not dissolve in water, usually do not conduct electricity, and have low melting and boiling points.' }
        ],
      },
      {
        h: { ar: 'خواص ذرة الكربون', en: 'Properties of the carbon atom' },
        ul: [
          { ar: 'يحتوي مستوى الطاقة الأخير في ذرة الكربون على 4 إلكترونات مفردة،', en: 'The outermost level of a carbon atom has 4 single electrons.' },
          { ar: 'وتتميز ذرات الكربون عن باقي ذرات العناصر بقدرتها على الارتباط مع بعضها في المركبات العضوية على هيئة سلاسل متصلة أو سلاسل متفرعة أو في شكل حلقي.', en: 'Carbon atoms are distinguished by their ability to bond with one another in organic compounds as straight chains, branched chains or rings.' },
          { ar: 'ويُعتبر جزيء الميثان CH4 أبسط جزيء لمركب عضوي، وفيه ترتبط ذرة كربون بأربع ذرات هيدروجين بروابط تساهمية أحادية.', en: 'The methane molecule CH4 is the simplest organic molecule: one carbon atom bonded to four hydrogen atoms by single covalent bonds.' }
        ],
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

  /* ---------- تجربة تفاعلية: كوّن الرابطة (أيونية أم تساهمية) ---------- */
  (function () {
    var PAIRS = [
      { a: 'Na', b: 'Cl', av: 1, bv: 7, right: 1, t: ['صوديوم + كلور', 'sodium + chlorine'] },
      { a: 'H', b: 'H', av: 1, bv: 1, right: 2, t: ['هيدروجين + هيدروجين', 'hydrogen + hydrogen'] },
      { a: 'H', b: 'Cl', av: 1, bv: 7, right: 2, t: ['هيدروجين + كلور', 'hydrogen + chlorine'] }
    ];
    function atom(cx, sym, dots, sign, col) {
      var s = '<circle cx="' + cx + '" cy="80" r="34" fill="' + col + '" stroke="#251f21" stroke-width="2"/>';
      s += '<text x="' + cx + '" y="87" font-size="20" font-weight="700" text-anchor="middle" fill="#251f21">' + sym + '</text>';
      for (var i = 0; i < dots; i++) {
        var ang = -Math.PI / 2 + i * (2 * Math.PI / Math.max(8, dots));
        s += '<circle cx="' + (cx + Math.cos(ang) * 46).toFixed(1) + '" cy="' + (80 + Math.sin(ang) * 46).toFixed(1) + '" r="3.6" fill="#2f8fe0"/>';
      }
      if (sign) s += '<text x="' + cx + '" y="34" font-size="16" font-weight="700" text-anchor="middle" fill="' + (sign === '+' ? '#e8554e' : '#2f8fe0') + '">' + sign + '</text>';
      return s;
    }
    function view(st, isAr) {
      var pi = st.p == null ? 0 : st.p, m = st.m || 0, P = PAIRS[pi];
      var s = '<svg viewBox="0 0 320 170" role="img"><rect width="320" height="170" rx="16" fill="#eef7fb"/>';
      s += '<defs><marker id="p1ar" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#f08a24"/></marker></defs>';
      if (m === 1) {
        s += atom(80, P.a, P.av === 1 ? 0 : P.av - 1, '+', '#ffe0dc');
        s += atom(240, P.b, P.bv + 1, '-', '#dcecff');
        s += '<path d="M120 54 Q160 24 200 54" fill="none" stroke="#f08a24" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#p1ar)"/>';
        s += '<text x="160" y="20" font-size="12" text-anchor="middle" fill="#c46a10">' + (isAr ? 'انتقال إلكترون' : 'electron transfer') + '</text>';
      } else if (m === 2) {
        s += atom(110, P.a, P.av, '', '#ffe9f7');
        s += atom(210, P.b, P.bv, '', '#e6f6fb');
        s += '<circle cx="160" cy="80" r="26" fill="none" stroke="#f08a24" stroke-width="2.5" stroke-dasharray="5 4"/>';
        s += '<circle cx="152" cy="80" r="4" fill="#2f8fe0"/><circle cx="168" cy="80" r="4" fill="#2f8fe0"/>';
        s += '<text x="160" y="145" font-size="12" text-anchor="middle" fill="#c46a10">' + (isAr ? 'زوج إلكترونات مشترك' : 'a shared pair of electrons') + '</text>';
      } else {
        s += atom(80, P.a, P.av, '', '#ffe9f7');
        s += atom(240, P.b, P.bv, '', '#e6f6fb');
        s += '<text x="160" y="86" font-size="13" text-anchor="middle" fill="#585254">' + (isAr ? 'اختر نوع الرابطة' : 'pick a bond type') + '</text>';
      }
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>';
    }
    function out(st, isAr) {
      var pi = st.p == null ? 0 : st.p, m = st.m || 0, P = PAIRS[pi], head = '<div class="result">';
      if (!m) return head + '<p class="win">' + (isAr ? 'قرّب الذرتين ثم اختر: نقل إلكترونات أم مشاركتها؟' : 'Bring the two atoms together, then choose: transfer electrons or share them?') + '</p><p>' + (isAr ? 'الفلز يميل إلى فقد إلكترونات واللافلز إلى اكتسابها، أما ذرتا اللافلزين فتشاركان بالإلكترونات.' : 'A metal tends to lose electrons and a nonmetal to gain them; two nonmetal atoms share electrons instead.') + '</p></div>';
      var ok = m === P.right;
      if (pi === 0) {
        return head + '<p class="win">' + (ok ? (isAr ? 'صح: رابطة أيونية' : 'Correct: an ionic bond') : (isAr ? 'مش صح: هنا رابطة أيونية' : 'Not right: this one is ionic')) + '</p>' +
          '<p>' + (isAr ? 'ذرة الصوديوم (2 , 8 , 1) تفقد إلكترونها الأخير فتكوّن أيون صوديوم موجب توزيعه 2 , 8 مثل النيون، وذرة الكلور (2 , 8 , 7) تكتسب هذا الإلكترون فتكوّن أيون كلوريد سالب توزيعه 2 , 8 , 8 مثل الأرجون.' : 'Sodium (2, 8, 1) loses its outer electron and becomes a positive sodium ion with the 2, 8 distribution of neon, and chlorine (2, 8, 7) gains that electron to become a negative chloride ion with the 2, 8, 8 distribution of argon.') + '</p>' +
          '<p>' + (isAr ? 'التجاذب الكهربي بين الأيون الموجب والأيون السالب هو الترابط الأيوني، والمركب الناتج متعادل الشحنة.' : 'The electric attraction between the positive and the negative ion is the ionic bond, and the compound formed is neutral overall.') + '</p></div>';
      }
      var nm = pi === 1 ? (isAr ? 'جزيء الهيدروجين' : 'the hydrogen molecule') : (isAr ? 'جزيء كلوريد الهيدروجين' : 'the hydrogen chloride molecule');
      return head + '<p class="win">' + (ok ? (isAr ? 'صح: رابطة تساهمية أحادية' : 'Correct: a single covalent bond') : (isAr ? 'مش صح: هنا رابطة تساهمية' : 'Not right: this one is covalent')) + '</p>' +
        '<p>' + (isAr ? 'كل ذرة تحتاج إلكترونًا واحدًا لتصل إلى توزيع الغاز النبيل الأقرب، فتشارك كل ذرة بإلكترون التكافؤ المفرد لتكوين ' + nm + '.' : 'Each atom needs one more electron to reach the nearest noble gas distribution, so each shares its single valence electron to form ' + nm + '.') + '</p>' +
        '<p>' + (isAr ? 'زوج الإلكترونات المكوّن للرابطة يدور حول الذرتين، وتنشأ الرابطة التساهمية بين ذرتي لافلز واحد أو لافلزين مختلفين.' : 'The bonding pair of electrons moves around both atoms, and a covalent bond forms between two atoms of the same nonmetal or of two different nonmetals.') + '</p></div>';
    }
    function pb(pi, on, isAr) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="bondType" data-p1pick="p,m" data-v="' + pi + ',0">' + PAIRS[pi].t[isAr ? 0 : 1] + '</button>'; }
    function mb(val, on, isAr) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="bondType" data-p1pick="m" data-v="' + val + '">' + (val === 1 ? (isAr ? 'نقل إلكترونات' : 'transfer electrons') : (isAr ? 'مشاركة إلكترونات' : 'share electrons')) + '</button>'; }
    var sim = function (st, isAr) {
      var pi = st.p == null ? 0 : st.p, m = st.m || 0;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: كوّن رابطة بين ذرتين' : 'Try it: form a bond between two atoms') + '</p>' +
        '<div class="crow">' + [0, 1, 2].map(function (x) { return pb(x, x === pi, isAr); }).join('') + '</div>' +
        '<div class="crow">' + [1, 2].map(function (x) { return mb(x, x === m, isAr); }).join('') + '</div>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    window.P1SIM.bondType = sim;
  })();


  /* ---------- تجربة تفاعلية: بناء الذرة ونظائر الهيدروجين ---------- */
  (function () {
    var NM = { 1: ['هيدروجين', 'Hydrogen'], 2: ['هيليوم', 'Helium'], 3: ['ليثيوم', 'Lithium'], 4: ['بريليوم', 'Beryllium'], 5: ['بورون', 'Boron'], 6: ['كربون', 'Carbon'], 7: ['نيتروجين', 'Nitrogen'], 8: ['أكسجين', 'Oxygen'], 9: ['فلور', 'Fluorine'], 10: ['نيون', 'Neon'], 11: ['صوديوم', 'Sodium'], 12: ['ماغنسيوم', 'Magnesium'], 13: ['ألومنيوم', 'Aluminium'], 14: ['سيليكون', 'Silicon'], 15: ['فوسفور', 'Phosphorus'], 16: ['كبريت', 'Sulphur'], 17: ['كلور', 'Chlorine'], 18: ['أرجون', 'Argon'], 19: ['بوتاسيوم', 'Potassium'], 20: ['كالسيوم', 'Calcium'] };
    function dist(e) { var cap = [2, 8, 18, 32], out = [], left = e; for (var i = 0; i < 4; i++) { var c = Math.min(cap[i], left); out.push(c); left -= c; } return out; }
    function iso(p, n, isAr) {
      if (p !== 1) return '';
      if (n === 0) return isAr ? 'البروتيوم' : 'Protium';
      if (n === 1) return isAr ? 'الديوتيريوم' : 'Deuterium';
      if (n === 2) return isAr ? 'التريتيوم' : 'Tritium';
      return '';
    }
    function view(st, isAr) {
      var p = st.p == null ? 1 : st.p, n = st.n == null ? 0 : st.n, d = dist(p);
      var s = '<svg viewBox="0 0 320 230" role="img"><rect width="320" height="230" rx="16" fill="#eef7fb"/>';
      var R = [46, 80, 114, 146];
      d.forEach(function (c, i) {
        if (!c) return;
        s += '<circle cx="160" cy="115" r="' + R[i] + '" fill="none" stroke="#9bb7c6" stroke-width="1.5" stroke-dasharray="4 5"/>';
        s += '<g class="p1s-spin" style="transform-box:view-box;transform-origin:160px 115px;animation-duration:' + (9 + i * 4) + 's">';
        for (var j = 0; j < c; j++) {
          var a = j * 2 * Math.PI / c + i * .5;
          s += '<circle cx="' + (160 + Math.cos(a) * R[i]).toFixed(1) + '" cy="' + (115 + Math.sin(a) * R[i]).toFixed(1) + '" r="5" fill="#2f8fe0"/>';
        }
        s += '</g>';
        s += '<text x="' + (160 + R[i]) + '" y="' + (115 - R[i] - 4) + '" font-size="11" fill="#585254" text-anchor="middle">' + ['K', 'L', 'M', 'N'][i] + ' ' + c + '</text>';
      });
      s += '<circle cx="160" cy="115" r="30" fill="#e8554e" opacity=".9" class="p1s-pulse"/>';
      var np = Math.min(p, 8), nn = Math.min(n, 8), k;
      for (k = 0; k < np; k++) { var a1 = k * Math.PI / 4; s += '<circle cx="' + (160 + Math.cos(a1) * 14).toFixed(1) + '" cy="' + (115 + Math.sin(a1) * 14).toFixed(1) + '" r="6.5" fill="#fff"/>'; }
      for (k = 0; k < nn; k++) { var a2 = k * Math.PI / 4 + .45; s += '<circle cx="' + (160 + Math.cos(a2) * 14).toFixed(1) + '" cy="' + (115 + Math.sin(a2) * 14).toFixed(1) + '" r="6.5" fill="#19b5a5"/>'; }
      s += '</svg>';
      return '<div class="stage" dir="ltr">' + s + '</div>' +
        '<p class="p1s-legend">' + (isAr ? 'أبيض: بروتونات • أخضر: نيوترونات • أزرق: إلكترونات في مستويات الطاقة' : 'White: protons • green: neutrons • blue: electrons in the energy levels') + '</p>';
    }
    function out(st, isAr) {
      var p = st.p == null ? 1 : st.p, n = st.n == null ? 0 : st.n, d = dist(p).filter(function (c) { return c; });
      var A = p + n, name = NM[p] ? NM[p][isAr ? 0 : 1] : '', is = iso(p, n, isAr);
      var t = '<div class="result"><p class="win">' + (isAr ? 'عدد البروتونات (العدد الذري) = ' : 'Protons (atomic number) = ') + p +
        ' • ' + (isAr ? 'النيوترونات = ' : 'Neutrons = ') + n + ' • ' + (isAr ? 'العدد الكتلي = ' : 'Mass number = ') + A + '</p>' +
        '<p>' + (isAr ? 'عدد الإلكترونات = ' + p + ' لأن الذرة متعادلة كهربيًا، وتوزيعها: ' : 'Electrons = ' + p + ' because the atom is neutral, distributed: ') + d.join(' , ') +
        (name ? ' • ' + name : '') + (is ? ' • ' + is : '') + '</p>' +
        '<p>' + (isAr ? 'العدد الكتلي = البروتونات + النيوترونات، وعدد النيوترونات = العدد الكتلي − العدد الذري. إضافة نيوترونات لا تغيّر نوع العنصر بل تعطيك نظيرًا آخر له.' : 'Mass number = protons + neutrons, so neutrons = mass number − atomic number. Adding neutrons keeps the element the same but gives a different isotope.') + '</p></div>';
      return t;
    }
    function b(key, val, label, on) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p1sim="atomBuild" data-p1pick="' + key + '" data-v="' + val + '">' + label + '</button>'; }
    var sim = function (st, isAr) {
      var p = st.p == null ? 1 : st.p, n = st.n == null ? 0 : st.n;
      return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: ابنِ ذرة وشاهد النظائر' : 'Try it: build an atom and see its isotopes') + '</p>' +
        '<div class="crow">' + b('p', Math.max(1, p - 1), isAr ? 'بروتون أقل' : 'fewer protons') + b('p', Math.min(20, p + 1), isAr ? 'بروتون أكثر' : 'more protons') + '</div>' +
        '<div class="crow">' + b('n', Math.max(0, n - 1), isAr ? 'نيوترون أقل' : 'fewer neutrons') + b('n', Math.min(30, n + 1), isAr ? 'نيوترون أكثر' : 'more neutrons') + '</div>' +
        '<div class="crow">' + b('p,n', '1,0', isAr ? 'بروتيوم' : 'protium', p === 1 && n === 0) + b('p,n', '1,1', isAr ? 'ديوتيريوم' : 'deuterium', p === 1 && n === 1) + b('p,n', '1,2', isAr ? 'تريتيوم' : 'tritium', p === 1 && n === 2) + '</div>' +
        '<div data-p1view>' + view(st, isAr) + '</div><div data-p1out>' + out(st, isAr) + '</div></div>';
    };
    sim.view = view; sim.out = out;
    window.P1SIM.atomBuild = sim;
  })();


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
  /* ===== p1-1-1 تركيب الذرة ونظائر الهيدروجين ===== */
  var NM = { 1: ['هيدروجين', 'Hydrogen'], 2: ['هيليوم', 'Helium'], 3: ['ليثيوم', 'Lithium'], 4: ['بريليوم', 'Beryllium'], 5: ['بورون', 'Boron'], 6: ['كربون', 'Carbon'], 7: ['نيتروجين', 'Nitrogen'], 8: ['أكسجين', 'Oxygen'], 9: ['فلور', 'Fluorine'], 10: ['نيون', 'Neon'], 11: ['صوديوم', 'Sodium'], 12: ['ماغنسيوم', 'Magnesium'], 13: ['ألومنيوم', 'Aluminium'], 14: ['سيليكون', 'Silicon'], 15: ['فوسفور', 'Phosphorus'], 16: ['كبريت', 'Sulphur'], 17: ['كلور', 'Chlorine'], 18: ['أرجون', 'Argon'], 19: ['بوتاسيوم', 'Potassium'], 20: ['كالسيوم', 'Calcium'] };
  function isoName(p, n, ar) {
    if (p !== 1) return '';
    if (n === 0) return ar ? 'بروتيوم' : 'protium';
    if (n === 1) return ar ? 'ديوتيريوم' : 'deuterium';
    if (n === 2) return ar ? 'تريتيوم' : 'tritium';
    return '';
  }
  X.set('atomBuild', {
    title: ['تركيب الذرة ونظائر الهيدروجين', 'Structure of the atom and hydrogen isotopes'],
    vb: '0 0 320 224',
    alt: ['مخطط ذرة: النواة ومستويات الطاقة والإلكترونات', 'Atom diagram: nucleus, energy levels and electrons'],
    body: function (st, ar) {
      var p = st.p == null ? 1 : st.p, n = st.n == null ? 0 : st.n, d = dist(p), cx = 92, cy = 100, s = '';
      s += atomSvg(cx, cy, d, { r0: 25, dr: 16, sp: 0.5, maxE: 10, re: 3.1 });
      s += '<circle class="p1x-halo" cx="' + cx + '" cy="' + cy + '" r="19" fill="none" stroke="' + C.green + '" stroke-width="1.2" opacity=".45"/>';
      s += '<g class="p1x-nuc">' + nucleus(cx, cy, p, n, 5.2) + '</g>';
      d.forEach(function (c, i) {
        if (!c) return;
        var r = 25 + i * 16;
        s += '<text class="p1x-ann" x="' + (cx + r * 0.7).toFixed(1) + '" y="' + (cy - r * 0.7 - 2).toFixed(1) + '" font-size="8.4" font-weight="700" fill="' + C.soft + '" text-anchor="start">' + ['K', 'L', 'M', 'N'][i] + ' ' + c + '</text>';
      });
      s += infoBox(176, 14, 134, [
        [ar ? 'العدد الذري Z' : 'atomic no. Z', String(p)],
        [ar ? 'النيوترونات N' : 'neutrons N', String(n)],
        [ar ? 'العدد الكتلي A' : 'mass no. A', String(p + n), C.green],
        [ar ? 'الإلكترونات' : 'electrons', String(p)],
        [ar ? 'التوزيع' : 'distribution', d.filter(function (x) { return x; }).join(' , ')],
        [ar ? 'العنصر' : 'element', NM[p] ? NM[p][ar ? 0 : 1] : ''],
        [ar ? 'النظير' : 'isotope', isoName(p, n, ar) || '—']
      ], { lh: 15, fv: 11 });
      s += legend([[C.red, ar ? 'بروتون' : 'proton'], ['#5b6b78', ar ? 'نيوترون' : 'neutron'], [C.blue, ar ? 'إلكترون' : 'electron']], 203, 14);
      return s;
    },
    rows: function (st, ar) {
      var p = st.p == null ? 1 : st.p, n = st.n == null ? 0 : st.n;
      return row(ar ? 'البروتونات (تحدد نوع العنصر)' : 'protons (fix the element)',
        btn('atomBuild', 'p', Math.max(1, p - 1), ar ? 'بروتون أقل' : 'one proton fewer') +
        btn('atomBuild', 'p', Math.min(20, p + 1), ar ? 'بروتون أكثر' : 'one proton more')) +
        row(ar ? 'النيوترونات (تحدد النظير)' : 'neutrons (fix the isotope)',
          btn('atomBuild', 'n', Math.max(0, n - 1), ar ? 'نيوترون أقل' : 'one neutron fewer') +
          btn('atomBuild', 'n', Math.min(24, n + 1), ar ? 'نيوترون أكثر' : 'one neutron more')) +
        row(ar ? 'نظائر الهيدروجين' : 'hydrogen isotopes',
          btn('atomBuild', 'p,n', '1,0', ar ? 'بروتيوم' : 'protium', p === 1 && n === 0) +
          btn('atomBuild', 'p,n', '1,1', ar ? 'ديوتيريوم' : 'deuterium', p === 1 && n === 1) +
          btn('atomBuild', 'p,n', '1,2', ar ? 'تريتيوم' : 'tritium', p === 1 && n === 2));
    },
    tick: function (el, sec) {
      spin(el, sec);
      var nx = el.querySelector('.p1x-nuc');
      if (nx) nx.setAttribute('transform', 'translate(' + (0.5 * Math.sin(sec * 2.6)).toFixed(2) + ',' + (0.4 * Math.cos(sec * 2.1)).toFixed(2) + ')');
      var h = el.querySelector('.p1x-halo');
      if (h) { h.setAttribute('r', (18 + 5 * K.pulse(sec, 2.6)).toFixed(1)); h.setAttribute('opacity', (0.34 - 0.2 * K.pulse(sec, 2.6)).toFixed(2)); }
      K.op(el, '.p1x-ann', Math.min(1, sec * 2.2).toFixed(2));
    },
    snd: function (key) {
      if (key === 'p') X.tone(520, 0.07, 'sine', 0.045);
      else if (key === 'n') X.tone(370, 0.07, 'triangle', 0.04);
      else { X.tone(440, 0.09, 'sine', 0.045); setTimeout(function () { X.tone(660, 0.11, 'sine', 0.04); }, 90); }
    },
    quiz: [
      Q('ذرة عنصر عددها الذري 11 وعدد النيوترونات فيها 12. ما عددها الكتلي وعدد إلكتروناتها؟',
        'An atom has atomic number 11 and 12 neutrons. What are its mass number and its number of electrons?',
        'العدد الكتلي 23 وعدد الإلكترونات 11', 'mass number 23 and 11 electrons',
        'العدد الكتلي 11 وعدد الإلكترونات 12', 'mass number 11 and 12 electrons',
        'العدد الكتلي 23 وعدد الإلكترونات 12', 'mass number 23 and 12 electrons', 0,
        'العدد الكتلي = البروتونات + النيوترونات = 11 + 12 = 23، وعدد الإلكترونات يساوي عدد البروتونات لأن الذرة متعادلة كهربيًا.',
        'Mass number = protons + neutrons = 11 + 12 = 23, and the electrons equal the protons because the atom is neutral.'),
      Q('ذرات النظائر هي ذرات العنصر نفسه. فيمَ تختلف ذرتا الديوتيريوم والتريتيوم؟',
        'Isotopes are atoms of the same element. How do deuterium and tritium differ?',
        'في عدد النيوترونات فقط', 'in the number of neutrons only',
        'في عدد البروتونات', 'in the number of protons',
        'في عدد الإلكترونات', 'in the number of electrons', 0,
        'إضافة نيوترونات لا تغيّر نوع العنصر بل تعطي نظيرًا آخر له، فيختلف العدد الكتلي ويبقى العدد الذري كما هو.',
        'Adding neutrons does not change the element but gives another isotope of it: the mass number changes while the atomic number stays the same.')
    ]
  });
  /* ===== p1-1-2 موقع العنصر في الجدول الدوري ===== */
  var ELS = {
    Li: { z: 3, d: [2, 1], g: 1, v: 1 }, C: { z: 6, d: [2, 4], g: 14, v: 4 }, O: { z: 8, d: [2, 6], g: 16, v: 2 },
    Na: { z: 11, d: [2, 8, 1], g: 1, v: 1 }, Cl: { z: 17, d: [2, 8, 7], g: 17, v: 1 }, Ar: { z: 18, d: [2, 8, 8], g: 18, v: 0 }
  };
  var ELORDER = ['Li', 'C', 'O', 'Na', 'Cl', 'Ar'], GP = [1, 2, 13, 14, 15, 16, 17, 18];
  X.set('periodicPick', {
    title: ['موقع العنصر في الجدول الدوري', 'An element\'s place in the periodic table'],
    vb: '0 0 320 224',
    alt: ['مخطط ذرة بجانب مربع في الجدول الدوري يحدد الدورة والمجموعة', 'An atom diagram beside a periodic-table cell marking period and group'],
    body: function (st, ar) {
      var k = st.el || 'Na', e = ELS[k] || ELS.Na, pd = st.pd || 0, gp = st.gp || 0, s = '', i, j;
      var cx = 74, cy = 82, d = e.d, outer = d.length - 1;
      s += atomSvg(cx, cy, d, { r0: 24, dr: 15, sp: 0.42, maxE: 10, re: 3 });
      s += '<g class="p1x-nuc">' + nucleus(cx, cy, e.z, 0, 4.6) + '</g>';
      s += '<text class="p1x-ann" x="' + cx + '" y="' + (cy - 24 - 15 * outer - 8) + '" font-size="8.6" font-weight="700" fill="' + C.soft + '">' + (ar ? 'التوزيع ' : 'distribution ') + d.join(' , ') + '</text>';
      /* جدول مصغّر: 3 دورات × 8 مجموعات */
      var gx = 168, gy = 40, cw = 17, ch = 17;
      s += K.rc(gx - 2, gy - 2, cw * 8 + 4, ch * 3 + 4, { fill: '#fff', stroke: '#c9d3da', sw: 1.1, rx: 3 });
      for (i = 0; i < 3; i++) {
        for (j = 0; j < 8; j++) {
          s += K.rc(gx + j * cw, gy + i * ch, cw - 1.5, ch - 1.5, { fill: '#f2f5f7', stroke: '#dfe5ea', sw: 0.8, rx: 1.5 });
        }
        s += K.t(gx - 8, gy + i * ch + 12, String(i + 1), { fs: 8.5, fw: 700, fill: C.soft });
      }
      for (j = 0; j < 8; j++) s += K.t(gx + j * cw + (cw - 1.5) / 2, gy - 6, String(GP[j]), { fs: 7.6, fw: 700, fill: C.soft });
      /* نطاقات الاختيار */
      if (pd) s += '<rect class="p1x-band" x="' + (gx - 1) + '" y="' + (gy + (pd - 1) * ch) + '" width="' + (cw * 8 + 2) + '" height="' + (ch - 1.5) + '" rx="2" fill="' + C.blue + '" opacity=".16"/>';
      if (gp) {
        var gi = GP.indexOf(gp);
        if (gi >= 0) s += '<rect class="p1x-band" x="' + (gx + gi * cw) + '" y="' + (gy - 1) + '" width="' + (cw - 1.5) + '" height="' + (ch * 3 + 2) + '" rx="2" fill="' + C.green + '" opacity=".16"/>';
      }
      /* خلية العنصر الحقيقية */
      var ti = d.length - 1, tj = GP.indexOf(e.g);
      if (tj >= 0) {
        s += '<rect class="p1x-cell" x="' + (gx + tj * cw) + '" y="' + (gy + ti * ch) + '" width="' + (cw - 1.5) + '" height="' + (ch - 1.5) + '" rx="2" fill="' + C.green + '" opacity=".9"/>';
        s += '<text x="' + (gx + tj * cw + (cw - 1.5) / 2) + '" y="' + (gy + ti * ch + 11.5) + '" font-size="8.4" font-weight="800" fill="#fff" text-anchor="middle">' + k + '</text>';
      }
      s += K.t(gx + cw * 4, gy + ch * 3 + 15, ar ? 'المجموعة ←' : 'group →', { fs: 9, fw: 700, fill: C.line });
      s += '<text x="' + (gx - 22) + '" y="' + (gy + ch * 1.5) + '" font-size="9" font-weight="700" fill="' + C.line + '" text-anchor="middle" transform="rotate(-90 ' + (gx - 22) + ' ' + (gy + ch * 1.5) + ')">' + (ar ? 'الدورة' : 'period') + '</text>';
      /* لوحة أسفل الرسم */
      s += infoBox(12, 152, 296, [
        [ar ? 'العنصر' : 'element', k + ' · ' + (ar ? 'العدد الذري ' : 'Z = ') + e.z],
        [ar ? 'إلكترونات المستوى الأخير' : 'outermost electrons', String(e.d[outer])],
        [ar ? 'التكافؤ' : 'valency', String(e.v)]
      ], { lh: 15, fv: 11 });
      return s;
    },
    rows: function (st, ar) {
      var k = st.el || 'Na', pd = st.pd || 0, gp = st.gp || 0;
      return row(ar ? 'العنصر' : 'element', ELORDER.map(function (x) { return btn('periodicPick', 'el,pd,gp', x + ',0,0', x, x === k); }).join('')) +
        row(ar ? 'الدورة' : 'period', [1, 2, 3].map(function (x) { return btn('periodicPick', 'pd', x, ar ? 'الدورة ' + x : 'period ' + x, x === pd); }).join('')) +
        row(ar ? 'المجموعة' : 'group', GP.map(function (x) { return btn('periodicPick', 'gp', x, String(x), x === gp); }).join(''));
    },
    tick: function (el, sec) {
      spin(el, sec);
      K.op(el, '.p1x-band', Math.min(1, sec * 1.8).toFixed(2));
      var c = el.querySelector('.p1x-cell');
      if (c) c.setAttribute('opacity', (0.62 + 0.34 * K.pulse(sec, 2.4)).toFixed(2));
      K.op(el, '.p1x-ann', Math.min(1, sec * 2.4).toFixed(2));
    },
    snd: function (key) {
      if (key === 'pd') X.tone(300, 0.08, 'triangle', 0.04);
      else if (key === 'gp') X.tone(480, 0.08, 'triangle', 0.04);
      else { X.tone(430, 0.07, 'sine', 0.04); setTimeout(function () { X.tone(640, 0.09, 'sine', 0.035); }, 80); }
    },
    quiz: [
      Q('عنصر توزيعه الإلكتروني 2 , 8 , 7. في أي دورة وأي مجموعة يقع؟',
        'An element has the distribution 2, 8, 7. Which period and group is it in?',
        'الدورة 3 والمجموعة 17', 'period 3, group 17',
        'الدورة 3 والمجموعة 7', 'period 3, group 7',
        'الدورة 7 والمجموعة 3', 'period 7, group 3', 0,
        'رقم الدورة = عدد مستويات الطاقة المشغولة = 3، ورقم المجموعة = عدد إلكترونات المستوى الأخير = 7 أي المجموعة 17.',
        'The period equals the occupied levels, 3, and the group equals the outermost electrons, 7, which is group 17.'),
      Q('تتشابه عناصر المجموعة الواحدة في الخواص الكيميائية. ما السبب؟',
        'Elements of one group share chemical properties. Why?',
        'لتساوي عدد إلكترونات مستوى الطاقة الأخير في ذراتها', 'because their outermost level holds the same number of electrons',
        'لتساوي عدد النيوترونات في أنويتها', 'because their nuclei hold the same number of neutrons',
        'لتساوي كتلتها الذرية', 'because their atomic masses are equal', 0,
        'التكافؤ يعتمد على إلكترونات المستوى الأخير، وتساويها في المجموعة يجعل الخواص الكيميائية متشابهة.',
        'Valency depends on the outermost electrons; equal numbers of them in a group make the chemical properties similar.')
    ]
  });
  /* ===== p1-1-3 فصل مكونات المخاليط ===== */
  var MIX = [
    { ar: 'رمل وماء', en: 'sand and water', right: 1 },
    { ar: 'ملح وماء', en: 'salt and water', right: 2 },
    { ar: 'برادة حديد ورمل', en: 'iron filings and sand', right: 3 },
    { ar: 'أكسيد الزئبق', en: 'mercury oxide', right: 4 }
  ];
  var MTH = ['', ['ترشيح', 'filtration'], ['تبخير وتكثيف', 'evaporation'], ['فصل مغناطيسي', 'magnetic separation'], ['تسخين', 'heating']];
  function beaker(x, y, w, h, fill) {
    var s = '<path d="M' + x + ' ' + y + ' L' + x + ' ' + (y + h - 10) + ' Q' + x + ' ' + (y + h) + ' ' + (x + 10) + ' ' + (y + h) + ' L' + (x + w - 10) + ' ' + (y + h) + ' Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w) + ' ' + (y + h - 10) + ' L' + (x + w) + ' ' + y + '" fill="#fff" stroke="#9aa8b3" stroke-width="2"/>';
    if (fill) s += '<path d="M' + (x + 3) + ' ' + (y + 30) + ' L' + (x + 3) + ' ' + (y + h - 11) + ' Q' + (x + 3) + ' ' + (y + h - 3) + ' ' + (x + 13) + ' ' + (y + h - 3) + ' L' + (x + w - 13) + ' ' + (y + h - 3) + ' Q' + (x + w - 3) + ' ' + (y + h - 3) + ' ' + (x + w - 3) + ' ' + (y + h - 11) + ' L' + (x + w - 3) + ' ' + (y + 30) + ' Z" fill="' + fill + '"/>';
    return s;
  }
  function grains(kind, n, x, y, w, h, cls) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var px = x + ((i * 37) % w), py = y + ((i * 23) % h);
      if (kind === 'sand') s += K.ci(px, py, 1.9, { fill: '#b08a58', cls: cls });
      else if (kind === 'iron') s += '<rect class="' + (cls || '') + '" x="' + px + '" y="' + py + '" width="4" height="1.4" fill="#3f4a54"/>';
      else s += K.ci(px, py, 1.3, { fill: '#ffffff', op: .9, cls: cls });
    }
    return s;
  }
  X.set('matterSort', {
    title: ['فصل مكونات المخلوط', 'Separating the parts of a mixture'],
    vb: '0 0 320 226',
    alt: ['مخطط: إناء به مخلوط وجهاز الفصل المختار', 'Diagram: a vessel holding the mixture beside the chosen separation apparatus'],
    body: function (st, ar) {
      var mi = st.mx == null ? 0 : st.mx, m = st.m || 0, s = '', i;
      s += K.t(64, 14, ar ? 'المخلوط' : 'the mixture', { fs: 10, fw: 700, fill: C.line });
      s += beaker(22, 22, 84, 92, mi === 3 ? null : '#e8f1f7');
      if (mi === 0) s += grains('sand', 22, 30, 74, 68, 32, 'p1x-g1');
      if (mi === 1) s += grains('salt', 20, 30, 62, 68, 44, 'p1x-g1');
      if (mi === 2) { s += grains('sand', 16, 30, 76, 68, 30, 'p1x-g1'); s += grains('iron', 12, 32, 70, 62, 34, 'p1x-iron'); }
      if (mi === 3) s += '<rect x="34" y="96" width="60" height="14" rx="2" fill="#b4432f"/><rect x="34" y="96" width="60" height="5" rx="2" fill="#8d2f28"/>';
      s += K.t(64, 132, ar ? MIX[mi].ar : MIX[mi].en, { fs: 10.5, fw: 700, fill: C.ink });
      /* الجهاز على اليمين حسب الطريقة */
      var lx = 150;
      s += K.rc(lx - 6, 8, 168, 118, { fill: '#fbfcfd', stroke: '#e0e6ea', sw: 1, rx: 4 });
      s += K.t(lx + 78, 22, m ? (ar ? 'الطريقة: ' + MTH[m][0] : 'method: ' + MTH[m][1]) : (ar ? 'اختر طريقة الفصل' : 'pick a method'), { fs: 10.5, fw: 700, fill: m ? C.green : C.soft });
      if (m === 1) {
        s += K.pa('M' + (lx + 30) + ' 34 L' + (lx + 78) + ' 34 L' + (lx + 62) + ' 70 L' + (lx + 46) + ' 70 Z', { fill: '#eef4f8', stroke: '#8a97a3', sw: 1.6 });
        s += K.pa('M' + (lx + 34) + ' 38 L' + (lx + 56) + ' 66 L' + (lx + 52) + ' 66 Z', { fill: '#f7fafc', stroke: '#c9d3da', sw: 1 });
        s += K.rc(lx + 44, 70, 16, 12, { fill: '#eef4f8', stroke: '#8a97a3', sw: 1.4 });
        s += beaker(lx + 26, 84, 52, 36, '#dfeef8');
        for (i = 0; i < 4; i++) s += K.ci(lx + 52, 74, 1.8, { fill: C.blue, cls: 'p1x-drop', op: .8 });
        s += K.t(lx + 52, 108, ar ? 'ماء صافٍ' : 'clear water', { fs: 9, fw: 600, fill: C.line });
      } else if (m === 2) {
        s += K.pa('M' + (lx + 30) + ' 58 Q' + (lx + 78) + ' 84 ' + (lx + 126) + ' 58', { fill: 'none', stroke: '#8a97a3', sw: 2 });
        s += K.pa('M' + (lx + 30) + ' 58 Q' + (lx + 78) + ' 96 ' + (lx + 126) + ' 58 Z', { fill: '#cfe4f2', stroke: '#8a97a3', sw: 1.2, op: .85 });
        for (i = 0; i < 5; i++) s += K.ci(lx + 46 + i * 16, 80, 1.6, { fill: C.blue, cls: 'p1x-vap', op: .0 });
        s += K.ln(lx + 62, 96, lx + 94, 96, { stroke: '#8a97a3', sw: 2 });
        s += '<path class="p1x-flame" d="M' + (lx + 78) + ' 96 q-6 10 0 16 q6 -6 0 -16" fill="#a05a2c" opacity=".85"/>';
        s += K.t(lx + 78, 124, ar ? 'بخار ثم تكثيف' : 'vapour then condensation', { fs: 9, fw: 600, fill: C.line });
      } else if (m === 3) {
        s += '<g class="p1x-mag"><rect x="' + (lx + 46) + '" y="40" width="64" height="18" rx="3" fill="#9c3b34"/><rect x="' + (lx + 46) + '" y="40" width="32" height="18" rx="3" fill="#2f6f9f"/><text x="' + (lx + 62) + '" y="53" font-size="9" fill="#fff" text-anchor="middle">N</text><text x="' + (lx + 94) + '" y="53" font-size="9" fill="#fff" text-anchor="middle">S</text></g>';
        s += '<g class="p1x-fly">' + grains('iron', 8, lx + 50, 74, 56, 16) + '</g>';
        s += K.t(lx + 78, 108, ar ? 'الحديد ينجذب والرمل يبقى' : 'iron is pulled out, sand stays', { fs: 9, fw: 600, fill: C.line });
      } else if (m === 4) {
        s += K.pa('M' + (lx + 56) + ' 34 L' + (lx + 100) + ' 34 L' + (lx + 100) + ' 84 Q' + (lx + 78) + ' 96 ' + (lx + 56) + ' 84 Z', { fill: '#f0f4f7', stroke: '#8a97a3', sw: 1.6 });
        s += '<g class="p1x-drop2">' + K.ci(lx + 78, 78, 2.6, { fill: '#b4432f' }) + K.ci(lx + 70, 70, 2.2, { fill: '#b4432f' }) + '</g>';
        for (i = 0; i < 3; i++) s += K.ci(lx + 66 + i * 12, 58, 1.8, { fill: '#2f6f9f', cls: 'p1x-vap' });
        s += '<path class="p1x-flame" d="M' + (lx + 78) + ' 100 q-7 11 0 18 q7 -7 0 -18" fill="#a05a2c" opacity=".85"/>';
        s += K.t(lx + 78, 126, ar ? 'زئبق + أكسجين' : 'mercury + oxygen', { fs: 9, fw: 600, fill: C.line });
      }
      s += infoBox(12, 148, 296, [
        [ar ? 'نوع المخلوط' : 'mixture type', mi === 3 ? (ar ? 'مركب' : 'compound') : (mi === 1 ? (ar ? 'متجانس' : 'homogeneous') : (ar ? 'غير متجانس' : 'heterogeneous'))],
        [ar ? 'الطريقة المناسبة' : 'suitable method', ar ? MTH[MIX[mi].right][0] : MTH[MIX[mi].right][1], C.green],
        [ar ? 'الطريقة المختارة' : 'chosen method', m ? (ar ? MTH[m][0] : MTH[m][1]) : '—', m ? (m === MIX[mi].right ? C.green : C.red) : C.soft]
      ], { lh: 16, fv: 11 });
      return s;
    },
    rows: function (st, ar) {
      var mi = st.mx == null ? 0 : st.mx, m = st.m || 0;
      return row(ar ? 'المخلوط' : 'mixture', MIX.map(function (x, i) { return btn('matterSort', 'mx,m', i + ',0', ar ? x.ar : x.en, i === mi); }).join('')) +
        row(ar ? 'طريقة الفصل' : 'separation method', [1, 2, 3, 4].map(function (x) { return btn('matterSort', 'm', x, ar ? MTH[x][0] : MTH[x][1], x === m); }).join(''));
    },
    tick: function (el, sec) {
      K.at(el, '.p1x-g1', { opacity: (0.75 + 0.2 * K.pulse(sec, 2.2)).toFixed(2) });
      var d = el.querySelectorAll('.p1x-drop'), i;
      for (i = 0; i < d.length; i++) {
        var p = ((sec * 0.5 + i * 0.25) % 1);
        d[i].setAttribute('cy', (74 + p * 26).toFixed(1));
        d[i].setAttribute('opacity', (0.85 - p * 0.5).toFixed(2));
      }
      var v = el.querySelectorAll('.p1x-vap'), j;
      for (j = 0; j < v.length; j++) {
        var q = ((sec * 0.34 + j * 0.2) % 1);
        v[j].setAttribute('cy', (78 - q * 30).toFixed(1));
        v[j].setAttribute('opacity', (q < 0.15 ? q / 0.15 : 1 - q).toFixed(2));
      }
      var f = el.querySelector('.p1x-flame');
      if (f) f.setAttribute('transform', 'translate(0,' + (-1.2 * K.pulse(sec, 0.7)).toFixed(2) + ') scale(1,' + (0.94 + 0.1 * K.pulse(sec, 0.9)).toFixed(3) + ')');
      var mg = el.querySelector('.p1x-mag');
      if (mg) mg.setAttribute('transform', 'translate(0,' + (6 + 4 * K.pulse(sec, 2)).toFixed(1) + ')');
      var fly = el.querySelector('.p1x-fly');
      if (fly) fly.setAttribute('transform', 'translate(0,' + (-6 - 6 * K.pulse(sec, 2)).toFixed(1) + ')');
      var dp = el.querySelector('.p1x-drop2');
      if (dp) dp.setAttribute('transform', 'translate(0,' + (2 * K.pulse(sec, 1.4)).toFixed(1) + ')');
    },
    snd: function (key, val, st) {
      if (key === 'm') {
        if (val === '2') { X.hum(160, 0.03, 'matterSort'); X.tone(520, 0.09, 'sine', 0.03); }
        else if (val === '1') { X.humStop(); X.tone(600, 0.06, 'sine', 0.03); setTimeout(function () { X.tone(460, 0.08, 'sine', 0.025); }, 130); }
        else if (val === '3') { X.humStop(); X.tone(240, 0.12, 'triangle', 0.05, 180); }
        else { X.humStop(); X.tone(200, 0.2, 'triangle', 0.04, 320); }
      } else { X.humStop(); X.tone(340, 0.06, 'sine', 0.03); }
    },
    quiz: [
      Q('مخلوط الرمل والماء مخلوط غير متجانس. ما الطريقة الفيزيائية المناسبة لفصل مكوناته؟',
        'Sand in water is a heterogeneous mixture. Which physical method separates it?',
        'الترشيح', 'filtration',
        'التبخير والتكثيف', 'evaporation and condensation',
        'الفصل المغناطيسي', 'magnetic separation', 0,
        'الرمل لا يذوب في الماء فيبقى على ورقة الترشيح ويمر الماء عبرها، ولهذا يُفصل الترشيح المخاليط غير المتجانسة.',
        'Sand does not dissolve, so it stays on the filter paper while the water passes through: filtration separates heterogeneous mixtures.'),
      Q('لماذا لا يُفصل أكسيد الزئبق بالترشيح؟',
        'Why is mercury oxide not separated by filtration?',
        'لأنه مركب تُفصل مكوناته بطرق كيميائية مثل التسخين', 'because it is a compound whose parts need a chemical method such as heating',
        'لأنه مخلوط متجانس', 'because it is a homogeneous mixture',
        'لأنه مادة مغناطيسية', 'because it is magnetic', 0,
        'أكسيد الزئبق مركب وليس مخلوطًا: عنصراه متحدان كيميائيًا، ويُفصلان بالتسخين إلى الزئبق والأكسجين.',
        'Mercury oxide is a compound, not a mixture: its elements are chemically combined and are separated by heating into mercury and oxygen.')
    ]
  });
  /* ===== p1-1-4 الروابط الأيونية والتساهمية ===== */
  var PAIRS = [
    { a: 'Na', b: 'Cl', av: 1, bv: 7, right: 1, ar: 'صوديوم + كلور', en: 'sodium + chlorine' },
    { a: 'H', b: 'H', av: 1, bv: 1, right: 2, ar: 'هيدروجين + هيدروجين', en: 'hydrogen + hydrogen' },
    { a: 'H', b: 'Cl', av: 1, bv: 7, right: 2, ar: 'هيدروجين + كلور', en: 'hydrogen + chlorine' }
  ];
  function ion(cx, cy, sym, dots, r, col) {
    var s = K.ci(cx, cy, r, { fill: col, stroke: '#6b7785', sw: 1.6 });
    s += K.t(cx, cy + 6, sym, { fs: 17, fw: 800, fill: C.ink });
    for (var i = 0; i < dots; i++) {
      var a = -Math.PI / 2 + i * (2 * Math.PI / Math.max(8, dots));
      s += K.ci((cx + Math.cos(a) * (r + 11)).toFixed(1), (cy + Math.sin(a) * (r + 11)).toFixed(1), 3, { fill: C.blue });
    }
    return s;
  }
  X.set('bondType', {
    title: ['الروابط الأيونية والتساهمية', 'Ionic and covalent bonds'],
    vb: '0 0 320 222',
    alt: ['مخطط ذرتين بينهما انتقال إلكترون أو زوج مشترك', 'Diagram of two atoms showing electron transfer or a shared pair'],
    body: function (st, ar) {
      var pi = st.p == null ? 0 : st.p, m = st.m || 0, P = PAIRS[pi], s = '';
      var ax = m === 2 ? 104 : 84, bx = m === 2 ? 216 : 236, cy = 96, r = 30;
      s += ion(ax, cy, P.a, P.av, r, '#f2e6e3');
      s += ion(bx, cy, P.b, P.bv, r, '#e4edf4');
      if (m === 1) {
        s += '<circle class="p1x-e" cx="' + (ax + r + 11) + '" cy="' + (cy - 11) + '" r="4.4" fill="' + C.green + '"/>';
        s += K.pa('M' + (ax + 20) + ' ' + (cy - 30) + ' Q160 ' + (cy - 84) + ' ' + (bx - 20) + ' ' + (cy - 30), { stroke: '#b9c6cf', sw: 1, dash: '4 4' });
        s += '<text class="p1x-ann" x="160" y="26" font-size="10" font-weight="700" fill="' + C.green + '" text-anchor="middle">' + (ar ? 'انتقال إلكترون واحد' : 'one electron transferred') + '</text>';
        s += '<text class="p1x-ann" x="' + ax + '" y="' + (cy - r - 22) + '" font-size="11" font-weight="800" fill="' + C.red + '" text-anchor="middle">+</text>';
        s += '<text class="p1x-ann" x="' + bx + '" y="' + (cy - r - 22) + '" font-size="11" font-weight="800" fill="' + C.blue + '" text-anchor="middle">−</text>';
        s += K.ar(ax + r + 16, cy + 26, bx - r - 16, cy + 26, { stroke: C.line, sw: 1.4, head: 6 });
        s += '<text class="p1x-ann" x="160" y="' + (cy + 44) + '" font-size="9.4" font-weight="700" fill="' + C.line + '" text-anchor="middle">' + (ar ? 'تجاذب كهربي بين أيونين' : 'electric attraction between two ions') + '</text>';
      } else if (m === 2) {
        s += '<ellipse class="p1x-ann" cx="160" cy="' + cy + '" rx="26" ry="13" fill="none" stroke="' + C.green + '" stroke-width="1.2" stroke-dasharray="3 3"/>';
        s += '<circle class="p1x-e2" cx="160" cy="' + cy + '" r="4.2" fill="' + C.green + '"/>';
        s += '<circle class="p1x-e3" cx="160" cy="' + cy + '" r="4.2" fill="' + C.green + '"/>';
        s += '<text class="p1x-ann" x="160" y="26" font-size="10" font-weight="700" fill="' + C.green + '" text-anchor="middle">' + (ar ? 'زوج إلكترونات مشترك' : 'a shared pair of electrons') + '</text>';
        s += K.ln(ax + r + 12, cy, bx - r - 12, cy, { stroke: C.green, sw: 2, dash: '6 3', op: .8 });
      } else {
        s += K.t(160, cy + 5, '?', { fs: 22, fw: 800, fill: C.soft });
        s += '<text class="p1x-ann" x="160" y="26" font-size="10" font-weight="700" fill="' + C.soft + '" text-anchor="middle">' + (ar ? 'اختر نوع الرابطة' : 'pick a bond type') + '</text>';
      }
      s += K.t(ax, cy + r + 24, ar ? P.ar.split(' + ')[0] : P.en.split(' + ')[0], { fs: 10.5, fw: 700, fill: C.ink });
      s += K.t(bx, cy + r + 24, ar ? P.ar.split(' + ')[1] : P.en.split(' + ')[1], { fs: 10.5, fw: 700, fill: C.ink });
      s += infoBox(12, 168, 296, [
        [ar ? 'إلكترونات التكافؤ' : 'valence electrons', P.av + ' + ' + P.bv],
        [ar ? 'نوع الرابطة' : 'bond type', m === 1 ? (ar ? 'أيونية' : 'ionic') : m === 2 ? (ar ? 'تساهمية أحادية' : 'single covalent') : '—', m === P.right ? C.green : C.soft]
      ], { lh: 16, fv: 11 });
      return s;
    },
    rows: function (st, ar) {
      var pi = st.p == null ? 0 : st.p, m = st.m || 0;
      return row(ar ? 'الذرتان' : 'the two atoms', PAIRS.map(function (x, i) { return btn('bondType', 'p,m', i + ',0', ar ? x.ar : x.en, i === pi); }).join('')) +
        row(ar ? 'طريقة الارتباط' : 'how they bond',
          btn('bondType', 'm', 1, ar ? 'انتقال إلكترونات' : 'transfer electrons', m === 1) +
          btn('bondType', 'm', 2, ar ? 'مشاركة إلكترونات' : 'share electrons', m === 2));
    },
    tick: function (el, sec, st) {
      var m = st.m || 0, e = el.querySelector('.p1x-e');
      if (e && m === 1) {
        var t = K.seq(sec, 0.2, 1.1), ax = 84, bx = 236, cy = 96;
        var x0 = ax + 41, y0 = cy - 11, x1 = bx - 41, y1 = cy - 11, cx = 160, cyy = cy - 84;
        var u = 1 - t;
        e.setAttribute('cx', (u * u * x0 + 2 * u * t * cx + t * t * x1).toFixed(1));
        e.setAttribute('cy', (u * u * y0 + 2 * u * t * cyy + t * t * y1).toFixed(1));
        e.setAttribute('opacity', t >= 1 ? '0' : '1');
      }
      var e2 = el.querySelector('.p1x-e2'), e3 = el.querySelector('.p1x-e3');
      if (e2 && e3) {
        var a = sec * 2.2;
        e2.setAttribute('cx', (160 + Math.cos(a) * 26).toFixed(1));
        e2.setAttribute('cy', (96 + Math.sin(a) * 13).toFixed(1));
        e3.setAttribute('cx', (160 - Math.cos(a) * 26).toFixed(1));
        e3.setAttribute('cy', (96 - Math.sin(a) * 13).toFixed(1));
      }
      K.op(el, '.p1x-ann', Math.min(1, sec * 1.8).toFixed(2));
    },
    snd: function (key, val) {
      if (key === 'm') {
        if (val === '1') X.tone(760, 0.3, 'sine', 0.05, 300);
        else { X.tone(520, 0.09, 'sine', 0.04); setTimeout(function () { X.tone(780, 0.12, 'sine', 0.035); }, 90); }
      } else X.tone(420, 0.06, 'sine', 0.03);
    },
    quiz: [
      Q('ذرة الصوديوم (2 , 8 , 1) وذرة الكلور (2 , 8 , 7). أي رابطة تنشأ بينهما؟',
        'A sodium atom (2, 8, 1) and a chlorine atom (2, 8, 7): what bond forms between them?',
        'رابطة أيونية: ينتقل إلكترون من الصوديوم إلى الكلور', 'an ionic bond: one electron moves from sodium to chlorine',
        'رابطة تساهمية أحادية: يتشاركان إلكترونًا واحدًا', 'a single covalent bond: they share one electron',
        'رابطة تساهمية ثلاثية', 'a triple covalent bond', 0,
        'الفلز يفقد إلكترون تكافؤه واللافلز يكتسبه، فيتكوّن أيون موجب وأيون سالب يتجاذبان كهربيًا: رابطة أيونية.',
        'The metal loses its valence electron and the nonmetal gains it, giving a positive and a negative ion that attract: an ionic bond.'),
      Q('جزيء النيتروجين N2 يحتوي على رابطة ..............',
        'A nitrogen molecule N2 contains ..........',
        'تساهمية ثلاثية', 'a triple covalent bond',
        'تساهمية أحادية', 'a single covalent bond',
        'أيونية', 'an ionic bond', 0,
        'كل ذرة نيتروجين تحتاج ثلاثة إلكترونات لتصل إلى توزيع الغاز النبيل، فتشارك بثلاثة أزواج من الإلكترونات.',
        'Each nitrogen atom needs three electrons to reach a noble-gas distribution, so the two atoms share three pairs.')
    ]
  });

})();
