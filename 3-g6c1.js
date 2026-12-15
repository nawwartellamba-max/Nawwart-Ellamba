/* الصف السادس الابتدائي — الفصل الأول: شروط الاحتراق / Chapter 1: Conditions for Burning */
(function () {
  window.G6UNITS.push({
    n: 1,
    t: { ar: 'شروط الاحتراق', en: 'Conditions for Burning' },
    l: [
      {
        id: 'g6-1-1',
        t: { ar: 'الهواء والاحتراق', en: 'Air and Burning' },
        sim: 'burnJar',
        sec: [
          {
            h: { ar: 'استمرار الاحتراق', en: 'Keeping the flame alive' },
            p: [
              { ar: 'لاستمرار احتراق الأشياء يجب أن يتدفق الهواء المتجدد إلى الداخل والخارج باستمرار. وفي الأماكن التي لا يتجدد فيها الهواء لا يمكن للأشياء الاستمرار في الاحتراق.',
                en: 'For things to keep burning, fresh air must constantly flow in and out. In a place where the air is not replaced, things cannot keep burning.' }
            ]
          },
          {
            h: { ar: 'شمعة داخل وعاء زجاجي', en: 'A candle inside a glass jar' },
            ul: [
              { ar: 'عند عدم تغطيته بغطاء: يتدفق الهواء باستمرار من المحيط الخارجي، لذلك تستمر الشمعة في الاحتراق.',
                en: 'When not covered with a lid: fresh air is supplied from the surroundings, so the candle keeps burning.' },
              { ar: 'عند تغطيته بغطاء: يُستهلك الهواء الموجود داخل الوعاء، وبمجرد نفاده ينطفئ اللهب.',
                en: 'When covered with a lid: once the air inside the jar is used up, the flame goes out.' }
            ]
          },
          {
            h: { ar: 'تجربة: كيف يحترق اللهب في كل حالة؟', en: 'Experiment: how the flame behaves in each case' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'افرد الصلصال بشكل مسطح فوق اللوح الخشبي، وثبّت الشمعة عليه.', en: 'Spread the clay flat on the board and stand the candle on the clay.' }],
              [{ ar: '٢', en: '2' }, { ar: 'أشعل الشمعة (بمعرفة المعلّم) وغطّها بالوعاء الزجاجي المفتوح الطرفين.', en: 'Light the candle (the teacher does this) and cover it with the bottomless glass jar.' }],
              [{ ar: '٣', en: '3' }, { ar: 'ضع الغطاء المعدني على الوعاء، ثم ارفعه لتترك فتحتين: إحداهما أعلى والأخرى أسفل.', en: 'Put the metal lid on the jar, then lift it to leave two gaps: one at the top and one at the bottom.' }]
            ]
          },
          {
            note: [{ ar: 'الخلاصة', en: 'Conclusion' },
              { ar: 'الهواء المتجدد هو شرط استمرار الاحتراق؛ فبمجرد أن يتوقف تدفق الهواء إلى المكان ينطفئ اللهب.', en: 'Fresh, moving air is the condition for burning to continue; once the air stops flowing in, the flame goes out.' }]
          }
        ],
        vocab: [['fresh air', 'هواء متجدد'], ['lid', 'غطاء'], ['flame', 'لهب'], ['glass jar', 'وعاء زجاجي'], ['air passages', 'فتحات/مسارات الهواء'], ['go out', 'ينطفئ']],
        q: [
          { q: { ar: 'لاستمرار احتراق الأشياء يجب أن يتدفق .............. إلى الداخل والخارج باستمرار.', en: 'For things to keep burning, .......... must constantly flow in and out.' },
            o: [{ ar: 'الهواء المتجدد', en: 'fresh air' }, { ar: 'بخار الماء', en: 'water vapour' }, { ar: 'الدخان', en: 'smoke' }], r: 0,
            line: { ar: 'الهواء المتجدد هو الذي يغذي الاحتراق.', en: 'Fresh air is what keeps the burning going.' } },
          { q: { ar: 'في مكان لا يتجدد فيه الهواء، ماذا يحدث للاحتراق بعد فترة من الوقت؟', en: 'In a place where the air is not replaced, what happens to burning after a while?' },
            o: [{ ar: 'يزداد قوة', en: 'It gets stronger' }, { ar: 'يتوقف', en: 'It stops' }, { ar: 'لا يتأثر', en: 'It does not change' }], r: 1,
            line: { ar: 'لا يوجد هواء جديد يعوّض المستهلك.', en: 'No new air replaces the air that was used.' } },
          { q: { ar: 'شمعة مشتعلة داخل وعاء زجاجي بدون غطاء: ماذا يحدث للهب؟', en: 'A lit candle inside a glass jar with no lid: what happens to the flame?' },
            o: [{ ar: 'ينطفئ في الحال', en: 'It goes out at once' }, { ar: 'تستمر الشمعة في الاحتراق', en: 'The candle keeps burning' }, { ar: 'يشتعل اللهب بقوة زائدة ثم ينطفئ', en: 'It flares up then goes out' }], r: 1,
            line: { ar: 'الهواء يتدفق باستمرار من المحيط الخارجي.', en: 'Air keeps flowing in from the surroundings.' } },
          { q: { ar: 'لماذا ينطفئ اللهب داخل الزجاجة المُغطاة؟', en: 'Why did the flame go out inside the jar with the lid?' },
            o: [{ ar: 'لأنه لم يكن هناك بخار ماء داخل الزجاجة', en: 'Because there was no water vapour in the jar' }, { ar: 'لأنه أصبح مظلمًا داخل الزجاجة', en: 'Because it got dark inside the jar' }, { ar: 'لأن الهواء داخل الزجاجة لم يتجدد', en: 'Because the air inside the jar was not renewed' }], r: 2,
            line: { ar: 'يُستهلك الهواء الموجود داخل الوعاء وبمجرد نفاده ينطفئ اللهب.', en: 'The air inside the jar is used up, then the flame goes out.' } },
          { q: { ar: 'إذا تُركت فجوتان في أعلى الوعاء وأسفله، ماذا يحدث للهب؟', en: 'If you leave gaps at the top and bottom of the jar, what happens to the flame?' },
            o: [{ ar: 'يستمر في الاحتراق', en: 'It keeps burning' }, { ar: 'ينطفئ في الحال', en: 'It goes out immediately' }, { ar: 'ينطفئ بعد ساعة', en: 'It goes out after an hour' }], r: 0,
            line: { ar: 'الفتحتان تسمحان بدخول هواء جديد وخروج الهواء المستهلك.', en: 'The two gaps let fresh air in and used air out.' } },
          { q: { ar: 'أي مما يلي يعبّر عن "الهواء المتجدد" في التجربة؟', en: 'In the experiment, what shows that the air is being renewed?' },
            o: [{ ar: 'وجود فتحة واحدة فقط أعلى الوعاء', en: 'One gap at the top only' }, { ar: 'وجود فتحتين: واحدة أعلى وأخرى أسفل', en: 'Two gaps: one at the top and one at the bottom' }, { ar: 'إغلاق الوعاء جيدًا', en: 'Closing the jar tightly' }], r: 1,
            line: { ar: 'الهواء يدخل من فتحة ويخرج من الأخرى.', en: 'Air comes in through one gap and leaves through the other.' } },
          { q: { ar: 'أي العبارات صحيحة عن علاقة الهواء بالاحتراق؟', en: 'Which statement about air and burning is correct?' },
            o: [{ ar: 'الاحتراق لا يحتاج هواء', en: 'Burning needs no air' }, { ar: 'الاحتراق يحتاج هواءً متجددًا باستمرار', en: 'Burning needs fresh air all the time' }, { ar: 'الاحتراق يحتاج هواءً ساكنًا', en: 'Burning needs still air' }], r: 1,
            line: { ar: 'الهواء المتجدد شرط استمرار الاحتراق.', en: 'Fresh moving air is the condition for burning.' } },
          { q: { ar: 'ماذا نسمي العملية التي يحترق فيها الوقود مع الأكسجين وينتج عنها ضوء وحرارة؟', en: 'What do we call burning, where fuel reacts with oxygen and gives light and heat?' },
            o: [{ ar: 'الاحتراق', en: 'Burning (combustion)' }, { ar: 'التبخر', en: 'Evaporation' }, { ar: 'التكاثف', en: 'Condensation' }], r: 0,
            line: { ar: 'الاحتراق يحتاج الوقود والأكسجين.', en: 'Burning needs fuel and oxygen.' } },
          { q: { ar: 'أدخلت كأسًا زجاجيًا مقلوبًا على شمعة مشتعلة. ما الذي يحدث بعد وقت قصير؟', en: 'You put an upside-down glass over a lit candle. What happens after a short time?' },
            o: [{ ar: 'يزداد اللهب قوة', en: 'The flame gets stronger' }, { ar: 'ينطفئ اللهب', en: 'The flame goes out' }, { ar: 'لا يتغير شيء', en: 'Nothing changes' }], r: 1,
            line: { ar: 'الهواء داخل الكأس محدود ولا يتجدد.', en: 'The air inside the glass is limited and is not renewed.' } },
          { q: { ar: 'أي الأشياء التالية يمكن أن يستمر احتراقه أطول وقت إذا كان الهواء يتجدد؟', en: 'Which of these keeps burning longest when fresh air keeps coming?' },
            o: [{ ar: 'شمعة في وعاء مغلق', en: 'A candle in a closed jar' }, { ar: 'شمعة في وعاء مفتوح الطرفين', en: 'A candle in a bottomless jar with open gaps' }, { ar: 'شمعة مغطاة بغطاء محكم', en: 'A candle under a tight lid' }], r: 1,
            line: { ar: 'تتجدد حولها كمية أكبر من الهواء.', en: 'More fresh air keeps reaching it.' } }
        ]
      },
      {
        id: 'g6-1-2',
        t: { ar: 'دور الأكسجين', en: 'The Role of Oxygen' },
        sim: 'gasJar',
        sec: [
          {
            h: { ar: 'مكونات الهواء', en: 'Components of air' },
            p: [{ ar: 'يتكون الهواء الجوي من خليط من غازات متنوعة توجد بنسب مختلفة، مثل: النيتروجين والأكسجين وثاني أكسيد الكربون.',
              en: 'Air is a mixture of gases like nitrogen, oxygen, and carbon dioxide.' }],
            tbl: {
              head: [{ ar: 'الغاز', en: 'Gas' }, { ar: 'النسبة تقريبًا', en: 'Approx. share' }],
              rows: [
                [{ ar: 'النيتروجين', en: 'Nitrogen' }, { ar: '٧٨٪', en: '78%' }],
                [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: '٢١٪', en: '21%' }],
                [{ ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: '٠٫٠٤٪', en: '0.04%' }]
              ]
            }
          },
          {
            h: { ar: 'الغاز الذي يساعد على الاحتراق', en: 'The gas that helps things burn' },
            ul: [
              { ar: 'الأكسجين يساعد على الاحتراق.', en: 'Oxygen helps in burning.' },
              { ar: 'النيتروجين وثاني أكسيد الكربون لا يساعدان على الاحتراق.', en: 'Nitrogen and carbon dioxide do not.' }
            ]
          },
          {
            h: { ar: 'تجربة: الاحتراق في ثلاثة غازات مختلفة', en: 'Experiment: burning in three different gases' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'املأ ثلاثة أوعية زجاجية بالنيتروجين والأكسجين وثاني أكسيد الكربون على الترتيب.', en: 'Fill three glass jars with nitrogen, oxygen, and carbon dioxide, respectively.' }],
              [{ ar: '٢', en: '2' }, { ar: 'ثبّت الشمعة على ملعقة الاحتراق، وأشعلها، وأدخلها بسرعة داخل الوعاء ثم ضع الغطاء.', en: 'Stand the candle on the combustion spoon, light it, put it quickly into the jar and close the lid.' }],
              [{ ar: '٣', en: '3' }, { ar: 'لاحظ كيف يحترق لهب الشمعة في كل وعاء غاز.', en: 'Observe how the candle flame burns in each jar.' }]
            ],
            tbl: {
              head: [{ ar: 'الغاز', en: 'Gas' }, { ar: 'حالة اللهب', en: 'State of the flame' }],
              rows: [
                [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'يشتعل بقوة وضوء ساطع', en: 'Burns brightly' }],
                [{ ar: 'النيتروجين', en: 'Nitrogen' }, { ar: 'ينطفئ اللهب', en: 'The flame goes out' }],
                [{ ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'ينطفئ اللهب', en: 'The flame goes out' }]
              ]
            }
          },
          {
            note: [{ ar: 'تذكر', en: 'Remember' },
              { ar: 'عود البخور المشتعل يشتعل بقوة في الأكسجين، وينطفئ في كل من النيتروجين وثاني أكسيد الكربون.', en: 'A burning incense stick burns brightly in oxygen and goes out in nitrogen and in carbon dioxide.' }]
          }
        ],
        vocab: [['oxygen', 'أكسجين'], ['nitrogen', 'نيتروجين'], ['carbon dioxide', 'ثاني أكسيد الكربون'], ['mixture', 'خليط'], ['combustion spoon', 'ملعقة الاحتراق'], ['incense stick', 'عود بخور']],
        q: [
          { q: { ar: 'ما الغاز الموجود في الهواء واللازم لحدوث الاحتراق؟', en: 'What gas in the air is needed for burning?' },
            o: [{ ar: 'النيتروجين', en: 'Nitrogen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'الأكسجين', en: 'Oxygen' }], r: 2,
            line: { ar: 'الأكسجين هو الغاز الذي يساعد على الاحتراق.', en: 'Oxygen is the gas that helps things burn.' } },
          { q: { ar: 'ماذا يحدث لعود البخور المشتعل عند إدخاله في زجاجة تحتوي على الأكسجين؟', en: 'What happens to a burning incense stick put into a jar of oxygen?' },
            o: [{ ar: 'يشتعل بقوة', en: 'It burns brightly' }, { ar: 'يُصبح أضعف', en: 'It becomes weaker' }, { ar: 'ينطفئ اللهب', en: 'The flame goes out' }], r: 0,
            line: { ar: 'الأكسجين يساعد على الاحتراق فيزداد اللهب قوة.', en: 'Oxygen helps burning, so the flame gets brighter.' } },
          { q: { ar: 'ماذا يحدث لعود البخور المشتعل عند إدخاله في زجاجة تحتوي على ثاني أكسيد الكربون؟', en: 'What happens to a burning incense stick put into a jar of carbon dioxide?' },
            o: [{ ar: 'يستمر في الاحتراق كما هو', en: 'It keeps burning as it is' }, { ar: 'يشتعل بقوة', en: 'It burns brightly' }, { ar: 'ينطفئ اللهب', en: 'The flame goes out' }], r: 2,
            line: { ar: 'ثاني أكسيد الكربون لا يساعد على الاحتراق.', en: 'Carbon dioxide does not help burning.' } },
          { q: { ar: 'ماذا يحدث لعود البخور المشتعل عند إدخاله في زجاجة تحتوي على نيتروجين؟', en: 'What happens to a burning incense stick put into a jar of nitrogen?' },
            o: [{ ar: 'يستمر في الاحتراق كما هو', en: 'It keeps burning as it is' }, { ar: 'ينطفئ اللهب', en: 'The flame goes out' }, { ar: 'يشتعل بقوة', en: 'It burns brightly' }], r: 1,
            line: { ar: 'النيتروجين لا يساعد على الاحتراق.', en: 'Nitrogen does not help burning.' } },
          { q: { ar: 'أي العبارات التالية تصف الأكسجين وصفًا صحيحًا؟', en: 'Which statement correctly describes oxygen?' },
            o: [{ ar: 'يكوّن الأكسجين نحو ٧٨٪ من الهواء', en: 'Oxygen makes up about 78% of the air' }, { ar: 'يساعد الأشياء على الاحتراق', en: 'It helps other things burn' }, { ar: 'عند وضع شمعة في زجاجة بها أكسجين ينطفئ اللهب في الحال', en: 'A candle in a jar of oxygen goes out at once' }], r: 1,
            line: { ar: 'الأكسجين يشكّل نحو ٢١٪ من الهواء ويساعد على الاحتراق.', en: 'Oxygen is about 21% of the air and helps burning.' } },
          { q: { ar: 'ما الغاز الذي يشكّل أكبر نسبة في الهواء؟', en: 'Which gas makes up the largest share of air?' },
            o: [{ ar: 'النيتروجين (٧٨٪)', en: 'Nitrogen (78%)' }, { ar: 'الأكسجين (٢١٪)', en: 'Oxygen (21%)' }, { ar: 'ثاني أكسيد الكربون (٠٫٠٤٪)', en: 'Carbon dioxide (0.04%)' }], r: 0,
            line: { ar: 'النيتروجين هو أكبر مكوّن للهواء، لكنه لا يساعد على الاحتراق.', en: 'Nitrogen is the biggest part of air, but it does not help burning.' } },
          { q: { ar: 'أي الغازات التالية لا يساعد على الاحتراق؟', en: 'Which of these gases does not help burning?' },
            o: [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'النيتروجين', en: 'Nitrogen' }, { ar: 'لا شيء ممّا سبق', en: 'None of them' }], r: 1,
            line: { ar: 'النيتروجين وثاني أكسيد الكربون لا يساعدان على الاحتراق.', en: 'Nitrogen and carbon dioxide do not help burning.' } },
          { q: { ar: 'لماذا يشتعل عود البخور بقوة أكبر في وعاء الأكسجين؟', en: 'Why does the incense stick burn more brightly in the jar of oxygen?' },
            o: [{ ar: 'لأن الأكسجين غاز ثقيل', en: 'Because oxygen is a heavy gas' }, { ar: 'لأن الأكسجين يساعد على الاحتراق', en: 'Because oxygen helps burning' }, { ar: 'لأن الوعاء أكبر', en: 'Because the jar is bigger' }], r: 1,
            line: { ar: 'زيادة الأكسجين حول الجسم المشتعل تزيد قوة الاحتراق.', en: 'More oxygen around a burning object makes it burn more strongly.' } },
          { q: { ar: 'الهواء الجوي هو .............. من الغازات.', en: 'Air is a .......... of gases.' },
            o: [{ ar: 'غاز واحد فقط', en: 'single gas' }, { ar: 'خليط', en: 'mixture' }, { ar: 'سائل', en: 'liquid' }], r: 1,
            line: { ar: 'يتكون الهواء من خليط من النيتروجين والأكسجين وثاني أكسيد الكربون وغيرها.', en: 'Air is a mixture of nitrogen, oxygen, carbon dioxide and other gases.' } },
          { q: { ar: 'نسبة الأكسجين في الهواء تقريبًا:', en: 'The share of oxygen in air is about:' },
            o: [{ ar: '٧٨٪', en: '78%' }, { ar: '٢١٪', en: '21%' }, { ar: '٥٠٪', en: '50%' }], r: 1,
            line: { ar: 'الأكسجين نحو ٢١٪ والنيتروجين نحو ٧٨٪.', en: 'Oxygen is about 21% and nitrogen about 78%.' } },
          { q: { ar: 'أي مجموعة من الغازات كلها لا تساعد على الاحتراق؟', en: 'Which group contains only gases that do not help burning?' },
            o: [{ ar: 'الأكسجين والنيتروجين', en: 'Oxygen and nitrogen' }, { ar: 'النيتروجين وثاني أكسيد الكربون', en: 'Nitrogen and carbon dioxide' }, { ar: 'الأكسجين وثاني أكسيد الكربون', en: 'Oxygen and carbon dioxide' }], r: 1,
            line: { ar: 'النيتروجين وثاني أكسيد الكربون لا يساعدان على الاحتراق.', en: 'Nitrogen and carbon dioxide do not help burning.' } }
        ]
      },
      {
        id: 'g6-1-3',
        t: { ar: 'الهواء بعد الاحتراق', en: 'Air After Burning' },
        sim: 'limeJar',
        sec: [
          {
            h: { ar: 'التغير في تركيب الهواء بعد الاحتراق', en: 'How the air changes after burning' },
            p: [{ ar: 'عند احتراق الأشياء يُستهلك جزء من أكسجين الهواء الجوي، وينتج غاز ثاني أكسيد الكربون.', en: 'When things burn, a part of the oxygen in the air is used, and carbon dioxide is produced.' }],
            ul: [
              { ar: 'الأكسجين: تقل كميته في الهواء المحيط؛ لأنه يُستهلك أثناء احتراق الأشياء.', en: 'Oxygen: the amount decreases because it is used when things burn.' },
              { ar: 'ثاني أكسيد الكربون: تزداد كميته في الهواء المحيط؛ لأنه ينتج عن احتراق الأشياء.', en: 'Carbon dioxide: the amount increases because it is produced when things burn.' }
            ]
          },
          {
            h: { ar: 'ماء الجير', en: 'Limewater' },
            ul: [
              { ar: 'يُستخدم ماء الجير الرائق للكشف عن وجود غاز ثاني أكسيد الكربون.', en: 'We use clear limewater to check if there is carbon dioxide.' },
              { ar: 'ماء الجير سائل شفاف عديم اللون، لكنه يتعكر ويتحول إلى اللون الأبيض عند تفاعله مع ثاني أكسيد الكربون.', en: 'Colorless, clear limewater turns milky white when it reacts with carbon dioxide.' }
            ]
          },
          {
            h: { ar: 'تجربة: الكشف عن التغير في الهواء بماء الجير', en: 'Experiment: checking the change with limewater' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'صب ماء الجير الرائق في كل من الوعاءين بالتساوي.', en: 'Put clear limewater into each of the two jars.' }],
              [{ ar: '٢', en: '2' }, { ar: 'ضع شمعة مشتعلة داخل أحد الوعاءين، ثم أغلقه بالغطاء وانتظر حتى ينطفئ اللهب.', en: 'Put a lit candle into one jar, close the lid, and wait until the flame goes out.' }],
              [{ ar: '٣', en: '3' }, { ar: 'أخرج الشمعة ثم رُجّ الوعاءين جيدًا ولاحظ التغير في لون ماء الجير.', en: 'Take the candle out, shake both jars, and watch the colour change.' }]
            ],
            note: [{ ar: 'احتياطات السلامة', en: 'Safety' },
              { ar: 'ارتدِ نظارات السلامة حتى لا تلامس ماء الجير عينيك أثناء رج الوعاء.', en: 'Wear safety goggles so the limewater does not get in your eyes while shaking.' }]
          },
          {
            note: [{ ar: 'النتيجة', en: 'Result' },
              { ar: 'ماء الجير في الوعاء الذي احترقت فيه الشمعة يتعكر ويصبح أبيض مثل الحليب، لأن كمية ثاني أكسيد الكربون زادت.', en: 'The limewater in the jar where the candle burned turns milky white, because the carbon dioxide increased.' }]
          }
        ],
        vocab: [['limewater', 'ماء الجير'], ['milky white', 'أبيض مثل الحليب'], ['colorless', 'عديم اللون'], ['clear', 'رائق'], ['increase', 'يزداد'], ['decrease', 'يقل']],
        q: [
          { q: { ar: 'ما الغاز الذي زادت كميته في الهواء المحيط بعد الاحتراق؟', en: 'Which gas increased in the surrounding air after burning?' },
            o: [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'النيتروجين', en: 'Nitrogen' }], r: 1,
            line: { ar: 'ثاني أكسيد الكربون ينتج عن الاحتراق فتزداد كميته.', en: 'Carbon dioxide is produced by burning, so it increases.' } },
          { q: { ar: 'ما الغاز الذي قلّت كميته في الهواء المحيط بعد الاحتراق؟', en: 'Which gas decreased in the surrounding air after burning?' },
            o: [{ ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'بخار الماء', en: 'Water vapour' }], r: 0,
            line: { ar: 'الأكسجين يُستهلك أثناء الاحتراق.', en: 'Oxygen is used up during burning.' } },
          { q: { ar: 'ما السائل عديم اللون والرائق المُستخدم للكشف عن وجود ثاني أكسيد الكربون؟', en: 'What colorless, clear liquid is used to check for carbon dioxide?' },
            o: [{ ar: 'ماء الجير', en: 'Limewater' }, { ar: 'ماء الصنبور', en: 'Tap water' }, { ar: 'الخل', en: 'Vinegar' }], r: 0,
            line: { ar: 'ماء الجير الرائق يتعكر مع ثاني أكسيد الكربون.', en: 'Clear limewater turns milky with carbon dioxide.' } },
          { q: { ar: 'ماذا يحدث عندما تضع ماء الجير في زجاجة بها كمية كبيرة من ثاني أكسيد الكربون ثم ترجها؟', en: 'What happens when limewater in a jar with a lot of carbon dioxide is shaken?' },
            o: [{ ar: 'يتحول إلى اللون الأزرق', en: 'It turns blue' }, { ar: 'يتحول إلى اللون الأصفر', en: 'It turns yellow' }, { ar: 'يتعكر ويصبح أبيض مثل لون الحليب', en: 'It turns milky white' }], r: 2,
            line: { ar: 'هذه خاصية ماء الجير مع ثاني أكسيد الكربون.', en: 'That is how limewater reacts with carbon dioxide.' } },
          { q: { ar: 'كيف تتغير كمية الأكسجين بعد الاحتراق؟', en: 'How does the amount of oxygen change after burning?' },
            o: [{ ar: 'تزداد', en: 'It increases' }, { ar: 'تقل', en: 'It decreases' }, { ar: 'لا تتغير', en: 'It does not change' }], r: 1,
            line: { ar: 'الأكسجين يُستهلك في الاحتراق.', en: 'Oxygen is consumed by burning.' } },
          { q: { ar: 'كيف تتغير كمية ثاني أكسيد الكربون بعد الاحتراق؟', en: 'How does the amount of carbon dioxide change after burning?' },
            o: [{ ar: 'تزداد', en: 'It increases' }, { ar: 'تقل', en: 'It decreases' }, { ar: 'تبقى كما هي', en: 'It stays the same' }], r: 0,
            line: { ar: 'ثاني أكسيد الكربون ينتج عن الاحتراق.', en: 'Carbon dioxide is produced by burning.' } },
          { q: { ar: 'في تجربة ماء الجير، أي الوعاءين يتعكر ماؤه؟', en: 'In the limewater experiment, which jar turns milky?' },
            o: [{ ar: 'الوعاء الذي احترقت فيه الشمعة', en: 'The jar where the candle burned' }, { ar: 'الوعاء الذي لم تدخله شمعة', en: 'The jar with no candle' }, { ar: 'الوعاءان معًا', en: 'Both jars' }], r: 0,
            line: { ar: 'الاحتراق يزيد ثاني أكسيد الكربون، وهو الذي يعكّر ماء الجير.', en: 'Burning raises carbon dioxide, which turns limewater milky.' } },
          { q: { ar: 'أي العبارات صحيحة عن الهواء بعد الاحتراق؟', en: 'Which statement is correct about air after burning?' },
            o: [{ ar: 'يزداد الأكسجين ويقل ثاني أكسيد الكربون', en: 'Oxygen rises and carbon dioxide falls' }, { ar: 'يقل الأكسجين ويزداد ثاني أكسيد الكربون', en: 'Oxygen falls and carbon dioxide rises' }, { ar: 'لا يتغير تركيب الهواء', en: 'The air does not change' }], r: 1,
            line: { ar: 'الأكسجين يُستهلك وينتج ثاني أكسيد الكربون.', en: 'Oxygen is used and carbon dioxide is produced.' } },
          { q: { ar: 'لماذا نستخدم ماء الجير في هذه التجربة؟', en: 'Why do we use limewater in this experiment?' },
            o: [{ ar: 'للكشف عن وجود ثاني أكسيد الكربون', en: 'To check for carbon dioxide' }, { ar: 'لإطفاء الشمعة', en: 'To put the candle out' }, { ar: 'لقياس كمية الأكسجين', en: 'To measure oxygen' }], r: 0,
            line: { ar: 'ماء الجير كاشف لثاني أكسيد الكربون.', en: 'Limewater is the test for carbon dioxide.' } }
        ]
      }
    ]
  });

  /* ---------- تجارب الفصل الأول ---------- */
  function flame(x, y, on, scale) {
    var s = scale || 1;
    if (!on) return '<rect x="' + x + '" y="' + y + '" width="' + (6 * s) + '" height="' + (26 * s) + '" rx="3" fill="#b9b3ad"/>';
    return '<path d="M' + x + ' ' + y + ' q' + (10 * s) + ' ' + (-18 * s) + ' ' + (5 * s) + ' ' + (-30 * s) + ' q' + (12 * s) + ' ' + (12 * s) + ' ' + (5 * s) + ' ' + (30 * s) + ' Z" fill="#ffb400" stroke="#f08a24" stroke-width="2"/>';
  }
  function candleSvg(state, isAr) {
    var lit = state.case !== 'lid';
    var lid = state.case === 'lid';
    var gaps = state.case === 'gaps';
    var h = '<svg viewBox="0 0 420 240" role="img"><rect width="420" height="240" fill="#f3fbfa" rx="14"/>';
    h += '<rect x="40" y="196" width="340" height="12" fill="#c8a06a" rx="4"/>';
    h += '<rect x="196" y="120" width="30" height="78" fill="#fff6dc" stroke="#d9c9a0"/>';
    h += flame(205, 120, lit);
    h += '<rect x="150" y="60" width="120" height="140" fill="none" stroke="#8fb6c9" stroke-width="3"/>';
    if (lid) h += '<rect x="146" y="52" width="128" height="12" fill="#9aa7b0" rx="3"/>';
    if (gaps) {
      h += '<rect x="146" y="52" width="128" height="10" fill="#9aa7b0" rx="3" transform="translate(60 -6)"/>';
      h += '<rect x="150" y="192" width="24" height="10" fill="#f3fbfa"/>';
    }
    h += '<text x="210" y="228" font-size="14" text-anchor="middle" fill="#251f21">' + (isAr ? (lit ? 'اللهب مستمر' : 'انطفأ اللهب') : (lit ? 'Flame still burning' : 'Flame is out')) + '</text>';
    return h + '</svg>';
  }
  window.G6SIM.burnJar = function (st, isAr) {
    var c = st.case || 'open';
    var opts = [['open', isAr ? 'بدون غطاء' : 'No lid'], ['lid', isAr ? 'مع غطاء' : 'With a lid'], ['gaps', isAr ? 'فتحتان أعلى وأسفل' : 'Gaps top and bottom']];
    var txt = {
      open: isAr ? 'الهواء يتدفق باستمرار من المحيط، لذلك تستمر الشمعة في الاحتراق.' : 'Fresh air keeps flowing in, so the candle keeps burning.',
      lid: isAr ? 'يُستهلك الهواء الموجود داخل الوعاء، وبمجرد نفاده ينطفئ اللهب.' : 'The air inside is used up, and once it runs out the flame goes out.',
      gaps: isAr ? 'الهواء يدخل من الفتحة السفلية ويخرج من العلوية، فيتجدد الهواء ويستمر الاحتراق.' : 'Air comes in at the bottom and leaves at the top, so the flame keeps burning.'
    }[c];
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: الشمعة داخل الوعاء الزجاجي' : 'Try it: the candle inside the glass jar') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (c === o[0] ? ' on' : '') + '" data-g6sim="burnJar" data-g6pick="case" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + candleSvg({ case: c }, isAr) + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };

  window.G6SIM.gasJar = function (st, isAr) {
    var g = st.gas || 'oxygen';
    var opts = [['oxygen', isAr ? 'أكسجين' : 'Oxygen'], ['nitrogen', isAr ? 'نيتروجين' : 'Nitrogen'], ['co2', isAr ? 'ثاني أكسيد الكربون' : 'Carbon dioxide']];
    var lit = g === 'oxygen';
    var txt = {
      oxygen: isAr ? 'يشتعل عود البخور بقوة وضوء ساطع، لأن الأكسجين يساعد على الاحتراق.' : 'The incense stick burns brightly, because oxygen helps burning.',
      nitrogen: isAr ? 'ينطفئ اللهب، لأن النيتروجين لا يساعد على الاحتراق.' : 'The flame goes out, because nitrogen does not help burning.',
      co2: isAr ? 'ينطفئ اللهب، لأن ثاني أكسيد الكربون لا يساعد على الاحتراق.' : 'The flame goes out, because carbon dioxide does not help burning.'
    }[g];
    var svg = '<svg viewBox="0 0 420 220" role="img"><rect width="420" height="220" fill="#f3fbfa" rx="14"/>' +
      '<rect x="140" y="40" width="140" height="150" fill="none" stroke="#8fb6c9" stroke-width="3"/>' +
      '<rect x="196" y="150" width="28" height="40" fill="#d9b98a"/>' +
      '<line x1="210" y1="150" x2="210" y2="96" stroke="#8a6a3a" stroke-width="4"/>' +
      (lit ? '<path d="M210 96 q10 -14 4 -26 q14 12 4 26 Z" fill="#ffb400" stroke="#f08a24" stroke-width="2"/>' : '<circle cx="210" cy="92" r="5" fill="#9aa7b0"/>') +
      '<text x="210" y="212" font-size="14" text-anchor="middle" fill="#251f21">' + (isAr ? (lit ? 'اشتعال قوي' : 'انطفأ') : (lit ? 'Burns brightly' : 'Flame is out')) + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: عود بخور مشتعل في ثلاثة غازات' : 'Try it: a burning incense stick in three gases') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (g === o[0] ? ' on' : '') + '" data-g6sim="gasJar" data-g6pick="gas" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };

  window.G6SIM.limeJar = function (st, isAr) {
    var burned = st.burned === 'yes';
    var opts = [['no', isAr ? 'وعاء بدون شمعة' : 'Jar without a candle'], ['yes', isAr ? 'وعاء احترقت فيه شمعة' : 'Jar where a candle burned']];
    var col = burned ? '#f2f2ee' : '#e8f4f8';
    var txt = burned
      ? (isAr ? 'ماء الجير تعكّر وتحوّل إلى اللون الأبيض، لأن ثاني أكسيد الكربون زاد بعد الاحتراق.' : 'The limewater turned milky white, because carbon dioxide increased after burning.')
      : (isAr ? 'ماء الجير بقي رائقًا وعديم اللون، لأن الهواء لم يتغير.' : 'The limewater stayed clear and colorless, because the air did not change.');
    var svg = '<svg viewBox="0 0 420 220" role="img"><rect width="420" height="220" fill="#f3fbfa" rx="14"/>' +
      '<rect x="130" y="50" width="160" height="130" rx="8" fill="' + col + '" stroke="#8fb6c9" stroke-width="3"/>' +
      '<rect x="130" y="112" width="160" height="68" rx="8" fill="' + col + '" stroke="#8fb6c9" stroke-width="3"/>' +
      (burned ? '<circle cx="180" cy="150" r="6" fill="#fff" opacity=".9"/><circle cx="220" cy="165" r="5" fill="#fff" opacity=".9"/><circle cx="250" cy="140" r="6" fill="#fff" opacity=".9"/>' : '') +
      '<text x="210" y="206" font-size="14" text-anchor="middle" fill="#251f21">' + (isAr ? (burned ? 'ماء الجير تعكّر' : 'ماء الجير رائق') : (burned ? 'Milky white' : 'Clear')) + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: ماء الجير والكشف عن ثاني أكسيد الكربون' : 'Try it: limewater and carbon dioxide') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + ((burned ? 'yes' : 'no') === o[0] ? ' on' : '') + '" data-g6sim="limeJar" data-g6pick="burned" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };
})();
