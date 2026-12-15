/* الصف السادس الابتدائي — الفصل التاسع: خصائص المحاليل / Chapter 9: Properties of Solutions */
(function () {
  window.G6UNITS.push({
    n: 9,
    t: { ar: 'خصائص المحاليل', en: 'Properties of Solutions' },
    l: [
      {
        id: 'g6-9-1',
        t: { ar: 'تصنيف المحاليل', en: 'Grouping Solutions' },
        sim: 'litmus',
        sec: [
          {
            h: { ar: 'ثلاث مجموعات من المحاليل', en: 'Three groups of solutions' },
            p: [{ ar: 'قد تبدو المحاليل متشابهة، لكنها تختلف في خواصها، ويمكن تقسيم المحاليل المائية إلى ثلاث مجموعات حسب تأثيرها في لون ورقة عباد الشمس:', en: 'Solutions may look similar, but they differ in their properties. Aqueous solutions can be divided into three groups by how they change the colour of litmus paper:' }],
            tbl: {
              head: [{ ar: 'نوع المحلول', en: 'Type of solution' }, { ar: 'تأثيره في عباد الشمس', en: 'Effect on litmus' }, { ar: 'أمثلة', en: 'Examples' }],
              rows: [
                [{ ar: 'حمضي', en: 'Acidic' }, { ar: 'يحوّل الورقة الزرقاء إلى الأحمر', en: 'Turns blue litmus red' }, { ar: 'عصير الليمون، الخل، حمض الهيدروكلوريك', en: 'Lemon juice, vinegar, hydrochloric acid' }],
                [{ ar: 'متعادل', en: 'Neutral' }, { ar: 'لا يغيّر لون أي من الورقتين', en: 'Changes neither paper' }, { ar: 'ماء مالح، ماء سكري، ماء مقطر', en: 'Salt water, sugar water, distilled water' }],
                [{ ar: 'قلوي', en: 'Alkaline' }, { ar: 'يحوّل الورقة الحمراء إلى الأزرق', en: 'Turns red litmus blue' }, { ar: 'محلول الصابون، ماء الجير، محلول الأمونيا', en: 'Soapy solution, limewater, ammonia solution' }]
              ]
            }
          },
          {
            h: { ar: 'تجربة: تصنيف المحاليل بورقة عباد الشمس', en: 'Experiment: grouping solutions with litmus paper' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'ضع شريطي عباد الشمس الأزرق والأحمر على ورق الترشيح.', en: 'Put blue and red litmus strips on filter paper.' }],
              [{ ar: '٢', en: '2' }, { ar: 'استخدم الساق الزجاجية لإضافة قطرة واحدة من المحلول على كلا الشريطين.', en: 'Use a glass rod to add one drop of the solution to both strips.' }],
              [{ ar: '٣', en: '3' }, { ar: 'لاحظ تغيّر لون الشريطين، وصنّف المحلول إلى حمضي أو متعادل أو قلوي.', en: 'Check the colour change and group the solution as acidic, neutral or alkaline.' }]
            ],
            note: [{ ar: 'احتياطات السلامة', en: 'Safety' },
              { ar: 'اغسل الساق الزجاجية بالماء ونظّفها عند تغيير المحلول، وتأكد من تهوية المكان، وارتدِ نظارات السلامة.', en: 'Rinse and wipe the glass rod whenever you change the solution, ventilate the room, and wear safety goggles.' }]
          }
        ],
        vocab: [['acidic', 'حمضي'], ['neutral', 'متعادل'], ['alkaline', 'قلوي'], ['litmus paper', 'ورق عباد الشمس'], ['distilled water', 'ماء مقطر'], ['ammonia solution', 'محلول الأمونيا']],
        q: [
          { q: { ar: 'أي نوع من المحاليل يحوّل ورقة عباد الشمس الزرقاء إلى اللون الأحمر؟', en: 'Which type of solution turns blue litmus paper red?' },
            o: [{ ar: 'المحلول الحمضي', en: 'Acidic solution' }, { ar: 'المحلول القلوي', en: 'Alkaline solution' }, { ar: 'المحلول المتعادل', en: 'Neutral solution' }], r: 0,
            line: { ar: 'المحاليل الحمضية تحوّل الأزرق إلى أحمر.', en: 'Acidic solutions turn blue litmus red.' } },
          { q: { ar: 'أي نوع من المحاليل يحوّل ورقة عباد الشمس الحمراء إلى اللون الأزرق؟', en: 'Which type of solution turns red litmus paper blue?' },
            o: [{ ar: 'المحلول القلوي', en: 'Alkaline solution' }, { ar: 'المحلول الحمضي', en: 'Acidic solution' }, { ar: 'المحلول المتعادل', en: 'Neutral solution' }], r: 0,
            line: { ar: 'المحاليل القلوية تحوّل الأحمر إلى أزرق.', en: 'Alkaline solutions turn red litmus blue.' } },
          { q: { ar: 'أي مما يلي مثال على محلول حمضي؟', en: 'Which of these is an acidic solution?' },
            o: [{ ar: 'عصير الليمون', en: 'Lemon juice' }, { ar: 'محلول الصابون', en: 'Soapy solution' }, { ar: 'الماء المقطر', en: 'Distilled water' }], r: 0,
            line: { ar: 'عصير الليمون والخل وحمض الهيدروكلوريك أمثلة على المحاليل الحمضية.', en: 'Lemon juice, vinegar and hydrochloric acid are acidic.' } },
          { q: { ar: 'أي مما يلي مثال على محلول قلوي؟', en: 'Which of these is an alkaline solution?' },
            o: [{ ar: 'محلول الصابون', en: 'Soapy solution' }, { ar: 'الخل', en: 'Vinegar' }, { ar: 'الماء السكري', en: 'Sugar water' }], r: 0,
            line: { ar: 'محلول الصابون وماء الجير ومحلول الأمونيا قلوية.', en: 'Soapy solution, limewater and ammonia solution are alkaline.' } },
          { q: { ar: 'ماذا يحدث لورقتي عباد الشمس عند إضافة محلول متعادل؟', en: 'What happens to both litmus papers with a neutral solution?' },
            o: [{ ar: 'لا يتغير لون أي منهما', en: 'Neither paper changes colour' }, { ar: 'تتحول الزرقاء إلى الأحمر', en: 'The blue one turns red' }, { ar: 'تتحول الحمراء إلى الأزرق', en: 'The red one turns blue' }], r: 0,
            line: { ar: 'المحلول المتعادل لا يغيّر لون أي من الورقتين.', en: 'A neutral solution changes neither paper.' } },
          { q: { ar: 'أي مما يلي محلول متعادل؟', en: 'Which of these is a neutral solution?' },
            o: [{ ar: 'الماء المقطر', en: 'Distilled water' }, { ar: 'حمض الهيدروكلوريك', en: 'Hydrochloric acid' }, { ar: 'محلول الأمونيا', en: 'Ammonia solution' }], r: 0,
            line: { ar: 'الماء المالح والماء السكري والماء المقطر أمثلة على المتعادل.', en: 'Salt water, sugar water and distilled water are neutral.' } },
          { q: { ar: 'لماذا نغسل الساق الزجاجية عند تغيير المحلول؟', en: 'Why do we rinse the glass rod when changing the solution?' },
            o: [{ ar: 'حتى لا يختلط محلول بآخر فتفسد النتيجة', en: 'So one solution does not mix with the next and spoil the result' }, { ar: 'لتبريد المحلول', en: 'To cool the solution' }, { ar: 'لتسريع التفاعل', en: 'To speed up the reaction' }], r: 0,
            line: { ar: 'النظافة ضرورة في التجربة وفي السلامة.', en: 'Cleanliness matters in the test and for safety.' } },
          { q: { ar: 'الخل وعصير الليمون ينتميان إلى:', en: 'Vinegar and lemon juice belong to:' },
            o: [{ ar: 'المحاليل الحمضية', en: 'acidic solutions' }, { ar: 'المحاليل القلوية', en: 'alkaline solutions' }, { ar: 'المحاليل المتعادلة', en: 'neutral solutions' }], r: 0,
            line: { ar: 'كلاهما من أمثلة المحاليل الحمضية في الكتاب.', en: 'Both are examples of acidic solutions.' } },
          { q: { ar: 'ما الذي نستخدمه لتصنيف المحاليل في هذه التجربة؟', en: 'What do we use to group the solutions in this experiment?' },
            o: [{ ar: 'ورق عباد الشمس', en: 'Litmus paper' }, { ar: 'ماء الجير', en: 'Limewater' }, { ar: 'الميزان', en: 'A balance' }], r: 0,
            line: { ar: 'ورق عباد الشمس هو الكاشف المستخدم.', en: 'Litmus paper is the indicator used.' } }
        ]
      },
      {
        id: 'g6-9-2',
        t: { ar: 'ما الذي يذوب في المحاليل؟', en: 'What is dissolved in solutions?' },
        sim: 'evaporate',
        sec: [
          {
            h: { ar: 'التبخير يكشف ما ذاب', en: 'Evaporation shows what dissolved' },
            p: [{ ar: 'من خلال تبخير المحلول يمكننا معرفة ما كان ذائبًا فيه.', en: 'By evaporating a solution, we can find out what was dissolved in it.' }]
          },
          {
            h: { ar: 'المواد الصلبة الذائبة في الماء', en: 'Solids dissolved in water' },
            p: [{ ar: 'عند تبخير الماء تتبقى المواد الصلبة الذائبة (مثل الملح أو صودا الخبز) في قاع طبق التبخير.', en: 'When you evaporate the water, the dissolved solids (such as salt or baking soda) remain at the bottom of the dish.' }]
          },
          {
            h: { ar: 'الغازات الذائبة في الماء', en: 'Gases dissolved in water' },
            ul: [
              { ar: 'حتى وإن بخّرنا الماء فلن يتبقى أي شيء، لأن المادة الغازية الذائبة تتصاعد وتتطاير في الهواء.', en: 'Even if you evaporate the water, nothing remains, because the dissolved gas escapes into the air.' },
              { ar: 'مثال: المياه الفوارة، فهي تحتوي على غاز ثاني أكسيد الكربون ذائبًا فيها.', en: 'Example: sparkling water, which has carbon dioxide gas dissolved in it.' }
            ]
          },
          {
            h: { ar: 'تجربة: نسخّن ونستخرج ما ذاب', en: 'Experiment: heating to extract what dissolved' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'انقل المحلول من أنبوبة الاختبار إلى طبق التبخير باستخدام الماصة.', en: 'Use a pipette to move the solution into the evaporating dish.' }],
              [{ ar: '٢', en: '2' }, { ar: 'اطلب من المعلّم تسخين المحلول برفق على نار هادئة.', en: 'Ask the teacher to heat the solution gently over low heat.' }],
              [{ ar: '٣', en: '3' }, { ar: 'أطفئ الموقد عندما يتبقى مقدار قليل جدًا من السائل، واترك الحرارة المتبقية لتتبخر البقية.', en: 'Turn off the heat while a little liquid is left, and let the remaining heat dry it.' }],
              [{ ar: '٤', en: '4' }, { ar: 'لاحظ ما تبقّى في الطبق، وسجّل كيف يبدو كل محلول وكيف كانت رائحته.', en: 'Observe what is left, and record how each solution looked and smelled.' }]
            ],
            note: [{ ar: 'احتياطات السلامة', en: 'Safety' },
              { ar: 'لا تقرّب وجهك من طبق التبخير، وعند الشم حرّك يدك فوق الطبق لتوجيه الرائحة نحوك، ولا تلمس الأدوات الساخنة حتى تبرد.', en: 'Do not put your face near the dish; waft the smell toward you with your hand; do not touch hot tools until they cool.' }]
          }
        ],
        vocab: [['evaporate', 'يتبخر'], ['dissolved', 'ذائب'], ['evaporating dish', 'طبق التبخير'], ['sparkling water', 'مياه فوارة'], ['baking soda', 'صودا الخبز']],
        q: [
          { q: { ar: 'ما الذي يتبقى في طبق التبخير عند تبخير ماء مالح؟', en: 'What remains in the dish after evaporating salt water?' },
            o: [{ ar: 'الملح الصلب الذائب', en: 'The dissolved solid salt' }, { ar: 'لا يتبقى شيء', en: 'Nothing remains' }, { ar: 'غاز', en: 'A gas' }], r: 0,
            line: { ar: 'المواد الصلبة الذائبة تتبقى في قاع الطبق.', en: 'Dissolved solids stay at the bottom of the dish.' } },
          { q: { ar: 'ما الذي يتبقى عند تبخير المياه الفوارة؟', en: 'What remains after evaporating sparkling water?' },
            o: [{ ar: 'لا يتبقى شيء', en: 'Nothing remains' }, { ar: 'مسحوق أبيض', en: 'A white powder' }, { ar: 'ملح', en: 'Salt' }], r: 0,
            line: { ar: 'الغاز الذائب يتطاير في الهواء فلا يتبقى شيء.', en: 'The dissolved gas escapes, so nothing is left.' } },
          { q: { ar: 'ما الغاز الذائب في المياه الفوارة؟', en: 'Which gas is dissolved in sparkling water?' },
            o: [{ ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'النيتروجين', en: 'Nitrogen' }], r: 0,
            line: { ar: 'المياه الفوارة تحتوي على ثاني أكسيد كربون ذائب.', en: 'Sparkling water has carbon dioxide dissolved in it.' } },
          { q: { ar: 'كيف نعرف ما كان ذائبًا في محلول؟', en: 'How can we find out what was dissolved in a solution?' },
            o: [{ ar: 'بتبخير المحلول', en: 'By evaporating the solution' }, { ar: 'بإضافة الماء', en: 'By adding water' }, { ar: 'بقياس حجمه', en: 'By measuring its volume' }], r: 0,
            line: { ar: 'التبخير يكشف المواد الذائبة.', en: 'Evaporation reveals the dissolved substances.' } },
          { q: { ar: 'أي مما يلي مادة صلبة ذائبة في الماء؟', en: 'Which of these is a solid dissolved in water?' },
            o: [{ ar: 'صودا الخبز', en: 'Baking soda' }, { ar: 'ثاني أكسيد الكربون الذائب', en: 'Dissolved carbon dioxide' }, { ar: 'بخار الماء', en: 'Water vapour' }], r: 0,
            line: { ar: 'صودا الخبز والملح أمثلة المواد الصلبة الذائبة.', en: 'Baking soda and salt are dissolved solids.' } },
          { q: { ar: 'لماذا نطفئ الموقد قبل أن يجف السائل تمامًا؟', en: 'Why do we turn off the heat before the liquid dries completely?' },
            o: [{ ar: 'لنترك الحرارة المتبقية تجففه بأمان', en: 'To let the remaining heat dry it safely' }, { ar: 'لأن التسخين لا فائدة منه', en: 'Because heating is useless' }, { ar: 'لزيادة كمية الماء', en: 'To add more water' }], r: 0,
            line: { ar: 'الحرارة المتبقية تكمل التبخير بأمان.', en: 'The leftover heat finishes the drying safely.' } },
          { q: { ar: 'ما الفرق بين مادة صلبة ذائبة وغاز ذائب عند التبخير؟', en: 'What is the difference between a dissolved solid and a dissolved gas on evaporation?' },
            o: [{ ar: 'الصلب يتبقى والغاز يتطاير', en: 'The solid remains and the gas escapes' }, { ar: 'الاثنان يتبقيان', en: 'Both remain' }, { ar: 'الاثنان يتطايران', en: 'Both escape' }], r: 0,
            line: { ar: 'الصلب يبقى في الطبق والغاز يتصاعد.', en: 'The solid stays in the dish; the gas rises away.' } },
          { q: { ar: 'ما اسم الأداة التي نضع فيها المحلول لتبخيره؟', en: 'What is the dish used to evaporate the solution?' },
            o: [{ ar: 'طبق التبخير', en: 'Evaporating dish' }, { ar: 'الماصة', en: 'Pipette' }, { ar: 'الأنبوبة', en: 'Test tube' }], r: 0,
            line: { ar: 'المحلول يُنقل إلى طبق التبخير.', en: 'The solution is moved to the evaporating dish.' } }
        ]
      }
    ]
  });

  /* ---------- تجارب الفصل التاسع ---------- */
  window.G6SIM.litmus = function (st, isAr) {
    var sol = st.sol || 'acid';
    var opts = [['acid', isAr ? 'عصير ليمون' : 'Lemon juice'], ['neutral', isAr ? 'ماء مقطر' : 'Distilled water'], ['alkaline', isAr ? 'محلول صابون' : 'Soapy solution']];
    var txt = {
      acid: isAr ? 'محلول حمضي: يحوّل ورقة عباد الشمس الزرقاء إلى الأحمر.' : 'Acidic: turns blue litmus red.',
      neutral: isAr ? 'محلول متعادل: لا يغيّر لون أي من الورقتين.' : 'Neutral: changes neither paper.',
      alkaline: isAr ? 'محلول قلوي: يحوّل ورقة عباد الشمس الحمراء إلى الأزرق.' : 'Alkaline: turns red litmus blue.'
    }[sol];
    var blue = sol === 'acid' ? '#e8554e' : sol === 'alkaline' ? '#2f8fe0' : '#cfd4d8';
    var red = sol === 'alkaline' ? '#2f8fe0' : sol === 'acid' ? '#cfd4d8' : '#cfd4d8';
    var svg = '<svg viewBox="0 0 420 190" role="img"><rect width="420" height="190" fill="#f3fbfa" rx="14"/>' +
      '<rect x="120" y="40" width="60" height="110" rx="6" fill="' + blue + '" stroke="#8fb6c9" stroke-width="2"/>' +
      '<rect x="240" y="40" width="60" height="110" rx="6" fill="' + red + '" stroke="#8fb6c9" stroke-width="2"/>' +
      '<text x="150" y="170" font-size="12" text-anchor="middle" fill="#251f21">' + (isAr ? 'كان أزرق' : 'was blue') + '</text>' +
      '<text x="270" y="170" font-size="12" text-anchor="middle" fill="#251f21">' + (isAr ? 'كان أحمر' : 'was red') + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: ورق عباد الشمس والمحاليل' : 'Try it: litmus paper and solutions') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (sol === o[0] ? ' on' : '') + '" data-g6sim="litmus" data-g6pick="sol" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };

  window.G6SIM.evaporate = function (st, isAr) {
    var kind = st.kind || 'salt';
    var opts = [['salt', isAr ? 'ماء مالح' : 'Salt water'], ['sparkle', isAr ? 'مياه فوارة' : 'Sparkling water']];
    var salt = kind === 'salt';
    var txt = salt
      ? (isAr ? 'يتبقى ملح صلب في قاع الطبق: المادة الصلبة الذائبة لا تتطاير.' : 'Solid salt remains in the dish: the dissolved solid does not escape.')
      : (isAr ? 'لا يتبقى شيء: غاز ثاني أكسيد الكربون الذائب يتطاير في الهواء.' : 'Nothing remains: the dissolved carbon dioxide escapes into the air.');
    var svg = '<svg viewBox="0 0 420 190" role="img"><rect width="420" height="190" fill="#f3fbfa" rx="14"/>' +
      '<path d="M110 140 q100 30 200 0 l-16 -46 q-84 22 -168 0 Z" fill="#e8f4f8" stroke="#8fb6c9" stroke-width="2"/>' +
      (salt ? '<rect x="120" y="128" width="180" height="12" fill="#f6f6f2" stroke="#d9d5c8"/>' : '<circle cx="180" cy="96" r="4" fill="#9ad0e8"/><circle cx="210" cy="84" r="3.5" fill="#9ad0e8"/><circle cx="240" cy="92" r="3" fill="#9ad0e8"/>') +
      '<text x="210" y="176" font-size="13" text-anchor="middle" fill="#251f21">' + (isAr ? (salt ? 'بقي ملح صلب' : 'لم يتبق شيء') : (salt ? 'Salt is left' : 'Nothing is left')) + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: التبخير يكشف ما ذاب' : 'Try it: evaporation shows what dissolved') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (kind === o[0] ? ' on' : '') + '" data-g6sim="evaporate" data-g6pick="kind" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };
})();
