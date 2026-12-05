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
      'KW',
      t('Kuwait', 'الكويت'),
      t(
        'For a Kuwait dinar quote, request the exact net grams behind each local weight label. Ask whether the display box and sample credit are included in the quoted total.',
        'إذا كان السعر بالدينار الكويتي، اطلب الوزن الصافي بالغرام لكل مسمى محلي، واسأل هل يشمل السعر العلبة وهل تخصم قيمة العينة.',
      ),
    ],
    [
      'QA',
      t('Qatar', 'قطر'),
      t(
        'For a Doha collection price, ask for the delivered price separately. Record the pickup branch, pack seal and the lot reserved after sample approval.',
        'إذا كان السعر للاستلام في الدوحة، اطلب سعر التوصيل منفصلاً وسجّل الفرع وختم العبوة ورقم الدفعة المحجوزة بعد اعتماد العينة.',
      ),
    ],
    [
      'OM',
      t('Oman', 'عُمان'),
      t(
        'When oud and frankincense appear in one incense offer, ask for separate weights and a description of the base. Confirm the dispatch city and delivery charge to your area.',
        'إذا جمع عرض البخور بين العود واللبان، اطلب وزن كل منهما ووصف القاعدة، وتأكد من مدينة الإرسال وتكلفة التوصيل لمنطقتك.',
      ),
    ],
    [
      'BH',
      t('Bahrain', 'البحرين'),
      t(
        'Ask whether the Bahraini dinar price covers a sealed bottle or a refill. Record net contents, filling location and the reference used to match a later refill.',
        'اسأل هل السعر بالدينار البحريني لزجاجة مختومة أم لإعادة التعبئة. سجّل الكمية الصافية ومكان التعبئة والمرجع لمطابقة الدفعة لاحقاً.',
      ),
    ],
    [
      'KH',
      t('Cambodia', 'كمبوديا'),
      t(
        'For Cambodian or Kambodi labels, request the harvest province, processing site and lot record. Ask whether the term describes a scent style or a documented source.',
        'إذا ورد وصف كمبودي، اطلب محافظة الحصاد وموقع المعالجة وسجل الدفعة. اسأل هل الاسم وصف للرائحة أم لمنشأ موثق.',
      ),
    ],
    [
      'CN',
      t('China', 'الصين'),
      t(
        'Request the original Chinese product label and its translation. Separate the workshop that shaped beads or incense from the source of the wood and ask about binders or finishes.',
        'اطلب الملصق الصيني وترجمته وميّز ورشة تشكيل الخرز أو البخور عن مصدر الخشب. اسأل عن المواد الرابطة والطلاء.',
      ),
    ],
    [
      'JP',
      t('Japan', 'اليابان'),
      t(
        'For incense sold by box or stick count, ask for net weight, dimensions and any fragrant additives. Keep the original Japanese description alongside the translated wood grade.',
        'للبخور المباع بالعلبة أو بعدد الأعواد، اطلب الوزن الصافي والأبعاد والإضافات العطرية. احتفظ بالوصف الياباني مع ترجمة درجة الخشب.',
      ),
    ],
    [
      'US',
      t('United States', 'الولايات المتحدة'),
      t(
        'For an ounce quote, establish whether it means weight or fluid volume. Ask for the original metric label and an itemized delivery estimate to your state.',
        'إذا كان السعر بالأونصة، تحقق هل المقصود الوزن أم الحجم السائل. اطلب بيانات العبوة بالنظام المتري وتفصيل تكلفة التوصيل إلى ولايتك.',
      ),
    ],
    [
      'CA',
      t('Canada', 'كندا'),
      t(
        'Confirm Canadian or US dollars in writing. Ask for a quote to your province that separates domestic stock from a shipment dispatched overseas and identifies excluded charges.',
        'حدّد كتابياً هل العملة دولار كندي أم أمريكي. اطلب عرضاً لمقاطعتك يميز المخزون المحلي عن الشحن من الخارج ويوضح التكاليف المستثناة.',
      ),
    ],
    [
      'GB',
      t('United Kingdom', 'المملكة المتحدة'),
      t(
        'For a sterling quote, separate the sample vial, full bottle and postage. Ask where returns go and whether the quoted total includes any taxes charged by the seller.',
        'في عرض الجنيه الإسترليني، افصل تكلفة العينة والزجاجة الكاملة والبريد. اسأل عن وجهة الإرجاع وما إذا كان السعر يشمل الضرائب التي يفرضها البائع.',
      ),
    ],
    [
      'DE',
      t('Germany', 'ألمانيا'),
      t(
        'Ask whether the euro quote is net or gross. For a repacked oil, request the German product description and the link between the fill code and original drum lot.',
        'اسأل هل السعر باليورو شامل للضريبة. للدهن المعاد تعبئته، اطلب وصف المنتج بالألمانية وما يربط رمز التعبئة برقم دفعة العبوة الأصلية.',
      ),
    ],
    [
      'FR',
      t('France', 'فرنسا'),
      t(
        'If the description says accord oud or parfum, request the exact product category and concentration. Ask separately about any declared distilled oil and its batch reference.',
        'إذا وصف العرض المنتج بأنه توليفة عود أو عطر، اطلب الفئة الدقيقة والتركيز. اسأل بشكل منفصل عن وجود دهن مقطر ومرجع دفعته.',
      ),
    ],
    [
      'IT',
      t('Italy', 'إيطاليا'),
      t(
        'For a bottled fragrance offer, record the Italian label, bottling site and composition reference. Ask whether a sample uses the same concentration as the production run.',
        'لعرض عطر معبأ، سجّل الملصق الإيطالي وموقع التعبئة ومرجع التركيبة، وتأكد من تطابق تركيز العينة مع دفعة الإنتاج.',
      ),
    ],
    [
      'NL',
      t('Netherlands', 'هولندا'),
      t(
        'For stock dispatched from a Dutch warehouse, identify the original packer and any relabelling. Request the inbound lot code and a separate quote for onward freight.',
        'للبضاعة المرسلة من مستودع هولندي، حدّد جهة التعبئة الأصلية وأي تغيير للملصق. اطلب رقم الدفعة الواردة وسعر الشحن التالي منفصلاً.',
      ),
    ],
    [
      'AU',
      t('Australia', 'أستراليا'),
      t(
        'Confirm Australian dollars and the dispatch country. Ask for a description of the wood form and packaging, then check the exact material and route with the receiving authority before paying.',
        'أكد أن السعر بالدولار الأسترالي وحدّد بلد الإرسال. اطلب وصف شكل الخشب والتغليف، ثم تحقق من المادة ومسار الشحنة لدى جهة الاستلام المختصة قبل الدفع.',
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
