import { destinationAnswers } from '../data/articles/destination-answers.ts';
// Search excerpts and opening answers share the wording used in the visible guide.
export const searchCopy: Record<
  string,
  Record<string, [string, string, string]>
> = {
  'buying/in/saudi-arabia': { ar: [
    'شراء العود في السعودية ومقارنة سعر التولة',
    'قارن عروض خشب العود ودهنه بالريال للغرام، وتحقق من وزن التولة ورقم الدفعة قبل طلب الجملة.',
    'اسأل البائع كم غراماً يضع في التولة، ثم اقسم السعر بالريال على الوزن الصافي. قارن الخشب بالخشب والدهن بالدهن. إذا أعجبتك عينة في الرياض أو جدة، اطلب رقم الدفعة وصورة العبوة وتأكيد توفر الكمية من الدفعة نفسها.',
  ] },
  'buying/in/qatar': { ar: [
    'شراء العود في قطر وتكلفة العينة في الدوحة',
    'احسب تكلفة تجربة العود في الدوحة وقارنها بسعر الكمية المطلوبة بعد التوصيل.',
    'اطلب سعرين بالريال القطري، أحدهما للعينة مع توصيلها إلى الدوحة والآخر للكمية التي تنوي شراءها. اسأل إن كانت قيمة العينة تُخصم من الطلب، وكم يومًا يستطيع المورد حجز الدفعة لك. دوّن الوزن الصافي لتقارن عرض الاستلام المحلي بالشحن من الخارج.',
  ] },
  'buying/in/kuwait': { ar: [
    'شراء العود في الكويت والتحقق من الدفعة قبل طلب الجملة',
    'كيف تقارن أسعار العود بالدينار الكويتي وتراجع ادعاء المنشأ ووزن العبوة؟',
    'إذا عُرض عليك عود كمبودي في الكويت، اسأل عمّا يستند إليه وصف المنشأ واطلب صورة الدفعة ووزنها الصافي وسعرها بالدينار. عند تجزئة الدهن في عبوات صغيرة، احتفظ بعينة مرقّمة واطلب ربط العبوات برقم الدفعة الأصلية.',
  ] },
  'buying/in/bahrain': { ar: [
    'شراء العود في البحرين ومقارنة عروض المنامة',
    'تعرّف على الفرق بين البائع والمقطّر ومعبّئ الدهن، واحسب تكلفة الاستلام في المنامة.',
    'طابق اسم العينة مع بند الفاتورة، واسأل من قطّر الدهن ومن عبّأه وأين توجد الكمية المعروضة. تأكد مما يشمله السعر بالدينار البحريني، خصوصاً إذا كانت العينة متاحة في المنامة بينما تُشحن الكمية من بلد آخر.',
  ] },
  'buying/in/oman': { ar: [
    'شراء العود في عُمان والتمييز بين الخشب واللبان والبخور',
    'قارن العروض بالريال العُماني بحسب المادة ووزنها، وراجع بيانات العينة قبل الشحن إلى مسقط.',
    'حدّد هل تريد رقائق عود أم لباناً أم بخوراً معطّراً، واطلب عينة تحمل اسم المادة ووزنها. عند مقارنة عروض مسقط، احسب سعر الغرام بالريال العُماني لكل نوع على حدة. وإذا طلبت من الخارج، راجع وصف المادة والعبوة مع الجهة المستلمة قبل الشحن.',
  ] },
  'using-oud/oud-shelf-life-and-longevity': {
    en: [
      'Does oud expire? Shelf life of wood, oil and bakhoor',
      'Check stored oud by product type. Learn how damp chips, a leaking oil vial and fading bakhoor differ from a scent that fades on skin.',
      'Oud has no single expiry period. Check wood for dampness or mould, oil for leakage or a marked change in smell, and scented bakhoor against its original aroma. Follow any expiry date on a formulated product. How long a scent lasts on skin is a separate question.',
    ],
    ar: [
      'هل تنتهي صلاحية العود؟ حفظ الخشب والدهن والبخور',
      'تعرّف على علامات تغيّر خشب العود ودهنه والبخور المعطّر، والفرق بين مدة التخزين وثبات الرائحة على الجلد.',
      'لا توجد مدة صلاحية واحدة لكل أنواع العود. افحص الخشب بحثاً عن الرطوبة والعفن، وتحقق من تسرّب الدهن أو تغيّر رائحته بوضوح، وقارن البخور المعطّر برائحته الأصلية. التزم بتاريخ الصلاحية المدوّن على المنتجات المركّبة. أما ثبات العطر على الجلد فمسألة أخرى.',
    ],
  },
  'trade/agarwood-documentation': {
    en: [
      'Agarwood trade documents and CITES checks for oud buyers',
      'Match the species, product, quantity and route to the invoice and shipment paperwork. See what to ask before paying for chips or oud oil.',
      'Start with a written lot description, invoice and shipping route. Ask the authorities at both ends which documents apply to the species, product form and shipment. Match names, quantities and dates across the records. A trade document alone cannot establish fragrance quality or oil purity.',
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

// This records an edit to the opening answer, separate from source review.
export function answerUpdated(slug: string, locale = 'en') {
  // Existing locale-specific overrides (including Thailand) take precedence.
  if (destinationAnswers[slug] && !searchCopy[slug]?.en && (locale === 'en' || searchCopy[slug]?.ar)) return '2026-12-06';
  return Object.hasOwn(searchCopy, slug) ? '2026-12-05' : undefined;
}
