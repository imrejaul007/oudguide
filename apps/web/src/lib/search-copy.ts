import { fieldCheck } from './field-checks.ts';
import { regionalChecks } from '../data/articles/regional-buying-checks.ts';
import { destinationAnswers } from '../data/articles/destination-answers.ts';
// Search excerpts and opening answers share the wording used in the visible guide.
export const searchCopy: Record<
  string,
  Record<string, [string, string, string]>
> = {
  'buying/in/singapore': { ar: [
    'شراء العود من سنغافورة وكيف تتحقق من بلد الإرسال',
    'فرّق بين عنوان الفاتورة ومنشأ الخشب ومكان الشحن. اطلب تكلفة الرقائق أو الدهن بالدولار السنغافوري إلى وجهتك.',
    'قد يبيع متجر في سنغافورة خشباً يُشحن من بلد آخر. اطلب من المورد اسم بلد جمع الخشب، والمدينة التي سيُرسل منها الطرد، ووصف المادة في الفاتورة. إذا كان العرض لدهن العود، فاسأل أيضاً عن مكان التقطير والوزن الصافي من دون الزجاجة.',
  ] },
  'buying/in/turkiye': { ar: [
    'شراء دهن العود في تركيا وتمييزه من العطر الزيتي',
    'أسئلة لشراء العود في إسطنبول، من معنى كلمة عود على العبوة إلى مقارنة سعر الزيت بالليرة التركية.',
    'إذا وجدت كلمة Oud على عبوة في إسطنبول، فاسأل هل المحتوى دهن مقطّر أم عطر زيتي برائحة العود. اطلب اسم الزيت الحامل ونسبة الدهن إن كان مخفّفاً. قارن السعر بالليرة للملليلتر عند تساوي التركيز، ولا تعامل الملليلتر على أنه غرام.',
  ] },
  'buying/in/india': { ar: [
    'شراء دهن العود الهندي من آسام وكيف تتحقق من المنشأ',
    'قبل طلب عينة من هوجاي، تحقّق من مصدر الخشب ومكان التقطير ورقم الدفعة. قارن الدهن الخالص بالعطر الزيتي على أساس واضح.',
    'اسأل مورّد دهن العود الهندي عن مصدر الخشب ومكان التقطير كلّاً على حدة. وجود المقطرة في هوجاي بولاية آسام لا يكفي لإثبات أن الخشب جُمع هناك. اطلب سجلاً يربط الخشب بدفعة التقطير، وطابق رقمها مع العينة وعرض السعر بالروبية الهندية.',
  ] },
  'buying/in/pakistan': { ar: [
    'شراء دهن العود في باكستان ومقارنة سعر التولة بالروبية',
    'كيف تقارن عرضاً من كراتشي بآخر من لاهور؟ تحقّق من وزن التولة وتركيز العطر وتكلفة التوصيل.',
    'لمقارنة عرضين من كراتشي ولاهور، اطلب الوزن الصافي بالغرام لكل تولة وسعرها بالروبية الباكستانية. اسأل عن نسبة دهن العود في كل عبوة. قد يكون أحد العرضين لعطر زيتي مركّب والآخر لدهن غير مخفّف، فتختلف المقارنة حتى عند تساوي الوزن.',
  ] },
  'buying/in/sweden': { ar: [
    'شراء العود في السويد وحساب تكلفة التوصيل بالكرونة',
    'قارن عبوة محلية في ستوكهولم بعرض من الخارج، وتحقق مما يشمله السعر قبل دفع ثمن العينة.',
    'اطلب السعر النهائي بالكرونة السويدية إلى عنوانك. عند مقارنة عبوة في ستوكهولم بطلب من الخارج، أضف تكاليف التوصيل وأي رسوم مؤكدة لم يشملها العرض. اترك المبالغ المجهولة معلّقة حتى يوضحها البائع، ثم اقسم الإجمالي على الوزن الصافي.',
  ] },
  'buying/in/australia': { ar: [
    'طلب العود إلى أستراليا وما يجب سؤاله قبل الشحن',
    'دليل لمقارنة عرض رقائق العود بدهن معبّأ، وتحديد وصف المادة وتكاليف وصول العينة إلى سيدني أو ملبورن.',
    'قبل دفع ثمن طلب عود إلى أستراليا، اطلب وصفاً دقيقاً للمحتوى وصورة للتغليف. ميّز بين رقائق الخشب والدهن المصفّى والعطر المركّب. استخدم هذا الوصف عند التحقق من شروط دخول المنتج، واسأل المورد من يتحمل تكلفة الإرجاع إذا تعذّر التسليم.',
  ] },
  'buying/in/belgium': { ar: [
    'شراء العود في بلجيكا والتحقق من مصدر الشحنة',
    'قارن طلباً محلياً في بروكسل بعرض يمر عبر أنتويرب، واحسب التكلفة باليورو بعد تحديد منشأ الخشب ووزنه.',
    'وصول شحنة إلى أنتويرب يحدّد محطة في مسارها، ولا يكشف أين نمت الشجرة. اسأل البائع عن بلد منشأ الخشب ومكان التعبئة وعنوان الإرسال. إذا كانت العبوة جزءاً من شحنة أكبر، فاطلب مرجعاً يربط رقمها بسجل الشحنة الأصلية.',
  ] },
  'sourcing/wholesale-vs-retail-buying-guide': { ar: [
    'شراء العود بالجملة أم بالتجزئة؟ كيف تحسب التوفير',
    'قارن سعر الغرام بعد الشحن وتكلفة العينة والحد الأدنى للطلب. اعرف متى تكون العبوة الصغيرة أوفر لك.',
    'يكون شراء العود بالجملة أوفر عندما تنخفض تكلفة الكمية التي ستستخدمها فعلاً. مثلاً، إذا كنت تحتاج إلى ٢٠ غراماً فقط، فشراء ١٠٠ غرام مقابل ٦٠٠ درهم يكلّفك أكثر من عبوتين وزن كل منهما ١٠ غرامات بسعر ٨٠ درهماً للعبوة، رغم انخفاض سعر الغرام بالجملة.',
  ] },
  'comparisons/laos-and-vietnam-oud': { ar: [
    'الفرق بين العود اللاوسي والفيتنامي عند الشراء',
    'كيف تقارن عيّنتين من لاوس وفيتنام من دون الاعتماد على الاسم؟ راجع مصدر الخشب والمقاس والمعالجة وسعر الغرام.',
    'لا يكفي اسم البلد لترجيح العود اللاوسي على الفيتنامي أو العكس. قارن عيّنتين متقاربتين في الوزن وحجم القطع، واسأل عن المعالجة ومصدر كل دفعة. افصل بلد جمع الخشب عن بلد التصدير، ثم قارن سعر الغرام بعد التوصيل.',
  ] },
  'buying/in/saudi-arabia': { ar: [
    'كم سعر تولة العود في السعودية؟ طريقة حساب سعر الغرام',
    'قارن سعر دهن العود بالريال مع مثال لتولتين مختلفتين في الوزن، وتحقق من الدفعة قبل طلب عينة في الرياض أو جدة.',
    'لمقارنة سعر تولة دهن العود في السعودية، اقسم السعر بالريال على الوزن الصافي الذي يحدده البائع. مثال حسابي لنفس الدهن، عبوة ١٢ غراماً بسعر ٣٦٠ ريالاً تكلّف ٣٠ ريالاً للغرام، وعبوة ١٠ غرامات بسعر ٣٢٠ ريالاً تكلّف ٣٢ ريالاً للغرام. العبوة الثانية أرخص إجمالاً والأولى أوفر للغرام. أضف التوصيل قبل المقارنة النهائية.',
  ] },
  'buying/in/qatar': { ar: [
    'شراء العود في قطر وتكلفة العينة في الدوحة',
    'احسب تكلفة تجربة العود في الدوحة وقارنها بسعر الكمية المطلوبة بعد التوصيل.',
    'اطلب سعرين بالريال القطري، أحدهما للعينة مع توصيلها إلى الدوحة والآخر للكمية التي تنوي شراءها. اسأل إن كانت قيمة العينة تُخصم من الطلب، وكم يومًا يستطيع المورد حجز الدفعة لك. دوّن الوزن الصافي لتقارن عرض الاستلام المحلي بالشحن من الخارج.',
  ] },
  'buying/in/kuwait': { ar: [
    'شراء العود الكمبودي في الكويت وفحص العينة قبل الدفع',
    'ما الذي تطلبه من بائع العود في الكويت؟ قارن سعر الرقائق بالدينار على أساس الوزن الصافي وحجم القطع وما يثبت منشأ الدفعة.',
    'عند شراء عود كمبودي في الكويت، اطلب صورة لقطع من الكيس المعروض بجوار مسطرة، واسأل عن وزن الفتات ضمن الوزن الصافي. قارن سعر الغرام بالدينار بين قطع متقاربة الحجم، واطلب مستنداً يربط وصف المنشأ برقم الدفعة.',
  ] },
  'buying/in/bahrain': { ar: [
    'شراء العود في البحرين ومقارنة عروض المنامة',
    'تعرّف على الفرق بين البائع والمقطّر ومعبّئ الدهن، واحسب تكلفة الاستلام في المنامة.',
    'طابق اسم العينة مع بند الفاتورة، واسأل من قطّر الدهن ومن عبّأه وأين توجد الكمية المعروضة. تأكد مما يشمله السعر بالدينار البحريني، خصوصاً إذا كانت العينة متاحة في المنامة بينما تُشحن الكمية من بلد آخر.',
  ] },
  'buying/in/oman': { ar: [
    'شراء العود في عُمان والفرق بين العود واللبان والبخور',
    'ميّز رقائق العود من اللبان والبخور المعطّر قبل مقارنة عروض مسقط وصلالة بالريال العُماني.',
    'اللبان راتنج، ورقائق العود قطع خشب، وقد يحتوي البخور المعطّر على خليط من مواد عطرية. اسأل عمّا في العبوة قبل مقارنة الأسعار. إذا اشتريت من صلالة وطلبت التوصيل إلى مسقط، فاطلب سعر المادة والشحن كلّاً على حدة ثم قارن تكلفة الغرام من الصنف نفسه.',
  ] },
  'using-oud/oud-shelf-life-and-longevity': {
    en: [
      'Does oud expire? Shelf life vs. scent on skin',
      'Check stored oud by product type. Learn how damp chips, a leaking oil vial and fading bakhoor differ from a scent that fades on skin.',
      'A scent that fades on skin does not tell you whether the bottle has expired. Shelf life depends on the product. Check wood for dampness or mould, oil for leakage or a marked change in smell, and scented bakhoor against its original aroma. Follow any expiry date on a formulated product.',
    ],
    ar: [
    'هل يفسد دهن العود؟ علامات تغيّر الدهن وطريقة حفظه',
    'كيف تفرّق بين ضعف ثبات العود على الجلد وتغيّر الدهن داخل الزجاجة؟ افحص الغطاء والرائحة وراجع تاريخ العبوة وظروف التخزين.',
    'قد يتغيّر دهن العود مع التخزين، لكن اختفاء الرائحة عن الجلد بعد ساعات لا يعني أن الدهن فسد. افحص الغطاء بحثاً عن تسرّب وقارن رائحة الدهن بما تتذكره عند فتحه. احفظ العبوة محكمة الإغلاق بعيداً عن الضوء والحرارة. إذا كان المنتج مخلوطاً، فراجع مدة الاستخدام التي يحدّدها المصنّع.',
    ],
  },
  'trade/agarwood-documentation': {
    en: [
      'Buying oud abroad? Check the invoice, route and CITES papers',
      'Match the species, product, quantity and route to the invoice and shipment paperwork. See what to ask before paying for chips or oud oil.',
      'Compare the invoice with the lot record line by line. If one lists a weight and the other a volume, ask the seller to reconcile them before you pay. Record the origin, transit points and destination. Ask the authorities at both ends which documents apply to the species, product form and shipment. Match names, quantities and dates across the records. A trade document alone cannot establish fragrance quality or oil purity.',
    ],
    ar: [
      'وثائق تجارة العود والتحقق من مستندات سايتس',
      'طابق نوع الشجرة وشكل المنتج والكمية ومسار الشحنة مع الفاتورة والمستندات قبل شراء الخشب أو الدهن.',
      'ابدأ بوصف مكتوب للدفعة والفاتورة ومسار الشحن. اسأل الجهات المختصة في بلد الإرسال وبلد الاستلام عن الوثائق المطلوبة للنوع النباتي وشكل المنتج والشحنة. طابق الأسماء والكميات والتواريخ. وثيقة التجارة وحدها لا تثبت جودة الرائحة أو نقاء الدهن.',
    ],
  },
  'buying/in/thailand': {
    en: [
      'Buying oud oil in Thailand | Suppliers, samples and CITES',
      'Ask a Thai seller about the wood source, distillation site, sample batch and export paperwork. Check what a Trat label means before ordering.',
      'For oud oil from Thailand, ask who distilled it, where the wood was harvested and whether the sample comes from the offered batch. If a seller advertises “CITES certified” oil, ask which document they mean and which shipment it covers. Confirm requirements with the relevant authorities before paying.',
    ],
    ar: [
      'شراء دهن العود في تايلاند والعينات ووثائق سايتس',
      'اسأل البائع عن مصدر الخشب ومكان التقطير ودفعة العينة وأوراق التصدير، وتحقق من معنى تسمية ترات.',
      'عند شراء دهن العود من تايلاند، اسأل من قطّره وأين حُصد الخشب وهل العينة من الدفعة المعروضة. إذا وصف البائع الدهن بأنه معتمد من سايتس، فاطلب اسم الوثيقة والشحنة التي تخصها. تحقق من المتطلبات لدى الجهات المختصة قبل الدفع.',
    ],
  },
  'glossary/kinam': {
    en: [
      'What does Kinam mean? Kinam and Kynam in the oud trade',
      'Compare Kinam and Kynam spellings and learn what evidence to request before paying a premium for a named lot.',
      'Kinam is a trade name used for prized agarwood. You may also see Kynam. Sellers can use the two spellings differently. Ask what distinguishes this lot, how its origin was recorded and whether you can compare a sample with ordinary wood from the same seller.',
    ],
    ar: [
      'ما معنى عود الكينام؟ اختلاف التسمية وكيفية تقييم العينة',
      'تعرّف على تسميات الكينام وما ينبغي التحقق منه قبل دفع سعر أعلى للعود.',
      'الكينام اسم متداول لأصناف ثمينة من العود، وتختلف كتابة الاسم واستعماله بين التجار. اسأل عن سبب تميّز الدفعة وكيف وُثّق منشؤها، واطلب مقارنة عيّنة منها بخشب آخر من البائع نفسه.',
    ],
  },
  'glossary/gaharu': {
    en: [
      'What is gaharu? The Malay and Indonesian word for oud',
      'Understand gaharu on a wood or oil listing and check the product form, harvest origin and grade separately.',
      'Gaharu means agarwood in Malay and Indonesian. A listing may refer to resinous wood, chips or oil. Ask which form the price covers and where the wood was harvested. The language of the listing alone cannot establish its origin or grade.',
    ],
    ar: [
      'ما معنى غاهارو في تجارة العود؟',
      'تعرّف على معنى غاهارو في ماليزيا وإندونيسيا وكيف تقرأ عروض الخشب والدهن.',
      'غاهارو كلمة تعني العود في الملايوية والإندونيسية. قد يكون المعروض خشباً أو كسراً أو دهناً. اسأل عن شكل المنتج المشمول بالسعر ومكان جمع الخشب، إذ لا تكفي لغة الإعلان لتحديد المنشأ أو الدرجة.',
    ],
  },
  'glossary/muri': {
    en: [
      'Muri and Mori oud explained for wood buyers',
      'What Muri, Mori and Hindi Muri tell you about an oud offer, with questions for comparing chip size, origin and price.',
      'Muri is a wood trade term that also appears alongside Mori and Hindi Muri. Ask the seller to show the cut against a scale, explain the sorting rule and state the harvest origin separately. Compare prices at the same net weight.',
    ],
    ar: [
      'ما هو العود الموري؟ الفرق بين التسمية والفرز والمنشأ',
      'كيف تقارن عروض الموري والهندي الموري من حيث حجم الكسر والمنشأ والسعر؟',
      'الموري اسم تجاري لخشب العود، وقد يرد باسم الهندي الموري. اطلب صورة للكسر بجوار مسطرة، واسأل عن طريقة الفرز ومكان جمع الخشب، ثم قارن الأسعار على أساس الوزن الصافي نفسه.',
    ],
  },
  'glossary/malino': {
    en: [
      'What is Malino oud? How to check an origin claim',
      'Read a Malino oud label, separate a trade name from a harvest location and compare the sample with the offered lot.',
      'Malino is a name used in the agarwood trade. If a seller uses it as a place name, ask for the harvest area and a record connecting that area to the offered lot. If it describes a sort, ask which pieces qualify and compare a sample.',
    ],
    ar: [
      'ما هو عود مالينو؟ كيف تتحقق من المنشأ؟',
      'كيف تميّز بين الاسم التجاري ومكان جمع خشب مالينو وتربط العينة بالدفعة المعروضة؟',
      'مالينو اسم متداول في تجارة العود. إذا قصد به التاجر منطقة جغرافية فاسأله عن مكان جمع الخشب وسجل يربط الدفعة بتلك المنطقة. وإذا قصد به فرزاً معيناً فاسأله عن معايير اختيار القطع وقارن عينة منها.',
    ],
  },
  'glossary/tola': {
    en: [
      'Tola to grams and ounces for oud oil',
      'One tola is about 11.664 grams or 0.4114 ordinary ounces. Convert half, one or two tolas and check the net oil weight behind a seller’s quote.',
      'One tola is approximately 11.6638 grams, or 0.4114 ordinary weight ounces. One ordinary ounce is about 2.4306 tolas. A bottle marked one tola may use a seller’s own fill convention. Ask for the net weight without the bottle. Millilitres measure volume and require the oil density for conversion.',
    ],
    ar: [
      'تحويل تولة العود إلى غرام وأونصة',
      'احسب وزن نصف تولة وتولة وتولتين بالغرام والأونصة، وتحقق من الوزن الصافي للدهن قبل مقارنة الأسعار.',
      'تعادل التولة نحو ١١٫٦٦٣٨ غراماً أو ٠٫٤١١٤ أونصة وزنية عادية. وتعادل الأونصة العادية نحو ٢٫٤٣٠٦ تولة. اسأل البائع عن وزن الدهن من دون العبوة لأن مقدار التعبئة قد يختلف. الملليلتر وحدة حجم ويحتاج تحويله إلى وزن لمعرفة كثافة الدهن.',
    ],
  },
};


// Country intent editorial copy: preserves existing Arabic review state and source-review dates.
const countryIntentUpdates20261214: Record<string, [string, string, string]> = {
  "buying/in/united-states": [
    "Buying pure oud oil and agarwood chips in the USA",
    "Compare natural oud oil samples, incense wood and wholesale offers in USD, including delivery and import questions.",
    "Start by deciding whether you want distilled agarwood oil, a wearable oud perfume oil or wood chips for incense. Request a small lot-coded sample and compare US-held stock with a quote from an overseas supplier in USD delivered to your ZIP code. For raw wood, confirm species, origin, entry requirements and who handles import before dispatch."
  ],
  "buying/in/united-kingdom": [
    "Where to buy pure oud oil and agarwood in the UK",
    "Compare UK oud samples, bakhoor and wholesale agarwood offers in pounds, with dispatch and import checks.",
    "For an oud oil sample or agarwood chips in the UK, ask whether stock is already in Britain or dispatched overseas. Compare the delivered price in GBP for the same net quantity, check whether an oil is undiluted or a finished attar, and ask where returns go. For a business order, distinguish Great Britain and Northern Ireland when checking applicable requirements."
  ],
  "buying/in/canada": [
    "Buying natural oud oil and agarwood in Canada",
    "Compare Canadian oud oil samples and incense wood by lot, CAD price, postal code and dispatch origin.",
    "Ask for a CAD quote delivered to your Canadian postal code, with freight and any excluded charges listed. An alcohol-free oud perfume is not necessarily pure distilled agarwood oil. Request the sample's lot code and check separately how raw chips would be described and cleared on the proposed route."
  ],
  "buying/in/australia": [
    "Buying oud oil and agarwood chips in Australia",
    "Check Australian oud samples, prices in AUD and the proposed import pathway for wood before ordering.",
    "For agarwood chips shipped to Australia, identify the botanical species, treatment, packaging and exact form before checking the applicable biosecurity and wildlife-trade requirements. Do not assume that a finished fragrance follows the same pathway as loose wood. Ask for an AUD delivered quote and a traceable sample before accepting a wholesale offer."
  ],
  "buying/in/germany": [
    "Buying oud oil and Adlerholz incense in Germany",
    "Compare Oudöl, Adlerholz and incense samples, wholesale quantities and delivered euro prices.",
    "When a German listing says Oudöl or Adlerholzöl, check whether it describes a distillate, a blended perfume oil or a fragrance for burning. Adlerholz and Räucherwerk can refer to different physical products. Ask for the net amount, origin, lot reference and gross or net EUR price; compare only equivalent products and confirm shipping charges."
  ],
  "buying/in/france": [
    "Buying pure oud oil and bois d’agar in France",
    "Compare huile de oud pure, agarwood samples and perfume accords in euros before a wholesale order.",
    "A listing for huile de oud pure is a different purchase from an accord oud, parfum or scented incense. Ask whether the material is a distillate, what origin and lot the seller declares, and what a small sample costs delivered in France. A Grasse reference or French dispatch address alone does not establish where the agarwood grew or was distilled."
  ],
  "buying/in/india": [
    "Buying Assam agarwood, oud oil and attar in India",
    "Compare agarwood chips, Hindi oud and attar samples in INR, with harvest and distillation evidence.",
    "For an Assam agarwood or agar oil order, request separate INR quotations for chips, distilled oil and compounded attar. Identify harvest district, processor and lot, rather than treating an Assam or Hojai address as proof of origin. Compare net grams or declared volume and retain a labeled sample before a bulk purchase."
  ],
  "buying/in/malaysia": [
    "Buying minyak gaharu and agarwood chips in Malaysia",
    "Understand Malaysian gaharu oil and kayu gaharu offers, sample grades, MYR prices and supplier evidence.",
    "When asking for minyak gaharu asli or kayu gaharu, identify whether the product is distilled oil, resinous wood or a blended fragrance. Request the harvest state, sorting or distillation location, lot code and net amount. Compare sample and repeat-order prices in MYR; verify export requirements separately if the shipment will leave Malaysia."
  ],
  "buying/in/indonesia": [
    "Buying minyak gaharu and agarwood from Indonesia",
    "Compare Indonesian oud oil, kayu gaharu, island origins and sample-to-bulk traceability.",
    "When enquiring about minyak gaharu asli or kayu gaharu, ask which island and district the seller's origin claim refers to, and where sorting or distillation occurred. If the seller combines lots from Kalimantan and other islands, request a separately coded sample and IDR quote for each. Verify the proposed export route before payment."
  ],
  "buying/in/japan": [
    "Buying jinkō, kyara and agarwood incense in Japan",
    "Understand jinkō, kyara and kōboku, compare sample weights and distinguish incense wood from oud perfume.",
    "If looking for Japanese incense wood (kōboku), distinguish jinkō from a seller's kyara classification and from finished incense sticks. Ask how the particular piece was classified, its weight, origin evidence and price in yen. For imported wood, confirm the proposed entry requirements; for perfume, check the separate product and labeling requirements."
  ],
  "buying/in/saudi-arabia": [
    "Buying natural dehn al oud wholesale in Saudi Arabia",
    "Compare Hindi oud, pure oil, oud wood and wholesale prices per tola in SAR for Riyadh or Jeddah delivery.",
    "For دهن عود طبيعي or دهن عود جملة, specify whether you want undiluted oil, scented attar or burning wood. Ask how many net grams the seller calls a tola and request separate SAR quotations for a sample and the bulk tier. Compare the same grade and lot, including delivery and any excluded charges, before selecting a supplier."
  ]
};
for (const [slug, copy] of Object.entries(countryIntentUpdates20261214)) {
  searchCopy[slug] = { ...searchCopy[slug], en: copy };
}

const arabicAnswerUpdates = new Set([
  'buying/in/saudi-arabia',
  'buying/in/kuwait',
  'buying/in/oman',
  'buying/in/singapore',
  'buying/in/turkiye',
  'buying/in/india',
  'buying/in/pakistan',
  'buying/in/sweden',
  'buying/in/australia',
  'buying/in/belgium',
  'using-oud/oud-shelf-life-and-longevity',
  'sourcing/wholesale-vs-retail-buying-guide',
  'comparisons/laos-and-vietnam-oud',
  'glossary/moattaq',
  'fragrance/sandalwood-versus-agarwood',
]);

// This records an edit to the opening answer, separate from source review.
export function answerUpdated(slug: string, locale = 'en') {
  if ((locale === 'ar' && arabicAnswerUpdates.has(slug)) || slug === 'fragrance/sandalwood-versus-agarwood') return '2026-12-31';
  if (['en','ar'].includes(locale) && fieldCheck(slug)) return '2026-12-30';
  if (/^origins\/[^/]+\/[^/]+$/.test(slug) && Object.hasOwn(regionalChecks, slug.split('/')[2])) return '2026-12-15';
  if (locale === 'en' && Object.hasOwn(countryIntentUpdates20261214, slug)) return '2026-12-14';
  // Existing locale-specific overrides (including Thailand) take precedence.
  if (destinationAnswers[slug] && (locale === 'en' || (searchCopy[slug]?.ar && slug !== 'buying/in/thailand'))) return '2026-12-06';
  return searchCopy[slug]?.[locale] ? '2026-12-05' : undefined;
}
