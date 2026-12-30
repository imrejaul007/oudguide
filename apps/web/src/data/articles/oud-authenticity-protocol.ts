import { simpleGuide } from './guide-kit.ts';
import type { Article } from './types.ts';

/**
 * The OudGuide oud authenticity protocol.
 *
 * The second unowned moat from the 2026-10-26 landscape audit. The
 * community threads put "is this real oud?" as the buyer's first
 * question, and it is answered today by scattered vendor folklore —
 * a burn test here, a float test there, a "trust the smell" there —
 * each standing on its own, none of them in sequence, none of them
 * saying what a step establishes and what it does not.
 *
 * This page is the ordered synthesis: the five checks a buyer can
 * run alone, in the order that keeps the physical evidence leading
 * the price question, and the two instruments that actually carry
 * evidence on their own. It is OudGuide's own contribution and it
 * carries no field visit, no laboratory result and no certification
 * claim; it states its own limit the way the corpus states limits.
 *
 * It is a `guide`, so it is judged on the 600-word floor and it must
 * clear source-breadth; it declares a `dataset` so the page also
 * emits a Dataset schema, the way the two original-data records do.
 */
export const oudAuthenticityProtocolArticles: Article[] = [
  simpleGuide({
    slug: 'quality/oud-authenticity-protocol',
    parent: 'quality',
    howTo: true,
    title: 'The OudGuide oud authenticity protocol',
    titleAr: 'كيف تتحقق من أصالة العود قبل الشراء؟',
    summary:
      'Compare resin patterns, density, scent and price, then trace the sample to the quoted batch. Learn what lab reports and trade documents can establish.',
    summaryAr:
      'افحص خشب العود وقارن كثافته ورائحته وسعره، ثم طابق رقم العينة مع الدفعة المعروضة. تعرّف إلى حدود الفحص المخبري ومستندات المنشأ.',
    directAnswer:
      'To check oud before buying, first ask whether you are buying wood, distilled oil or a blend. For wood, compare several pieces from the quoted batch. Colour, sinking, aroma and price can raise questions, but none proves authenticity. For oil, ask about extraction, added carriers and concentration. In either case, match the sample code to the quote and check which claims the supplier can document. A report on another batch cannot settle a question about yours.',
    directAnswerAr:
      'ابدأ بتحديد ما تشتريه. إذا كان خشب عود، فقارن عدة قطع من الدفعة المعروضة. لا يثبت اللون الداكن أو الغرق في الماء أو ثبات الرائحة أن الخشب أصلي. وإذا كان دهن عود، فاسأل عن طريقة الاستخلاص ونسبة الدهن وأي زيت حامل مضاف. في الحالتين، طابق رقم العينة مع رقم الدفعة في عرض السعر وتحقق من أن المستندات تخص البضاعة نفسها.',
    sections: [
      {
        heading: 'Identify the batch before comparing samples',
        headingAr: 'حدّد الدفعة قبل مقارنة العينات',
        body: [
          'Write down the material, seller reference, batch number, net weight and date before comparing offers. Ask the seller to explain what the grade means in that particular catalogue and what would change if you ordered more. A photograph of a display tray is a useful introduction, but it gives you little basis for judging the distribution of piece sizes in the bag you will receive. The five checks below concern wood. For oil, skip the wood tests and request the extraction and dilution details instead.',
        ],
        bodyAr: [
          'سجّل اسم المادة ورقم الدفعة والوزن الصافي وتاريخ عرض السعر. اسأل البائع كيف يفرز الخشب، وما إذا كانت كمية الجملة من الدفعة التي أخذت منها العينة. صورة صينية العرض لا تكفي لمعرفة أحجام القطع في الكيس الذي ستتسلمه. الخطوات الخمس التالية تخص الخشب. أما الدهن فاطلب بيانات الاستخلاص والتخفيف.',
        ],
      },
      {
        heading: 'Step one: the resin, visually',
        headingAr: '١. افحص توزيع الراتنج',
        body: [
          'Look at more than one face of several pieces in similar light. Note where dark streaks follow the grain and where the surface looks markedly different from an existing cut edge. Record differences between pieces instead of choosing the most striking one. Ask whether the wood has been polished, coloured, scented or otherwise treated. Appearance can help you choose a representative sample. A photograph cannot give you the resin percentage or distinguish every surface treatment from natural variation.',
        ],
        bodyAr: [
          'انظر إلى وجهي عدة قطع تحت إضاءة متقاربة. قارن العروق الداكنة بسطح القطعة وحافتها المقطوعة، وسجّل مدى اختلاف القطع. اسأل إن كان الخشب مصقولاً أو مصبوغاً أو معطّراً. قد تساعدك الصورة في اختيار عينة ممثّلة، لكنها لا تحدد نسبة الراتنج.',
        ],
      },
      {
        heading: 'Step two: the density, and what it does not prove',
        headingAr: '٢. ماذا يعني غرق قطعة العود؟',
        body: [
          'If a seller uses the word sinking, ask which pieces were tested, how many were tried and what fraction sank. A single selected piece may behave differently from the rest of the shipment. Sinking describes how that piece behaved under the conditions of the test. It does not identify a species, a harvest location or a treatment. Ask for the claim in writing if the premium depends on a stated proportion of sinking pieces.',
        ],
        bodyAr: [
          'إذا وصف البائع العود بأنه غاطس، فاسأله عن عدد القطع التي اختبرها ونسبة ما غرق منها. قد يختار قطعة أثقل من بقية محتويات الكيس. لا يكشف الغرق وحده نوع الشجرة أو منشأ الخشب أو طريقة معالجته. إذا كان السعر مرتبطاً بنسبة محددة، فاطلب تدوينها في العرض.',
        ],
      },
      {
        heading: 'Step three: interpret a scent demonstration',
        headingAr: '٣. تحقّق من العينة المستخدمة في عرض الرائحة',
        body: [
          'When a seller presents a burn demonstration, check that the displayed sample belongs to the same batch as the quotation. Note any added fragrance and the conditions of the demonstration. A video might show how one piece behaved, but it cannot convey the aroma to a remote buyer or establish what the rest of the pack contains. Ask for a labelled sample to compare with the shipment. You can decline a demonstration and still request records of treatment and batch identity.',
        ],
        bodyAr: [
          'إذا عرض البائع تجربة تبخير، فتحقق من أن القطعة تخص الدفعة المعروضة واسأل عن أي عطر مضاف. يبيّن الفيديو ما حدث لقطعة واحدة، لكنه لا ينقل الرائحة ولا يكشف ما في بقية العبوة. يمكنك طلب عينة تحمل رقم الدفعة وسجل المعالجة من دون إجراء تجربة حرق.',
        ],
      },
      {
        heading: 'Step four: scent persistence',
        headingAr: '٤. قارن بقاء الرائحة',
        body: [
          'Record what you noticed first, what remained later and how much time passed between observations. Compare notes made under similar conditions. A room that already carries another fragrance or a difference in sample quantity can change the impression. Persistence may matter for the way you intend to use the wood. It cannot tell you who harvested it, whether the fragrance was added or whether the description on the invoice is accurate.',
        ],
        bodyAr: [
          'دوّن الانطباع الأول وما بقي من الرائحة بعد مدة محددة. قارن عينات متقاربة في الكمية وفي ظروف متشابهة. قد تؤثر روائح الغرفة في المقارنة. بقاء الرائحة مهم عند اختيار العود، لكنه لا يكشف مصدر الخشب أو ما إذا أضيف إليه عطر.',
        ],
      },
      {
        heading: 'Step five: the price, read against the documented range',
        headingAr: '٥. قارن السعر على أساس الوزن الصافي',
        body: [
          'Compare offers from the same market and period. Convert to one currency and divide the delivered total by net weight, excluding packaging. Check the proportion of dust, chips and larger pieces. A low quote might reflect smaller pieces, a larger minimum order or delivery charges left out of the price. Ask for an itemised explanation. Neither a discount nor a premium proves a grade claim. If a comparison uses an older observation, keep its date and market visible.',
        ],
        bodyAr: [
          'قارن عروضاً من السوق نفسها وفي فترة متقاربة. وحّد العملة واقسم التكلفة مع التوصيل على الوزن الصافي من دون العبوة. راجع نسبة الفتات وأحجام القطع والحد الأدنى للطلب. قد يكون السعر المنخفض نتيجة اختلاف المقاس أو استثناء الشحن. اطلب تفصيلاً للتكلفة قبل الحكم على الدرجة.',
        ],
      },
      {
        heading: 'Match laboratory findings and documents to the shipment',
        headingAr: 'طابق تقرير المختبر ومستندات الشحنة مع الدفعة',
        body: [
          'Read the sample identifier, test method, date and scope on the laboratory report. Ask who selected the sample and how it was tied to the batch being sold. A test for a particular additive answers a different question from a species identification. Compare the seller reference, material description, quantity and dates across the relevant shipment records. Ask the supplier to explain any gap between a bulk consignment and a smaller resale lot. A report and a shipping record can each be genuine while referring to different material. Pause the order if a claim essential to your purchase remains unsupported.',
        ],
        bodyAr: [
          'راجع رقم العينة وتاريخ الفحص وطريقته ونطاقه. من اختار العينة وكيف ربطها بالدفعة؟ يختلف البحث عن مادة مضافة عن تحديد النوع النباتي. طابق وصف البضاعة وكميتها وتواريخها مع مستندات الشحنة. إذا قُسّمت شحنة كبيرة إلى دفعات أصغر، فاطلب سجلاً يربط دفعتك بالشحنة الأصلية. قد يكون التقريران صحيحين ويخص كل منهما مادة مختلفة.',
        ],
      },
    ],
    sourceIds: [
      'ITTO_AGARWOOD_REVIEW',
      'AGARWOOD_REVIEW_2014',
      'TRAFFIC_UAE_AGARWOOD_TRADE',
      'CITES_AGARWOOD_2004',
    ],
    dataset: {
      variableMeasured: [
        'check',
        'what it establishes',
        'what it does not establish',
        'order in which it is run',
        'result a capable counterfeiter can produce',
        'result a careful supplier produces',
      ],
    },
    workedExample: {
      situation:
        'This is a hypothetical example, not a real transaction. A buyer is offered a lot described as "wild, super grade" at a price near the bottom of the documented range for that grade. The supplier will run a burn and a sinking test on request.',
      situationAr:
        'مثال افتراضي. يعرض تاجر خشب عود يصفه بأنه بري ومن درجة سوبر بسعر قريب من أدنى سعر رصده المشتري لهذه الفئة. ويعرض تجربة الغرق والتبخير.',
      steps: [
        'Record the batch and compare the resin patterns, density claim, scent demonstration and persistence before considering price.',
        'Ask how the seller defines super grade and whether size, order volume or exclusions explain the lower price.',
        'Check the sample identifier against the quotation before relying on the demonstration.',
        'Check the two evidence instruments separately: what the laboratory test would say about the material, and what the paperwork says about the lot that actually moved.',
        'Put the order on hold if the documents refer to different batches. Ask for the missing link before deciding.',
      ],
      stepsAr: [
        'سجّل رقم الدفعة وقارن توزيع الراتنج وادعاء الغرق ووصف الرائحة وثباتها قبل النظر في السعر.',
        'اسأل عن تعريف درجة سوبر، وأثر حجم القطع والكمية المطلوبة وتكاليف الشحن في السعر.',
        'طابق رقم عينة العرض مع رقم الدفعة في عرض السعر.',
        'راجع نطاق الفحص المخبري ثم تحقّق من صلة مستندات الشحن بالدفعة المعروضة.',
        'إذا اختلفت أرقام الدفعات، فأجّل الشراء إلى أن يوضّح المورد الصلة بينها.',
      ],
      takeaway:
        'The example shows the method, not a verdict: the ordered signals, the price read against the range, and the two evidence instruments checked separately. It does not say what this lot is worth and it does not say the lot is real or not real.',
      takeawayAr:
        'يوضح المثال طريقة مقارنة الأدلة. لا يكفي السعر أو نجاح التجربة للحكم على أصالة الخشب أو قيمته.',
    },
    limitations:
      'This buying checklist is an editorial method, not a certification standard. It cannot authenticate an individual batch or establish its age, origin or value. The price comparison concerns observations in a specific market and period. A test result applies to the submitted sample and the stated method.',
    limitationsAr:
      'هذه خطوات للمقارنة أعدّها فريق التحرير. لا تمنح شهادة أصالة ولا تحدد عمر الخشب أو منشأه أو قيمته. تخص الأسعار سوقاً وفترة محددتين، وتقتصر نتيجة الفحص على العينة والطريقة المذكورتين في التقرير.',
    nextSteps: [
      'Check how the supplier defines each grade',
      'Check which shipment records support the origin claim',
      'See why a clean laboratory report still does not authenticate a lot',
    ],
    nextStepsAr: [
      'كيف يحدّد البائع درجة العود؟',
      'ما المعلومات التي تثبتها مستندات تجارة العود؟',
      'كيف تقرأ تقرير المختبر وتطابقه مع دفعتك؟',
    ],
    related: [
      { slug: 'quality/fraud-identification', label: 'How to detect misrepresented oud' },
      { slug: 'quality/oud-grading-explained', label: 'How oud grading claims work' },
      { slug: 'trade/agarwood-documentation', label: 'Conservation and trade documentation' },
      { slug: 'quality/lab-report-reading', label: 'How to read an oud lab or GC-MS report' },
    ],
  }),
];
