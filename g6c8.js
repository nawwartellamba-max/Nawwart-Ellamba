/* الصف السادس الابتدائي — الفصل الثامن: السلاسل الغذائية في مصر / Chapter 8: Food Chain in Egypt */
(function () {
  window.G6UNITS.push({
    n: 8,
    t: { ar: 'السلاسل الغذائية في مصر', en: 'Food Chain in Egypt' },
    l: [
      {
        id: 'g6-8-1',
        t: { ar: 'سلاسل الصحراء والنيل', en: 'Desert and Nile Food Chains' },
        sim: 'egyptChain',
        sec: [
          {
            h: { ar: 'بيئتان مختلفتان', en: 'Two different environments' },
            p: [{ ar: 'تختلف السلاسل الغذائية في مصر بين البيئات المائية (نهر النيل) والمناطق الجافة (الصحاري).', en: 'Egypt has completely different food chains in aquatic environments (the Nile River) and arid areas (deserts).' }]
          },
          {
            h: { ar: 'السلسلة الغذائية في نهر النيل', en: 'Food chain in the Nile River' },
            p: [{ ar: 'الطحالب والنباتات المائية ← أسماك آكلة عشب (مثل البلطي النيلي) ← أسماك آكلة لحوم (مثل قشر البياض) ← الحيوانات اللاحمة العليا (مثل تمساح النيل).', en: 'Algae and water plants → herbivorous fish (like the Nile tilapia) → carnivorous fish (like the Nile perch) → top carnivores (like the Nile crocodile).' }]
          },
          {
            h: { ar: 'السلسلة الغذائية في الصحراء', en: 'Food chain in the desert' },
            p: [{ ar: 'الشجيرات الصحراوية والحشائش ← آكلات عشب (مثل الجراد واليربوع) ← الحيوانات اللاحمة العليا (مثل ثعلب الفنك والنسور المصرية).', en: 'Desert shrubs and grass → herbivores (like grasshoppers and jerboas) → top carnivores (like fennec foxes and Egyptian vultures).' }]
          },
          {
            h: { ar: 'مصطلحات السلسلة الغذائية', en: 'Food chain terms' },
            ul: [
              { ar: 'المنتج: الكائن الذي يصنع غذاءه بنفسه مثل الطحالب ونبات البردي.', en: 'Producer: an organism that makes its own food, like algae and papyrus.' },
              { ar: 'المستهلك الأولي: الكائن الذي يتغذى على المنتج مثل البلطي النيلي.', en: 'Primary consumer: an organism that eats the producer, like the Nile tilapia.' },
              { ar: 'المستهلك الثانوي: الكائن الذي يتغذى على المستهلك الأولي مثل قشر البياض النيلي.', en: 'Secondary consumer: an organism that eats the primary consumer, like the Nile perch.' },
              { ar: 'مفترس القمة (المستهلك الثالث): مثل التمساح النيلي.', en: 'Apex predator (tertiary consumer): like the Nile crocodile.' }
            ]
          },
          {
            h: { ar: 'قاعدة عامة', en: 'A general rule' },
            p: [{ ar: 'حتى وإن اختلفت أنواع الحيوانات، فإن السلسلة تبدأ دائمًا بالنباتات وتنتهي بآكلات اللحوم الكبيرة.', en: 'Even if the types of animals are different, the chain always starts with plants and ends with large carnivores.' }]
          }
        ],
        vocab: [['Nile tilapia', 'البلطي النيلي'], ['Nile perch', 'قشر البياض'], ['Nile crocodile', 'تمساح النيل'], ['jerboa', 'اليربوع'], ['fennec fox', 'ثعلب الفنك'], ['Egyptian vulture', 'النسر المصري'], ['producer', 'منتج']],
        q: [
          { q: { ar: 'أي مما يلي يمثل الحيوان اللاحم الأعلى في سلسلة نهر النيل؟', en: 'Which of these is the top carnivore in the Nile food chain?' },
            o: [{ ar: 'تمساح النيل', en: 'The Nile crocodile' }, { ar: 'البلطي النيلي', en: 'The Nile tilapia' }, { ar: 'الطحالب', en: 'Algae' }], r: 0,
            line: { ar: 'التمساح في قمة السلسلة الغذائية في النيل.', en: 'The crocodile sits at the top of the Nile food chain.' } },
          { q: { ar: 'بماذا تبدأ السلسلة الغذائية في نهر النيل؟', en: 'What does the Nile food chain start with?' },
            o: [{ ar: 'الطحالب والنباتات المائية', en: 'Algae and water plants' }, { ar: 'أسماك البلطي', en: 'Tilapia fish' }, { ar: 'التمساح', en: 'The crocodile' }], r: 0,
            line: { ar: 'السلسلة تبدأ دائمًا بالنباتات.', en: 'The chain always starts with plants.' } },
          { q: { ar: 'ما اسم السمكة الآكلة للحوم في سلسلة نهر النيل؟', en: 'Which carnivorous fish is in the Nile food chain?' },
            o: [{ ar: 'قشر البياض', en: 'The Nile perch' }, { ar: 'البلطي النيلي', en: 'The Nile tilapia' }, { ar: 'اليربوع', en: 'The jerboa' }], r: 0,
            line: { ar: 'قشر البياض يأتي بعد البلطي في السلسلة.', en: 'The perch comes after the tilapia in the chain.' } },
          { q: { ar: 'أي مما يلي من آكلات العشب في السلسلة الصحراوية؟', en: 'Which of these is a herbivore in the desert chain?' },
            o: [{ ar: 'الجراد واليربوع', en: 'Grasshoppers and jerboas' }, { ar: 'تمساح النيل', en: 'The Nile crocodile' }, { ar: 'ثعلب الفنك', en: 'The fennec fox' }], r: 0,
            line: { ar: 'الجراد واليربوع يتغذيان على الحشائش.', en: 'Grasshoppers and jerboas eat grass.' } },
          { q: { ar: 'أي مما يلي من الحيوانات اللاحمة العليا في الصحراء؟', en: 'Which of these is a top carnivore in the desert?' },
            o: [{ ar: 'ثعلب الفنك والنسور المصرية', en: 'Fennec foxes and Egyptian vultures' }, { ar: 'البلطي النيلي', en: 'The Nile tilapia' }, { ar: 'الطحالب', en: 'Algae' }], r: 0,
            line: { ar: 'ثعلب الفنك والنسور في قمة السلسلة الصحراوية.', en: 'Fennec foxes and vultures top the desert chain.' } },
          { q: { ar: 'أي العبارات تشرح السلاسل الغذائية في مصر شرحًا صحيحًا؟', en: 'Which statement correctly explains Egypt\'s food chains?' },
            o: [{ ar: 'في نهر النيل يأكل التمساح الطحالب مباشرة', en: 'In the Nile, the crocodile eats algae directly' }, { ar: 'في الصحراء يأكل ثعلب الفنك حيوانات صغيرة مثل اليربوع', en: 'In the desert, the fennec fox eats small animals like the jerboa' }, { ar: 'السلسلة تبدأ بالحيوانات', en: 'The chain starts with animals' }], r: 1,
            line: { ar: 'ثعلب الفنك من آكلات اللحوم، واليربوع من آكلات العشب.', en: 'The fennec fox is a carnivore and the jerboa a herbivore.' } },
          { q: { ar: 'ماذا يحدث لو ماتت كل النباتات في الصحراء؟', en: 'What would happen if all the plants in the desert died out?' },
            o: [{ ar: 'تتأثر آكلات العشب ثم آكلات اللحم، لأن السلسلة تبدأ بالنباتات', en: 'Herbivores and then carnivores would be affected, because the chain starts with plants' }, { ar: 'لا يتأثر شيء', en: 'Nothing would change' }, { ar: 'تزداد آكلات اللحم', en: 'Carnivores would increase' }], r: 0,
            line: { ar: 'كل السلسلة تعتمد على النباتات التي تصنع الغذاء.', en: 'The whole chain depends on the plants that make food.' } },
          { q: { ar: 'ما القاسم المشترك بين سلسلة النيل وسلسلة الصحراء؟', en: 'What do the Nile chain and the desert chain have in common?' },
            o: [{ ar: 'كلتاهما تبدأ بالنباتات وتنتهي بآكلات لحم كبيرة', en: 'Both start with plants and end with large carnivores' }, { ar: 'كلتاهما تبدأ بالأسماك', en: 'Both start with fish' }, { ar: 'كلتاهما بلا نباتات', en: 'Neither has plants' }], r: 0,
            line: { ar: 'هذه القاعدة تنطبق على كل السلاسل الغذائية.', en: 'That rule applies to every food chain.' } },
          { q: { ar: 'الطحالب في سلسلة نهر النيل تُعد:', en: 'In the Nile chain, algae are:' },
            o: [{ ar: 'منتجًا', en: 'a producer' }, { ar: 'مستهلكًا أوليًا', en: 'a primary consumer' }, { ar: 'مفترسًا للقمة', en: 'an apex predator' }], r: 0,
            line: { ar: 'الطحالب تصنع غذاءها بنفسها فهي منتج.', en: 'Algae make their own food, so they are producers.' } },
          { q: { ar: 'البلطي النيلي في سلسلة نهر النيل يُعد:', en: 'In the Nile chain, the tilapia is:' },
            o: [{ ar: 'مستهلكًا أوليًا', en: 'a primary consumer' }, { ar: 'منتجًا', en: 'a producer' }, { ar: 'مفترسًا للقمة', en: 'an apex predator' }], r: 0,
            line: { ar: 'البلطي يتغذى على النباتات المائية فهو مستهلك أول.', en: 'The tilapia eats water plants, so it is a primary consumer.' } }
        ]
      }
    ]
  });

  /* ---------- تجربة الفصل الثامن ---------- */
  window.G6SIM.egyptChain = function (st, isAr) {
    var env = st.env || 'nile';
    var opts = [['nile', isAr ? 'نهر النيل' : 'Nile River'], ['desert', isAr ? 'الصحراء' : 'Desert']];
    var chain = env === 'nile'
      ? (isAr ? ['طحالب ونباتات مائية', 'بلطي نيلي', 'قشر البياض', 'تمساح النيل'] : ['Algae and water plants', 'Nile tilapia', 'Nile perch', 'Nile crocodile'])
      : (isAr ? ['شجيرات وحشائش', 'جراد ويربوع', 'ثعلب الفنك والنسور'] : ['Shrubs and grass', 'Grasshoppers and jerboas', 'Fennec foxes and vultures']);
    var txt = env === 'nile'
      ? (isAr ? 'في النيل: الطحالب والنباتات المائية ← البلطي النيلي ← قشر البياض ← تمساح النيل (قمة السلسلة).' : 'In the Nile: algae and water plants → Nile tilapia → Nile perch → Nile crocodile (top of the chain).')
      : (isAr ? 'في الصحراء: الشجيرات والحشائش ← الجراد واليربوع ← ثعلب الفنك والنسور المصرية.' : 'In the desert: shrubs and grass → grasshoppers and jerboas → fennec foxes and Egyptian vultures.');
    var svg = '<svg viewBox="0 0 460 200" role="img"><rect width="460" height="200" fill="' + (env === 'nile' ? '#eaf6fb' : '#fdf3e2') + '" rx="14"/>';
    chain.forEach(function (n, k) {
      var x = 14 + k * 108, y = 50 + (k % 2) * 46;
      svg += '<rect x="' + x + '" y="' + y + '" width="96" height="46" rx="12" fill="' + (k === 0 ? '#d8f0c8' : k === chain.length - 1 ? '#ffd6c9' : '#ffe8c4') + '" stroke="#8fb6c9" stroke-width="2"/>' +
        '<text x="' + (x + 48) + '" y="' + (y + 28) + '" font-size="10" text-anchor="middle" fill="#251f21">' + n + '</text>';
    });
    svg += '</svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: سلسلة غذائية في مصر' : 'Try it: a food chain in Egypt') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (env === o[0] ? ' on' : '') + '" data-g6sim="egyptChain" data-g6pick="env" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };
})();
