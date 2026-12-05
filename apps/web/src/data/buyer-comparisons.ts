type Pair = [string, string];
type Comparison = {
  slug: string;
  title: Pair;
  options: [Pair, Pair][];
  decision: Pair;
  family?: 'Oud wood' | 'Oud oil';
  related: string[];
};
export const buyerComparisons: Comparison[] = [
  {
    slug: 'comparisons/india-and-cambodia-oud',
    title: ['Hindi or Cambodian oud?', 'العود الهندي أم الكمبودي؟'],
    options: [
      [
        ['Hindi', 'الهندي'],
        [
          'Ask which Indian region supplied the wood. Record the district separately from the market where the lot was sorted.',
          'اسأل عن المنطقة الهندية التي جاء منها الخشب وسجّلها بشكل منفصل عن سوق الفرز.',
        ],
      ],
      [
        ['Cambodian', 'الكمبودي'],
        [
          'Ask whether Cambodian describes harvest origin or a scent style. Record the name used on the lot invoice.',
          'تحقق هل المقصود منشأ الخشب في كمبوديا أم طابع الرائحة، وراجع التسمية في فاتورة الدفعة.',
        ],
      ],
    ],
    decision: [
      'For incense, compare equal weights on the same heater. Write down the opening and the room scent after the heat is off before looking at the labels.',
      'للتبخير جرّب وزنين متساويين على المبخرة نفسها. سجّل بداية الرائحة وأثرها في المجلس بعد إطفاء المبخرة قبل قراءة الاسمين.',
    ],
    related: ['origins/india', 'quality/treatment-disclosures'],
    family: 'Oud wood',
  },
  {
    slug: 'comparisons/sri-lanka-and-india-oud',
    title: ['Silani or Hindi oud?', 'العود السيلاني أم الهندي؟'],
    options: [
      [
        ['Silani', 'السيلاني'],
        [
          'Request a Sri Lankan source locality and the botanical name if the seller knows it. The trade name alone cannot identify a species.',
          'اطلب اسم المنطقة في سريلانكا والاسم النباتي إن توفر. الاسم التجاري وحده لا يحدد النوع النباتي.',
        ],
      ],
      [
        ['Hindi', 'الهندي'],
        [
          'Ask for the region and whether the sample combines several harvests. Keep the seller’s grade attached to that seller.',
          'اسأل عن المنطقة وهل تجمع العينة أكثر من حصاد. احتفظ بتعريف الدرجة الخاص بالمورد.',
        ],
      ],
    ],
    decision: [
      'Compare wood with wood or oil with oil. If buying a gift, first test which sample the recipient prefers without revealing its origin.',
      'قارن الخشب بالخشب والدهن بالدهن. وللهدية جرّب معرفة ما يفضله المتلقي قبل ذكر المنشأ.',
    ],
    related: ['glossary/silani', 'origins/india'],
  },
  {
    slug: 'comparisons/vietnam-and-cambodia-oud',
    title: ['Vietnamese or Cambodian oud?', 'العود الفيتنامي أم الكمبودي؟'],
    options: [
      [
        ['Vietnamese', 'الفيتنامي'],
        [
          'Have the seller explain any premium local classification and show what separates this parcel from the next tier.',
          'اطلب شرح التصنيف المحلي وعيّنة توضح الفرق بين هذه الدفعة والدرجة التالية.',
        ],
      ],
      [
        ['Cambodian', 'الكمبودي'],
        [
          'Check where the wood grew and where it was processed. Ask which step the Cambodian label describes.',
          'اسأل أين نمت الشجرة وأين جرى تجهيز الخشب وأي مرحلة تصفها التسمية الكمبودية.',
        ],
      ],
    ],
    decision: [
      'If the premium rests on a rare name, price a smaller documented sample first. Record the premium per gram and decide whether the difference survives a blind comparison.',
      'إذا كان فارق السعر مرتبطاً باسم نادر فابدأ بعينة صغيرة موثقة. احسب الفارق للغرام وقارن الرائحة دون معرفة الاسم.',
    ],
    related: [
      'quality/vietnamese-trade-classifications',
      'quality/batch-records',
    ],
    family: 'Oud wood',
  },
  {
    slug: 'origins/india/assam',
    title: ['Assam or Manipur oud?', 'عود آسام أم مانيبور؟'],
    options: [
      [
        ['Assam', 'آسام'],
        [
          'A still in Hojai documents a processing location only. Ask where the input wood grew and whether it was pooled.',
          'وجود المقطرة في هوجاي يحدد موقع التجهيز. اسأل عن مكان نمو الخشب وهل خُلطت مصادر مختلفة.',
        ],
      ],
      [
        ['Manipur', 'مانيبور'],
        [
          'Request the district and a record connecting the material to the batch. Keep any Assam processing step visible too.',
          'اطلب اسم المنطقة وسجلاً يربط المادة بالدفعة، ودوّن أي مرحلة تجهيز تمت في آسام.',
        ],
      ],
    ],
    decision: [
      'For an origin comparison, choose two oils made by similar methods. Otherwise a difference in processing can dominate what you smell.',
      'لمقارنة المنشأ اختر دهنين بطريقة تقطير متقاربة، فقد يطغى أثر التجهيز على الفروق العطرية.',
    ],
    related: ['origins/india/manipur', 'origins/india'],
    family: 'Oud oil',
  },
  {
    slug: 'quality/sinking-claims',
    title: ['Sinking or non-sinking wood?', 'العود الغطاس أم غير الغطاس؟'],
    options: [
      [
        ['Sinking', 'الغطاس'],
        [
          'Ask how many pieces were checked, how they were chosen and whether any treatment was disclosed. One selected piece tells you little about the rest.',
          'اسأل عن عدد القطع المفحوصة وطريقة اختيارها وأي معالجة معلنة. قطعة منتقاة لا تمثل بقية الدفعة.',
        ],
      ],
      [
        ['Non-sinking', 'غير الغطاس'],
        [
          'Evaluate aroma, usable piece size and consistency directly. Floating alone gives no verdict on any of these.',
          'قيّم الرائحة وحجم القطع المناسبة وتجانسها. الطفو وحده لا يحسم هذه الصفات.',
        ],
      ],
    ],
    decision: [
      'If you pay for a sinking fraction, specify whether the percentage is by count or by weight and agree on the sampling method in writing.',
      'إذا دفعت زيادة مقابل نسبة الغطاس فاتفق كتابةً على طريقة أخذ العينة وهل تُحسب النسبة بالوزن أم بالعدد.',
    ],
    related: [
      'quality/assessment-and-testing-limits',
      'quality/resin-measurement',
    ],
    family: 'Oud wood',
  },
  {
    slug: 'sourcing/wild-and-cultivated-oud',
    title: ['Wild or cultivated oud?', 'العود البري أم المزروع؟'],
    options: [
      [
        ['Wild', 'البري'],
        [
          'Ask for a traceable harvest record. Tree age, dark colour and price cannot establish wild origin.',
          'اطلب سجل حصاد يمكن تتبعه. عمر الشجرة واللون الداكن والسعر لا تثبت المنشأ البري.',
        ],
      ],
      [
        ['Cultivated', 'المزروع'],
        [
          'Request the growing site, harvest period and any resin induction disclosure. Ask how repeat orders are matched.',
          'اطلب موقع الزراعة وفترة الحصاد وتفاصيل تحفيز الراتنج إن وجد، واسأل عن مطابقة الطلبات اللاحقة.',
        ],
      ],
    ],
    decision: [
      'For repeat supply, compare two batches from each source. For a single collectible lot, prioritize the chain of records linking the sample to the parcel.',
      'للتوريد المستمر قارن دفعتين من كل مصدر. وللاقتناء ركّز على المستندات التي تربط العينة بالدفعة المعروضة.',
    ],
    related: ['quality/batch-records', 'quality/age-claims'],
  },
  {
    slug: 'quality/treatment-disclosures',
    title: [
      'Untreated or enhanced wood?',
      'العود الطبيعي غير المعالج أم المحسّن؟',
    ],
    options: [
      [
        ['Sold as untreated', 'المباع على أنه غير معالج'],
        [
          'Ask for a written statement covering added fragrance, oil, colour and fillers. Clarify what the seller includes under natural.',
          'اطلب بياناً مكتوباً عن العطر والزيت واللون والحشوات المضافة. استوضح معنى طبيعي لدى البائع.',
        ],
      ],
      [
        ['Enhanced', 'المحسّن'],
        [
          'Ask what was added, when and to which base wood. Compare with other scented products of similar composition.',
          'اسأل عما أضيف ومتى وما نوع الخشب الأساسي. قارن المنتج بمنتجات معطرة متقاربة التركيب.',
        ],
      ],
    ],
    decision: [
      'Keep undisclosed treatment in a separate unknown category. If untreated material is essential, put that condition on the order before paying.',
      'صنّف المعالجة غير المعلنة ضمن المعلومات المجهولة. إذا اشترطت خشباً غير معالج فاكتب ذلك في الطلب قبل الدفع.',
    ],
    related: ['quality/fraud-identification', 'quality/photo-evidence-limits'],
    family: 'Oud wood',
  },
  {
    slug: 'fragrance/oud-oil-vs-attar',
    title: ['Dehn al oud or attar?', 'دهن العود أم العطر الزيتي؟'],
    options: [
      [
        ['Dehn al oud', 'دهن العود'],
        [
          'For a single distillate, ask for the batch, feedstock and any blending or dilution after distillation.',
          'إذا أردت دهن تقطيرة واحدة فاسأل عن الدفعة والمادة وأي خلط أو تخفيف بعد التقطير.',
        ],
      ],
      [
        ['Attar', 'العطر الزيتي'],
        [
          'Ask which aromatic materials and carrier are present. An oud note can be part of a composed perfume.',
          'اسأل عن المواد العطرية والزيت الحامل. قد تكون نغمة العود جزءاً من تركيبة عطرية.',
        ],
      ],
    ],
    decision: [
      'For perfumery, compare the cost at your intended use level. For a personal fragrance, compare the opening and later scent on separate labelled blotters.',
      'للتركيب قارن التكلفة عند نسبة الاستخدام المطلوبة. وللعطر الشخصي قارن البداية وتطور الرائحة على ورقتين منفصلتين.',
    ],
    related: ['products/oud-oil', 'products/attars'],
  },
  {
    slug: 'quality/boya-and-fat-oud-grades',
    title: ['Dehn al oud or Boya oil?', 'دهن العود أم زيت البويا؟'],
    options: [
      [
        ['Dehn al oud', 'دهن العود'],
        [
          'Record the declared wood source, extraction method, batch and composition of the finished oil.',
          'سجّل مصدر الخشب المعلن وطريقة الاستخلاص والدفعة وتركيب الدهن النهائي.',
        ],
      ],
      [
        ['Boya or Fat Oud', 'البويا أو دهن الشحم'],
        [
          'Ask whether the name refers to pale wood, an extracted oil or a prepared blending base. Request the material description in writing.',
          'اسأل هل يشير الاسم إلى الخشب الفاتح أم زيت مستخلص أم قاعدة مجهزة للخلط. اطلب وصفاً مكتوباً للمادة.',
        ],
      ],
    ],
    decision: [
      'When testing a substitute in a blend, keep a control and change only one material. Compare performance at equal mass and record any carrier.',
      'عند تجربة بديل في خلطة احتفظ بعينة مرجعية وغيّر مادة واحدة فقط. قارن الأداء بوزن متساوٍ وسجّل المادة الحاملة.',
    ],
    related: ['glossary/boya', 'products/oud-oil'],
    family: 'Oud oil',
  },
  {
    slug: 'fragrance/bakhoor-versus-raw-wood',
    title: ['Bakhoor or oud chips?', 'البخور أم خشب العود؟'],
    options: [
      [
        ['Bakhoor', 'البخور'],
        [
          'Ask about the base, added perfume and preferred heating method. A prepared blend can give a consistent house fragrance.',
          'اسأل عن القاعدة والعطر المضاف وطريقة التسخين المناسبة. قد تمنح الخلطة رائحة ثابتة للبيت.',
        ],
      ],
      [
        ['Oud chips', 'خشب العود'],
        [
          'Request representative pieces and treatment details. Note how much the aroma varies from piece to piece.',
          'اطلب قطعاً تمثل الدفعة وتفاصيل المعالجة، وسجّل اختلاف الرائحة بين القطع.',
        ],
      ],
    ],
    decision: [
      'For a majlis, compare cost per gathering. Weigh the amount used in one session and multiply by the price per gram. Include the scent left in the room in your notes.',
      'للمجلس قارن تكلفة الجلسة. زِن الكمية المستخدمة واضربها في سعر الغرام وسجّل الرائحة المتبقية في المكان.',
    ],
    related: ['products/bakhoor', 'products/oud-wood'],
  },
  {
    slug: 'quality/seller-defined-super-grades',
    title: ['Double Super or Triple Super?', 'دبل سوبر أم تربل سوبر؟'],
    options: [
      [
        ['Double Super', 'دبل سوبر'],
        [
          'Request a representative sample and the seller’s lower and upper limits for size, sorting and inclusions.',
          'اطلب عينة ممثلة وحدود الحجم والفرز والشوائب المقبولة عند البائع.',
        ],
      ],
      [
        ['Triple Super', 'تربل سوبر'],
        [
          'Ask exactly what changes for the premium and request a second sample from the same offered parcel.',
          'اسأل ما الذي يبرر زيادة السعر بالتحديد واطلب عينة ثانية من الدفعة نفسها.',
        ],
      ],
    ],
    decision: [
      'Compare tiers within one seller first. Across sellers, match the written specifications and net cost per usable gram before comparing grade names.',
      'ابدأ بمقارنة الدرجات لدى البائع نفسه. وبين البائعين طابق المواصفات المكتوبة وتكلفة الغرام الصالح للاستخدام قبل مقارنة المسميات.',
    ],
    related: [
      'quality/grading-systems-reconciliation',
      'quality/gulf-market-grade-labels',
    ],
    family: 'Oud wood',
  },
  {
    slug: 'buying/choosing-oud-wood',
    title: ['Zawaya, Girmi or Salla?', 'زوايا أم جيرمي أم سلة؟'],
    options: [
      [
        ['Zawaya', 'زوايا'],
        [
          'Ask for a scale photograph of the full spread so you can judge the range of angular pieces included under this name.',
          'اطلب صورة لمجموعة القطع مع مقياس يوضح تفاوت القطع ذات الزوايا ضمن التسمية.',
        ],
      ],
      [
        ['Girmi', 'جيرمي'],
        [
          'Confirm the spelling and ask whether this seller distinguishes Girmi from Girmit. Request side and end views.',
          'تأكد من التسمية وهل يفرّق المورد بين جيرمي وجيرميت. اطلب صوراً للجانب والطرف.',
        ],
      ],
      [
        ['Salla', 'سلة'],
        [
          'For slender pieces, agree on minimum length and the allowed share of broken fragments after transport.',
          'للقطع الرفيعة اتفق على الحد الأدنى للطول والنسبة المقبولة للكسر بعد النقل.',
        ],
      ],
    ],
    decision: [
      'Compare equal net weights spread on the same scale grid. Record the fraction of fragments separately when presentation matters for gifting.',
      'قارن أوزاناً صافية متساوية على شبكة قياس واحدة. سجّل نسبة الكسر منفصلة إذا كان شكل القطع مهماً للإهداء.',
    ],
    related: ['glossary/zawaya', 'glossary/girmi', 'glossary/salla'],
    family: 'Oud wood',
  },
];
