import { regionalChecks } from '../data/articles/regional-buying-checks.ts';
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
      'Does oud expire? Shelf life vs. scent on skin',
      'Check stored oud by product type. Learn how damp chips, a leaking oil vial and fading bakhoor differ from a scent that fades on skin.',
      'A scent that fades on skin does not tell you whether the bottle has expired. Shelf life depends on the product. Check wood for dampness or mould, oil for leakage or a marked change in smell, and scented bakhoor against its original aroma. Follow any expiry date on a formulated product.',
    ],
    ar: [
      'هل تنتهي صلاحية العود؟ الفرق بين مدة الحفظ والثبات على الجلد',
      'تعرّف على علامات تغيّر خشب العود ودهنه والبخور المعطّر، والفرق بين مدة التخزين وثبات الرائحة على الجلد.',
      'زوال الرائحة عن الجلد لا يعني انتهاء صلاحية الدهن في العبوة. تختلف مدة الحفظ حسب نوع المنتج. افحص الخشب بحثاً عن الرطوبة والعفن، وتحقق من تسرّب الدهن أو تغيّر رائحته بوضوح، وقارن البخور المعطّر برائحته الأصلية. التزم بتاريخ الصلاحية المدوّن على المنتجات المركّبة.',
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

// This records an edit to the opening answer, separate from source review.
export function answerUpdated(slug: string, locale = 'en') {
  if (['en','ar'].includes(locale) && ['using-oud/oud-shelf-life-and-longevity','using-oud/how-to-burn-oud-and-bakhoor'].includes(slug)) return '2026-12-27';
  if (locale === 'en' && slug === 'trade/agarwood-documentation') return '2026-12-27';
  if (/^origins\/[^/]+\/[^/]+$/.test(slug) && Object.hasOwn(regionalChecks, slug.split('/')[2])) return '2026-12-15';
  if (locale === 'en' && Object.hasOwn(countryIntentUpdates20261214, slug)) return '2026-12-14';
  // Existing locale-specific overrides (including Thailand) take precedence.
  if (destinationAnswers[slug] && (locale === 'en' || (searchCopy[slug]?.ar && slug !== 'buying/in/thailand'))) return '2026-12-06';
  return searchCopy[slug]?.[locale] ? '2026-12-05' : undefined;
}
