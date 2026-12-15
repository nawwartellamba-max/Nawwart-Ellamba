/* الصف السادس الابتدائي — الفصل الرابع: الدورة الدموية والإخراج / Chapter 4: Blood Circulation and Excretion */
(function () {
  window.G6UNITS.push({
    n: 4,
    t: { ar: 'الدورة الدموية والإخراج', en: 'Blood Circulation and Excretion' },
    l: [
      {
        id: 'g6-4-1',
        t: { ar: 'القلب والدم', en: 'Heart and Blood' },
        sim: 'heartPulse',
        sec: [
          {
            h: { ar: 'كيف ينتقل الغذاء والأكسجين إلى الجسم؟', en: 'How food and oxygen reach the body' },
            p: [{ ar: 'تُنقل العناصر الغذائية الممتصة من الأمعاء الدقيقة، والأكسجين الذي تأخذه الرئتان، إلى جميع أنحاء الجسم عن طريق الدم. يُضخ الدم بواسطة القلب، فيتنقل في أنحاء الجسم ثم يعود إلى القلب مرة أخرى.', en: 'The nutrients absorbed in the small intestine and the oxygen taken in by the lungs are carried to the whole body by the blood. The heart pumps the blood, so it travels around the body and returns to the heart again.' }]
          },
          {
            h: { ar: 'ضربات القلب والنبض', en: 'Heartbeats and pulse' },
            p: [{ ar: 'تُسمّى حركة القلب أثناء ضخ الدم ضربات القلب، وتنتقل ضربات القلب عبر الأوعية الدموية، ويمكن الشعور بها على شكل نبض عند المعصم.', en: 'The movement of the heart while pumping blood is called the heartbeat. Heartbeats travel through the blood vessels, and you can feel them as a pulse at the wrist.' }]
          },
          {
            h: { ar: 'الدورة الدموية', en: 'Blood circulation' },
            ul: [
              { ar: 'يتدفق الدم عبر أوعية دموية تنتشر في جميع أنحاء الجسم، ويدور داخل الجسم.', en: 'Blood flows through blood vessels spread all over the body and circulates inside it.' },
              { ar: 'يحمل الدم الذي يضخه القلب الأكسجين والعناصر الغذائية إلى جميع أجزاء الجسم، ويجمع ثاني أكسيد الكربون والفضلات التي ينتجها الجسم، ثم يعود بها إلى القلب مرة أخرى.', en: 'The blood pumped by the heart carries oxygen and nutrients to all parts of the body, collects carbon dioxide and the waste the body produces, and returns them to the heart.' },
              { ar: 'يُرسَل الدم الذي عاد إلى القلب إلى الرئتين للتخلص من ثاني أكسيد الكربون والتزود بالأكسجين من جديد.', en: 'The blood that returns to the heart is sent to the lungs to get rid of carbon dioxide and to take up oxygen again.' }
            ]
          },
          {
            h: { ar: 'تجربة: النبض قبل الرياضة وبعدها', en: 'Experiment: pulse before and after exercise' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'ضع إصبعك بالقرب من قاعدة إبهامك على معصمك، وابحث عن المكان الذي تشعر فيه بالنبض.', en: 'Put your finger near the base of your thumb on your wrist and find the pulse.' }],
              [{ ar: '٢', en: '2' }, { ar: 'أثناء الجلوس، احسب عدد نبضاتك خلال دقيقة واحدة باستخدام ساعة إيقاف.', en: 'While sitting, count your pulse beats in one minute using a stopwatch.' }],
              [{ ar: '٣', en: '3' }, { ar: 'بعد القفز الخفيف، قِس نبضك مرة أخرى وقارن.', en: 'After jumping lightly, measure it again and compare.' }]
            ],
            note: [{ ar: 'الاستنتاج', en: 'Conclusion' },
              { ar: 'ينبض القلب بسرعة أكبر عند ممارسة الرياضة، وفي الراحة ينبض بسرعة أقل، لنقل المزيد من الأكسجين والعناصر الغذائية إلى الجسم بسرعة عند الحاجة.', en: 'The heart beats faster when you exercise and more slowly at rest, to carry more oxygen and nutrients quickly around the body when needed.' }]
          }
        ],
        vocab: [['heart', 'القلب'], ['blood vessels', 'أوعية دموية'], ['heartbeat', 'ضربة القلب'], ['pulse', 'النبض'], ['circulation', 'الدورة الدموية'], ['wrist', 'المعصم']],
        q: [
          { q: { ar: 'ما العضو الذي يعمل كمضخة لإرسال الدم إلى جميع أنحاء الجسم؟', en: 'Which organ works like a pump to send blood to the whole body?' },
            o: [{ ar: 'القلب', en: 'The heart' }, { ar: 'الرئة', en: 'The lung' }, { ar: 'الكبد', en: 'The liver' }], r: 0,
            line: { ar: 'القلب يضخ الدم في الأوعية الدموية.', en: 'The heart pumps blood through the vessels.' } },
          { q: { ar: 'ماذا نسمّي حركة القلب أثناء ضخ الدم؟', en: 'What do we call the movement of the heart while pumping blood?' },
            o: [{ ar: 'ضربات القلب', en: 'Heartbeats' }, { ar: 'التنفس', en: 'Breathing' }, { ar: 'الهضم', en: 'Digestion' }], r: 0,
            line: { ar: 'ضربات القلب تُحَس كنبض في المعصم.', en: 'Heartbeats are felt as a pulse at the wrist.' } },
          { q: { ar: 'أي الأشياء المهمة يحملها الدم إلى جميع أنحاء الجسم؟', en: 'Which important things does blood carry to the whole body?' },
            o: [{ ar: 'الأكسجين والعناصر الغذائية', en: 'Oxygen and nutrients' }, { ar: 'العضلات والعظام', en: 'Muscles and bones' }, { ar: 'الهواء والضوء', en: 'Air and light' }], r: 0,
            line: { ar: 'الدم ناقل للأكسجين والعناصر الغذائية.', en: 'Blood carries oxygen and nutrients.' } },
          { q: { ar: 'لماذا يصبح النبض أسرع بعد ممارسة الرياضة؟', en: 'Why does the pulse become faster after exercise?' },
            o: [{ ar: 'ليسمح للدم بالراحة ببطء', en: 'To let the blood rest slowly' }, { ar: 'لنقل المزيد من الأكسجين والعناصر الغذائية بسرعة', en: 'To carry more oxygen and nutrients quickly' }, { ar: 'لعدم وجود عناصر غذائية كافية', en: 'Because there are not enough nutrients' }], r: 1,
            line: { ar: 'الرياضة تزيد حاجة الجسم، فيسرع القلب لنقل ما يحتاجه.', en: 'Exercise raises the body\'s needs, so the heart speeds up.' } },
          { q: { ar: 'أي العبارات تشرح وظيفة القلب بصورة صحيحة؟', en: 'Which statement correctly explains the heart\'s function?' },
            o: [{ ar: 'يهضم الطعام', en: 'It digests food' }, { ar: 'ينبض باستمرار ليضخ الدم', en: 'It keeps beating to pump blood' }, { ar: 'يخزّن العناصر الغذائية', en: 'It stores nutrients' }], r: 1,
            line: { ar: 'القلب مضخة تعمل باستمرار.', en: 'The heart is a pump that never stops.' } },
          { q: { ar: 'الدم الذي يعود إلى القلب يُرسَل إلى .............. للتخلص من ثاني أكسيد الكربون والتزود بالأكسجين.', en: 'The blood returning to the heart is sent to the .......... to release carbon dioxide and take up oxygen.' },
            o: [{ ar: 'الرئتين', en: 'lungs' }, { ar: 'المعدة', en: 'stomach' }, { ar: 'الكليتين', en: 'kidneys' }], r: 0,
            line: { ar: 'تبادل الغازات يحدث في الرئتين.', en: 'Gas exchange happens in the lungs.' } },
          { q: { ar: 'الدم الذي يجمعه القلب من الجسم يحتوي على نسبة عالية من:', en: 'The blood collected from the body is rich in:' },
            o: [{ ar: 'ثاني أكسيد الكربون', en: 'Carbon dioxide' }, { ar: 'الأكسجين', en: 'Oxygen' }, { ar: 'الضوء', en: 'Light' }], r: 0,
            line: { ar: 'الدم يجمع ثاني أكسيد الكربون والفضلات ويعود بها إلى القلب.', en: 'Blood collects carbon dioxide and waste and returns them to the heart.' } },
          { q: { ar: 'أين يمكن أن تشعر بالنبض؟', en: 'Where can you feel your pulse?' },
            o: [{ ar: 'عند المعصم أو الرقبة أو الكاحل', en: 'At the wrist, neck or ankle' }, { ar: 'على الجبهة فقط', en: 'Only on the forehead' }, { ar: 'لا يمكن الشعور به', en: 'It cannot be felt' }], r: 0,
            line: { ar: 'ضربات القلب تنتقل عبر الأوعية الدموية.', en: 'Heartbeats travel through the blood vessels.' } },
          { q: { ar: 'ماذا يجمع الدم من أجزاء الجسم أثناء دورانه؟', en: 'What does the blood collect from the body as it circulates?' },
            o: [{ ar: 'ثاني أكسيد الكربون والفضلات', en: 'Carbon dioxide and waste' }, { ar: 'الأكسجين فقط', en: 'Only oxygen' }, { ar: 'العناصر الغذائية فقط', en: 'Only nutrients' }], r: 0,
            line: { ar: 'الدم يجمع الفضلات وينقلها للتخلص منها.', en: 'Blood collects waste to be removed.' } },
          { q: { ar: 'الدم يدور داخل الجسم في:', en: 'Blood circulates inside the body in:' },
            o: [{ ar: 'أوعية دموية', en: 'blood vessels' }, { ar: 'القصبة الهوائية', en: 'the trachea' }, { ar: 'المريء', en: 'the esophagus' }], r: 0,
            line: { ar: 'الأوعية الدموية تنتشر في جميع أنحاء الجسم.', en: 'Blood vessels spread all over the body.' } }
        ]
      },
      {
        id: 'g6-4-2',
        t: { ar: 'التخلص من الفضلات', en: 'Discharging Waste Products' },
        sim: 'kidney',
        sec: [
          {
            h: { ar: 'الكليتان', en: 'The kidneys' },
            p: [{ ar: 'تُنقل الفضلات (المواد غير الضرورية التي ينتجها الجسم) إلى الكليتين بواسطة الدم. وتوجد الكليتان في أسفل الظهر على جانبي العمود الفقري: كلية واحدة على كل جانب، أي أن عدد الكليتين اثنتان.', en: 'Waste products (unnecessary things produced in the body) are carried to the kidneys by the blood. There are two kidneys in the lower back, on both sides of the backbone: one on each side, so there are two kidneys.' }]
          },
          {
            h: { ar: 'كيف يتكوّن البول؟', en: 'How urine is made' },
            p: [{ ar: 'في الكليتين يتم ترشيح الفضلات التي ينتجها الجسم والماء الزائد من الدم لتكوين البول. ويُخزَّن البول الناتج عن عمل الكليتين مؤقتًا في المثانة، ثم يُطرد خارج الجسم.', en: 'In the kidneys, waste products and excess water are filtered out of the blood to become urine. The urine is stored temporarily in the bladder, then discharged out of the body.' }],
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'الترشيح: يدخل الدم إلى الكليتين ويُرشَّح هناك.', en: 'Filtering: blood enters the kidneys and is filtered there.' }],
              [{ ar: '٢', en: '2' }, { ar: 'التخزين: يُخزَّن البول مؤقتًا في المثانة.', en: 'Storage: urine is stored temporarily in the bladder.' }],
              [{ ar: '٣', en: '3' }, { ar: 'الخروج: يُطرَد البول خارج الجسم فيبقى داخل الجسم نظيفًا.', en: 'Out: urine leaves the body, keeping the inside clean.' }]
            ]
          }
        ],
        vocab: [['kidney', 'كلية'], ['urine', 'بول'], ['bladder', 'مثانة'], ['filter', 'يرشّح'], ['excess water', 'ماء زائد'], ['backbone', 'العمود الفقري']],
        q: [
          { q: { ar: 'ما العضو الذي يرشّح الدم وينقيه من الفضلات؟', en: 'Which organ filters the blood and removes waste?' },
            o: [{ ar: 'الكليتان', en: 'The kidneys' }, { ar: 'الرئتان', en: 'The lungs' }, { ar: 'المعدة', en: 'The stomach' }], r: 0,
            line: { ar: 'الكليتان ترشّحان الدم.', en: 'The kidneys filter the blood.' } },
          { q: { ar: 'ما اسم السائل الناتج عن تنقية الدم في الكليتين؟', en: 'What is the liquid produced when the kidneys filter blood?' },
            o: [{ ar: 'البول', en: 'Urine' }, { ar: 'اللعاب', en: 'Saliva' }, { ar: 'الدم', en: 'Blood' }], r: 0,
            line: { ar: 'الفضلات والماء الزائد يكوّنان البول.', en: 'Waste and excess water make urine.' } },
          { q: { ar: 'كم عدد الكليتين داخل جسم الإنسان؟', en: 'How many kidneys are there in the human body?' },
            o: [{ ar: 'واحدة', en: 'One' }, { ar: 'اثنتان', en: 'Two' }, { ar: 'ثلاث', en: 'Three' }], r: 1,
            line: { ar: 'كلية واحدة على كل جانب من جانبي العمود الفقري.', en: 'One kidney on each side of the backbone.' } },
          { q: { ar: 'أين تُخزَّن البول مؤقتًا؟', en: 'Where is urine stored temporarily?' },
            o: [{ ar: 'المثانة', en: 'The bladder' }, { ar: 'المعدة', en: 'The stomach' }, { ar: 'الرئة', en: 'The lung' }], r: 0,
            line: { ar: 'المثانة تخزّن البول قبل خروجه.', en: 'The bladder stores urine before it leaves.' } },
          { q: { ar: 'أين توجد الكليتان في الجسم؟', en: 'Where are the kidneys found?' },
            o: [{ ar: 'في أسفل الظهر على جانبي العمود الفقري', en: 'In the lower back on both sides of the backbone' }, { ar: 'في الصدر بين الرئتين', en: 'In the chest between the lungs' }, { ar: 'في الرأس', en: 'In the head' }], r: 0,
            line: { ar: 'موقع الكليتين في أسفل الظهر.', en: 'The kidneys sit in the lower back.' } },
          { q: { ar: 'ما الذي ينقل الفضلات إلى الكليتين؟', en: 'What carries waste to the kidneys?' },
            o: [{ ar: 'الدم', en: 'Blood' }, { ar: 'الهواء', en: 'Air' }, { ar: 'اللعاب', en: 'Saliva' }], r: 0,
            line: { ar: 'الدم ينقل الفضلات إلى الكليتين.', en: 'Blood carries waste to the kidneys.' } },
          { q: { ar: 'ماذا يحدث للماء الزائد في الدم؟', en: 'What happens to excess water in the blood?' },
            o: [{ ar: 'يُرشَّح في الكليتين ويخرج مع البول', en: 'It is filtered in the kidneys and leaves in urine' }, { ar: 'يبقى في الدم دائمًا', en: 'It always stays in the blood' }, { ar: 'يتحول إلى هواء', en: 'It turns into air' }], r: 0,
            line: { ar: 'الماء الزائد والفضلات يكوّنان البول.', en: 'Excess water and waste make urine.' } },
          { q: { ar: 'أي الأعضاء التالية يوجد منه عضو على كل جانب من العمود الفقري؟', en: 'Which organ is found on each side of the backbone?' },
            o: [{ ar: 'الكليتان', en: 'The kidneys' }, { ar: 'المعدة', en: 'The stomach' }, { ar: 'القلب', en: 'The heart' }], r: 0,
            line: { ar: 'الكليتان اثنتان، واحدة على كل جانب.', en: 'There are two kidneys, one on each side.' } }
        ]
      },
      {
        id: 'g6-4-3',
        t: { ar: 'ترتيب الأعضاء وتكامل عملها', en: 'Various Organs Working Together' },
        sim: 'organMap',
        sec: [
          {
            h: { ar: 'الأعضاء تعمل معًا', en: 'Organs work together' },
            p: [{ ar: 'في أجسامنا تصطف العديد من الأعضاء متقاربة دون فراغات بينها، وتعمل معًا بشكل متكامل.', en: 'In our body, many organs are lined up closely without gaps, and they work together.' }]
          },
          {
            h: { ar: 'أين توجد الأعضاء؟', en: 'Where the organs are' },
            ul: [
              { ar: 'في الصدر: توجد الرئتان (اليمنى واليسرى)، ويقع القلب بينهما، وتحميها الأضلاع.', en: 'In the chest: the right and left lungs, with the heart between them, protected by the ribs.' },
              { ar: 'في البطن: تقع المعدة في الجزء العلوي من البطن، وتوجد الأمعاء الدقيقة أسفلها، وتحيط بها الأمعاء الغليظة.', en: 'In the abdomen: the stomach is in the upper part, the small intestine below it, and the large intestine surrounds it.' },
              { ar: 'في أسفل الظهر من الجهة الخلفية: توجد كلية واحدة على كل جانب من جانبي العمود الفقري.', en: 'In the lower back: one kidney on each side of the backbone.' }
            ]
          },
          {
            h: { ar: 'حلقة الوصل', en: 'The link' },
            p: [{ ar: 'تتصل جميع الأعضاء بعضها ببعض عن طريق الأوعية الدموية، ويعمل الجسم بأكمله معًا من خلال الدم الذي يحمل العناصر الغذائية والأكسجين ويجمع الفضلات الناتجة.', en: 'All the organs are linked by blood vessels, and the whole body works together through the blood, which carries nutrients and oxygen and collects the waste produced.' }]
          }
        ],
        vocab: [['chest', 'الصدر'], ['abdomen', 'البطن'], ['ribs', 'الأضلاع'], ['organ', 'عضو'], ['lower back', 'أسفل الظهر']],
        q: [
          { q: { ar: 'أي عضوان يقعان داخل صدر الإنسان؟', en: 'Which two organs are inside the human chest?' },
            o: [{ ar: 'الرئتان والقلب', en: 'The lungs and the heart' }, { ar: 'المعدة والأمعاء', en: 'The stomach and the intestines' }, { ar: 'الكليتان والكبد', en: 'The kidneys and the liver' }], r: 0,
            line: { ar: 'الرئتان في الصدر ويقع القلب بينهما.', en: 'The lungs are in the chest with the heart between them.' } },
          { q: { ar: 'ما الذي يحمي القلب والرئتين؟', en: 'What protects the heart and lungs?' },
            o: [{ ar: 'الأضلاع', en: 'The ribs' }, { ar: 'العضلات فقط', en: 'Only muscles' }, { ar: 'الجلد فقط', en: 'Only skin' }], r: 0,
            line: { ar: 'الأضلاع تحمي أعضاء الصدر.', en: 'The ribs protect the chest organs.' } },
          { q: { ar: 'أين تقع المعدة؟', en: 'Where is the stomach?' },
            o: [{ ar: 'في الجزء العلوي من البطن', en: 'In the upper part of the abdomen' }, { ar: 'في الصدر', en: 'In the chest' }, { ar: 'في الرأس', en: 'In the head' }], r: 0,
            line: { ar: 'المعدة أعلى البطن، والأمعاء الدقيقة أسفلها.', en: 'The stomach is at the top of the abdomen, with the small intestine below.' } },
          { q: { ar: 'ما الذي يحيط بالأمعاء الدقيقة؟', en: 'What surrounds the small intestine?' },
            o: [{ ar: 'الأمعاء الغليظة', en: 'The large intestine' }, { ar: 'الرئتان', en: 'The lungs' }, { ar: 'القلب', en: 'The heart' }], r: 0,
            line: { ar: 'الأمعاء الغليظة تحيط بالأمعاء الدقيقة.', en: 'The large intestine surrounds the small intestine.' } },
          { q: { ar: 'كيف تتصل الأعضاء بعضها ببعض؟', en: 'How are the organs linked to each other?' },
            o: [{ ar: 'عن طريق الأوعية الدموية', en: 'By blood vessels' }, { ar: 'عن طريق العظام', en: 'By bones' }, { ar: 'لا تتصل', en: 'They are not linked' }], r: 0,
            line: { ar: 'الأوعية الدموية تربط الأعضاء.', en: 'Blood vessels link the organs.' } },
          { q: { ar: 'أي العبارات صحيحة عن أعضاء الجسم؟', en: 'Which statement about the body\'s organs is correct?' },
            o: [{ ar: 'كل عضو يعمل منفصلًا عن الآخر', en: 'Each organ works on its own' }, { ar: 'الأعضاء تعمل معًا بشكل متكامل', en: 'The organs work together' }, { ar: 'الأعضاء لا تحتاج الدم', en: 'Organs do not need blood' }], r: 1,
            line: { ar: 'تكامل الأعضاء ضروري لعمل الجسم.', en: 'Organs must work together for the body to work.' } },
          { q: { ar: 'ما الذي يحمل العناصر الغذائية والأكسجين ويجمع الفضلات بين الأعضاء؟', en: 'What carries nutrients and oxygen and collects waste between the organs?' },
            o: [{ ar: 'الدم', en: 'Blood' }, { ar: 'الهواء', en: 'Air' }, { ar: 'اللعاب', en: 'Saliva' }], r: 0,
            line: { ar: 'الدم حلقة الوصل بين الأعضاء.', en: 'Blood is the link between the organs.' } },
          { q: { ar: 'أين يقع القلب بالنسبة للرئتين؟', en: 'Where is the heart relative to the lungs?' },
            o: [{ ar: 'بينهما', en: 'Between them' }, { ar: 'أعلى الرأس', en: 'Above the head' }, { ar: 'في البطن', en: 'In the abdomen' }], r: 0,
            line: { ar: 'القلب بين الرئتين داخل الصدر.', en: 'The heart sits between the lungs in the chest.' } }
        ]
      }
    ]
  });

  /* ---------- تجارب الفصل الرابع ---------- */
  window.G6SIM.heartPulse = function (st, isAr) {
    var ex = st.ex === 'yes';
    var opts = [['no', isAr ? 'في الراحة' : 'At rest'], ['yes', isAr ? 'بعد الرياضة' : 'After exercise']];
    var bpm = ex ? 120 : 72;
    var txt = ex
      ? (isAr ? 'ينبض القلب أسرع بعد الرياضة، لنقل مزيد من الأكسجين والعناصر الغذائية بسرعة إلى الجسم.' : 'The heart beats faster after exercise, to carry more oxygen and nutrients quickly around the body.')
      : (isAr ? 'في الراحة ينبض القلب بسرعة أقل، لأن حاجة الجسم أقل.' : 'At rest the heart beats more slowly, because the body needs less.');
    var svg = '<svg viewBox="0 0 420 200" role="img"><rect width="420" height="200" fill="#f3fbfa" rx="14"/>' +
      '<path d="M120 100 q-26 -30 0 -44 q22 -12 30 12 q8 -24 30 -12 q26 14 0 44 q-15 18 -30 34 q-15 -16 -30 -34 Z" fill="#e8554e"/>' +
      '<polyline points="60,140 130,140 150,112 170,168 190,140 300,140 320,124 336,140 360,140" fill="none" stroke="#2f8fe0" stroke-width="4"/>' +
      '<text x="210" y="186" font-size="15" text-anchor="middle" fill="#251f21">' + bpm + (isAr ? ' نبضة/دقيقة' : ' beats/min') + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: النبض قبل الرياضة وبعدها' : 'Try it: pulse before and after exercise') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + ((ex ? 'yes' : 'no') === o[0] ? ' on' : '') + '" data-g6sim="heartPulse" data-g6pick="ex" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };

  window.G6SIM.kidney = function (st, isAr) {
    var step = st.step || 'filter';
    var opts = [['filter', isAr ? 'الترشيح' : 'Filtering'], ['store', isAr ? 'التخزين في المثانة' : 'Stored in the bladder'], ['out', isAr ? 'الخروج من الجسم' : 'Leaving the body']];
    var txt = {
      filter: isAr ? 'يدخل الدم إلى الكليتين، فتُرشَّح الفضلات والماء الزائد لتكوين البول.' : 'Blood enters the kidneys; waste and excess water are filtered out as urine.',
      store: isAr ? 'يُخزَّن البول مؤقتًا في المثانة عبر قناة (الحالبين).' : 'The urine is stored temporarily in the bladder through the tubes.',
      out: isAr ? 'يُطرَد البول خارج الجسم، فيبقى داخل الجسم نظيفًا.' : 'Urine leaves the body, keeping the inside clean.'
    }[step];
    var show = { filter: 1, store: 1, out: 0 }[step];
    var svg = '<svg viewBox="0 0 420 210" role="img"><rect width="420" height="210" fill="#f3fbfa" rx="14"/>' +
      '<path d="M150 40 q26 20 14 60 q-12 40 10 60 q-40 8 -52 -34 q-12 -44 4 -86 Z" fill="#d7b3a5" stroke="#a8806f" stroke-width="2"/>' +
      '<path d="M270 40 q-26 20 -14 60 q12 40 -10 60 q40 8 52 -34 q12 -44 -4 -86 Z" fill="#d7b3a5" stroke="#a8806f" stroke-width="2"/>' +
      (step === 'filter' ? '<circle cx="160" cy="90" r="5" fill="#e8554e"/><circle cx="262" cy="110" r="5" fill="#e8554e"/>' : '') +
      '<ellipse cx="210" cy="170" rx="34" ry="22" fill="' + (show ? '#e8f4f8' : '#f6f6f2') + '" stroke="#8fb6c9" stroke-width="3"/>' +
      '<text x="210" y="176" font-size="12" text-anchor="middle" fill="#251f21">' + (isAr ? 'المثانة' : 'Bladder') + '</text>' +
      '<text x="210" y="30" font-size="13" text-anchor="middle" fill="#251f21">' + (isAr ? 'الكليتان' : 'Kidneys') + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: رحلة التخلص من الفضلات' : 'Try it: the body\'s cleaning route') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (step === o[0] ? ' on' : '') + '" data-g6sim="kidney" data-g6pick="step" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };

  window.G6SIM.organMap = function (st, isAr) {
    var part = st.part || 'chest';
    var opts = [['chest', isAr ? 'الصدر' : 'Chest'], ['abdomen', isAr ? 'البطن' : 'Abdomen'], ['back', isAr ? 'أسفل الظهر' : 'Lower back']];
    var txt = {
      chest: isAr ? 'الرئتان في الصدر ويقع القلب بينهما، وتحميها الأضلاع.' : 'The lungs are in the chest with the heart between them, protected by the ribs.',
      abdomen: isAr ? 'المعدة في الجزء العلوي من البطن، والأمعاء الدقيقة أسفلها، وتحيط بها الأمعاء الغليظة.' : 'The stomach is at the top of the abdomen, the small intestine below it, and the large intestine surrounds it.',
      back: isAr ? 'كلية واحدة على كل جانب من جانبي العمود الفقري في أسفل الظهر.' : 'One kidney on each side of the backbone in the lower back.'
    }[part];
    var hi = part === 'chest' ? '#fde6e2' : part === 'abdomen' ? '#e8f6f3' : '#e9ecf7';
    var svg = '<svg viewBox="0 0 420 230" role="img"><rect width="420" height="230" fill="#f3fbfa" rx="14"/>' +
      '<rect x="150" y="20" width="120" height="70" rx="16" fill="' + (part === 'chest' ? hi : '#f7f7f5') + '" stroke="#8fb6c9" stroke-width="2"/>' +
      '<ellipse cx="185" cy="55" rx="20" ry="24" fill="#f6d7d2"/><ellipse cx="235" cy="55" rx="20" ry="24" fill="#f6d7d2"/>' +
      '<circle cx="210" cy="58" r="11" fill="#e8554e"/>' +
      '<rect x="160" y="98" width="100" height="60" rx="14" fill="' + (part === 'abdomen' ? hi : '#f7f7f5') + '" stroke="#8fb6c9" stroke-width="2"/>' +
      '<ellipse cx="210" cy="118" rx="24" ry="14" fill="#f3c7a8"/>' +
      '<path d="M172 140 q38 22 76 0 q-10 18 -38 18 q-28 0 -38 -18 Z" fill="#f6b7a8"/>' +
      '<rect x="150" y="166" width="120" height="46" rx="12" fill="' + (part === 'back' ? hi : '#f7f7f5') + '" stroke="#8fb6c9" stroke-width="2"/>' +
      '<ellipse cx="180" cy="190" rx="14" ry="18" fill="#d7b3a5"/><ellipse cx="240" cy="190" rx="14" ry="18" fill="#d7b3a5"/>' +
      '<text x="330" y="60" font-size="12" fill="#251f21">' + (isAr ? 'الرئتان والقلب' : 'Lungs & heart') + '</text>' +
      '<text x="330" y="130" font-size="12" fill="#251f21">' + (isAr ? 'المعدة والأمعاء' : 'Stomach & gut') + '</text>' +
      '<text x="330" y="196" font-size="12" fill="#251f21">' + (isAr ? 'الكليتان' : 'Kidneys') + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: مواقع الأعضاء داخل الجسم' : 'Try it: where the organs are') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (part === o[0] ? ' on' : '') + '" data-g6sim="organMap" data-g6pick="part" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };
})();
