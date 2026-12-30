import { simpleGuide } from './guide-kit.ts';
import type { Article } from './types.ts';

/**
 * Editorial guides: the production block.
 *
 * A production page is where the material meets the process, and the
 * register documents the record of the two forms and the extraction,
 * not a process test or a yield figure. Each page states the documented
 * record it rests on and keeps every claim it does not carry marked as a
 * limitation.
 */

export const editorialGuideProduction: Article[] = [
  /* ---------------------------------------------------------------
     production/oil-and-hydrosol
     --------------------------------------------------------------- */
  simpleGuide({
    slug: 'production/oil-and-hydrosol',
    parent: 'production',
    title: 'Oil and hydrosol are different products',
    titleAr: 'ما الفرق بين دهن العود وماء التقطير؟',
    summary:
      'What separates the distilled oil from a hydrosol: the two different products, and the boundary where the record does not carry the hydrosol’s own record.',
    summaryAr:
      'كيف تميّز بين الزيت العطري والماء الناتج عن التقطير، وما البيانات التي تطلبها لكل عبوة؟',
    directAnswer:
      'The two are different products, and the difference is the record’s, not the process’s. The record the register carries is the record of the extraction process: what the oil is that comes from the resinous wood, and the forms the process carries, which is the record of the oil’s own side. The hydrosol side is the side the record does not carry: no source in the register records a hydrosol as a form the process carries, and the hydrosol’s own record is the hydrosol’s, not the record’s. The distinction is therefore a documented difference of the two forms, and the page states the oil’s side on the record, states the hydrosol’s side as the side the record does not carry, and keeps the boundary between the two visible, because the boundary is where the record ends and the hydrosol’s own record begins.',
    directAnswerAr:
      'دهن العود هو الجزء الزيتي الذي يُفصل بعد التقطير، أما الهيدروسول فهو الماء العطري الناتج عن العملية. قد تفوح من الماء رائحة العود، لكن لا يمكنك استنتاج نسبة الدهن فيه من الرائحة أو معاملته كزيت مخفف بنسبة معلومة.',
    sections: [
      {
        heading: 'What the record carries on the oil',
        headingAr: 'ما الذي تشتريه في قارورة الدهن؟',
        body: [
          'The record carries the oil’s side, and the side is the record’s own. The production record states what the extraction process is and what the oil is that comes from the resinous wood, which is the record of the oil’s own: the substance, the process and the form the oil moves in. The market study adds the movement of the oil through the market, which is the record of the oil’s trade side, and the two records together are the record of the oil’s own side: the substance and the process on the production record, and the movement on the market record. The point for the buyer is that the oil’s side is on the record, and the oil is the form the record names and the market carries, which is the whole of what the record supports on the oil’s side.',
        ],
        bodyAr: [
          'ابدأ باسم المادة التي خضعت للتقطير ورقم الدفعة. اسأل كيف فُصل الزيت وهل أضيف إليه حامل بعد الفصل. إذا ذكر البائع أن القارورة تحتوي على دهن خالص، فاطلب مواصفة مرتبطة برقمها توضح المقصود بالخلوص.',
        ],
      },
      {
        heading: 'What the record does not carry on the hydrosol',
        headingAr: 'ماذا يثبت وصف «ماء العود»؟',
        body: [
          'The record does not carry the hydrosol’s side, and the page states that plainly. No source in the register records a hydrosol as a form the process carries, and the hydrosol’s own record is the hydrosol’s, not the record’s. The absence is the recorded difference: the record names the oil as the form it carries, and it does not name the hydrosol as a form it carries, and the two are different products, and the difference is the record’s own on the record’s side. The buyer’s position is to read the oil on the record and to keep the hydrosol as the form the record does not carry, because the hydrosol’s own record is not the record’s, and the form is the hydrosol’s, not the record’s.',
        ],
        bodyAr: [
          'قد تُستعمل هذه التسمية لمنتجات مختلفة. اسأل هل جُمع الماء أثناء التقطير أم صُنّع بإضافة عطر إلى الماء لاحقاً. اطلب بيان المكوّنات وتاريخ التعبئة وتعليمات الحفظ الخاصة بالمنتج. تقرير الدهن وحده لا يصف محتوى عبوة الماء.',
        ],
      },
      {
        heading: 'Why the two are not one product',
        headingAr: 'كيف تقارن العرضين؟',
        body: [
          'The two are different products, and the difference is the record’s, not the process’s. The record names the oil as the form it carries, and it does not name the hydrosol as a form it carries, and the two are different on the record’s own side: one is the form the record names, and one is the form the record does not. A buyer who reads the two as one product is reading the two as the record does not carry, and the buyer’s move is to read the two as the record does: the oil on the record, and the hydrosol as the form the record does not carry. The two are different products, and the difference is the record’s, which is the whole of what the record supports on the two against one another.',
        ],
        bodyAr: [
          'سجّل الزيت والماء في بندين مستقلين، حتى لو خرجا من جهاز واحد. لا تقسّم ثمن العبوتين معاً على مجموع حجميهما لحساب سعر ملليلتر الدهن.',
        ],
        list: [
          'Read the oil on the record: the substance, the process and the form the oil moves in.',
          'Keep the hydrosol as the form the record does not carry, because the record does not name it.',
          'The two are different products, and the difference is the record’s, not the process’s.',
        ],
        listAr: [
          'دوّن حجم الدهن الصافي وأي تخفيف مذكور.',
          'اطلب لماء التقطير مواصفة مستقلة ورقم عبوة يمكن تتبّعه.',
          'قارن أسعار كل منتج بعروض من الفئة نفسها.',
        ],
      },
    ],
    sourceIds: ['TRAFFIC_UAE_AGARWOOD_TRADE', 'AGARWOOD_CITES_2022'],
    workedExample: {
      situation:
        'A hypothetical buyer is offered a “hydrosol” alongside the distilled oil and wants to know what the record says about the two.',
      situationAr:
        'عرض مورّد قارورة دهن سعتها 3 مل مع 100 مل من ماء العود بسعر إجمالي واحد.',
      steps: [
        'Check the oil: the record names the oil as the form it carries, so the oil’s side is on the record.',
        'Check the hydrosol: no source in the register records a hydrosol as a form it carries, so the hydrosol’s side is not on the record.',
        'Check the difference: the two are different products on the record’s own side, and the difference is the record’s.',
        'Report: the oil is on the record, the hydrosol is not, and the two are different products, not one product with two names.',
      ],
      stepsAr: [
        'اطلب سعراً منفصلاً لكل عبوة.',
        'تحقق من رقم دفعة الدهن وتاريخ التقطير.',
        'اسأل عن طريقة إنتاج الماء وأي إضافات بعد جمعه.',
        'إذا تعذّر فصل السعرين، سجّل العرض كحزمة فقط.',
      ],
      takeaway:
        'The example shows the two read on the record: the oil’s side is on the record, the hydrosol’s side is not, and the two are different products, not one product with two names. A buyer who reads the two as the record does is reading them correctly, not buying a difference the record does not carry.',
        takeawayAr:
      'حجم الحزمة 103 مل، لكن كمية الدهن المعلنة فيها 3 مل فقط.',
    },
    limitations:
      'This page states what the record carries on the oil and what it does not carry on the hydrosol. It does not record a hydrosol as a form the process carries, and it does not settle a comparison between the two, because no source in the register does.',
      limitationsAr:
      'يوضح المثال كيفية قراءة العرض ولا يحدد نسبة المواد العطرية في الماء أو مدة صلاحيته. يلزم لذلك سجل المنتج نفسه.',
    nextSteps: [
      'Read the page on the extraction process for the oil’s side',
      'Read the page on the market for the oil’s movement',
      'Read the page on distilled oil versus extract for the other distinction',
    ],
    nextStepsAr: [
      'تعرّف على طرق استخراج دهن العود',
      'راجع بيانات السوق الخاصة بالدهن',
      'قارن الدهن المقطّر بالمستخلص',
    ],
    related: [
      { slug: 'production/oud-extraction-methods', label: 'The extraction process' },
      { slug: 'production/from-wood-to-oil', label: 'The oil’s side on the record' },
      { slug: 'production/distilled-oil-versus-extract', label: 'The other form distinction' },
      { slug: 'products/oud-oil', label: 'The recorded oil form' },
    ],
  }),

  /* ---------------------------------------------------------------
     production/distilled-oil-versus-extract
     --------------------------------------------------------------- */
  simpleGuide({
    slug: 'production/distilled-oil-versus-extract',
    parent: 'production',
    title: 'Distilled oil and other extracts',
    titleAr: 'هل مستخلص العود هو نفسه دهن العود المقطّر؟',
    summary:
      'What separates the distilled oil from an extract: the two different products, and the boundary where the record does not carry the extract’s own process record.',
    summaryAr:
      'ما الذي يتغيّر في عرض الشراء إذا استبدل المورّد عبارة «دهن مقطّر» بكلمة «مستخلص»؟',
    directAnswer:
      'The two are different products, and the difference is the record’s, not the process’s. The record the register carries is the record of the distilled oil: what the oil is that comes from the resinous wood by distillation, and the forms the market carries, which is the record of the oil’s own side. The extract side is the side the record does not carry: no source in the register records an extract as a form the market carries, and the extract’s own process record is the extract’s, not the record’s. The distinction is therefore a documented difference of the two forms, and the page states the oil’s side on the record, states the extract’s side as the side the record does not carry, and keeps the boundary between the two visible, because the boundary is where the record ends and the extract’s own record begins.',
    directAnswerAr:
      'كلمة «مستخلص» وحدها لا تحدد طريقة الإنتاج. إذا اعتمدت عينة من دهن مقطّر ثم تلقيت عرضاً لمستخلص عود، فاطلب وصف طريقة الاستخراج والمكوّنات ورقم الدفعة قبل اعتبار المادتين متكافئتين.',
    sections: [
      {
        heading: 'What the record carries on the distilled oil',
        headingAr: 'ما مواصفات العينة التي وافقت عليها؟',
        body: [
          'The record carries the distilled oil’s side, and the side is the record’s own. The production record states what the distilled oil is and the process by which it comes from the resinous wood, which is the record of the oil’s own: the substance and the process. The market study adds the movement of the oil through the market, which is the record of the oil’s trade side, and the two records together are the record of the oil’s own side: the substance and the process on the production record, and the movement on the market record. The point for the buyer is that the oil’s side is on the record, and the oil is the form the record names and the market carries, which is the whole of what the record supports on the oil’s side.',
        ],
        bodyAr: [
          'احتفظ بنسخة من عرض العينة واسم المقطّر وطريقة الإنتاج المصرّح بها. إذا كان العرض يذكر التقطير بالماء، فدوّن ذلك في طلب التوريد، مع بيان ما إذا كانت المادة تباع كما جُمعت أو بعد تخفيفها.',
        ],
      },
      {
        heading: 'What the record does not carry on the extract',
        headingAr: 'ما الذي ينقص وصف المستخلص؟',
        body: [
          'The record does not carry the extract’s side, and the page states that plainly. No source in the register records an extract as a form the market carries, and the extract’s own process record is the extract’s, not the record’s. The absence is the recorded difference: the record names the oil as the form it carries, and it does not name the extract as a form it carries, and the two are different products, and the difference is the record’s own on the record’s side. The buyer’s position is to read the oil on the record and to keep the extract as the form the record does not carry, because the extract’s own process record is not the record’s, and the form is the extract’s, not the record’s.',
        ],
        bodyAr: [
          'اطلب من المورّد تحديد المادة الأولية وطريقة فصل المركبات العطرية ونوع المذيب أو الحامل إن استُخدم. قد يستعمل بائعان التسمية نفسها لمادتين مختلفتين في التركيب والتركيز. اسأل عن مواصفة المنتج النهائي تحديداً.',
        ],
      },
      {
        heading: 'Why the two are not one product',
        headingAr: 'متى تحتاج إلى عينة جديدة؟',
        body: [
          'The two are different products, and the difference is the record’s, not the process’s. The record names the oil as the form it carries, and it does not name the extract as a form it carries, and the two are different on the record’s own side: one is the form the record names, and one is the form the record does not. A buyer who reads the two as one product is reading the two as the record does not carry, and the buyer’s move is to read the two as the record does: the oil on the record, and the extract as the form the record does not carry. The two are different products, and the difference is the record’s, which is the whole of what the record supports on the two against one another.',
        ],
        bodyAr: [
          'إذا تغيّرت طريقة الإنتاج أو تعذّر ربط العرض بالعينة الأولى، فاطلب عينة تمثل المخزون الجديد. افصل بين قبول الرائحة والموافقة على وصف المادة في أمر الشراء.',
        ],
        list: [
          'Read the distilled oil on the record: the substance and the process it comes from.',
          'Keep the extract as the form the record does not carry, because the record does not name it.',
          'The two are different products, and the difference is the record’s, not the process’s.',
        ],
        listAr: [
          'قارن أسماء المنتجات وأرقامها بين العرضين.',
          'طابق طريقة الإنتاج ونسبة التخفيف المعلنة.',
          'دوّن أي تغيير قبل اعتماد البديل.',
        ],
      },
    ],
    sourceIds: ['TRAFFIC_UAE_AGARWOOD_TRADE', 'AGARWOOD_CITES_2022'],
    workedExample: {
      situation:
        'A hypothetical buyer is offered an “extract” alongside the distilled oil and wants to know what the record says about the two.',
      situationAr:
        'اعتمد عطّار عينة دهن مقطّر. حمل عرض الجملة اللاحق وصف «مستخلص عود خالص» بسعر أقل.',
      steps: [
        'Check the distilled oil: the record names the oil as the form it carries, so the oil’s side is on the record.',
        'Check the extract: no source in the register records an extract as a form the market carries, so the extract’s side is not on the record.',
        'Check the difference: the two are different products on the record’s own side, and the difference is the record’s.',
        'Report: the oil is on the record, the extract is not, and the two are different products, not one product with two names.',
      ],
      stepsAr: [
        'ضع عرض العينة بجوار عرض الجملة.',
        'اطلب من المورّد تفسير اختلاف الوصف كتابةً.',
        'إذا تغيّرت المادة، اطلب عينة بالمواصفة الجديدة.',
        'احسب فرق التكلفة بعد توحيد الكمية والتركيز وشروط التسليم.',
      ],
      takeaway:
        'The example shows the two read on the record: the oil’s side is on the record, the extract’s side is not, and the two are different products, not one product with two names. A buyer who reads the two as the record does is reading them correctly, not buying a difference the record does not carry.',
        takeawayAr:
      'لا يُعد انخفاض السعر وفراً مؤكداً قبل التأكد من أن المقارنة تخص المنتج المطلوب.',
    },
    limitations:
      'This page states what the record carries on the distilled oil and what it does not carry on the extract. It does not record an extract as a form the market carries, and it does not settle a comparison between the two, because no source in the register does.',
      limitationsAr:
      'لا تحدد هذه المقارنة طريقة إنتاج عينة مجهولة ولا تثبت نقاءها. يلزم الرجوع إلى وثائق دفعتها وتقييمها على حدة.',
    nextSteps: [
      'Read the page on the extraction process for the oil’s side',
      'Read the page on oil and hydrosol for the other form distinction',
      'Read the page on the market for the oil’s movement',
    ],
    nextStepsAr: [
      'راجع طرق استخلاص المواد العطرية',
      'اقرأ الفرق بين الدهن وماء التقطير',
      'راجع سجلات أسعار السوق',
    ],
    related: [
      { slug: 'production/oud-extraction-methods', label: 'The extraction process' },
      { slug: 'production/oil-and-hydrosol', label: 'The other form distinction' },
      { slug: 'products/oud-oil', label: 'The recorded oil form' },
      { slug: 'buying/choosing-oud-oil', label: 'Choosing the oil on the record' },
    ],
  }),
];
