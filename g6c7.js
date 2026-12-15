/* الصف السادس الابتدائي — الفصل السابع: السلسلة الغذائية / Chapter 7: Food Chain */
(function () {
  window.G6UNITS.push({
    n: 7,
    t: { ar: 'السلسلة الغذائية', en: 'Food Chain' },
    l: [
      {
        id: 'g6-7-1',
        t: { ar: 'كيف تعمل السلسلة الغذائية؟', en: 'How the Food Chain Works' },
        sim: 'chain',
        sec: [
          {
            h: { ar: 'ما السلسلة الغذائية؟', en: 'What is a food chain?' },
            p: [{ ar: 'نُسمّي علاقة "الآكل والمأكول" (العلاقة الغذائية) بين الكائنات الحية: السلسلة الغذائية.', en: 'The relationship between eater and eaten (the feeding relationship) among living organisms is called a food chain.' }]
          },
          {
            h: { ar: 'أطراف السلسلة الغذائية', en: 'The links in the chain' },
            ul: [
              { ar: 'النباتات: تستخدم ضوء الشمس لإنتاج غذائها، وهي تمثّل بداية السلسلة الغذائية.', en: 'Plants: they use sunlight to produce their own food, and they are the beginning of the food chain.' },
              { ar: 'آكلات العشب (الحيوانات العاشبة): حيوانات تتغذى على النباتات، مثل الجراد والأرانب.', en: 'Herbivores: animals that eat plants, like grasshoppers and rabbits.' },
              { ar: 'آكلات اللحم (الحيوانات اللاحمة): حيوانات تتغذى على حيوانات أخرى، مثل الثعابين والصقور والنسور والأسود.', en: 'Carnivores: animals that eat other animals, like snakes, falcons, eagles and lions.' }
            ]
          },
          {
            h: { ar: 'السهم في السلسلة الغذائية', en: 'The arrow in a food chain' },
            p: [{ ar: 'يُعبَّر عن هذا الارتباط باستخدام الأسهم مثل: عشب ← جرادة ← ضفدع ← ثعبان ← بومة، ويشير السهم إلى الاتجاه الذي تنتقل فيه الطاقة.', en: 'The connection is shown with arrows like: grass → grasshopper → frog → snake → owl. The arrow points in the direction in which energy moves.' }]
          },
          {
            h: { ar: 'نشاط: لِنُكمل السلسلة!', en: 'Activity: let us complete the chain!' },
            steps: [
              { ar: 'ابحث عن البداية: ابحث عن نبات في حديقتك أو إحدى الحدائق العامة.', en: 'Find the beginning: look for a plant in your garden or a public garden.' },
              { ar: 'اعرف من يأكله: ما الحشرات التي تأكل أوراق ذلك النبات؟', en: 'Find what eats it: which insects eat the leaves of that plant?' },
              { ar: 'فكّر خطوة أبعد: هل توجد طيور أو سحالي تأكل تلك الحشرة؟', en: 'Think further ahead: are there birds or lizards that eat that insect?' },
              { ar: 'ارسم الأسهم: صل بين الكائنات الحية التي لاحظتها باستخدام الأسهم، وارسم سلسلة غذائية واحدة في دفترك.', en: 'Draw the arrows: link the organisms you observed with arrows, and draw one food chain in your notebook.' }
            ]
          }
        ],
        vocab: [['food chain', 'السلسلة الغذائية'], ['herbivore', 'آكل عشب'], ['carnivore', 'آكل لحم'], ['energy', 'الطاقة'], ['eater and eaten', 'الآكل والمأكول']],
        q: [
          { q: { ar: 'ماذا نسمّي علاقة "الآكل والمأكول" بين الكائنات الحية؟', en: 'What do we call the eater-and-eaten relationship among living organisms?' },
            o: [{ ar: 'السلسلة الغذائية', en: 'The food chain' }, { ar: 'الدورة الدموية', en: 'Blood circulation' }, { ar: 'دورة الماء', en: 'The water cycle' }], r: 0,
            line: { ar: 'السلسلة الغذائية هي العلاقة الغذائية بين الكائنات.', en: 'A food chain is the feeding relationship between organisms.' } },
          { q: { ar: 'بماذا تبدأ السلسلة الغذائية دائمًا؟', en: 'What does a food chain always begin with?' },
            o: [{ ar: 'بالنباتات', en: 'Plants' }, { ar: 'بالأسود', en: 'Lions' }, { ar: 'بالبومة', en: 'Owls' }], r: 0,
            line: { ar: 'النباتات تصنع غذاءها بنفسها وتبدأ السلسلة.', en: 'Plants make their own food and start the chain.' } },
          { q: { ar: 'ما اسم الحيوانات التي تتغذى على النباتات؟', en: 'What are animals that eat plants called?' },
            o: [{ ar: 'آكلات العشب (الحيوانات العاشبة)', en: 'Herbivores' }, { ar: 'آكلات اللحم (الحيوانات اللاحمة)', en: 'Carnivores' }, { ar: 'المنتجات', en: 'Producers' }], r: 0,
            line: { ar: 'آكلات العشب مثل الجراد والأرانب.', en: 'Herbivores include grasshoppers and rabbits.' } },
          { q: { ar: 'إلى ماذا يشير السهم في السلسلة الغذائية؟', en: 'What does the arrow in a food chain point to?' },
            o: [{ ar: 'الاتجاه الذي تنتقل فيه الطاقة', en: 'The direction in which energy moves' }, { ar: 'مكان الحيوان', en: 'Where the animal lives' }, { ar: 'سرعة الحركة', en: 'How fast it moves' }], r: 0,
            line: { ar: 'السهم يوضح انتقال الطاقة من المأكول إلى الآكل.', en: 'The arrow shows energy moving from the eaten to the eater.' } },
          { q: { ar: 'أي مما يلي مثال على آكلات اللحم؟', en: 'Which of these is a carnivore?' },
            o: [{ ar: 'الثعبان', en: 'A snake' }, { ar: 'الأرنب', en: 'A rabbit' }, { ar: 'الجراد', en: 'A grasshopper' }], r: 0,
            line: { ar: 'الثعابين والصقور والنسور والأسود من آكلات اللحم.', en: 'Snakes, falcons, eagles and lions are carnivores.' } },
          { q: { ar: 'أي مما يلي مثال على آكلات العشب؟', en: 'Which of these is a herbivore?' },
            o: [{ ar: 'الجراد', en: 'A grasshopper' }, { ar: 'البومة', en: 'An owl' }, { ar: 'الصقر', en: 'A falcon' }], r: 0,
            line: { ar: 'الجراد والأرانب تتغذى على النباتات.', en: 'Grasshoppers and rabbits eat plants.' } },
          { q: { ar: 'في السلسلة: عشب ← جرادة ← ضفدع ← ثعبان، من الذي يأكل الجرادة؟', en: 'In the chain grass → grasshopper → frog → snake, what eats the grasshopper?' },
            o: [{ ar: 'الضفدع', en: 'The frog' }, { ar: 'الثعبان', en: 'The snake' }, { ar: 'العشب', en: 'The grass' }], r: 0,
            line: { ar: 'السهم يوضح أن الضفدع يأكل الجرادة.', en: 'The arrow shows the frog eating the grasshopper.' } },
          { q: { ar: 'لماذا تُعد النباتات بداية السلسلة الغذائية؟', en: 'Why are plants the beginning of the food chain?' },
            o: [{ ar: 'لأنها تصنع غذاءها بنفسها باستخدام ضوء الشمس', en: 'Because they make their own food using sunlight' }, { ar: 'لأنها تأكل الحيوانات', en: 'Because they eat animals' }, { ar: 'لأنها لا تحتاج غذاءً', en: 'Because they need no food' }], r: 0,
            line: { ar: 'النبات منتج للغذاء، وباقي الكائنات تعتمد عليه.', en: 'Plants produce food; the other organisms depend on them.' } },
          { q: { ar: 'أي ترتيب يمثل سلسلة غذائية صحيحة؟', en: 'Which order makes a correct food chain?' },
            o: [{ ar: 'عشب ← جرادة ← ضفدع', en: 'Grass → grasshopper → frog' }, { ar: 'ضفدع ← جرادة ← عشب', en: 'Frog → grasshopper → grass' }, { ar: 'جرادة ← عشب ← ضفدع', en: 'Grasshopper → grass → frog' }], r: 0,
            line: { ar: 'السلسلة تبدأ بالنبات ثم آكل العشب ثم آكل اللحم.', en: 'The chain starts with a plant, then a herbivore, then a carnivore.' } }
        ]
      },
      {
        id: 'g6-7-2',
        t: { ar: 'الكائنات الحية والماء والهواء', en: 'Living Organisms, Air and Water' },
        sim: 'airWater',
        sec: [
          {
            h: { ar: 'الارتباط من خلال الهواء', en: 'Connected through air' },
            p: [{ ar: 'تستخدم الحيوانات الأكسجين الذي تطلقه النباتات للتنفس، وتستخدم النباتات ثاني أكسيد الكربون الذي تزفره الحيوانات في عملية البناء الضوئي.', en: 'Animals use the oxygen released by plants to breathe, and plants use the carbon dioxide breathed out by animals for photosynthesis.' }]
          },
          {
            h: { ar: 'الارتباط من خلال الماء', en: 'Connected through water' },
            ul: [
              { ar: 'تُطلق النباتات جزءًا من الماء في الهواء على هيئة بخار ماء من خلال النتح.', en: 'Plants release part of the water into the air as water vapour through transpiration.' },
              { ar: 'ينضم بخار الماء إلى دورة الماء، ويتبخر الماء أيضًا من المحيطات والأنهار والبحيرات، ويرتفع إلى الغلاف الجوي فتتكوّن السحب ثم يسقط على هيئة أمطار.', en: 'The vapour joins the water cycle; water also evaporates from oceans, rivers and lakes, rises into the atmosphere, forms clouds and falls as rain.' },
              { ar: 'النتح جزء مهم من دورة الماء؛ حيث يحافظ على حركة الماء بين الكائنات الحية والبيئة.', en: 'Transpiration is an important part of the water cycle: it keeps water moving between living organisms and the environment.' }
            ]
          },
          {
            note: [{ ar: 'فكّر', en: 'Think' },
              { ar: 'تعتمد حياتنا باستمرار على الأكسجين الذي تنتجه النباتات، وعلى حركة الماء الذي يدور حول الأرض باستمرار.', en: 'Our lives constantly depend on the oxygen plants produce and on the water that keeps circulating around the Earth.' }]
          }
        ],
        vocab: [['water cycle', 'دورة الماء'], ['evaporate', 'يتبخر'], ['atmosphere', 'الغلاف الجوي'], ['clouds', 'السحب'], ['rain', 'الأمطار']],
        q: [
          { q: { ar: 'ما الذي تستخدمه الحيوانات من النباتات للتنفس؟', en: 'What do animals use from plants to breathe?' },
            o: [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'بخار الماء', en: 'Water vapour' }], r: 0,
            line: { ar: 'الحيوانات تتنفس الأكسجين الذي تطلقه النباتات.', en: 'Animals breathe the oxygen plants release.' } },
          { q: { ar: 'ما الذي تستخدمه النباتات من الحيوانات في البناء الضوئي؟', en: 'What do plants use from animals in photosynthesis?' },
            o: [{ ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'الغذاء', en: 'Food' }], r: 0,
            line: { ar: 'النباتات تستخدم ثاني أكسيد الكربون الذي تزفره الحيوانات.', en: 'Plants use the carbon dioxide animals breathe out.' } },
          { q: { ar: 'كيف تطلق النباتات جزءًا من الماء إلى الهواء؟', en: 'How do plants release part of their water into the air?' },
            o: [{ ar: 'عن طريق النتح', en: 'Through transpiration' }, { ar: 'عن طريق الهضم', en: 'Through digestion' }, { ar: 'عن طريق التبخر من الجذور', en: 'By evaporation from the roots' }], r: 0,
            line: { ar: 'النتح يطلق بخار الماء من الأوراق.', en: 'Transpiration releases water vapour from the leaves.' } },
          { q: { ar: 'من أين يتبخر الماء أيضًا غير النباتات؟', en: 'Where else does water evaporate from, besides plants?' },
            o: [{ ar: 'من المحيطات والأنهار والبحيرات', en: 'From oceans, rivers and lakes' }, { ar: 'من الصخور فقط', en: 'Only from rocks' }, { ar: 'من التربة فقط', en: 'Only from soil' }], r: 0,
            line: { ar: 'الماء يتبخر من المسطحات المائية ويرتفع للغلاف الجوي.', en: 'Water evaporates from water bodies into the atmosphere.' } },
          { q: { ar: 'كيف تتكوّن السحب؟', en: 'How do clouds form?' },
            o: [{ ar: 'بخار الماء يرتفع إلى الغلاف الجوي فيتكثف', en: 'Water vapour rises into the atmosphere and condenses' }, { ar: 'النباتات تصنع السحب', en: 'Plants make clouds' }, { ar: 'الرياح تجمع التراب', en: 'Wind gathers dust' }], r: 0,
            line: { ar: 'البخار يرتفع ويتكثف مكوّنًا السحب ثم يسقط مطرًا.', en: 'Vapour rises, condenses into clouds and falls as rain.' } },
          { q: { ar: 'لماذا يُعد النتح جزءًا مهمًا من دورة الماء؟', en: 'Why is transpiration an important part of the water cycle?' },
            o: [{ ar: 'لأنه يحافظ على حركة الماء بين الكائنات الحية والبيئة', en: 'Because it keeps water moving between living organisms and the environment' }, { ar: 'لأنه يوقف المطر', en: 'Because it stops rain' }, { ar: 'لأنه يجعل الماء مالحًا', en: 'Because it makes water salty' }], r: 0,
            line: { ar: 'النتح يحرّك الماء من النبات إلى الهواء.', en: 'Transpiration moves water from plants into the air.' } },
          { q: { ar: 'أي مما يلي يربط الكائنات الحية ببعضها دون أن نراه؟', en: 'Which of these connects living organisms invisibly?' },
            o: [{ ar: 'الهواء والماء', en: 'Air and water' }, { ar: 'الأحجار', en: 'Stones' }, { ar: 'الأسهم', en: 'Arrows' }], r: 0,
            line: { ar: 'الكائنات ترتبط بالهواء والماء بروابط غير مرئية.', en: 'Organisms are linked through air and water by invisible links.' } },
          { q: { ar: 'ما مصير بخار الماء الذي يصل إلى الغلاف الجوي؟', en: 'What happens to the water vapour that reaches the atmosphere?' },
            o: [{ ar: 'يتكثف ويكوّن السحب ثم يسقط مطرًا', en: 'It condenses into clouds and falls as rain' }, { ar: 'يتحول إلى أكسجين', en: 'It turns into oxygen' }, { ar: 'يبقى في الغلاف الجوي دائمًا', en: 'It stays there forever' }], r: 0,
            line: { ar: 'السحب والأمطار جزء من دورة الماء.', en: 'Clouds and rain are part of the water cycle.' } }
        ]
      }
    ]
  });

  /* ---------- تجارب الفصل السابع ---------- */
  window.G6SIM.chain = function (st, isAr) {
    var start = st.start || 'plant';
    var opts = [['plant', isAr ? 'ابدأ بالنبات' : 'Start with the plant'], ['animal', isAr ? 'ابدأ بالحيوان' : 'Start with an animal']];
    var chain = start === 'plant'
      ? (isAr ? ['عشب', 'جرادة', 'ضفدع', 'ثعبان', 'بومة'] : ['Grass', 'Grasshopper', 'Frog', 'Snake', 'Owl'])
      : (isAr ? ['جرادة', 'ضفدع', 'ثعبان', 'بومة'] : ['Grasshopper', 'Frog', 'Snake', 'Owl']);
    var txt = start === 'plant'
      ? (isAr ? 'السلسلة تبدأ دائمًا بالنبات؛ والسهم يشير إلى اتجاه انتقال الطاقة.' : 'A food chain always starts with a plant; the arrow shows where energy goes.')
      : (isAr ? 'لو بدأت بالحيوان فالسلسلة ناقصة: لا بد أن تبدأ بالنبات الذي يصنع غذاءه.' : 'Starting with an animal leaves the chain incomplete: it must start with the plant that makes its own food.');
    var svg = '<svg viewBox="0 0 460 150" role="img"><rect width="460" height="150" fill="#f3fbfa" rx="14"/>';
    chain.forEach(function (n, k) {
      var x = 20 + k * 88;
      svg += '<rect x="' + x + '" y="52" width="70" height="40" rx="10" fill="' + (k === 0 ? '#d8f0c8' : '#ffe8c4') + '" stroke="#8fb6c9" stroke-width="2"/>' +
        '<text x="' + (x + 35) + '" y="77" font-size="10" text-anchor="middle" fill="#251f21">' + n + '</text>';
      if (k < chain.length - 1) svg += '<path d="M' + (x + 72) + ' 72 h12" stroke="#19b5a5" stroke-width="3"/>';
    });
    svg += '</svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: بناء سلسلة غذائية' : 'Try it: build a food chain') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (start === o[0] ? ' on' : '') + '" data-g6sim="chain" data-g6pick="start" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };

  window.G6SIM.airWater = function (st, isAr) {
    var t = st.t || 'air';
    var opts = [['air', isAr ? 'الارتباط بالهواء' : 'Linked by air'], ['water', isAr ? 'الارتباط بالماء' : 'Linked by water']];
    var txt = t === 'air'
      ? (isAr ? 'الحيوانات تتنفس الأكسجين الذي تطلقه النباتات، والنباتات تستخدم ثاني أكسيد الكربون الذي تزفره الحيوانات.' : 'Animals breathe the oxygen plants release; plants use the carbon dioxide animals breathe out.')
      : (isAr ? 'النباتات تطلق بخار الماء بالنتح، فينضم إلى دورة الماء مع تبخر البحار والأنهار، ثم يعود مطرًا.' : 'Plants release water vapour by transpiration; it joins the water cycle with evaporation from seas and rivers and returns as rain.');
    var svg = '<svg viewBox="0 0 440 200" role="img"><rect width="440" height="200" fill="#f3fbfa" rx="14"/>' +
      '<path d="M120 170 q-40 -40 -30 -96 q44 8 30 96 Z" fill="#4a8a35"/>' +
      '<path d="M120 170 q40 -40 30 -96 q-44 8 -30 96 Z" fill="#5ea84a"/>' +
      '<ellipse cx="300" cy="150" rx="42" ry="22" fill="#f6d7c8" stroke="#a8806f" stroke-width="2"/>' +
      '<circle cx="345" cy="132" r="16" fill="#f6d7c8" stroke="#a8806f" stroke-width="2"/>' +
      (t === 'air'
        ? '<path d="M150 70 q70 -40 140 10" stroke="#4a8a35" stroke-width="3" fill="none" marker-end="url(#m1)"/>' +
          '<path d="M290 60 q-70 -40 -140 6" stroke="#e8554e" stroke-width="3" fill="none" marker-end="url(#m2)"/>' +
          '<text x="190" y="40" font-size="12" fill="#251f21">O&#8322;</text><text x="250" y="40" font-size="12" fill="#251f21">CO&#8322;</text>' +
          '<defs><marker id="m1" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#4a8a35"/></marker>' +
          '<marker id="m2" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#e8554e"/></marker></defs>'
        : '<circle cx="120" cy="60" r="4" fill="#2f8fe0"/><circle cx="150" cy="46" r="4" fill="#2f8fe0"/><circle cx="180" cy="58" r="3.5" fill="#2f8fe0"/>' +
          '<path d="M60 40 q60 -22 120 0 q60 22 120 0" stroke="#8fb6c9" stroke-width="3" fill="none"/>' +
          '<text x="220" y="30" font-size="12" fill="#251f21">' + (isAr ? 'سحب ومطر' : 'Clouds & rain') + '</text>') +
      '</svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: كيف ترتبط الكائنات بالهواء والماء؟' : 'Try it: how organisms are linked by air and water') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (t === o[0] ? ' on' : '') + '" data-g6sim="airWater" data-g6pick="t" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };
})();
