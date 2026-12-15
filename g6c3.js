/* الصف السادس الابتدائي — الفصل الثالث: الهضم / Chapter 3: Digestion */
(function () {
  window.G6UNITS.push({
    n: 3,
    t: { ar: 'الهضم', en: 'Digestion' },
    l: [
      {
        id: 'g6-3-1',
        t: { ar: 'أين يذهب الطعام؟', en: 'Where Food Goes' },
        sim: 'foodPath',
        sec: [
          {
            h: { ar: 'ما الهضم؟', en: 'What is digestion?' },
            p: [{ ar: 'تُسمّى عملية تكسير الطعام وتحويله إلى صورة يسهل امتصاصها بالهضم.', en: 'Breaking down food and changing it into a form that is easy to absorb is called digestion.' }]
          },
          {
            h: { ar: 'مسار الطعام في القناة الهضمية', en: 'The path of food' },
            p: [{ ar: 'يدخل الطعام إلى الفم، وعند البلع ينتقل بالترتيب: الفم ← البلعوم ← المريء ← المعدة ← الأمعاء الدقيقة ← الأمعاء الغليظة، ثم يخرج الطعام غير المهضوم من فتحة الشرج. ويُسمّى مسار الطعام من الفم إلى فتحة الشرج بالقناة الهضمية.', en: 'Food that enters from the mouth is carried in the order: mouth → pharynx → esophagus → stomach → small intestine → large intestine, and undigested food comes out from the anus. The path of food from the mouth to the anus is called the digestive tract (canal).' }],
            tbl: {
              head: [{ ar: 'العضو', en: 'Organ' }, { ar: 'ما يحدث فيه', en: 'What happens there' }],
              rows: [
                [{ ar: 'الفم', en: 'Mouth' }, { ar: 'تكسير الطعام إلى قطع صغيرة بالمضغ', en: 'Food is broken into small pieces by chewing' }],
                [{ ar: 'المريء', en: 'Esophagus' }, { ar: 'ينقل الطعام إلى المعدة', en: 'Carries food to the stomach' }],
                [{ ar: 'المعدة', en: 'Stomach' }, { ar: 'تُنتَج فيها عصارة هاضمة', en: 'A digestive juice is produced there' }],
                [{ ar: 'الأمعاء الدقيقة', en: 'Small intestine' }, { ar: 'امتصاص العناصر الغذائية', en: 'Nutrients are absorbed' }],
                [{ ar: 'الأمعاء الغليظة', en: 'Large intestine' }, { ar: 'امتصاص مزيد من الماء', en: 'More water is absorbed' }]
              ]
            }
          }
        ],
        vocab: [['digestion', 'الهضم'], ['digestive tract', 'القناة الهضمية'], ['pharynx', 'البلعوم'], ['esophagus', 'المريء'], ['stomach', 'المعدة'], ['small intestine', 'الأمعاء الدقيقة'], ['large intestine', 'الأمعاء الغليظة'], ['anus', 'فتحة الشرج']],
        q: [
          { q: { ar: 'ماذا نسمّي عملية تحويل الطعام إلى صورة سهلة الامتصاص في الجسم؟', en: 'What do we call the process of changing food into a form that is easy to absorb?' },
            o: [{ ar: 'الهضم', en: 'Digestion' }, { ar: 'التنفس', en: 'Respiration' }, { ar: 'الإخراج', en: 'Excretion' }], r: 0,
            line: { ar: 'الهضم هو تكسير الطعام وتحويله لصورة سهلة الامتصاص.', en: 'Digestion breaks food into an absorbable form.' } },
          { q: { ar: 'ما الترتيب الصحيح الذي يمر به الطعام؟', en: 'What is the correct order that food passes through?' },
            o: [{ ar: 'الفم ← المعدة ← المريء ← البلعوم ← الأمعاء الدقيقة ← الأمعاء الغليظة', en: 'Mouth → stomach → esophagus → pharynx → small intestine → large intestine' }, { ar: 'الفم ← البلعوم ← المريء ← المعدة ← الأمعاء الدقيقة ← الأمعاء الغليظة', en: 'Mouth → pharynx → esophagus → stomach → small intestine → large intestine' }, { ar: 'الفم ← البلعوم ← المعدة ← المريء ← الأمعاء الغليظة ← الأمعاء الدقيقة', en: 'Mouth → pharynx → stomach → esophagus → large intestine → small intestine' }], r: 1,
            line: { ar: 'هذا هو ترتيب أعضاء القناة الهضمية.', en: 'That is the order of the digestive tract.' } },
          { q: { ar: 'ماذا نسمّي مسار الطعام من الفم إلى فتحة الشرج؟', en: 'What is the path of food from the mouth to the anus called?' },
            o: [{ ar: 'القناة الهضمية', en: 'The digestive tract' }, { ar: 'الجهاز التنفسي', en: 'The respiratory system' }, { ar: 'القصبة الهوائية', en: 'The trachea' }], r: 0,
            line: { ar: 'القناة الهضمية هي مسار الطعام كاملًا.', en: 'The digestive tract is the whole path of food.' } },
          { q: { ar: 'أين يتم امتصاص معظم العناصر الغذائية؟', en: 'Where are most nutrients absorbed?' },
            o: [{ ar: 'في المعدة', en: 'In the stomach' }, { ar: 'في الأمعاء الدقيقة', en: 'In the small intestine' }, { ar: 'في المريء', en: 'In the esophagus' }], r: 1,
            line: { ar: 'الأمعاء الدقيقة هي مكان الامتصاص الأساسي.', en: 'The small intestine is the main place of absorption.' } },
          { q: { ar: 'ما العضو الذي ينقل الطعام من البلعوم إلى المعدة؟', en: 'Which organ carries food from the pharynx to the stomach?' },
            o: [{ ar: 'المريء', en: 'The esophagus' }, { ar: 'الأمعاء الغليظة', en: 'The large intestine' }, { ar: 'البلعوم', en: 'The pharynx' }], r: 0,
            line: { ar: 'المريء أنبوب يصل البلعوم بالمعدة.', en: 'The esophagus is the tube from the pharynx to the stomach.' } },
          { q: { ar: 'أين يخرج الطعام غير المهضوم من الجسم؟', en: 'Where does undigested food leave the body?' },
            o: [{ ar: 'من الأنف', en: 'From the nose' }, { ar: 'من فتحة الشرج', en: 'From the anus' }, { ar: 'من الفم', en: 'From the mouth' }], r: 1,
            line: { ar: 'بقايا الطعام تخرج على هيئة براز من فتحة الشرج.', en: 'Leftover food leaves as feces from the anus.' } },
          { q: { ar: 'ماذا يحدث للطعام في الفم أولًا؟', en: 'What happens to food in the mouth first?' },
            o: [{ ar: 'يُفتَّت إلى قطع صغيرة بالمضغ', en: 'It is broken into small pieces by chewing' }, { ar: 'يُخزَّن كما هو', en: 'It is stored as it is' }, { ar: 'يتحول إلى دم', en: 'It turns into blood' }], r: 0,
            line: { ar: 'المضغ يفتّت الطعام ويسهّل هضمه.', en: 'Chewing breaks food into small pieces.' } },
          { q: { ar: 'إلى أي عضو ينتقل الطعام بعد المعدة؟', en: 'Which organ does food pass to after the stomach?' },
            o: [{ ar: 'الأمعاء الدقيقة', en: 'The small intestine' }, { ar: 'المريء', en: 'The esophagus' }, { ar: 'البلعوم', en: 'The pharynx' }], r: 0,
            line: { ar: 'ترتيب القناة الهضمية: المعدة ثم الأمعاء الدقيقة.', en: 'The order is stomach, then small intestine.' } },
          { q: { ar: 'ماذا يحدث في الأمعاء الغليظة؟', en: 'What happens in the large intestine?' },
            o: [{ ar: 'امتصاص مزيد من الماء', en: 'More water is absorbed' }, { ar: 'تكسير النشا', en: 'Starch is broken down' }, { ar: 'ينتقل الطعام إلى الرئتين', en: 'Food goes to the lungs' }], r: 0,
            line: { ar: 'بعد الأمعاء الدقيقة يُستكمل امتصاص الماء في الأمعاء الغليظة.', en: 'After the small intestine, more water is absorbed in the large intestine.' } }
        ]
      },
      {
        id: 'g6-3-2',
        t: { ar: 'وظيفة اللعاب', en: 'The Function of Saliva' },
        sim: 'salivaTest',
        sec: [
          {
            h: { ar: 'وظيفة اللعاب', en: 'What saliva does' },
            ul: [
              { ar: 'يكسّر اللعاب في الفم النشا الموجود في بعض أنواع الطعام (كالأرز أو الخبز)، ويحوّل النشا إلى مادة أخرى يسهل على الجسم هضمها.', en: 'Saliva in the mouth breaks down starch in food (like rice or bread) and changes it into another substance that is easy for the body to digest.' },
              { ar: 'يُسمّى السائل الذي يقوم بهضم الطعام - مثل اللعاب - بالعصارة الهاضمة.', en: 'A liquid that digests food, like saliva, is called a digestive juice.' },
              { ar: 'لا تُنتَج العصارات الهاضمة في الفم فقط، بل تُنتَج أيضًا في المعدة والأمعاء الدقيقة.', en: 'Digestive juices are produced not only in the mouth, but also in the stomach and the small intestine.' }
            ]
          },
          {
            h: { ar: 'تجربة: هل يغيّر اللعاب النشا؟', en: 'Experiment: does saliva change starch?' },
            steps: [
              [{ ar: '١', en: '1' }, { ar: 'ضع محلول نشا مخففًا في أنبوبتي اختبار بالقطّارة.', en: 'Put dilute starch solution into two test tubes with a dropper.' }],
              [{ ar: '٢', en: '2' }, { ar: 'ضع قطعة قطنية مبللة باللعاب في أنبوبة، وقطعة مبللة بالماء في الأنبوبة الأخرى.', en: 'Put a cotton piece soaked with saliva into one tube and a water-soaked piece into the other.' }],
              [{ ar: '٣', en: '3' }, { ar: 'ضع الأنبوبتين في كأس بها ماء ساخن نحو ٤٠ درجة مئوية لبضع دقائق.', en: 'Put both tubes in a beaker of hot water at about 40 °C for a few minutes.' }],
              [{ ar: '٤', en: '4' }, { ar: 'أضف قطرة أو قطرتين من محلول اليود المخفف إلى الأنبوبتين الدافئتين، وقارن تغيّر الألوان.', en: 'Add 1 or 2 drops of dilute iodine solution to the warm tubes and compare the colour change.' }]
            ],
            note: [{ ar: 'لماذا ٤٠ درجة مئوية؟', en: 'Why 40 °C?' },
              { ar: 'لتهيئة درجة حرارة مماثلة لدرجة الحرارة الموجودة داخل الجسم.', en: 'To make the same temperature as inside the body.' }]
          },
          {
            h: { ar: 'النتيجة', en: 'The result' },
            ul: [
              { ar: 'الأنبوبة التي بها ماء (بدون لعاب): يتحول لونها إلى الأزرق الداكن مع اليود، لأن النشا ما زال موجودًا.', en: 'The tube with water (no saliva) turns dark blue with iodine, because the starch is still there.' },
              { ar: 'الأنبوبة التي بها لعاب: لا يتحول لونها إلى الأزرق الداكن، لأن اللعاب كسّر النشا.', en: 'The tube with saliva does not turn dark blue, because the saliva broke the starch down.' }
            ]
          }
        ],
        vocab: [['saliva', 'اللعاب'], ['starch', 'النشا'], ['digestive juice', 'العصارة الهاضمة'], ['iodine solution', 'محلول اليود'], ['test tube', 'أنبوبة اختبار']],
        q: [
          { q: { ar: 'ماذا نسمّي السائل الموجود في الجسم، مثل اللعاب، الذي يساعد على تكسير الطعام؟', en: 'What do we call a liquid in the body, like saliva, that breaks down food?' },
            o: [{ ar: 'العصارة الهاضمة', en: 'Digestive juice' }, { ar: 'الدم', en: 'Blood' }, { ar: 'ماء الجير', en: 'Limewater' }], r: 0,
            line: { ar: 'اللعاب عصارة هاضمة، وكذلك عصارات المعدة والأمعاء الدقيقة.', en: 'Saliva is a digestive juice, as are those of the stomach and small intestine.' } },
          { q: { ar: 'ما وظيفة اللعاب في الفم؟', en: 'What is the job of saliva in the mouth?' },
            o: [{ ar: 'يكسّر النشا إلى مادة يسهل هضمها', en: 'It breaks starch into a substance that is easy to digest' }, { ar: 'يمتص الماء من الطعام', en: 'It absorbs water from food' }, { ar: 'يقتل البكتيريا فقط', en: 'It only kills bacteria' }], r: 0,
            line: { ar: 'اللعاب يكسّر النشا في الأرز والخبز.', en: 'Saliva breaks down starch in rice and bread.' } },
          { q: { ar: 'في تجربة اللعاب والنشا، أي أنبوبة يتحول لونها إلى الأزرق الداكن مع اليود؟', en: 'In the saliva and starch experiment, which tube turns dark blue with iodine?' },
            o: [{ ar: 'أنبوبة (نشا + ماء)', en: 'The tube with starch + water' }, { ar: 'أنبوبة (نشا + لعاب)', en: 'The tube with starch + saliva' }, { ar: 'الأنبوبتان', en: 'Both tubes' }], r: 0,
            line: { ar: 'اليود يكشف النشا، والنشا باقٍ في أنبوبة الماء.', en: 'Iodine detects starch, and starch is still there in the water tube.' } },
          { q: { ar: 'لماذا وضعت الأنابيب في ماء ساخن نحو ٤٠ درجة مئوية؟', en: 'Why were the tubes put in hot water at about 40 °C?' },
            o: [{ ar: 'لتبخير الماء', en: 'To evaporate the water' }, { ar: 'لجعل درجة الحرارة قريبة من درجة حرارة الجسم', en: 'To make it about the same temperature as inside the body' }, { ar: 'لتعقيم الأنابيب', en: 'To disinfect the tubes' }], r: 1,
            line: { ar: 'التجربة تُجرى في ظروف قريبة من ظروف الجسم.', en: 'The test mimics conditions inside the body.' } },
          { q: { ar: 'أين تُنتَج العصارات الهاضمة في الجسم؟', en: 'Where are digestive juices produced?' },
            o: [{ ar: 'في الفم والمعدة والأمعاء الدقيقة', en: 'In the mouth, stomach and small intestine' }, { ar: 'في الرئتين فقط', en: 'Only in the lungs' }, { ar: 'في الكليتين فقط', en: 'Only in the kidneys' }], r: 0,
            line: { ar: 'العصارات الهاضمة تُنتَج في أكثر من عضو.', en: 'Digestive juices come from more than one organ.' } },
          { q: { ar: 'عند مضغ الأرز أو الخبز يبدأ طعمهما في التحول إلى المذاق الحلو. لماذا؟', en: 'When you chew rice or bread it starts to taste sweet. Why?' },
            o: [{ ar: 'لأن اللعاب يكسّر النشا إلى مادة أبسط', en: 'Because saliva breaks starch into a simpler substance' }, { ar: 'لأن الطعام يبرد', en: 'Because the food cools down' }, { ar: 'لأن الماء يختلط بالطعام', en: 'Because water mixes with the food' }], r: 0,
            line: { ar: 'تكسّر النشا يجعله أكثر حلاوة في الفم.', en: 'Breaking starch down makes it taste sweeter.' } },
          { q: { ar: 'ما الذي يكشف وجود النشا في التجربة؟', en: 'What detects the presence of starch in the experiment?' },
            o: [{ ar: 'محلول اليود', en: 'Iodine solution' }, { ar: 'ماء الجير', en: 'Limewater' }, { ar: 'اللعاب', en: 'Saliva' }], r: 0,
            line: { ar: 'اليود يتغير لونه مع النشا.', en: 'Iodine changes colour with starch.' } },
          { q: { ar: 'أي الطعامين يحتوي على نشا أكثر حسب التجربة؟', en: 'Which food contains more starch, according to the experiment?' },
            o: [{ ar: 'الأرز والخبز', en: 'Rice and bread' }, { ar: 'الماء', en: 'Water' }, { ar: 'اللعاب', en: 'Saliva' }], r: 0,
            line: { ar: 'الكتاب يذكر الأرز والخبز كمثالين على الطعام الذي يحتوي على النشا.', en: 'The book gives rice and bread as examples of starchy food.' } }
        ]
      },
      {
        id: 'g6-3-3',
        t: { ar: 'تركيب الأمعاء الدقيقة وامتصاص العناصر الغذائية', en: 'The Small Intestine and Absorption' },
        sim: 'villi',
        sec: [
          {
            h: { ar: 'أين يتم الامتصاص؟', en: 'Where absorption happens' },
            p: [{ ar: 'يتم امتصاص العناصر الغذائية من الطعام المهضوم بشكل أساسي في الأمعاء الدقيقة مع الماء. بعد ذلك يتم امتصاص المزيد من الماء في الأمعاء الغليظة، وما يتبقى (الطعام غير المهضوم) يتم التخلص منه عبر فتحة الشرج على هيئة براز.', en: 'The nutrients from digested food are mainly absorbed in the small intestine along with water. After that, more water is absorbed in the large intestine, and what is left (undigested food) is eliminated from the anus as feces.' }]
          },
          {
            h: { ar: 'تركيب الأمعاء الدقيقة: الخملات', en: 'Structure of the small intestine: villi' },
            ul: [
              { ar: 'الخملات: نتوءات صغيرة على الجدار الداخلي للأمعاء الدقيقة.', en: 'Villi are small bumps on the inside wall of the small intestine.' },
              { ar: 'لأن الخملات تصطف متقاربة جدًا بجانب بعضها، فإن مساحة السطح الداخلي للأمعاء الدقيقة تصبح أكبر، مما يمكّنها من امتصاص العناصر الغذائية والماء بكفاءة عالية.', en: 'Because villi are lined up closely, the inner surface area of the small intestine becomes larger, so it can absorb nutrients and water efficiently.' }
            ]
          },
          {
            h: { ar: 'ماذا يحدث للعناصر الغذائية بعد الامتصاص؟', en: 'After absorption' },
            p: [{ ar: 'تنتقل العناصر الغذائية الممتصة في الأمعاء الدقيقة إلى الجسم بأكمله عن طريق الدم مرورًا بالكبد، ويعمل الكبد على تخزين بعض هذه العناصر وإرسالها إلى الجسم عند الحاجة إليها.', en: 'The nutrients absorbed in the small intestine are carried to the whole body by the blood, passing through the liver. The liver stores some of them and sends them out when needed.' }]
          },
          {
            note: [{ ar: 'فكّر', en: 'Think' },
              { ar: 'المنشفة التي بها حلقات كثيرة تمتص الماء أفضل من قطعة قماش ملساء؛ وبنفس الطريقة تزيد الخملات مساحة الامتصاص في الأمعاء الدقيقة.', en: 'A towel with many loops absorbs water better than a flat cloth; in the same way villi increase the absorbing area of the small intestine.' }]
          }
        ],
        vocab: [['villi', 'الخملات'], ['absorption', 'الامتصاص'], ['surface area', 'مساحة السطح'], ['blood capillaries', 'شعيرات دموية'], ['liver', 'الكبد'], ['feces', 'براز']],
        q: [
          { q: { ar: 'ماذا نسمّي النتوءات الصغيرة على الجدار الداخلي للأمعاء الدقيقة التي تمتص العناصر الغذائية؟', en: 'What do we call the small bumps on the inner wall of the small intestine that absorb nutrients?' },
            o: [{ ar: 'الخملات', en: 'Villi' }, { ar: 'الشعيرات', en: 'Capillaries' }, { ar: 'الحويصلات', en: 'Alveoli' }], r: 0,
            line: { ar: 'الخملات تزيد مساحة سطح الامتصاص.', en: 'Villi increase the absorbing surface area.' } },
          { q: { ar: 'ما الذي ينقل العناصر الغذائية الممتصة من الأمعاء الدقيقة إلى جميع أجزاء الجسم؟', en: 'What carries absorbed nutrients from the small intestine to all parts of the body?' },
            o: [{ ar: 'الأوعية الدموية', en: 'Blood vessels' }, { ar: 'الأعصاب', en: 'Nerves' }, { ar: 'العضلات', en: 'Muscles' }], r: 0,
            line: { ar: 'الدم ينقل العناصر الغذائية الممتصة.', en: 'Blood carries the absorbed nutrients.' } },
          { q: { ar: 'ما فائدة كثرة الخملات في الأمعاء الدقيقة؟', en: 'Why are the many villi useful?' },
            o: [{ ar: 'تزيد مساحة السطح الداخلي للامتصاص', en: 'They increase the inner surface area for absorption' }, { ar: 'تجعل الطعام يتحرك أسرع', en: 'They make food move faster' }, { ar: 'تنتج العصارة الهاضمة', en: 'They produce digestive juice' }], r: 0,
            line: { ar: 'اصطفاف الخملات المتقارب يكبّر مساحة الامتصاص.', en: 'Closely lined villi enlarge the absorbing surface.' } },
          { q: { ar: 'أين يتم امتصاص معظم الماء المتبقي؟', en: 'Where is most of the remaining water absorbed?' },
            o: [{ ar: 'في الأمعاء الغليظة', en: 'In the large intestine' }, { ar: 'في المعدة', en: 'In the stomach' }, { ar: 'في المريء', en: 'In the esophagus' }], r: 0,
            line: { ar: 'الأمعاء الغليظة تمتص مزيدًا من الماء.', en: 'The large intestine absorbs more water.' } },
          { q: { ar: 'ما العضو الذي يمر به الدم المحمّل بالعناصر الغذائية قبل أن يوزعها على الجسم؟', en: 'Which organ does the nutrient-rich blood pass through before it is distributed?' },
            o: [{ ar: 'الكبد', en: 'The liver' }, { ar: 'الرئة', en: 'The lung' }, { ar: 'الكلى', en: 'The kidney' }], r: 0,
            line: { ar: 'الدم يمر بالكبد الذي يخزّن بعض العناصر الغذائية.', en: 'Blood passes through the liver, which stores some nutrients.' } },
          { q: { ar: 'ما وظيفة الكبد في هذه العملية؟', en: 'What is the liver\'s job here?' },
            o: [{ ar: 'يخزّن بعض العناصر الغذائية ويرسلها عند الحاجة', en: 'It stores some nutrients and sends them out when needed' }, { ar: 'يضخ الهواء', en: 'It pumps air' }, { ar: 'يكسّر النشا', en: 'It breaks down starch' }], r: 0,
            line: { ar: 'الكبد مخزن ومُوزِّع للعناصر الغذائية.', en: 'The liver stores and releases nutrients.' } },
          { q: { ar: 'ما الذي يُخرَج من الجسم على هيئة براز؟', en: 'What leaves the body as feces?' },
            o: [{ ar: 'الطعام غير المهضوم', en: 'Undigested food' }, { ar: 'الدم', en: 'Blood' }, { ar: 'الأكسجين', en: 'Oxygen' }], r: 0,
            line: { ar: 'البقايا غير المهضومة تخرج من فتحة الشرج.', en: 'Undigested leftovers leave from the anus.' } },
          { q: { ar: 'تشبيه جدار الأمعاء الدقيقة بالمنشفة يوضّح:', en: 'Comparing the small intestine wall to a towel shows:' },
            o: [{ ar: 'أن النتوءات تزيد مساحة الامتصاص', en: 'that bumps increase the absorbing area' }, { ar: 'أن الأمعاء تخزّن الطعام', en: 'that the intestine stores food' }, { ar: 'أن الأمعاء تنتج الدم', en: 'that the intestine makes blood' }], r: 0,
            line: { ar: 'سطح به نتوءات يمتص أفضل من سطح ملساء.', en: 'A bumpy surface absorbs better than a flat one.' } }
        ]
      }
    ]
  });

  /* ---------- تجارب الفصل الثالث ---------- */
  function organ(x, y, label, w2, isAr) {
    return '<rect x="' + x + '" y="' + y + '" width="76" height="30" rx="12" fill="#e8f6f3" stroke="#19b5a5" stroke-width="2.5"/>' +
      '<text x="' + (x + 38) + '" y="' + (y + 20) + '" font-size="11" text-anchor="middle" fill="#251f21">' + label + '</text>';
  }
  window.G6SIM.foodPath = function (st, isAr) {
    var i = st.i || 0;
    var names = isAr
      ? ['الفم', 'البلعوم', 'المريء', 'المعدة', 'الأمعاء الدقيقة', 'الأمعاء الغليظة', 'فتحة الشرج']
      : ['Mouth', 'Pharynx', 'Esophagus', 'Stomach', 'Small intestine', 'Large intestine', 'Anus'];
    var note = isAr
      ? ['يُفتَّت الطعام بالمضغ ويُبلع.', 'يمر الطعام إلى المريء.', 'ينقل المريء الطعام إلى المعدة.', 'تُنتَج في المعدة عصارة هاضمة.', 'امتصاص العناصر الغذائية والماء.', 'امتصاص مزيد من الماء.', 'خروج الطعام غير المهضوم برازًا.']
      : ['Food is chewed and swallowed.', 'Food passes into the esophagus.', 'The esophagus carries food to the stomach.', 'A digestive juice is produced in the stomach.', 'Nutrients and water are absorbed.', 'More water is absorbed.', 'Undigested food leaves as feces.'];
    var svg = '<svg viewBox="0 0 420 260" role="img"><rect width="420" height="260" fill="#f3fbfa" rx="14"/>';
    names.forEach(function (n, k) {
      var col = k < i ? '#c8ece5' : k === i ? '#ffd98a' : '#eef2f4';
      svg += '<rect x="' + (30 + (k % 2) * 190) + '" y="' + (20 + Math.floor(k / 2) * 60) + '" width="170" height="40" rx="12" fill="' + col + '" stroke="#19b5a5" stroke-width="2"/>' +
        '<text x="' + (30 + (k % 2) * 190 + 85) + '" y="' + (20 + Math.floor(k / 2) * 60 + 25) + '" font-size="12" text-anchor="middle" fill="#251f21">' + (k + 1) + '. ' + n + '</text>';
    });
    svg += '</svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: رحلة الطعام في القناة الهضمية' : 'Try it: the journey of food') + '</p>' +
      '<div class="crow" role="group">' + names.map(function (n, k) {
        return '<button type="button" class="opt' + (k === i ? ' on' : '') + '" data-g6sim="foodPath" data-g6pick="i" data-v="' + k + '">' + (k + 1) + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + esc(note[i]) + '</p></div></div>';
  };

  window.G6SIM.salivaTest = function (st, isAr) {
    var tube = st.tube || 'water';
    var saliva = tube === 'saliva';
    var opts = [['water', isAr ? 'نشا + ماء' : 'Starch + water'], ['saliva', isAr ? 'نشا + لعاب' : 'Starch + saliva']];
    var col = saliva ? '#f6f4e8' : '#2f3b6b';
    var txt = saliva
      ? (isAr ? 'لا يتحول اللون إلى الأزرق الداكن: اللعاب كسّر النشا.' : 'It does not turn dark blue: the saliva broke the starch down.')
      : (isAr ? 'يتحول اللون إلى الأزرق الداكن: النشا ما زال موجودًا.' : 'It turns dark blue: the starch is still there.');
    var svg = '<svg viewBox="0 0 420 210" role="img"><rect width="420" height="210" fill="#f3fbfa" rx="14"/>' +
      '<rect x="150" y="30" width="46" height="140" rx="16" fill="' + col + '" stroke="#8fb6c9" stroke-width="3"/>' +
      '<rect x="224" y="30" width="46" height="140" rx="16" fill="#f6f4e8" stroke="#8fb6c9" stroke-width="3"/>' +
      '<text x="173" y="192" font-size="13" text-anchor="middle" fill="#251f21">' + (isAr ? 'ماء' : 'Water') + '</text>' +
      '<text x="247" y="192" font-size="13" text-anchor="middle" fill="#251f21">' + (isAr ? 'لعاب' : 'Saliva') + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: اليود يكشف النشا' : 'Try it: iodine and starch') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (tube === o[0] ? ' on' : '') + '" data-g6sim="salivaTest" data-g6pick="tube" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };

  window.G6SIM.villi = function (st, isAr) {
    var mode = st.mode || 'villi';
    var opts = [['flat', isAr ? 'سطح ملساء' : 'Smooth surface'], ['villi', isAr ? 'سطح به خملات' : 'Surface with villi']];
    var txt = mode === 'villi'
      ? (isAr ? 'الخملات تزيد مساحة السطح الداخلي، فيمتص الجسم العناصر الغذائية والماء بكفاءة أعلى.' : 'Villi increase the inner surface area, so nutrients and water are absorbed more efficiently.')
      : (isAr ? 'السطح الملساء مساحتها أقل، فالامتصاص أقل كفاءة.' : 'A smooth surface has less area, so absorption is less efficient.');
    var svg = '<svg viewBox="0 0 420 200" role="img"><rect width="420" height="200" fill="#f3fbfa" rx="14"/>';
    if (mode === 'villi') {
      for (var k = 0; k < 11; k++) svg += '<path d="M' + (40 + k * 31) + ' 160 q6 -46 0 -46 q10 0 10 46 Z" fill="#ffd98a" stroke="#f08a24" stroke-width="1.6"/>';
    } else {
      svg += '<rect x="40" y="120" width="340" height="40" fill="#ffd98a" stroke="#f08a24" stroke-width="2"/>';
    }
    svg += '<rect x="40" y="160" width="340" height="14" fill="#f3b7a8"/><text x="210" y="190" font-size="12" text-anchor="middle" fill="#251f21">' + (isAr ? 'جدار الأمعاء الدقيقة' : 'Wall of the small intestine') + '</text></svg>';
    return '<div class="sim"><p class="simtitle">' + (isAr ? 'جرّب: مساحة سطح الأمعاء الدقيقة' : 'Try it: the surface area of the small intestine') + '</p>' +
      '<div class="crow" role="group">' + opts.map(function (o) {
        return '<button type="button" class="opt' + (mode === o[0] ? ' on' : '') + '" data-g6sim="villi" data-g6pick="mode" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div><div class="stage" dir="ltr">' + svg + '</div>' +
      '<div class="result" role="status"><p class="win">' + txt + '</p></div></div>';
  };
})();
