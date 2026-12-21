/* الصف الثاني الإعدادي — الوحدة الثانية: المادة والتفاعلات الكيميائية / Unit 2: Matter and Chemical Reactions */
(function () {
  var U = { n: 2, t: { ar: 'المادة والتفاعلات الكيميائية', en: 'Matter and Chemical Reactions' }, l: [] };
  window.P2UNITS.push(U);
  U.l.push({
    id: 'p2-2-1',
    t: { ar: 'التفاعلات الكيميائية', en: 'Chemical Reactions' },
    sim: 'reactevid',
    simAt: 2,
    sec: [
      {
        h: { ar: 'التغير الفيزيائي والتغير الكيميائي', en: 'Physical change and chemical change' },
        ul: [
          { ar: 'التغير الفيزيائي هو تغير في حالة المادة أو شكلها دون تغير في تركيبها الكيميائي، مثل انصهار الجليد.', en: 'A physical change is a change in the state or shape of a substance without a change in its chemical composition, such as the melting of ice.' },
          { ar: 'أما التغير الكيميائي فهو تغير ينتج عنه مواد جديدة تختلف خواصها الكيميائية عن خواص المواد الأصلية، مثل احتراق الخشب،', en: 'A chemical change results in new substances with chemical properties different from those of the original substances, such as the combustion of wood; it occurs when the original substances' },
          { ar: 'ويحدث عندما تتفاعل المواد الأصلية كيميائيًا لتكوين مركبات جديدة.', en: 'react chemically to form new compounds.' }
        ],
      },
      {
        h: { ar: 'مفهوم التفاعل الكيميائي', en: 'The concept of a chemical reaction' },
        p: [
          { ar: 'عند إضافة بيكربونات الصوديوم (صودا الخبز) إلى الخل (حمض الإيثانويك المخفف) داخل زجاجة يعلوها بالون، نلاحظ فورانًا وتصاعد غاز ثاني أكسيد الكربون الذي يملأ البالون.', en: 'When baking soda (sodium bicarbonate) is added to vinegar (dilute acetic acid) in a bottle topped with a balloon, effervescence occurs and carbon dioxide gas is evolved and fills the balloon.' }
        ],
        def: { t: { ar: 'التفاعل الكيميائي', en: 'Chemical reaction' }, d: { ar: 'عملية كسر الروابط بين ذرات المواد المتفاعلة وتكوين روابط جديدة بين ذرات المواد الناتجة.', en: 'the process of breaking the bonds between the atoms of the reactants and forming new bonds between the atoms of the products.' } },
        ul: [
          { ar: 'يحدث التفاعل الكيميائي عندما تتحد المواد المتفاعلة أو تتفكك أو تُستبدل بمواد متفاعلة جديدة لتكوين مواد ناتجة جديدة.', en: 'A chemical reaction occurs when reactants combine, decompose, or are replaced by new reactants to form new products.' },
          { ar: 'الخطوة الأولى: كسر الروابط بين ذرات المواد المتفاعلة.', en: 'First: breaking the bonds between the atoms of the reactants.' },
          { ar: 'الخطوة الثانية: إعادة ترتيب الذرات واتحادها لتكوين روابط جديدة ومواد جديدة لها خواص مختلفة عن المواد الأصلية.', en: 'Second: the atoms are rearranged and combined into new bonds forming new substances with properties different from the originals.' }
        ]
      },
      {
        h: { ar: 'دلائل حدوث التفاعل الكيميائي', en: 'Indications of the occurrence of a chemical reaction' },
        p: [
          { ar: 'هناك دلائل مختلفة تدل على حدوث تفاعل كيميائي، ويمكن التعرف عليها من التجارب العملية داخل المعمل:', en: 'Several indications show that a chemical reaction has occurred, and they can be identified through laboratory experiments:' }
        ],
        steps: [
          [{ ar: 'تكوين راسب', en: 'Formation of a precipitate' }, { ar: 'إضافة محلول نترات الفضة إلى محلول كلوريد الصوديوم يكوّن راسبًا أبيض من كلوريد الفضة غير الذائب في الماء، ويتحول لونه إلى البنفسجي عند تعرضه لضوء الشمس.', en: 'Adding silver nitrate solution to sodium chloride solution forms a white precipitate of silver chloride, insoluble in water, whose colour turns violet when exposed to sunlight.' }],
          [{ ar: 'تغير اللون', en: 'Colour change' }, { ar: 'وضع لوح من الزنك في محلول كبريتات النحاس يزيل اللون الأزرق للمحلول لتكوين محلول كبريتات الزنك العديم اللون، ويترسب نحاس بني محمر على لوح الزنك.', en: 'Placing a zinc plate in copper sulphate solution removes the blue colour, forming colourless zinc sulphate solution, and reddish brown copper is deposited on the zinc plate.' }],
          [{ ar: 'تصاعد غاز', en: 'Evolution of a gas' }, { ar: 'إضافة حمض الهيدروكلوريك المخفف إلى شريط الماغنسيوم يكوّن فقاعات من غاز الهيدروجين.', en: 'Adding dilute hydrochloric acid to a magnesium strip forms bubbles of hydrogen gas.' }],
          [{ ar: 'انبعاث ضوء وحرارة', en: 'Emission of light and heat' }, { ar: 'احتراق شريط الماغنسيوم في الهواء يتوهج بضوء ساطع مع انبعاث حرارة، ويتحول الشريط إلى مسحوق أبيض من أكسيد الماغنسيوم الذائب في الماء.', en: 'Burning magnesium in air gives a bright glow with heat emission, and the strip turns into a white powder of magnesium oxide, soluble in water.' }],
          [{ ar: 'دلائل أخرى', en: 'Other indications' }, { ar: 'إطفاء عود ثقاب مشتعل، أو إعادة إشعال عود متوهج، وتغير الرائحة.', en: 'Extinguishing a lit match, re-igniting a glowing splint, and a change of smell.' }]
        ],
        note: [{ ar: 'احتياطات أمان', en: 'Laboratory safety' }, { ar: 'استخدام قناع واقٍ لتجنب ضرر الضوء الساطع، وعدم لمس المسحوق الأبيض بعد التفاعل لأنه يكون ساخنًا، وحمل شريط الماغنسيوم بملقط مقاوم للحرارة، والتعامل مع الأحماض بحذر شديد.', en: 'Use a protective mask against the bright light, do not touch the white powder right after the reaction because it is hot, hold the magnesium strip with heat-resistant tongs, and handle acids with great care.' }]
      },
      {
        h: { ar: 'خواص المواد قبل التفاعل وبعده', en: 'Properties of substances before and after the reaction' },
        ul: [
          { ar: 'تتغير خواص المواد قبل التفاعل الكيميائي وبعده: فعند حرق السكر يتحول السكر الأبيض الحلو الذائب في الماء إلى مادة سوداء (كربون) وبخار ماء، ويختلف طعمه وذوبانه وخواصه.', en: 'The properties of substances change before and after a chemical reaction: burning sugar turns the white, sweet, water-soluble sugar into a black substance (carbon) and water vapour, with different taste, solubility and properties.' },
          { ar: 'وعند تفاعل الزيت مع الصودا الكاوية (هيدروكسيد الصوديوم) يتكون الصابون، وهو مادة جديدة تختلف خواصها عن الزيت والصودا.', en: 'When oil reacts with caustic soda (sodium hydroxide), soap is formed, a new substance whose properties differ from those of oil and caustic soda.' }
        ],
        note: [{ ar: 'ربط بالحياة', en: 'Real life' }, { ar: 'تغير لون اللحم وقوامه ورائحته عند الطهي دليل على حدوث تفاعلات كيميائية غير عكوسة، وليس مجرد خلط مكونات.', en: 'The change in the colour, texture and smell of meat during cooking is evidence of irreversible chemical reactions, not just mixing of ingredients.' }]
      }
    ],
    vocab: [['chemical reaction', 'تفاعل كيميائي'], ['reactants', 'المواد المتفاعلة'], ['products', 'المواد الناتجة'], ['physical change', 'تغير فيزيائي'], ['chemical change', 'تغير كيميائي'], ['precipitate', 'راسب'], ['bonds', 'روابط'], ['atoms', 'ذرات'], ['effervescence', 'فوران'], ['combustion', 'احتراق']],
    q: [
      { q: { ar: 'التغير الفيزيائي هو تغير في ..............', en: 'A physical change is a change in ..........' }, o: [{ ar: 'حالة المادة أو شكلها دون تغير تركيبها الكيميائي', en: 'the state or shape of a substance without changing its chemical composition' }, { ar: 'تركيب المادة وتكوين مواد جديدة', en: 'the composition of a substance forming new substances' }, { ar: 'كتلة المادة فقط', en: 'the mass of the substance only' }], r: 0, line: { ar: 'التغير الفيزيائي لا يغير التركيب الكيميائي، مثل انصهار الجليد.', en: 'A physical change does not alter the chemical composition, as in melting ice.' } },
      { q: { ar: 'احتراق الخشب مثال على تغير ..............', en: 'Burning wood is an example of a .......... change' }, o: [{ ar: 'كيميائي', en: 'chemical' }, { ar: 'فيزيائي', en: 'physical' }, { ar: 'لا تغير فيه', en: 'no change' }], r: 0, line: { ar: 'احتراق الخشب ينتج مواد جديدة تختلف خواصها عن الخشب.', en: 'Burning wood produces new substances with different properties.' } },
      { q: { ar: 'التفاعل الكيميائي هو عملية ..............', en: 'A chemical reaction is the process of ..........' }, o: [{ ar: 'كسر روابط بين ذرات المواد المتفاعلة وتكوين روابط جديدة بين ذرات المواد الناتجة', en: 'breaking bonds between atoms of the reactants and forming new bonds between atoms of the products' }, { ar: 'تغير شكل المادة فقط', en: 'changing only the shape of the substance' }, { ar: 'انتقال الحرارة بين جسمين', en: 'transferring heat between two bodies' }], r: 0, line: { ar: 'التفاعل الكيميائي كسر روابط وتكوين روابط جديدة.', en: 'A chemical reaction breaks bonds and forms new ones.' } },
      { q: { ar: 'عند إضافة الخل إلى بيكربونات الصوديوم يتصاعد غاز ..............', en: 'Adding vinegar to baking soda evolves the gas ..........' }, o: [{ ar: 'ثاني أكسيد الكربون', en: 'carbon dioxide' }, { ar: 'الهيدروجين', en: 'hydrogen' }, { ar: 'الأكسجين', en: 'oxygen' }], r: 0, line: { ar: 'التفاعل يحدث فورانًا وتصاعد غاز ثاني أكسيد الكربون الذي يملأ البالون.', en: 'The reaction causes effervescence and carbon dioxide fills the balloon.' } },
      { q: { ar: 'إضافة محلول نترات الفضة إلى محلول كلوريد الصوديوم تدل على التفاعل بتكوين ..............', en: 'Adding silver nitrate solution to sodium chloride solution indicates the reaction by ..........' }, o: [{ ar: 'راسب أبيض من كلوريد الفضة', en: 'a white precipitate of silver chloride' }, { ar: 'غاز عديم اللون', en: 'a colourless gas' }, { ar: 'ضوء ساطع', en: 'a bright light' }], r: 0, line: { ar: 'كلوريد الفضة راسب أبيض غير ذائب في الماء ويتحول إلى البنفسجي في ضوء الشمس.', en: 'Silver chloride is a white precipitate insoluble in water that turns violet in sunlight.' } },
      { q: { ar: 'لون راسب كلوريد الفضة عند تعرضه لضوء الشمس يصبح ..............', en: 'The colour of silver chloride precipitate in sunlight becomes ..........' }, o: [{ ar: 'بنفسجيًا', en: 'violet' }, { ar: 'أخضر', en: 'green' }, { ar: 'أزرق', en: 'blue' }], r: 0, line: { ar: 'يتحول لون راسب كلوريد الفضة إلى البنفسجي عند تعرضه لضوء الشمس.', en: 'Silver chloride precipitate turns violet when exposed to sunlight.' } },
      { q: { ar: 'وضع لوح من الزنك في محلول كبريتات النحاس الأزرق يؤدي إلى ..............', en: 'Putting a zinc plate in blue copper sulphate solution leads to ..........' }, o: [{ ar: 'اختفاء اللون الأزرق وتكوين محلول كبريتات الزنك وترسب نحاس بني محمر', en: 'the blue colour disappearing, colourless zinc sulphate forming and reddish brown copper depositing' }, { ar: 'زيادة شدة اللون الأزرق', en: 'the blue colour becoming deeper' }, { ar: 'تصاعد غاز الهيدروجين', en: 'hydrogen gas evolving' }], r: 0, line: { ar: 'الزنك يحل محل النحاس فيتكون كبريتات الزنك العديم اللون ويترسب النحاس.', en: 'Zinc displaces copper, forming colourless zinc sulphate and depositing copper.' } },
      { q: { ar: 'إضافة حمض الهيدروكلوريك المخفف إلى شريط الماغنسيوم ينتج ..............', en: 'Adding dilute hydrochloric acid to a magnesium strip produces ..........' }, o: [{ ar: 'فقاعات من غاز الهيدروجين', en: 'bubbles of hydrogen gas' }, { ar: 'راسب أبيض', en: 'a white precipitate' }, { ar: 'غاز ثاني أكسيد الكربون', en: 'carbon dioxide gas' }], r: 0, line: { ar: 'التفاعل يدل على حدوثه بتصاعد غاز الهيدروجين.', en: 'The reaction is indicated by the evolution of hydrogen gas.' } },
      { q: { ar: 'احتراق شريط الماغنسيوم في الهواء يدل على حدوث التفاعل بـ ..............', en: 'Burning a magnesium strip in air indicates a reaction by ..........' }, o: [{ ar: 'توهج بضوء ساطع وانبعاث حرارة', en: 'a bright glow with heat emission' }, { ar: 'تكوين راسب', en: 'formation of a precipitate' }, { ar: 'تغير اللون فقط دون ضوء', en: 'only a colour change without light' }], r: 0, line: { ar: 'الماغنسيوم يتوهج بضوء ساطع وينبعث منه حرارة ويتحول إلى أكسيد الماغنسيوم الأبيض.', en: 'Magnesium glows brightly with heat and turns into white magnesium oxide.' } },
      { q: { ar: 'ناتج احتراق شريط الماغنسيوم هو مسحوق أبيض من ..............', en: 'The product of burning a magnesium strip is a white powder of ..........' }, o: [{ ar: 'أكسيد الماغنسيوم', en: 'magnesium oxide' }, { ar: 'كلوريد الماغنسيوم', en: 'magnesium chloride' }, { ar: 'كبريتات الماغنسيوم', en: 'magnesium sulphate' }], r: 0, line: { ar: 'احتراق الماغنسيوم ينتج أكسيد الماغنسيوم الأبيض الذائب في الماء.', en: 'Burning magnesium produces white magnesium oxide, soluble in water.' } },
      { q: { ar: 'أي مما يلي ليس من دلائل حدوث التفاعل الكيميائي؟', en: 'Which of the following is NOT an indication of a chemical reaction?' }, o: [{ ar: 'تغير شكل المادة دون تغير تركيبها', en: 'a change in shape without a change in composition' }, { ar: 'تكوين راسب', en: 'formation of a precipitate' }, { ar: 'تصاعد غاز', en: 'evolution of a gas' }], r: 0, line: { ar: 'دلائل التفاعل: راسب، تغير لون، تصاعد غاز، انبعاث ضوء وحرارة.', en: 'Indications are: precipitate, colour change, gas evolution, light and heat emission.' } },
      { q: { ar: 'في التفاعل الكيميائي تتكون المواد الناتجة عن ..............', en: 'In a chemical reaction the products form by ..........' }, o: [{ ar: 'إعادة ترتيب ذرات المواد المتفاعلة واتحادها', en: 'rearranging and combining the atoms of the reactants' }, { ar: 'اختفاء بعض الذرات تمامًا', en: 'the complete disappearance of some atoms' }, { ar: 'تغير عدد البروتونات في الأنوية', en: 'a change in the number of protons in the nuclei' }], r: 0, line: { ar: 'الذرات تُعاد ترتيبها وتتحد بروابط جديدة لتكوين المواد الناتجة.', en: 'Atoms are rearranged and joined by new bonds to form the products.' } },
      { q: { ar: 'ذوبان السكر في الماء مثال على تغير ..............', en: 'Dissolving sugar in water is an example of a .......... change' }, o: [{ ar: 'فيزيائي', en: 'physical' }, { ar: 'كيميائي', en: 'chemical' }, { ar: 'غير عكوس', en: 'irreversible' }], r: 0, line: { ar: 'الذوبان لا يكوّن مادة جديدة، فهو تغير فيزيائي.', en: 'Dissolving forms no new substance, so it is a physical change.' } },
      { q: { ar: 'تحول اللبن إلى زبادي مثال على تغير ..............', en: 'Turning milk into yoghurt is an example of a .......... change' }, o: [{ ar: 'كيميائي', en: 'chemical' }, { ar: 'فيزيائي', en: 'physical' }, { ar: 'تغير في الحالة فقط', en: 'change of state only' }], r: 0, line: { ar: 'اللبن يتحول إلى مادة جديدة لها طعم وخواص مختلفة.', en: 'Milk turns into a new substance with different taste and properties.' } },
      { q: { ar: 'صدأ مسمار حديدي مثال على ..............', en: 'Rusting of an iron nail is an example of ..........' }, o: [{ ar: 'تغير كيميائي', en: 'a chemical change' }, { ar: 'تغير فيزيائي', en: 'a physical change' }, { ar: 'انصهار', en: 'melting' }], r: 0, line: { ar: 'الصدأ مادة جديدة تختلف عن الحديد في خواصها.', en: 'Rust is a new substance with different properties from iron.' } },
      { q: { ar: 'انصهار الشمع واحتراق الشمع مثالان على الترتيب لـ ..............', en: 'Melting wax and burning wax are, respectively, ..........' }, o: [{ ar: 'تغير فيزيائي ثم تغير كيميائي', en: 'a physical change then a chemical change' }, { ar: 'تغير كيميائي ثم تغير فيزيائي', en: 'a chemical change then a physical change' }, { ar: 'تغيرين فيزيائيين', en: 'two physical changes' }], r: 0, line: { ar: 'الانصهار تغير فيزيائي، والاحتراق ينتج مواد جديدة فهو تغير كيميائي.', en: 'Melting is physical; burning produces new substances, so it is chemical.' } },
      { q: { ar: 'تعكر ماء الجير عند مرور غاز ثاني أكسيد الكربون فيه مثال على ..............', en: 'Limewater turning milky when carbon dioxide passes through it is an example of ..........' }, o: [{ ar: 'تفاعل كيميائي', en: 'a chemical reaction' }, { ar: 'تغير فيزيائي', en: 'a physical change' }, { ar: 'انصهار', en: 'melting' }], r: 0, line: { ar: 'تكوين راسب أبيض من كربونات الكالسيوم دليل على تفاعل كيميائي.', en: 'A white calcium carbonate precipitate is evidence of a chemical reaction.' } },
      { q: { ar: 'عند حرق السكر يتحول إلى ..............', en: 'Burning sugar turns it into ..........' }, o: [{ ar: 'مادة سوداء (كربون) وبخار ماء', en: 'a black substance (carbon) and water vapour' }, { ar: 'سكر أكثر حلاوة', en: 'sweeter sugar' }, { ar: 'ماء سكري شفاف', en: 'clear sugary water' }], r: 0, line: { ar: 'خواص السكر تتغير بعد الحرق، فيتكون الكربون وبخار الماء.', en: 'Sugar’s properties change on burning, forming carbon and water vapour.' } },
      { q: { ar: 'تفاعل الزيت مع الصودا الكاوية يُنتج ..............', en: 'The reaction of oil with caustic soda produces ..........' }, o: [{ ar: 'الصابون', en: 'soap' }, { ar: 'السكر', en: 'sugar' }, { ar: 'الملح', en: 'salt' }], r: 0, line: { ar: 'تفاعل الزيت مع هيدروكسيد الصوديوم ينتج الصابون كمادة جديدة.', en: 'Oil reacting with sodium hydroxide produces soap as a new substance.' } },
      { q: { ar: 'لماذا يُعد طهي اللحم تغيرًا كيميائيًا؟', en: 'Why is cooking meat a chemical change?' }, o: [{ ar: 'لأن لونه وقوامه ورائحته تتغير وتتكون مواد جديدة غير عكوسة', en: 'because its colour, texture and smell change and new substances form irreversibly' }, { ar: 'لأن اللحم يصبح أكثر ليونة فقط', en: 'because the meat only becomes softer' }, { ar: 'لأن درجة حرارته ترتفع فقط', en: 'because only its temperature rises' }], r: 0, line: { ar: 'تغير اللون والقوام والرائحة وتكوّن مواد جديدة يدل على تفاعلات كيميائية غير عكوسة.', en: 'Changed colour, texture and smell plus new substances indicate irreversible chemical reactions.' } }
    ]
  });

  U.l.push({
    id: 'p2-2-2',
    t: { ar: 'المعادلات الكيميائية', en: 'Chemical Equations' },
    sim: 'balance',
    simAt: 2,
    sec: [
      {
        h: { ar: 'التعبير عن التفاعل الكيميائي بمعادلة رمزية', en: 'Expressing a chemical reaction with a symbolic equation' },
        p: [
          { ar: 'التعبير عن التفاعل الكيميائي بمعادلة كلامية لا يوضح عدد الجزيئات أو الذرات الموجودة في خليط التفاعل، ولذلك يُعبَّر عنه بمعادلة كيميائية رمزية.', en: 'Expressing a chemical reaction with a word equation does not clarify the number of molecules or atoms in the reaction mixture, so it is expressed with a symbolic chemical equation.' }
        ],
        def: { t: { ar: 'المعادلة الكيميائية', en: 'Chemical equation' }, d: { ar: 'تمثيل رمزي للتفاعل الكيميائي يوضح المواد المتفاعلة والمواد الناتجة باستخدام الرموز والصيغ الجزيئية، بأبسط نسبة عددية صحيحة لعدد الجزيئات أو الذرات الداخلة والناتجة من التفاعل.', en: 'a symbolic representation of a chemical reaction showing the reactants and products with symbols and molecular formulas, in the simplest integer ratio of the numbers of molecules or atoms entering and resulting from the reaction.' } },
        ul: [
          { ar: 'تُكتب رموز وصيغ المواد المتفاعلة على يسار المعادلة، ورموز وصيغ المواد الناتجة على يمينها.', en: 'The symbols and formulas of the reactants are written on the left of the equation and those of the products on the right.' },
          { ar: 'تُربط المواد المتفاعلة والناتجة بسهم يوضح اتجاه التفاعل، وتُكتب عليه ظروف التفاعل إن وُجدت، مثل استخدام مواد تُسمى العوامل الحفازة تزيد سرعة التفاعل دون أن تُستهلك أو تتغير.', en: 'Reactants and products are linked by an arrow showing the direction of the reaction, with the reaction conditions written on it, such as catalysts that increase the reaction rate without being consumed or changed.' }
        ],
        tbl: {
          head: [{ ar: 'الرمز', en: 'Symbol' }, { ar: 'الحالة الفيزيائية', en: 'Physical state' }],
          rows: [
            ['(s)', { ar: 'صلب أو راسب غير ذائب في الماء', en: 'Solid or a precipitate insoluble in water' }],
            ['(l)', { ar: 'سائل', en: 'Liquid' }],
            ['(g)', { ar: 'غاز', en: 'Gas' }],
            ['(v)', { ar: 'بخار', en: 'Vapour' }],
            ['(aq)', { ar: 'محلول مائي (مادة ذائبة في الماء)', en: 'Aqueous solution (a substance dissolved in water)' }]
          ]
        },
        note: [{ ar: 'رموز ظروف التفاعل', en: 'Reaction condition symbols' }, { ar: 'Δ تعني التسخين، وcat. تعني استخدام عامل حفاز، وdil. تعني استخدام حمض مخفف، وconc. تعني استخدام حمض مركز.', en: 'Δ means heating, cat. means a catalyst is used, dil. means a dilute acid, and conc. means a concentrated acid.' }]
      },
      {
        h: { ar: 'قانون حفظ الكتلة (حفظ المادة)', en: 'The law of conservation of mass' },
        ul: [
          { ar: 'أثبتت التجارب أن هناك علاقة بين المواد الداخلة في التفاعل الكيميائي والمواد الناتجة منه، وأنها تخضع لقوانين خاصة تُسمى قوانين الاتحاد الكيميائي، ومنها قانون حفظ الكتلة.', en: 'Experiments proved that there is a relation between the substances entering a chemical reaction and those resulting from it, subject to laws known as the laws of chemical combination, including the conservation of mass.' },
          { ar: 'ففي تجربة وضع محلول كلوريد الكالسيوم في أنبوبة اختبار داخل دورق به محلول كبريتات الصوديوم، وإغلاق الدورق بسدادة، ثم وزن الدورق قبل التفاعل وبعده، نجد أن الكتلة الكلية لم تتغير رغم حدوث التفاعل وتكوين راسب كبريتات الكالسيوم.', en: 'In an experiment where calcium chloride solution is put in a test tube inside a flask containing sodium sulphate solution, the flask is stoppered, and weighed before and after the reaction, the total mass does not change although the reaction occurs and a calcium sulphate precipitate forms.' }
        ],
        note: [{ ar: 'الاستنتاج', en: 'Conclusion' }, { ar: 'الكتلة الكلية للمواد الداخلة في التفاعل الكيميائي تساوي الكتلة الكلية للمواد الناتجة منه، وهذا هو قانون حفظ الكتلة (حفظ المادة).', en: 'The total mass of the substances entering a chemical reaction equals the total mass of the substances resulting from it; this is the law of conservation of mass.' }]
      },
      {
        h: { ar: 'موازنة المعادلة الكيميائية', en: 'Balancing a chemical equation' },
        p: [
          { ar: 'المعادلة الكيميائية الموزونة هي التي يكون فيها عدد ذرات كل عنصر في المواد المتفاعلة مساويًا لعددها في المواد الناتجة، تحقيقًا لقانون حفظ الكتلة.', en: 'A balanced chemical equation has the same number of atoms of each element in the reactants as in the products, in accordance with the law of conservation of mass.' }
        ],
        steps: [
          [{ ar: 'اكتب المعادلة الكلامية', en: 'Write the word equation' }, { ar: 'حدد المواد المتفاعلة والمواد الناتجة.', en: 'Identify the reactants and the products.' }],
          [{ ar: 'استبدل الأسماء بالصيغ الجزيئية', en: 'Replace names with formulas' }, { ar: 'اكتب صيغ المواد المتفاعلة على اليسار والناتجة على اليمين.', en: 'Write the formulas of the reactants on the left and the products on the right.' }],
          [{ ar: 'عدّ ذرات كل عنصر', en: 'Count the atoms of each element' }, { ar: 'احسب عدد ذرات كل عنصر في طرفي المعادلة.', en: 'Count the atoms of every element on both sides.' }],
          [{ ar: 'وازن باستخدام المعاملات', en: 'Balance using coefficients' }, { ar: 'ضع معاملات (أرقام) قبل الصيغ حتى تتساوى أعداد الذرات، ولا تغير الأرقام السفلية داخل الصيغة.', en: 'Put coefficients before the formulas until the atom numbers are equal; never change the subscripts inside a formula.' }],
          [{ ar: 'راجع المعادلة', en: 'Check the equation' }, { ar: 'تأكد من تساوي عدد ذرات كل عنصر في الطرفين ومن أبسط نسبة عددية صحيحة.', en: 'Make sure the atoms of each element are equal on both sides and the ratio is the simplest whole numbers.' }]
        ],
        note: [{ ar: 'المعامل والرقم السفلي', en: 'Coefficient and subscript' }, { ar: 'المعامل عدد يُكتب قبل الصيغة ويضرب في عدد ذرات الجزيء كله، أما الرقم السفلي فيدل على عدد ذرات العنصر داخل الجزيء الواحد ولا يُغير عند الموازنة. ومثال: احتراق الميثان CH4 + 2O2 → CO2 + 2H2O.', en: 'A coefficient is a number written before a formula and multiplies the atoms of the whole molecule, while a subscript shows the number of atoms of an element inside one molecule and is not changed when balancing. Example: CH4 + 2O2 → CO2 + 2H2O.' }]
      }
    ],
    vocab: [['chemical equation', 'المعادلة الكيميائية'], ['balanced equation', 'معادلة موزونة'], ['reactants', 'المواد المتفاعلة'], ['products', 'المواد الناتجة'], ['coefficient', 'معامل'], ['subscript', 'رقم سفلي'], ['catalyst', 'عامل حفاز'], ['aqueous solution', 'محلول مائي'], ['law of conservation of mass', 'قانون حفظ الكتلة'], ['symbolic representation', 'تمثيل رمزي']],
    q: [
      { q: { ar: 'المعادلة الكيميائية هي ..............', en: 'A chemical equation is ..........' }, o: [{ ar: 'تمثيل رمزي للتفاعل يوضح المواد المتفاعلة والناتجة', en: 'a symbolic representation of a reaction showing reactants and products' }, { ar: 'وصف كلامي للتفاعل', en: 'a word description of the reaction' }, { ar: 'رسم بياني لتغير الحرارة', en: 'a graph of temperature change' }], r: 0, line: { ar: 'المعادلة الكيميائية تمثيل رمزي بالصيغ والرموز للمواد المتفاعلة والناتجة.', en: 'A chemical equation is a symbolic representation with formulas of reactants and products.' } },
      { q: { ar: 'تُكتب المواد المتفاعلة في المعادلة الكيميائية على ..............', en: 'In a chemical equation the reactants are written on the ..........' }, o: [{ ar: 'يسار السهم', en: 'left of the arrow' }, { ar: 'يمين السهم', en: 'right of the arrow' }, { ar: 'السهم نفسه', en: 'the arrow itself' }], r: 0, line: { ar: 'المتفاعلات على اليسار والناتجة على اليمين، والسهم يوضح الاتجاه.', en: 'Reactants are on the left, products on the right, and the arrow shows the direction.' } },
      { q: { ar: 'الرمز (s) في المعادلة الكيميائية يدل على مادة ..............', en: 'The symbol (s) in a chemical equation means a .......... substance' }, o: [{ ar: 'صلبة أو راسب غير ذائب في الماء', en: 'solid or a precipitate insoluble in water' }, { ar: 'سائلة', en: 'liquid' }, { ar: 'غازية', en: 'gaseous' }], r: 0, line: { ar: '(s) تعني صلبًا أو راسبًا غير ذائب، و(l) سائل، و(g) غاز، و(aq) محلول مائي.', en: '(s) is solid or insoluble precipitate, (l) liquid, (g) gas, and (aq) aqueous solution.' } },
      { q: { ar: 'الرمز (aq) يدل على ..............', en: 'The symbol (aq) means ..........' }, o: [{ ar: 'محلول مائي', en: 'an aqueous solution' }, { ar: 'غاز', en: 'a gas' }, { ar: 'بخار', en: 'vapour' }], r: 0, line: { ar: '(aq) تعني مادة ذائبة في الماء أي محلول مائي.', en: '(aq) means a substance dissolved in water, an aqueous solution.' } },
      { q: { ar: 'الرمز Δ المكتوب على السهم يعني ..............', en: 'The symbol Δ on the arrow means ..........' }, o: [{ ar: 'التسخين', en: 'heating' }, { ar: 'استخدام عامل حفاز', en: 'using a catalyst' }, { ar: 'حمض مخفف', en: 'a dilute acid' }], r: 0, line: { ar: 'Δ التسخين، وcat. العامل الحفاز، وdil. الحمض المخفف، وconc. الحمض المركز.', en: 'Δ is heating, cat. a catalyst, dil. a dilute acid, conc. a concentrated acid.' } },
      { q: { ar: 'العامل الحفاز هو مادة ..............', en: 'A catalyst is a substance that ..........' }, o: [{ ar: 'تزيد سرعة التفاعل دون أن تُستهلك أو تتغير', en: 'increases the reaction rate without being consumed or changed' }, { ar: 'تقلل سرعة التفاعل وتُستهلك', en: 'decreases the rate and is consumed' }, { ar: 'تكوّن راسبًا دائمًا', en: 'always forms a precipitate' }], r: 0, line: { ar: 'العامل الحفاز يزيد سرعة التفاعل ويُكتب على السهم ولا يُستهلك.', en: 'A catalyst speeds up the reaction, is written on the arrow and is not consumed.' } },
      { q: { ar: 'قانون حفظ الكتلة ينص على أن ..............', en: 'The law of conservation of mass states that ..........' }, o: [{ ar: 'الكتلة الكلية للمواد المتفاعلة تساوي الكتلة الكلية للمواد الناتجة', en: 'the total mass of the reactants equals the total mass of the products' }, { ar: 'كتلة المواد الناتجة أكبر دائمًا', en: 'the products always have greater mass' }, { ar: 'كتلة المواد المتفاعلة تقل دائمًا', en: 'the reactants always lose mass' }], r: 0, line: { ar: 'الكتلة لا تفنى ولا تُستحدث في التفاعلات الكيميائية.', en: 'Mass is neither destroyed nor created in chemical reactions.' } },
      { q: { ar: 'في تجربة كلوريد الكالسيوم وكبريتات الصوديوم، تكون الكتلة الكلية بعد التفاعل ..............', en: 'In the calcium chloride and sodium sulphate experiment, the total mass after the reaction ..........' }, o: [{ ar: 'مساوية للكتلة قبل التفاعل', en: 'equals the mass before the reaction' }, { ar: 'أكبر من الكتلة قبل التفاعل', en: 'is greater than before' }, { ar: 'أقل من الكتلة قبل التفاعل', en: 'is less than before' }], r: 0, line: { ar: 'الكتلة لا تتغير رغم تكوّن راسب كبريتات الكالسيوم.', en: 'The mass does not change although calcium sulphate precipitate forms.' } },
      { q: { ar: 'المعادلة الكيميائية الموزونة هي التي ..............', en: 'A balanced chemical equation is one in which ..........' }, o: [{ ar: 'يتساوى فيها عدد ذرات كل عنصر في الطرفين', en: 'the number of atoms of each element is equal on both sides' }, { ar: 'يكون فيها عدد المواد الناتجة أكبر', en: 'there are more products' }, { ar: 'تُكتب فيها الأرقام السفلية كبيرة', en: 'the subscripts are made larger' }], r: 0, line: { ar: 'الموازنة تعني تساوي عدد ذرات كل عنصر في المتفاعلات والنواتج.', en: 'Balancing means equal atoms of each element in reactants and products.' } },
      { q: { ar: 'عند موازنة المعادلة نغير ..............', en: 'When balancing an equation we change ..........' }, o: [{ ar: 'المعاملات التي تُكتب قبل الصيغ', en: 'the coefficients written before the formulas' }, { ar: 'الأرقام السفلية داخل الصيغ', en: 'the subscripts inside the formulas' }, { ar: 'رموز العناصر نفسها', en: 'the symbols of the elements' }], r: 0, line: { ar: 'الموازنة تكون بتغيير المعاملات فقط، ولا يجوز تغيير الأرقام السفلية أو رموز العناصر.', en: 'Balancing is done by changing coefficients only, never subscripts or element symbols.' } },
      { q: { ar: 'الرقم السفلي في الصيغة الجزيئية يدل على ..............', en: 'A subscript in a molecular formula shows ..........' }, o: [{ ar: 'عدد ذرات العنصر داخل الجزيء الواحد', en: 'the number of atoms of the element in one molecule' }, { ar: 'عدد الجزيئات كلها', en: 'the total number of molecules' }, { ar: 'عدد التفاعلات', en: 'the number of reactions' }], r: 0, line: { ar: 'الرقم السفلي يخص الجزيء الواحد، والمعامل يضرب عدد الجزيئات.', en: 'A subscript belongs to one molecule, while a coefficient multiplies the molecules.' } },
      { q: { ar: 'في المعادلة CH4 + 2O2 → CO2 + 2H2O عدد جزيئات الأكسجين المتفاعلة يساوي ..............', en: 'In CH4 + 2O2 → CO2 + 2H2O the number of oxygen molecules reacting is ..........' }, o: [{ ar: '2', en: '2' }, { ar: '1', en: '1' }, { ar: '4', en: '4' }], r: 0, line: { ar: 'المعامل 2 قبل O2 يعني جزيئين من الأكسجين.', en: 'The coefficient 2 before O2 means two oxygen molecules.' } },
      { q: { ar: 'في المعادلة CH4 + 2O2 → CO2 + 2H2O عدد ذرات الهيدروجين في النواتج يساوي ..............', en: 'In CH4 + 2O2 → CO2 + 2H2O the number of hydrogen atoms in the products is ..........' }, o: [{ ar: '4', en: '4' }, { ar: '2', en: '2' }, { ar: '8', en: '8' }], r: 0, line: { ar: '2H2O تعني 4 ذرات هيدروجين، وهي مساوية لعدد ذرات الهيدروجين في CH4.', en: '2H2O gives 4 hydrogen atoms, equal to those in CH4.' } },
      { q: { ar: 'المعادلة الموزونة تحقق قانون ..............', en: 'A balanced equation satisfies the law of ..........' }, o: [{ ar: 'حفظ الكتلة', en: 'conservation of mass' }, { ar: 'الجذب العام', en: 'universal gravitation' }, { ar: 'التبريد', en: 'cooling' }], r: 0, line: { ar: 'تساوي أعداد الذرات يحقق حفظ الكتلة في التفاعل.', en: 'Equal atom numbers satisfy conservation of mass.' } },
      { q: { ar: 'أي المعادلات التالية موزونة؟', en: 'Which of the following equations is balanced?' }, o: [{ ar: '2H2 + O2 → 2H2O', en: '2H2 + O2 → 2H2O' }, { ar: 'H2 + O2 → H2O', en: 'H2 + O2 → H2O' }, { ar: 'H2 + O2 → 2H2O', en: 'H2 + O2 → 2H2O' }], r: 0, line: { ar: 'في 2H2 + O2 → 2H2O يتساوى عدد ذرات الهيدروجين والأكسجين في الطرفين.', en: 'In 2H2 + O2 → 2H2O hydrogen and oxygen atoms are equal on both sides.' } },
      { q: { ar: 'عند كتابة معادلة تفاعل بيكربونات الصوديوم الصلبة مع حمض الهيدروكلوريك المخفف، رمز الحالة المناسب لبيكربونات الصوديوم هو ..............', en: 'For solid sodium bicarbonate reacting with dilute hydrochloric acid, the state symbol for sodium bicarbonate is ..........' }, o: [{ ar: '(s)', en: '(s)' }, { ar: '(aq)', en: '(aq)' }, { ar: '(g)', en: '(g)' }], r: 0, line: { ar: 'بيكربونات الصوديوم صلبة فرّمزها (s)، والحمض محلول مائي فرمزه (aq).', en: 'Sodium bicarbonate is solid so (s), while the acid is an aqueous solution so (aq).' } },
      { q: { ar: 'المعادلة الكلامية للتفاعل لا توضح ..............', en: 'A word equation does not show ..........' }, o: [{ ar: 'عدد الجزيئات أو الذرات في التفاعل', en: 'the number of molecules or atoms in the reaction' }, { ar: 'أسماء المواد المتفاعلة', en: 'the names of the reactants' }, { ar: 'أسماء المواد الناتجة', en: 'the names of the products' }], r: 0, line: { ar: 'المعادلة الكلامية توضح الأسماء فقط، ولذلك تُستخدم المعادلة الرمزية.', en: 'A word equation shows only names, which is why the symbolic equation is used.' } },
      { q: { ar: 'عدد ذرات الكربون في الطرفين في معادلة احتراق الميثان الموزونة يساوي ..............', en: 'In the balanced methane combustion equation the number of carbon atoms on each side is ..........' }, o: [{ ar: '1', en: '1' }, { ar: '2', en: '2' }, { ar: '4', en: '4' }], r: 0, line: { ar: 'ذرة كربون واحدة في CH4 وواحدة في CO2.', en: 'One carbon atom in CH4 and one in CO2.' } },
      { q: { ar: 'أي مما يلي يُكتب على سهم التفاعل؟', en: 'Which of the following is written on the reaction arrow?' }, o: [{ ar: 'ظروف التفاعل مثل التسخين أو العامل الحفاز', en: 'reaction conditions such as heating or a catalyst' }, { ar: 'أسماء المواد الناتجة', en: 'the names of the products' }, { ar: 'كتلة المواد المتفاعلة', en: 'the mass of the reactants' }], r: 0, line: { ar: 'ظروف التفاعل تُكتب على السهم مثل Δ أو cat.', en: 'Reaction conditions are written on the arrow, such as Δ or cat.' } },
      { q: { ar: 'في معادلة تفاعل كيميائي، مجموع كتل المواد الداخلة يساوي مجموع كتل المواد الناتجة بسبب ..............', en: 'In a chemical equation the total mass of the reactants equals that of the products because ..........' }, o: [{ ar: 'قانون حفظ الكتلة', en: 'of the law of conservation of mass' }, { ar: 'زيادة عدد الجزيئات', en: 'the number of molecules increases' }, { ar: 'تكوّن راسب دائمًا', en: 'a precipitate always forms' }], r: 0, line: { ar: 'الذرات لا تفنى ولا تُستحدث، بل تُعاد ترتيبها فقط.', en: 'Atoms are neither destroyed nor created, only rearranged.' } }
    ]
  });

  U.l.push({
    id: 'p2-2-3',
    t: { ar: 'الكيمياء الغذائية', en: 'Nutritional Chemistry' },
    sim: 'foodtest',
    simAt: 1,
    sec: [
      {
        h: { ar: 'ما الكيمياء الغذائية؟', en: 'What is nutritional chemistry?' },
        p: [
          { ar: 'الكيمياء الغذائية فرع من الكيمياء يدرس أنواع المواد الغذائية الموجودة في الطعام، ومن أهمها: الكربوهيدرات، والدهون، والبروتينات.', en: 'Nutritional chemistry is a branch of chemistry that studies the types of nutrients in food, the most important being carbohydrates, fats and proteins.' }
        ]
      },
      {
        h: { ar: 'الكربوهيدرات', en: 'Carbohydrates' },
        ul: [
          { ar: 'الكربوهيدرات مركبات كيميائية عضوية تتكون من الكربون والهيدروجين والأكسجين، ومن أهم مصادرها الخبز والبطاطس والأرز والحبوب والخضروات وبعض الفواكه مثل العنب والتفاح.', en: 'Carbohydrates are organic compounds made of carbon, hydrogen and oxygen; their main sources are bread, potatoes, rice, grains, vegetables and some fruits such as grapes and apples.' },
          { ar: 'ومن أنواع السكريات: الجلوكوز (سكر العنب)، والسكروز (سكر القصب) الذي يتكون من وحدة جلوكوز ووحدة فركتوز مع فقد جزيء ماء، والمالتوز الذي يتكون من وحدتي جلوكوز، وكذلك النشا.', en: 'Types of sugars include glucose (grape sugar), sucrose (cane sugar), made of one glucose unit and one fructose unit with one water molecule removed, maltose made of two glucose units, and starch.' },
          { ar: 'ويُستخدم النشا والسكريات أيضًا في صناعة بعض مستحضرات التجميل.', en: 'Starch and sugars are also used in making some cosmetics.' }
        ],
        steps: [
          [{ ar: 'الكشف عن الجلوكوز', en: 'Detecting glucose' }, { ar: 'نضيف محلول بندكت الأزرق إلى محلول الجلوكوز ونُسخّن في حمام مائي نحو 5 دقائق، فيتغير لون المحلول تبعًا لتركيز الجلوكوز (أخضر، أصفر، برتقالي، أحمر).', en: 'Blue Benedict’s solution is added to glucose solution and heated in a water bath for about 5 minutes; the colour changes according to the glucose concentration (green, yellow, orange, red).' }],
          [{ ar: 'الكشف عن النشا', en: 'Detecting starch' }, { ar: 'يُضاف محلول اليود البني المصفار إلى البطاطس فيتحول لونه إلى الأزرق الداكن، وهذا يدل على وجود النشا.', en: 'Yellowish brown iodine solution is added to potato and turns dark blue, which indicates the presence of starch.' }]
        ],
        note: [{ ar: 'ربط بالصحة', en: 'Health link' }, { ar: 'تراكم الجلوكوز في الدم نتيجة الإفراط في تناول السكريات يؤثر على صحة الإنسان.', en: 'The accumulation of glucose in the blood from excessive sugar intake affects human health.' }]
      },
      {
        h: { ar: 'الدهون', en: 'Fats' },
        p: [
          { ar: 'تُكشف الدهون عمليًا بإضافة محلول السودان الرابع إلى مخلوط به صفار بيضة (الجزء الدهني)، فيظهر لون أحمر برتقالي يدل على وجود الدهون.', en: 'Fats are detected practically by adding Sudan (IV) solution to a mixture containing egg yolk (the fatty part), which gives a red-orange colour indicating the presence of fat.' }
        ]
      },
      {
        h: { ar: 'البروتينات', en: 'Proteins' },
        ul: [
          { ar: 'تتكون البروتينات من وحدات بنائية أساسية تُسمى الأحماض الأمينية، وهي ذائبة في الماء، وتتكون من العناصر نفسها الموجودة في الكربوهيدرات والدهون (كربون وهيدروجين وأكسجين) بالإضافة إلى النيتروجين،', en: 'Proteins are made of basic building units called amino acids, which are soluble in water and composed of the same elements as carbohydrates and fats (carbon, hydrogen and oxygen) plus' },
          { ar: 'وفي معظم الحالات الفسفور.', en: 'nitrogen and, in most cases, phosphorus.' },
          { ar: 'ويُكشف عن البروتين بمحلول بيوريت، فيتحول لونه من الأزرق إلى البنفسجي عند إضافته إلى بياض البيض.', en: 'Protein is detected with Biuret solution, whose colour changes from blue to violet when added to egg white.' },
          { ar: 'تدخل البروتينات في تكوين الإنزيمات.', en: 'Proteins are used in the formation of enzymes.' },
          { ar: 'تُستخدم الإنزيمات في صناعة منظفات الغسيل (حبيبات ملوّنة في مسحوق المنظف تحتوي على إنزيمات).', en: 'Enzymes are used in the manufacture of laundry detergents (coloured granules in powder detergent contain enzymes).' },
          { ar: 'بياض البيض والصفار غنيان بالبروتين والدهون، ولذلك يُعد البيض جزءًا أساسيًا من وجبات الرياضيين لبناء العضلات بسرعة.', en: 'Egg white and yolk are rich in protein and fat, which is why eggs are an essential part of athletes’ meals for rapid muscle building.' }
        ],
      }
    ],
    vocab: [['nutrition', 'التغذية'], ['carbohydrates', 'الكربوهيدرات'], ['fats', 'الدهون'], ['proteins', 'البروتينات'], ['glucose', 'الجلوكوز'], ['starch', 'النشا'], ['Benedict solution', 'محلول بندكت'], ['iodine solution', 'محلول اليود'], ['Sudan (IV) solution', 'محلول السودان الرابع'], ['Biuret solution', 'محلول بيوريت'], ['amino acid', 'حمض أميني'], ['enzymes', 'الإنزيمات']],
    q: [
      { q: { ar: 'الكيمياء الغذائية تدرس ..............', en: 'Nutritional chemistry studies ..........' }, o: [{ ar: 'أنواع المواد الغذائية الموجودة في الطعام', en: 'the types of nutrients in food' }, { ar: 'الفلزات وسبائكها', en: 'metals and their alloys' }, { ar: 'حركة الكواكب', en: 'the motion of planets' }], r: 0, line: { ar: 'الكيمياء الغذائية تدرس الكربوهيدرات والدهون والبروتينات في الطعام.', en: 'Nutritional chemistry studies carbohydrates, fats and proteins in food.' } },
      { q: { ar: 'العناصر المكونة للكربوهيدرات هي ..............', en: 'The elements making up carbohydrates are ..........' }, o: [{ ar: 'الكربون والهيدروجين والأكسجين', en: 'carbon, hydrogen and oxygen' }, { ar: 'النيتروجين والفسفور فقط', en: 'nitrogen and phosphorus only' }, { ar: 'الحديد والكالسيوم', en: 'iron and calcium' }], r: 0, line: { ar: 'الكربوهيدرات مركبات عضوية من كربون وهيدروجين وأكسجين.', en: 'Carbohydrates are organic compounds of carbon, hydrogen and oxygen.' } },
      { q: { ar: 'أي مما يلي من أهم مصادر الكربوهيدرات؟', en: 'Which of the following is a main source of carbohydrates?' }, o: [{ ar: 'الخبز والبطاطس والأرز', en: 'Bread, potatoes and rice' }, { ar: 'الزيت والزبدة', en: 'Oil and butter' }, { ar: 'الماء والملح', en: 'Water and salt' }], r: 0, line: { ar: 'مصادر الكربوهيدرات: الخبز والبطاطس والأرز والحبوب والخضروات وبعض الفواكه.', en: 'Sources include bread, potatoes, rice, grains, vegetables and some fruits.' } },
      { q: { ar: 'الجلوكوز يُعرف أيضًا باسم ..............', en: 'Glucose is also known as ..........' }, o: [{ ar: 'سكر العنب', en: 'grape sugar' }, { ar: 'سكر القصب', en: 'cane sugar' }, { ar: 'سكر اللبن', en: 'milk sugar' }], r: 0, line: { ar: 'الجلوكوز هو سكر العنب، والسكروز هو سكر القصب.', en: 'Glucose is grape sugar and sucrose is cane sugar.' } },
      { q: { ar: 'السكروز يتكون من ..............', en: 'Sucrose is made of ..........' }, o: [{ ar: 'وحدة جلوكوز ووحدة فركتوز', en: 'one glucose unit and one fructose unit' }, { ar: 'وحدتي جلوكوز', en: 'two glucose units' }, { ar: 'ثلاث وحدات جلوكوز', en: 'three glucose units' }], r: 0, line: { ar: 'السكروز وحدة جلوكوز + وحدة فركتوز مع فقد جزيء ماء، والمالتوز وحدتا جلوكوز.', en: 'Sucrose is glucose + fructose with one water molecule removed; maltose is two glucose units.' } },
      { q: { ar: 'الكشف عن الجلوكوز يتم باستخدام ..............', en: 'Glucose is detected using ..........' }, o: [{ ar: 'محلول بندكت الأزرق مع التسخين', en: 'blue Benedict’s solution with heating' }, { ar: 'محلول اليود', en: 'iodine solution' }, { ar: 'محلول بيوريت', en: 'Biuret solution' }], r: 0, line: { ar: 'بندكت يتغير لونه مع الجلوكوز عند التسخين في حمام مائي 5 دقائق.', en: 'Benedict’s solution changes colour with glucose when heated in a water bath for 5 minutes.' } },
      { q: { ar: 'لون محلول اليود البني المصفار يتحول إلى الأزرق الداكن عند وجود ..............', en: 'Yellowish brown iodine solution turns dark blue in the presence of ..........' }, o: [{ ar: 'النشا', en: 'starch' }, { ar: 'البروتين', en: 'protein' }, { ar: 'الدهون', en: 'fats' }], r: 0, line: { ar: 'اليود يكشف عن النشا بتحوله إلى أزرق داكن كما في البطاطس.', en: 'Iodine detects starch by turning dark blue, as in potato.' } },
      { q: { ar: 'محلول السودان الرابع يُستخدم للكشف عن ..............', en: 'Sudan (IV) solution is used to detect ..........' }, o: [{ ar: 'الدهون', en: 'fats' }, { ar: 'النشا', en: 'starch' }, { ar: 'الجلوكوز', en: 'glucose' }], r: 0, line: { ar: 'السودان الرابع يعطي لونًا أحمر برتقاليًا مع الدهون.', en: 'Sudan (IV) gives a red-orange colour with fats.' } },
      { q: { ar: 'لون محلول السودان الرابع مع الدهون ..............', en: 'The colour of Sudan (IV) with fats is ..........' }, o: [{ ar: 'أحمر برتقالي', en: 'red-orange' }, { ar: 'أزرق داكن', en: 'dark blue' }, { ar: 'بنفسجي', en: 'violet' }], r: 0, line: { ar: 'ظهور اللون الأحمر البرتقالي دليل على وجود الدهون.', en: 'A red-orange colour indicates the presence of fat.' } },
      { q: { ar: 'محلول بيوريت يتحول من الأزرق إلى البنفسجي عند إضافته إلى ..............', en: 'Biuret solution changes from blue to violet when added to ..........' }, o: [{ ar: 'البروتينات', en: 'proteins' }, { ar: 'الدهون', en: 'fats' }, { ar: 'النشا', en: 'starch' }], r: 0, line: { ar: 'بيوريت يكشف عن البروتين بتحوله إلى بنفسجي كما في بياض البيض.', en: 'Biuret detects protein by turning violet, as with egg white.' } },
      { q: { ar: 'الوحدة البنائية الأساسية للبروتين هي ..............', en: 'The basic building unit of protein is ..........' }, o: [{ ar: 'الحمض الأميني', en: 'the amino acid' }, { ar: 'الجلوكوز', en: 'glucose' }, { ar: 'النشا', en: 'starch' }], r: 0, line: { ar: 'البروتينات تتكون من أحماض أمينية ذائبة في الماء.', en: 'Proteins are made of amino acids, which are soluble in water.' } },
      { q: { ar: 'العنصر الذي يميز البروتينات عن الكربوهيدرات والدهون هو ..............', en: 'The element that distinguishes proteins from carbohydrates and fats is ..........' }, o: [{ ar: 'النيتروجين', en: 'nitrogen' }, { ar: 'الكربون', en: 'carbon' }, { ar: 'الهيدروجين', en: 'hydrogen' }], r: 0, line: { ar: 'البروتينات تحتوي على النيتروجين وفي معظم الحالات الفسفور.', en: 'Proteins contain nitrogen and in most cases phosphorus.' } },
      { q: { ar: 'الإنزيمات تتكون أساسًا من ..............', en: 'Enzymes are mainly made of ..........' }, o: [{ ar: 'البروتينات', en: 'proteins' }, { ar: 'الدهون', en: 'fats' }, { ar: 'النشا', en: 'starch' }], r: 0, line: { ar: 'البروتينات تُستخدم في تكوين الإنزيمات، وتُستخدم الإنزيمات في منظفات الغسيل.', en: 'Proteins are used to form enzymes, and enzymes are used in laundry detergents.' } },
      { q: { ar: 'تظهر حبيبات ملوّنة في مسحوق منظف الغسيل لأنها تحتوي على ..............', en: 'Coloured granules in laundry powder detergent contain ..........' }, o: [{ ar: 'إنزيمات', en: 'enzymes' }, { ar: 'أحماض أمينية حرة', en: 'free amino acids' }, { ar: 'نشا', en: 'starch' }], r: 0, line: { ar: 'الإنزيمات تُضاف إلى المنظفات لتساعد في إزالة البقع.', en: 'Enzymes are added to detergents to help remove stains.' } },
      { q: { ar: 'البيض غني بـ ..............', en: 'Eggs are rich in ..........' }, o: [{ ar: 'البروتين والدهون', en: 'protein and fats' }, { ar: 'النشا فقط', en: 'starch only' }, { ar: 'الجلوكوز فقط', en: 'glucose only' }], r: 0, line: { ar: 'بياض البيض غني بالبروتين وصفاره غني بالدهون، ولذلك يُعد غذاءً مناسبًا للرياضيين.', en: 'Egg white is rich in protein and the yolk in fat, which suits athletes.' } },
      { q: { ar: 'لماذا يُعد البيض جزءًا أساسيًا من وجبات الرياضيين؟', en: 'Why are eggs an essential part of athletes’ meals?' }, o: [{ ar: 'لأن أحماضه الأمينية تساعد في بناء العضلات بسرعة', en: 'because its amino acids help build muscle rapidly' }, { ar: 'لأنه يحتوي على نسبة عالية من النشا', en: 'because it is high in starch' }, { ar: 'لأنه لا يحتوي على دهون', en: 'because it contains no fat' }], r: 0, line: { ar: 'الأحماض الأمينية للبروتين تساعد على بناء العضلات بسرعة.', en: 'The amino acids of protein help build muscle quickly.' } },
      { q: { ar: 'تناول كميات كبيرة من السكريات يؤدي إلى ..............', en: 'Eating large amounts of sugars leads to ..........' }, o: [{ ar: 'تراكم الجلوكوز في الدم', en: 'accumulation of glucose in the blood' }, { ar: 'نقص الجلوكوز في الدم', en: 'a shortage of glucose in the blood' }, { ar: 'زيادة البروتين في الدم', en: 'an increase of protein in the blood' }], r: 0, line: { ar: 'الإفراط في السكريات يسبب تراكم الجلوكوز في الدم ويؤثر على الصحة.', en: 'Excess sugar causes glucose accumulation in blood and harms health.' } },
      { q: { ar: 'المادة التي تعطي لونًا بنفسجيًا مع بيوريت ولونًا أحمر برتقاليًا مع السودان الرابع هي ..............', en: 'A sample giving a violet colour with Biuret and red-orange with Sudan (IV) contains ..........' }, o: [{ ar: 'بروتين ودهون', en: 'protein and fat' }, { ar: 'نشا وجلوكوز', en: 'starch and glucose' }, { ar: 'نشا وبروتين', en: 'starch and protein' }], r: 0, line: { ar: 'البيوريت للبروتين والسودان الرابع للدهون.', en: 'Biuret indicates protein and Sudan (IV) indicates fat.' } },
      { q: { ar: 'عينة غذائية أعطت لونًا أزرق داكنًا مع اليود، فهي تحتوي على ..............', en: 'A food sample giving a dark blue colour with iodine contains ..........' }, o: [{ ar: 'نشا', en: 'starch' }, { ar: 'دهون', en: 'fats' }, { ar: 'بروتين', en: 'protein' }], r: 0, line: { ar: 'اليود يكشف عن النشا باللون الأزرق الداكن.', en: 'Iodine detects starch with a dark blue colour.' } },
      { q: { ar: 'يُستخدم النشا والسكريات في صناعة ..............', en: 'Starch and sugars are used in making ..........' }, o: [{ ar: 'بعض مستحضرات التجميل', en: 'some cosmetics' }, { ar: 'الحديد والصلب', en: 'iron and steel' }, { ar: 'الأسمنت', en: 'cement' }], r: 0, line: { ar: 'من استخدامات النشا والسكريات الصناعية صناعة بعض مستحضرات التجميل.', en: 'One industrial use of starch and sugars is making some cosmetics.' } }
    ]
  });
})();

/* ===== تجارب تفاعلية — الصف الثاني الإعدادي: الوحدة الثانية (المادة والتفاعلات الكيميائية) ===== */
(function () {
  var S = window.P2SIM, H = window.P2H;
  function T(isAr, ar, en) { return isAr ? ar : en; }

  /* --- دلائل حدوث التفاعل الكيميائي --- */
  S.reactevid = function (st, isAr) {
    var m = st.m || 'fizz', on = st.go === '1';
    var s = '', line = '', ctl = '';
    if (m === 'fizz') {
      s = '<rect width="300" height="190" fill="#eef7fb" rx="14"/>';
      s += '<rect x="118" y="96" width="64" height="72" rx="10" fill="#e8f6ff" stroke="#251f21" stroke-width="2"/>';
      s += '<rect x="140" y="74" width="20" height="24" fill="#e8f6ff" stroke="#251f21" stroke-width="2"/>';
      var br = on ? 32 : 16;
      s += '<ellipse cx="150" cy="' + (on ? 44 : 58) + '" rx="' + br + '" ry="' + (br - 3) + '" fill="#ff9db5" stroke="#e8554e" stroke-width="2" class="p2pop"/>';
      s += '<rect x="121" y="120" width="58" height="46" fill="#cfeeff" opacity=".9"/>';
      if (on) {
        for (var b = 0; b < 5; b++) {
          s += '<circle cx="' + (130 + b * 11) + '" cy="158" r="' + (2.5 + (b % 3)) + '" fill="#fff" stroke="#7cc6f0" stroke-width="1" class="p2rise" style="animation-delay:-' + (b * .42).toFixed(2) + 's"/>';
        }
        s += '<text x="150" y="184" font-size="10" fill="#0f8c80" text-anchor="middle">' + T(isAr, 'فقاعات غاز', 'gas bubbles') + '</text>';
      }
      s += '<text x="228" y="120" font-size="11" font-weight="700" fill="#251f21" text-anchor="middle">' + T(isAr, 'خل +', 'vinegar +') + '</text>';
      s += '<text x="228" y="136" font-size="11" font-weight="700" fill="#251f21" text-anchor="middle">' + T(isAr, 'بيكربونات', 'baking') + '</text>';
      s += '<text x="228" y="152" font-size="11" font-weight="700" fill="#251f21" text-anchor="middle">' + T(isAr, 'الصوديوم', 'soda') + '</text>';
      line = on
        ? T(isAr, 'يحدث فوران وتصاعد غاز ثاني أكسيد الكربون الذي يملأ البالون: تصاعد الغاز دليل على حدوث تفاعل كيميائي.',
          'The mixture fizzes and carbon dioxide gas fills the balloon: the escaping gas is evidence that a chemical reaction has happened.')
        : T(isAr, 'اضغط «أضف الخل» وشاهد ما يحدث داخل الزجاجة.', 'Press "Add the vinegar" and watch what happens in the bottle.');
      ctl = H.btn('reactevid', 'go', on ? '0' : '1', on ? T(isAr, 'أعد التجربة', 'Reset') : T(isAr, 'أضف الخل', 'Add the vinegar'), true);
    } else {
      s = '<rect width="300" height="190" fill="#eef7fb" rx="14"/>';
      s += '<path d="M96 62 h108 v92 a10 10 0 0 1-10 10 H106 a10 10 0 0 1-10-10 z" fill="#fff" stroke="#251f21" stroke-width="2"/>';
      s += '<rect x="99" y="92" width="102" height="69" fill="' + (on ? '#e9f4fb' : '#2f8fe0') + '" opacity="' + (on ? '1' : '.75') + '" class="p2fade" style="--o0:' + (on ? '1' : '.75') + ';--o1:' + (on ? '1' : '.75') + '"/>';
      s += '<rect x="140" y="74" width="18" height="76" rx="3" fill="#c9cfd6" stroke="#8a8486" stroke-width="1.5"/>';
      if (on) s += '<rect x="140" y="112" width="18" height="38" rx="3" fill="#a5502a" opacity=".95" class="p2pop"/>';
      s += '<text x="228" y="110" font-size="11" font-weight="700" fill="#251f21" text-anchor="middle">' + T(isAr, 'لوح زنك في', 'zinc in') + '</text>';
      s += '<text x="228" y="126" font-size="11" font-weight="700" fill="#251f21" text-anchor="middle">' + T(isAr, 'كبريتات النحاس', 'copper sulfate') + '</text>';
      line = on
        ? T(isAr, 'يزيل الزنك اللون الأزرق للمحلول لتكوين محلول كبريتات الزنك العديم اللون، ويترسب نحاس بني محمر على لوح الزنك: تغير اللون وتكوّن راسب دليلان على حدوث تفاعل كيميائي.',
          'The zinc removes the blue colour of the solution and a reddish-brown copper deposit forms on the zinc plate: a colour change and a deposit are both evidence of a chemical reaction.')
        : T(isAr, 'اضغط «ضع لوح الزنك» وراقب لون المحلول ولوح الزنك.', 'Press "Put the zinc in" and watch the colour of the solution and the plate.');
      ctl = H.btn('reactevid', 'go', on ? '0' : '1', on ? T(isAr, 'أعد التجربة', 'Reset') : T(isAr, 'ضع لوح الزنك', 'Put the zinc in'), true);
    }
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: نفّذ التجربة وشاهد دليل حدوث التفاعل', 'Try it: run the experiment and watch for the evidence of a reaction')) +
      H.row(T(isAr, 'التجربة', 'Experiment'),
        H.btn('reactevid', 'm', 'fizz', T(isAr, 'بيكربونات + خل', 'Baking soda + vinegar'), m === 'fizz') +
        H.btn('reactevid', 'm', 'zinc', T(isAr, 'زنك + كبريتات النحاس', 'Zinc + copper sulfate'), m === 'zinc')) +
      H.st(s, 190) + '<div class="btns">' + ctl + '</div>' + H.res('<p>' + line + '</p>') + '</div>';
  };

  /* --- موازنة المعادلة الكيميائية --- */
  S.balance = function (st, isAr) {
    var a = Math.max(1, Math.min(3, +(st.a || 1)));
    var b = Math.max(1, Math.min(3, +(st.b || 1)));
    var c = Math.max(1, Math.min(4, +(st.c || 1)));
    var L = { C: 1, H: 4, O: 2 * a };
    var R = { C: b, H: 2 * c, O: 2 * b + c };
    var ok = L.C === R.C && L.H === R.H && L.O === R.O;
    function chip(v, same) { return '<b class="' + (same ? 'ok' : 'no') + '">' + v + '</b>'; }
    function plus(sim, key, val, label, dis) {
      return '<button type="button" class="opt" data-p2sim="' + sim + '" data-p2pick="' + key + '" data-v="' + val + '"' + (dis ? ' disabled' : '') + '>' + label + '</button>';
    }
    var eq = '<div class="p2eq" dir="ltr" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px 4px">' +
      '<span>CH<sub>4</sub></span><span>+</span><span style="color:#f08a24">' + a + '</span><span>O<sub>2</sub></span>' +
      '<span>&#8594;</span><span style="color:#f08a24">' + b + '</span><span>CO<sub>2</sub></span><span>+</span>' +
      '<span style="color:#f08a24">' + c + '</span><span>H<sub>2</sub>O</span></div>';
    var ctl = '<div class="choice"><span class="clabel">' + T(isAr, 'معامل O₂', 'O2 coefficient') + '</span><div class="crow" dir="ltr">' +
      plus('balance', 'a', String(a - 1), '−', a <= 1) + '<span class="clabel">' + a + '</span>' + plus('balance', 'a', String(a + 1), '+', a >= 3) + '</div></div>' +
      '<div class="choice"><span class="clabel">' + T(isAr, 'معامل CO₂', 'CO2 coefficient') + '</span><div class="crow" dir="ltr">' +
      plus('balance', 'b', String(b - 1), '−', b <= 1) + '<span class="clabel">' + b + '</span>' + plus('balance', 'b', String(b + 1), '+', b >= 3) + '</div></div>' +
      '<div class="choice"><span class="clabel">' + T(isAr, 'معامل H₂O', 'H2O coefficient') + '</span><div class="crow" dir="ltr">' +
      plus('balance', 'c', String(c - 1), '−', c <= 1) + '<span class="clabel">' + c + '</span>' + plus('balance', 'c', String(c + 1), '+', c >= 4) + '</div></div>';
    var tbl = '<div class="tw"><table><tr><th>' + T(isAr, 'العنصر', 'Element') + '</th><th>' + T(isAr, 'المواد المتفاعلة', 'Reactants') + '</th><th>' + T(isAr, 'النواتج', 'Products') + '</th></tr>' +
      ['C', 'H', 'O'].map(function (e) {
        return '<tr><th>' + e + '</th><td>' + chip(L[e], L[e] === R[e]) + '</td><td>' + chip(R[e], L[e] === R[e]) + '</td></tr>';
      }).join('') + '</table></div>';
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: وازن المعادلة بتغيير المعاملات', 'Try it: balance the equation by changing the coefficients')) +
      eq + ctl + tbl +
      H.res(ok
        ? '<p class="win">' + T(isAr, 'المعادلة موزونة', 'The equation is balanced') + '</p><p>' + T(isAr, 'عدد ذرات كل عنصر في المواد المتفاعلة يساوي عددها في النواتج، تحقيقًا لقانون حفظ الكتلة.', 'Every element now has the same number of atoms on both sides, as the law of conservation of mass requires.') + '</p>'
        : '<p>' + T(isAr, 'المعادلة ليست موزونة بعد: عدد ذرات كل عنصر لازم يكون متساويًا في الطرفين. جرّب معاملات تانية.', 'The equation is not balanced yet: each element needs the same number of atoms on both sides. Try other coefficients.') + '</p>') +
      '</div>';
  };

  /* --- الكشف عن المواد الغذائية --- */
  S.foodtest = function (st, isAr) {
    var samp = st.s || 'potato', rea = st.r || 'iodine', on = st.go === '1';
    var NAMES = {
      potato: [T(isAr, 'بطاطس', 'Potato'), '#e8dcb5'],
      glucose: [T(isAr, 'محلول جلوكوز', 'Glucose solution'), '#eef6fb'],
      white: [T(isAr, 'بياض بيض', 'Egg white'), '#f3f0e6'],
      yolk: [T(isAr, 'صفار بيض', 'Egg yolk'), '#f5d76e']
    };
    var RN = {
      iodine: T(isAr, 'اليود', 'Iodine'),
      benedict: T(isAr, 'بندكت', 'Benedict'),
      biuret: T(isAr, 'بيوريت', 'Biuret'),
      sudan: T(isAr, 'السودان الرابع', 'Sudan IV')
    };
    var RES = {
      'potato|iodine': ['#1c2a63', T(isAr, 'يتحول لون اليود إلى الأزرق الداكن، وهذا يدل على وجود النشا في البطاطس.', 'The iodine turns dark blue, which shows that starch is present in the potato.')],
      'glucose|benedict': ['#e8554e', T(isAr, 'يتغير لون محلول بندكت الأزرق بعد التسخين في حمام مائي، ويصبح أخضر أو أصفر أو برتقالي أو أحمر تبعًا لتركيز الجلوكوز.', 'After heating in a water bath the blue Benedict solution changes to green, yellow, orange or red depending on the glucose concentration.')],
      'white|biuret': ['#7c5cff', T(isAr, 'يتحول لون محلول بيوريت من الأزرق إلى البنفسجي، وهذا يدل على وجود البروتين في بياض البيض.', 'The biuret solution turns from blue to violet, which shows that protein is present in the egg white.')],
      'yolk|sudan': ['#e8722b', T(isAr, 'يظهر لون أحمر برتقالي عند إضافة السودان الرابع، وهذا يدل على وجود الدهون في صفار البيض.', 'A red-orange colour appears with Sudan IV, which shows that fat is present in the yolk.')]
    };
    var key = samp + '|' + rea;
    var hit = RES[key];
    var liquid = hit && on ? hit[0] : NAMES[samp][1];
    var s = '<rect width="300" height="190" fill="#eef7fb" rx="14"/>';
    s += '<path d="M126 52 h48 v76 a24 24 0 0 1-48 0 z" fill="#fff" stroke="#251f21" stroke-width="2"/>';
    s += '<path d="M129 96 h42 v32 a21 21 0 0 1-42 0 z" fill="' + liquid + '" opacity=".92" class="p2fade" style="--o0:' + (on ? '.35' : '.92') + ';--o1:.92"/>';
    if (on) s += '<circle cx="150" cy="70" r="4" fill="' + (hit ? hit[0] : '#cfd6dc') + '" class="p2mv" style="--fx:0px;--fy:-16px;--tx:0px;--ty:0px;--fo:0"/>';
    s += '<text x="150" y="176" font-size="11" font-weight="700" fill="#251f21" text-anchor="middle">' + NAMES[samp][0] + ' + ' + RN[rea] + '</text>';
    return '<div class="sim">' + H.title(T(isAr, 'جرّب: اختر العينة والكاشف وشاهد النتيجة', 'Try it: pick a sample and a reagent and watch the result')) +
      H.row(T(isAr, 'العينة', 'Sample'),
        H.btn('foodtest', 's', 'potato', NAMES.potato[0], samp === 'potato') +
        H.btn('foodtest', 's', 'glucose', NAMES.glucose[0], samp === 'glucose') +
        H.btn('foodtest', 's', 'white', NAMES.white[0], samp === 'white') +
        H.btn('foodtest', 's', 'yolk', NAMES.yolk[0], samp === 'yolk')) +
      H.row(T(isAr, 'الكاشف', 'Reagent'),
        H.btn('foodtest', 'r', 'iodine', RN.iodine, rea === 'iodine') +
        H.btn('foodtest', 'r', 'benedict', RN.benedict, rea === 'benedict') +
        H.btn('foodtest', 'r', 'biuret', RN.biuret, rea === 'biuret') +
        H.btn('foodtest', 'r', 'sudan', RN.sudan, rea === 'sudan')) +
      H.st(s, 190) +
      '<div class="btns">' + H.btn('foodtest', 'go', on ? '0' : '1', on ? T(isAr, 'أعد', 'Reset') : T(isAr, 'أضف الكاشف', 'Add the reagent'), true) + '</div>' +
      H.res(on
        ? (hit ? '<p class="win">' + T(isAr, 'نتيجة إيجابية', 'Positive result') + '</p><p>' + hit[1] + '</p>'
          : '<p>' + T(isAr, 'لا يظهر تغير مميز في اللون مع هذه العينة، فالكاشف لا يكشف هذه المادة الغذائية.', 'No clear colour change with this sample: this reagent does not test for that food substance.') + '</p>')
        : '<p>' + T(isAr, 'اختر العينة والكاشف ثم اضغط «أضف الكاشف».', 'Choose a sample and a reagent, then press "Add the reagent".') + '</p>') +
      '</div>';
  };
})();


/* ===== ترقية التجارب: حركة مستمرة + صوت + سؤالان لكل تجربة ===== */
/* ===== محرّك تجارب الإعدادي: حركة مستمرة + صوت + سؤالان لكل تجربة =====
   نسخة كاملة داخل كل ملف، بحراسة حتى لا يتعرّف المحرّك مرتين. */
(function () {
  var NS = 'p2x', PK = 'p2', SIMG = 'P2SIM', XG = 'P2X';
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
  var X = window.P2X;
  if (!X) return;
  var K = X.K, C = X.C, Q = X.Q;
  function dist(e) { var cap = [2, 8, 18, 32], out = [], left = e; for (var i = 0; i < 4; i++) { var c = Math.min(cap[i], left); out.push(c); left -= c; } return out; }
  function btn(sim, key, val, label, on) { return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-p2sim="' + sim + '" data-p2pick="' + key + '" data-v="' + val + '">' + K.esc(label) + '</button>'; }
  function row(label, inner) { return '<div class="choice"><span class="clabel">' + K.esc(label) + '</span><div class="crow">' + inner + '</div></div>'; }
  /* إلكترونات مدارية: الحركة تُحسب في كل إطار من data-* */
  function orb(cx, cy, r, a0, sp, rad, col) {
    return '<circle class="p2x-el" data-cx="' + cx + '" data-cy="' + cy + '" data-r="' + r + '" data-a="' + a0.toFixed(3) + '" data-sp="' + sp + '" cx="' + (cx + Math.cos(a0) * r).toFixed(1) + '" cy="' + (cy + Math.sin(a0) * r).toFixed(1) + '" r="' + rad + '" fill="' + col + '"/>';
  }
  function spin(el, sec) {
    var n = el.querySelectorAll('.p2x-el'), i, e, cx, cy, r, a;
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
  /* ===== p2-2-1 التفاعلات الكيميائية: الأدلة ===== */
  X.set('reactevid', {
    title: ['أدلة حدوث التفاعل الكيميائي', 'Evidence that a chemical reaction has happened'],
    vb: '0 0 320 200',
    alt: ['أنبوب اختبار تتصاعد منه فقاعات أو يتغير لون محلوله', 'A test tube giving off bubbles or changing colour'],
    body: function (st, ar) {
      var m = st.m || 'fizz', on = st.go === '1', s = '', i;
      s += K.pa('M136 34 L184 34 L184 132 Q184 148 160 148 Q136 148 136 132 Z', { fill: '#fff', stroke: '#6b7785', sw: 1.6 });
      var col = m === 'zinc' ? (on ? '#cfe3ee' : '#7fb3d8') : '#eef4f8';
      s += K.pa('M139 96 L181 96 L181 131 Q181 145 160 145 Q139 145 139 131 Z', { fill: col, stroke: 'none' });
      if (m === 'zinc') {
        s += K.rc(150, 60, 20, 56, { fill: on ? '#8a6a3a' : '#9aa8b3', stroke: '#6b7785', sw: 1.2, rx: 2 });
        if (on) for (i = 0; i < 6; i++) s += K.ci(146 + (i * 7) % 26, 100 + (i * 11) % 34, 1.8, { fill: '#a05a2c', cls: 'p2x-dp' });
      }
      if (on) for (i = 0; i < 7; i++) s += K.ci(150 + (i * 13) % 22, 140, 2.6, { fill: 'none', stroke: C.blue, sw: 1.2, cls: 'p2x-bub' });
      s += K.t(160, 172, m === 'zinc' ? (ar ? 'زنك + كبريتات النحاس' : 'zinc + copper sulfate') : (ar ? 'بيكربونات الصوديوم + خل' : 'baking soda + vinegar'), { fs: 10, fw: 700, fill: C.line });
      s += K.t(160, 190, on ? (ar ? 'يحدث التفاعل: فقاعات وتغير لون' : 'reacting: bubbles and colour change') : (ar ? 'اضغط «ابدأ التفاعل»' : 'press “start the reaction”'), { fs: 9.6, fw: 600, fill: on ? C.green : C.soft });
      return s;
    },
    tick: function (el, sec, st) {
      var b = el.querySelectorAll('.p2x-bub'), i;
      for (i = 0; i < b.length; i++) {
        var ph = ((sec * 0.55 + i * 0.14) % 1);
        b[i].setAttribute('cy', (140 - ph * 70).toFixed(1));
        b[i].setAttribute('opacity', (ph < 0.1 ? ph / 0.1 : 1 - ph).toFixed(2));
      }
      var dp = el.querySelectorAll('.p2x-dp');
      for (i = 0; i < dp.length; i++) dp[i].setAttribute('opacity', (0.4 + 0.5 * K.pulse(sec + i * 0.3, 2)).toFixed(2));
    },
    snd: function (key, val) {
      if (key === 'go') { if (val === '1') { X.hum(320, 0.03, 'reactevid'); X.tone(520, 0.18, 'sine', 0.035, 700); } else X.humStop(); }
      else { X.humStop(); X.tone(420, 0.07, 'sine', 0.03); }
    },
    quiz: [
      Q('أضفت خلًا إلى بيكربونات الصوديوم فتصاعدت فقاعات. ما دلالة ذلك؟',
        'Vinegar added to baking soda gives off bubbles. What does that show?',
        'حدث تفاعل كيميائي وتكوّن غاز جديد', 'a chemical reaction happened and a new gas formed',
        'تغيّرت حالة المادة فقط بالتبريد', 'the substance only changed state by cooling',
        'لم يحدث أي تفاعل', 'no reaction took place', 0,
        'من أدلة حدوث التفاعل الكيميائي تصاعد غاز، وتكوّن راسب، وتغير اللون أو الرائحة، وانبعاث ضوء وحرارة.',
        'The signs of a chemical reaction include a gas escaping, a precipitate forming, a change in colour or smell, and light or heat being given out.'),
      Q('وضعت لوح زنك في محلول كبريتات النحاس الأزرق فتغيّر لون المحلول وترسّب نحاس. ما التفسير؟',
        'A zinc strip in blue copper sulfate solution leaves a copper deposit and the colour fades. Why?',
        'الزنك أكثر نشاطًا من النحاس فحلّ محله في المحلول', 'zinc is more active than copper and displaced it from the solution',
        'الزنك ذاب في الماء فقط', 'the zinc simply dissolved in the water',
        'النحاس أكثر نشاطًا من الزنك', 'copper is more active than zinc', 0,
        'الزنك أكثر نشاطًا من النحاس، فيحل محل النحاس في المحلول ويتكوّن راسب نحاس ويتغير لون المحلول.',
        'Zinc is more active than copper, so it displaces the copper from the solution: copper is deposited and the colour fades.')
    ]
  });

  /* ===== p2-2-2 موازنة المعادلة ===== */
  function pm(sim, key, val, label, dis) { return '<button type="button" class="opt" data-p2sim="' + sim + '" data-p2pick="' + key + '" data-v="' + val + '"' + (dis ? ' disabled' : '') + '>' + label + '</button>'; }
  X.set('balance', {
    title: ['موازنة المعادلة الكيميائية', 'Balancing a chemical equation'],
    vb: '0 0 320 210',
    alt: ['ميزان يقارن عدد ذرات العناصر في طرفي المعادلة', 'A balance comparing the atom counts on both sides'],
    body: function (st, ar) {
      var a = Math.max(1, Math.min(3, +(st.a || 1))), b = Math.max(1, Math.min(3, +(st.b || 1))), c = Math.max(1, Math.min(4, +(st.c || 1)));
      var L = { C: 1, H: 4, O: 2 * a }, R = { C: b, H: 2 * c, O: 2 * b + c };
      var lw = L.C + L.H + L.O, rw = R.C + R.H + R.O, tilt = Math.max(-7, Math.min(7, (rw - lw) * 1.6));
      var s = '';
      s += K.ln(160, 44, 160, 96, { stroke: '#6b7785', sw: 2.4 });
      s += K.rc(140, 96, 40, 8, { fill: '#8a97a3', rx: 2 });
      s += '<g class="p2x-beam"><line x1="66" y1="44" x2="254" y2="44" stroke="#46596a" stroke-width="2.6" stroke-linecap="round"/>' +
        K.ci(66, 44, 4, { fill: C.line }) + K.ci(254, 44, 4, { fill: C.line }) +
        K.ln(66, 44, 66, 60, { stroke: C.line, sw: 1.2 }) + K.ln(254, 44, 254, 60, { stroke: C.line, sw: 1.2 }) +
        K.rc(30, 60, 72, 30, { fill: '#fff', stroke: '#c9d3da', sw: 1.2, rx: 3 }) + K.rc(218, 60, 72, 30, { fill: '#fff', stroke: '#c9d3da', sw: 1.2, rx: 3 }) +
        K.t(66, 80, (ar ? 'متفاعلات ' : 'reactants ') + lw, { fs: 10.5, fw: 800, fill: C.blue }) +
        K.t(254, 80, (ar ? 'نواتج ' : 'products ') + rw, { fs: 10.5, fw: 800, fill: C.green }) + '</g>';
      s += K.t(160, 130, 'CH₄ + ' + a + ' O₂ → ' + b + ' CO₂ + ' + c + ' H₂O', { fs: 12, fw: 800, fill: C.ink, dir: 'ltr' });
      s += infoBox(16, 142, 288, [
        ['C', L.C + ' / ' + R.C, L.C === R.C ? C.green : C.red],
        ['H', L.H + ' / ' + R.H, L.H === R.H ? C.green : C.red],
        ['O', L.O + ' / ' + R.O, L.O === R.O ? C.green : C.red]
      ], { lh: 16, fv: 11 });
      return s;
    },
    rows: function (st, ar) {
      var a = Math.max(1, Math.min(3, +(st.a || 1))), b = Math.max(1, Math.min(3, +(st.b || 1))), c = Math.max(1, Math.min(4, +(st.c || 1)));
      function ctl(lab, key, v, lo, hi) {
        return '<div class="choice"><span class="clabel">' + lab + '</span><div class="crow" dir="ltr">' + pm('balance', key, String(v - 1), '−', v <= lo) + '<span class="clabel">' + v + '</span>' + pm('balance', key, String(v + 1), '+', v >= hi) + '</div></div>';
      }
      return ctl(ar ? 'معامل O₂' : 'O2 coefficient', 'a', a, 1, 3) + ctl(ar ? 'معامل CO₂' : 'CO2 coefficient', 'b', b, 1, 3) + ctl(ar ? 'معامل H₂O' : 'H2O coefficient', 'c', c, 1, 4);
    },
    tick: function (el, sec, st) {
      var a = +(st.a || 1), b = +(st.b || 1), c = +(st.c || 1);
      var L = 1 + 4 + 2 * a, R = b + 2 * c + 2 * b + c, tilt = Math.max(-7, Math.min(7, (R - L) * 1.4));
      var beam = el.querySelector('.p2x-beam');
      if (beam) {
        var cur = +(beam.getAttribute('data-t') || 0);
        cur += (tilt - cur) * 0.14;
        beam.setAttribute('data-t', cur);
        beam.setAttribute('transform', 'rotate(' + cur.toFixed(2) + ' 160 44)');
      }
    },
    snd: function () { X.tone(420, 0.06, 'sine', 0.03); },
    quiz: [
      Q('لماذا يجب موازنة المعادلة الكيميائية؟',
        'Why must a chemical equation be balanced?',
        'تحقيقًا لقانون حفظ الكتلة: عدد ذرات كل عنصر يبقى ثابتًا في التفاعل', 'to satisfy the law of conservation of mass: each element keeps the same number of atoms',
        'لكي يكون عدد الجزيئات في الطرفين متساويًا', 'so that both sides have the same number of molecules',
        'لكي تتساوى كتل المواد المتفاعلة فقط', 'so that the masses of the reactants match', 0,
        'قانون حفظ الكتلة: المادة لا تفنى ولا تُستحدث، فيجب أن يتساوى عدد ذرات كل عنصر في طرفي المعادلة.',
        'The law of conservation of mass says matter is neither created nor destroyed, so each element must have the same number of atoms on both sides.'),
      Q('المعادلة الموزونة لاحتراق الميثان هي ..........',
        'The balanced equation for burning methane is ..........',
        'CH₄ + 2O₂ → CO₂ + 2H₂O', 'CH4 + 2O2 -> CO2 + 2H2O',
        'CH₄ + O₂ → CO₂ + H₂O', 'CH4 + O2 -> CO2 + H2O',
        'CH₄ + 3O₂ → 2CO₂ + H₂O', 'CH4 + 3O2 -> 2CO2 + H2O', 0,
        'في المعادلة الموزونة: 1 كربون و4 هيدروجين و4 أكسجين في الطرفين، وهذا يتحقق في CH₄ + 2O₂ → CO₂ + 2H₂O.',
        'In the balanced equation carbon 1, hydrogen 4 and oxygen 4 appear on both sides: CH4 + 2O2 -> CO2 + 2H2O.')
    ]
  });

  /* ===== p2-2-3 الكشف عن المواد الغذائية ===== */
  X.set('foodtest', {
    title: ['الكشف عن المواد الغذائية', 'Testing foods for nutrients'],
    vb: '0 0 320 200',
    alt: ['أنبوب اختبار يتغير لون محله عند إضافة الكاشف', 'A test tube whose contents change colour when the reagent is added'],
    body: function (st, ar) {
      var samp = st.s || 'potato', rea = st.r || 'iodine', on = st.go === '1', s = '';
      var COL = { potato: '#e8dcb5', glucose: '#eef6fb', white: '#f3f0e6', yolk: '#f5d76e' };
      var RES = { 'potato|iodine': '#22305f', 'glucose|benedict': '#9c3b34', 'white|biuret': '#5b3a7a', 'yolk|sudan': '#a0421e' };
      var key = samp + '|' + rea, hit = RES[key];
      s += K.pa('M132 34 L188 34 L188 134 Q188 152 160 152 Q132 152 132 134 Z', { fill: '#fff', stroke: '#6b7785', sw: 1.6 });
      s += K.pa('M135 78 L185 78 L185 133 Q185 149 160 149 Q135 149 135 133 Z', { fill: on && hit ? hit : COL[samp] || '#eef4f8', stroke: 'none' });
      if (on && !hit) s += K.t(160, 118, ar ? 'لا تفاعل' : 'no reaction', { fs: 9.4, fw: 700, fill: C.soft });
      if (on) for (var i = 0; i < 5; i++) s += K.ci(146 + i * 7, 60, 2.4, { fill: hit ? hit : '#cfd6dc', cls: 'p2x-dr' });
      s += K.t(160, 176, (ar ? 'العينة: ' : 'sample: ') + ({ potato: ar ? 'بطاطس' : 'potato', glucose: ar ? 'جلوكوز' : 'glucose', white: ar ? 'بياض بيض' : 'egg white', yolk: ar ? 'صفار بيض' : 'yolk' })[samp], { fs: 9.8, fw: 700, fill: C.line });
      s += K.t(160, 192, (ar ? 'الكاشف: ' : 'reagent: ') + ({ iodine: ar ? 'اليود' : 'iodine', benedict: ar ? 'بندكت' : 'Benedict', biuret: ar ? 'بيوريت' : 'Biuret', sudan: ar ? 'السودان الرابع' : 'Sudan IV' })[rea], { fs: 9.8, fw: 700, fill: C.line });
      return s;
    },
    tick: function (el, sec) {
      var d = el.querySelectorAll('.p2x-dr'), i;
      for (i = 0; i < d.length; i++) {
        var ph = ((sec * 0.5 + i * 0.2) % 1);
        d[i].setAttribute('cy', (56 + ph * 70).toFixed(1));
        d[i].setAttribute('opacity', (1 - ph * 0.8).toFixed(2));
      }
    },
    snd: function (key, val) {
      if (key === 'go') { if (val === '1') X.tone(480, 0.14, 'sine', 0.04, 620); }
      else X.tone(400, 0.06, 'sine', 0.03);
    },
    quiz: [
      Q('أضفت محلول اليود إلى قطعة بطاطس فأصبح لونها أزرق داكنًا. ماذا يستنتج؟',
        'Iodine solution turns a piece of potato dark blue. What follows?',
        'تحتوي البطاطس على النشا', 'the potato contains starch',
        'تحتوي البطاطس على بروتين', 'the potato contains protein',
        'تحتوي البطاطس على دهون', 'the potato contains fat', 0,
        'اليود يتحول إلى الأزرق الداكن في وجود النشا، أما بندكت فيكشف الجلوكوز وبيوريت البروتين والسودان الرابع الدهون.',
        'Iodine turns dark blue with starch, Benedict detects glucose, Biuret detects protein and Sudan IV detects fats.'),
      Q('أي كاشف يُستخدم للكشف عن البروتين؟',
        'Which reagent tests for protein?',
        'بيوريت', 'Biuret',
        'اليود', 'iodine',
        'بندكت', 'Benedict', 0,
        'محلول بيوريت يتحول من الأزرق إلى البنفسجي في وجود البروتين، كما في بياض البيض.',
        'Biuret solution turns from blue to violet when protein is present, as in egg white.')
    ]
  });

})();
