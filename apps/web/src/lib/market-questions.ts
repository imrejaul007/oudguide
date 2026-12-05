export function marketOptions(ar: boolean) {
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const markets = [
    [
      'AE',
      t('United Arab Emirates', 'الإمارات'),
      t(
        'For a Dubai quote, separate the invoicing company, dispatch warehouse and harvest country. Ask whether repacking changed the lot number and request both labels.',
        'إذا كان العرض من دبي، اطلب اسم جهة الفاتورة وموقع مستودع الشحن وبلد الحصاد. إذا تغيّر رقم الدفعة بعد إعادة التعبئة فاطلب صورة الملصقين.',
      ),
    ],
    [
      'SA',
      t('Saudi Arabia', 'السعودية'),
      t(
        'For a price per tola, ask how many net grams the seller uses. Request a second quote in grams and confirm whether the sample and bulk order leave the same branch.',
        'إذا كان السعر بالتولة، اسأل عن وزنها الصافي بالغرام عند البائع. اطلب السعر بالغرام وتأكد من أن العينة والطلبية تخرجان من الفرع نفسه.',
      ),
    ],
    [
      'IN',
      t('India', 'الهند'),
      t(
        'For Hindi or Assam lots, ask for the harvest district and the processing town separately. If material from several districts was pooled, request the mix recorded for this batch.',
        'للعود الهندي أو الآسامي، اسأل عن منطقة الحصاد ومدينة المعالجة كلّاً على حدة. إذا جُمعت أخشاب من مناطق مختلفة فاطلب بيان مكونات الدفعة.',
      ),
    ],
    [
      'LK',
      t('Sri Lanka', 'سريلانكا'),
      t(
        'For a Silani offer, ask for the recorded species and harvest reference. When a plantation is named, ask which processor received that harvest and how it maps to the sample.',
        'للعود السيلاني، اطلب اسم النوع النباتي المسجّل ومرجع الحصاد. إذا ذُكرت مزرعة، اسأل من استلم أخشابها وكيف يرتبط سجل الحصاد بالعينة.',
      ),
    ],
    [
      'MY',
      t('Malaysia', 'ماليزيا'),
      t(
        'For gaharu, ask for the state of harvest and sorting site. If a distillery is named, check whether it processed its own wood or a purchased lot.',
        'إذا ورد اسم غاهارو، اسأل عن ولاية الحصاد وموقع الفرز. وإذا ذُكر معمل تقطير فاسأل هل الخشب من إنتاجه أم اشتراه من جهة أخرى.',
      ),
    ],
    [
      'BD',
      t('Bangladesh', 'بنغلاديش'),
      t(
        'For an agar offer, request the local spelling of the business and its district. Match the processor’s batch code to the exporter’s packing list, especially when the names differ.',
        'اطلب الاسم المحلي للمنشأة والمنطقة التي تعمل فيها. طابق رمز دفعة المعالج مع قائمة تعبئة المصدّر، خصوصاً إذا اختلف اسما الجهتين.',
      ),
    ],
    [
      'ID',
      t('Indonesia', 'إندونيسيا'),
      t(
        'Ask which island and district the origin label refers to. Request separate sample codes and prices for each island when a trader consolidates several lots at one port.',
        'اسأل عن الجزيرة والمنطقة المقصودتين باسم المنشأ. إذا جمع التاجر شحنات في ميناء واحد، اطلب رمز عينة وسعراً مستقلين لكل جزيرة.',
      ),
    ],
    [
      'TH',
      t('Thailand', 'تايلاند'),
      t(
        'Record the province of harvest separately from the shop address. For oil labelled Trat, ask whether the name refers to wood, distillation site or scent style.',
        'سجّل محافظة الحصاد بشكل منفصل عن عنوان المتجر. إذا وُصف الدهن بأنه من ترات، اسأل هل المقصود منشأ الخشب أم موقع التقطير أم الطابع العطري.',
      ),
    ],
    [
      'VN',
      t('Vietnam', 'فيتنام'),
      t(
        'Request the original Vietnamese product name alongside the translated grade. For contract production, identify who selected the wood and who retains a reference sample.',
        'اطلب اسم المنتج بالفيتنامية مع ترجمة الدرجة. عند التصنيع للغير، اسأل من اختار الخشب ومن يحتفظ بعينة مرجعية للمقارنة.',
      ),
    ],
  ];
  const products = [
    [
      'oud wood',
      t('Oud wood', 'خشب العود'),
      t(
        'Include a mixed handful from the lot, a size reference, net dry weight and any added scent or treatment.',
        'أرسل قطعاً متنوعة من الدفعة مع مقياس للحجم والوزن الصافي بعد التجفيف، واذكر أي تعطير أو معالجة.',
      ),
    ],
    [
      'oud oil',
      t('Oud oil', 'دهن العود'),
      t(
        'Give the distillation date, wood source, any blending or dilution and net oil weight without the vial.',
        'اذكر تاريخ التقطير ومصدر الخشب وأي خلط أو تخفيف ووزن الدهن من دون القارورة.',
      ),
    ],
    [
      'perfume oil',
      t('Perfume oil', 'دهن عطري'),
      t(
        'Specify the formula reference, carrier, intended use and whether natural oud is declared. Quote the same concentration for both sizes.',
        'اذكر مرجع التركيبة والزيت الحامل والاستخدام وهل تحتوي على عود طبيعي. سعّر الحجمين بالتركيز نفسه.',
      ),
    ],
    [
      'bakhoor/incense',
      t('Bakhoor or incense', 'بخور'),
      t(
        'Describe the base, added fragrance and piece weight. Include a sample from the packed batch and state net contents per box.',
        'وضّح مادة الأساس والعطر المضاف ووزن القطعة. أرفق عينة من الدفعة المعبأة واذكر الوزن الصافي لكل علبة.',
      ),
    ],
  ];
  return { markets, products };
}
export function marketQuestions(ar: boolean, code: string, family: string) {
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const { markets, products } = marketOptions(ar);
  const market = markets.find((m) => m[0] === code),
    product = products.find((m) => m[0] === family);
  if (!market || !product) return '';
  return [
    t('Seller market', 'سوق البائع') + ' — ' + market[1],
    market[2],
    product[2],
    t(
      'Please label the sample with the lot code. Confirm how much of that lot is available, how long it can be held and what happens if it sells out.',
      'يرجى وضع رقم الدفعة على العينة وتأكيد الكمية المتوفرة منها ومدة حجزها والبدائل إذا نفدت.',
    ),
    t(
      'Quote sample and bulk prices separately with currency, minimum order, freight, excluded charges, dispatch date and quote expiry. List the origin and shipment records available for this lot.',
      'يرجى فصل سعر العينة عن سعر الجملة وذكر العملة والحد الأدنى والشحن والرسوم المستثناة وتاريخ الإرسال وصلاحية العرض، وتحديد مستندات المنشأ والشحن المتاحة لهذه الدفعة.',
    ),
  ].join('\n');
}
