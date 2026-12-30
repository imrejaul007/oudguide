import { simpleGuide } from './guide-kit.ts';
import type { Article } from './types.ts';

/**
 * Editorial guides: the fragrance block.
 *
 * A fragrance page is where the material meets the finished product, and
 * the register documents the standards and the market, not a maker’s
 * batch log or a substance’s chemistry. Each page states the documented
 * record it rests on and keeps every claim it does not carry marked as a
 * limitation.
 */

export const editorialGuideFragrance: Article[] = [
  /* ---------------------------------------------------------------
     fragrance/bottle-variants-and-batches
     --------------------------------------------------------------- */
  simpleGuide({
    slug: 'fragrance/bottle-variants-and-batches',
    parent: 'fragrance',
    title: 'Bottle variants, reformulations and batches',
    titleAr: 'أنواع الزجاجة وإعادة الصياغة والدفعات',
    summary:
      'What a buyer can honestly do about bottle variants, reformulations and batches: what the record supports as a check on the product, and what it does not, and why a batch is a maker’s log rather than a fact the record settles.',
    summaryAr:
      'ما يستطيع المشتري أن يفعله بصدق في أنواع الزجاجة وإعادة الصياغة والدفعات: ما يدعمه السجل كشك على المنتج، وما لا يدعمه، ولماذا الدفعة سجل الصانع، ليست حقيقة يحسمها السجل.',
    directAnswer:
      'A bottle variant is a difference in the product, a reformulation is a change in the product’s composition, and a batch is the maker’s own log of a production run, and the record the register carries is the record of what a finished product must state on its label, not the maker’s batch log. The standards record states that the label carries the product type, the conditions on the materials and the limits as upper concentrations in the finished product, which is the record that says a bottle’s statement is the label’s, not the batch’s. The market study records the forms the market carries, which is the record that says the bottle is one of the recorded forms. What the record does not carry is the batch: no source in the register records a maker’s production run, and a batch is the maker’s log, not the record’s. The buyer’s move is to read the bottle against the label, and to keep the batch as the maker’s statement, because the batch is what the maker’s log says, not what the record settles.',
    directAnswerAr:
      'نوع الزجاجة هو فرق في المنتج، وإعادة الصياغة هي تغيير في تركيب المنتج، والدفعة هي سجل الصانع الخاص لجولة إنتاج، والسجل الذي يحمله الدفتر هو سجل ما يجب أن يصرح به منتج منتهى على ملصقه، ليس سجل دفعات الصانع. فسجل المعايير يقرر أن الملصق يحمل نوع المنتج والشروط على المواد والحدود تركيزا قصوى في المنتج المنتهى، وهذا هو السجل الذي يقول إن عبارة الزجاجة هي الخاصية بالمقصق، ليست الخاصية بالدفعة. ودراسة السوق تسجل الأشكال التي يحملها السوق، وهذا هو السجل الذي يقول إن الزجاجة هي من بين الأشكال المسجلة. وما لا يحمله السجل هو الدفعة: لا مصدر في السجل يسجل جولة إنتاج صانع، والدفعة هي سجل الصانع، ليست السجل. وحركة المشتري أن يقرأ الزجاجة ضدا على المقصق، وأن يبقي الدفعة عبارة الصانع، لأن الدفعة ما يقوله سجل الصانع، ليس ما يحسمه السجل.',
    sections: [
      {
        heading: 'What each of the three is',
        headingAr: 'ما هو كل من الثلاثة',
        body: [
          'The three are different, and the difference is the record’s, not the maker’s. A bottle variant is a difference in the product: the same product in a different form, a different size, a different label, and the difference is the product’s own, which is why the variant is a recorded difference in the recorded form. A reformulation is a change in the product’s composition: the product’s own statement has moved, and the move is the maker’s word on the product, not a fact the record settles, because the record settles what the label must state, not what the maker has changed. A batch is the maker’s log of a production run: the maker’s own record of a run, which is the maker’s statement on the run, not a fact the record carries, because no source in the register records a maker’s production run. The three are the product’s, the maker’s and the maker’s log, and the record settles only the first of the three.',
        ],
        bodyAr: [
          'الثلاثة مختلفون والفرق للسجل، ليس الخاص بالصانع. فنوع الزجاجة هو فرق في المنتج: نفس المنتج في شكل مختلف، حجم مختلف، ملصق مختلف، والفرق هو الخاص بالمنتج، ولهذا النوع هو فرق مسجل في الشكل المسجل. وإعادة الصياغة هي تغيير في تركيب المنتج: عبارة المنتج الخاصة قد تحركت، والتحرك هو كلمة الصانع على المنتج، ليست حقيقة يحسمها السجل، لأن السجل يحسم ما يجب أن يصرح به الملصق، ليس ما غيّره الصانع. والدفعة هي سجل الصانع لجولة إنتاج: سجل الصانع الخاص بجولة، وهذا عبارة الصانع على الجولة، ليست حقيقة يحملها السجل، لأنه لا مصدر في السجل يسجل جولة إنتاج صانع. والثلاثة هي الخاصية بالمنتج والخاصية بالصانع وسجل الصانع، والسجل يحسم الأول فقط من الثلاثة.',
        ],
      },
      {
        heading: 'What the record settles on the label',
        headingAr: 'ما يحسمه السجل على الملصق',
        body: [
          'The record settles the label side of the question, and the label is the record’s own. The standards record states what a finished product must state on its label: the product type, the conditions on the materials, and the limits as upper concentrations in the finished product, and the statement is the record’s, not the maker’s. The market study records the forms the market carries, and the bottle is one of the recorded forms, which is the record’s own on the form side. The two records together settle the label and the form, and the buyer’s move is to read the bottle against the two: does the label state what the standards require, and does the bottle carry one of the recorded forms, and the reading is the record’s own, not the maker’s. The maker’s statement is the batch, and the batch is the maker’s log, and the log is not the record’s, which is the whole of what the record supports on the three it carries.',
        ],
        bodyAr: [
          'السجل يحسم جانب السؤال من الملصق، والملصق هو الخاص بالسجل. فسجل المعايير يقرر ما يجب أن يصرح به منتج منتهٍ على ملصقه: نوع المنتج، والشروط على المواد، والحدود تركيزا قصوى في المنتج المنتهى، والقرار هو الخاص بالسجل، ليس الخاص بالصانع. ودراسة السوق تسجل الأشكال التي يحملها السوق، والزجاجة هي من بين الأشكال المسجلة، وهذا هو الخاص بالسجل على جانب الشكل. وسجلان معا يحسمان الملصق والشكل، وحركة المشتري أن يقرأ الزجاجة ضدا على الاثنتين: هل يصرح الملصق بما تطلبه المعايير، وهل تحمل الزجاجة شكلا من الأشكال المسجلة، والقراءة هي الخاصة بالسجل، ليست الخاصية بالصانع. وعبارة الصانع هي الدفعة، والدفعة هي سجل الصانع، والسجل ليس الخاص بالسجل، وهذا هو كل ما يدعمه السجل على الثلاثة التي يحملها.',
        ],
      },
      {
        heading: 'How a buyer reads a bottle',
        headingAr: 'كيف يقرأ المشتري الزجاجة',
        body: [
          'The reading is the check of the bottle against the record’s two sides: the label and the form. The label check: does the bottle’s label state the product type and the conditions and the limits the standards record requires, and does the label carry the product’s own statement, and the check is whether the label holds against the record. The form check: does the bottle carry one of the recorded forms the market study names, and the check is whether the form holds against the record. The two checks together are the reading of the bottle against the record, and the reading is what the record supports on the bottle, not a fact the batch settles. The buyer’s move is to read the bottle against the two, and to keep the batch as the maker’s statement, because the batch is the maker’s log, not the record’s, and the log does not settle the bottle the record settles.',
        ],
        bodyAr: [
          'القراءة هي محاصلة الزجاجة ضدا على جانبين من السجل: الملصق والشكل. فشك الملصق: هل يصرح ملصق الزجاجة بنوع المنتج والشروط والحدود التي تطلبها سجل المعايير، وهل يحمل الملصق عبارة المنتج الخاصة، والشك هل الملصق يصمد أمام السجل. وشك الشكل: هل تحمل الزجاجة شكلا من الأشكال المسجلة التي يسميها دراسة السوق، والشك هل الشكل يصمد أمام السجل. وشكان معا هما قراءة الزجاجة ضدا على السجل، والقراءة هي ما يدعمه السجل على الزجاجة، ليست حقيقة تحسمها الدفعة. وحركة المشتري أن يقرأ الزجاجة ضدا على الاثنين، وأن يبقي الدفعة عبارة الصانع، لأن الدفعة هي سجل الصانع، ليست السجل، والسجل لا يحسم الزجاجة التي يحسمها السجل.',
        ],
        list: [
          'Read the bottle’s label against the standards: the product type, the conditions and the limits.',
          'Read the bottle’s form against the recorded forms the market carries.',
          'Keep the batch as the maker’s statement, because the batch is the maker’s log, not the record’s.',
        ],
        listAr: [
          'اقرا ملصق الزجاجة ضدا على المعايير: نوع المنتج، والشروط، والحدود.',
          'واقرا شكل الزجاجة ضدا على الأشكال المسجلة التي يحملها السوق.',
          'وأبقِ الدفعة عبارة الصانع، لأن الدفعة هي سجل الصانع، ليست السجل.',
        ],
      },
    ],
    sourceIds: ['TRAFFIC_UAE_AGARWOOD_TRADE', 'IFRA_STANDARDS'],
    workedExample: {
      situation:
        'A hypothetical buyer holds two bottles of the same named product with different batch codes and wants to know whether the record settles the difference.',
      situationAr:
        'حيازة المشتري الافتراضي زجاجتين من منتج باسم واحد بأكواد دفعات مختلفة، ويريد أن يعرف إن كان السجل يحسم الفرق.',
      steps: [
        'Check the label: do the two bottles carry the same label, and does the label state what the standards require.',
        'Check the form: do the two bottles carry the same recorded form, and does the form hold against the market record.',
        'Check the batches: the two batch codes are the maker’s log, and the record does not record the batches, so the difference is the maker’s statement, not the record’s.',
        'Report: the label and the form are on the record, the batches are not, and the difference between the two bottles is the maker’s log, not a fact the record settles.',
      ],
      stepsAr: [
        'افحص الملصق: هل الزجاجتان تحملان نفس الملصق، وهل يصرح الملصق بما تطلبه المعايير.',
        'وافحص الشكل: هل الزجاجتان تحملان نفس الشكل المسجل، وهل الشكل يصمد أمام سجل السوق.',
        'وافحص الدفعات: كودا الدفعتين هما سجل الصانع، والسجل لا يسجل الدفعات، فالفرق هو عبارة الصانع، ليس السجل.',
        'وقيل: الملصق والشكل على السجل والدفعات ليست، والفرق بين الزجاجتين هو سجل الصانع، ليست حقيقة يحسمها السجل.',
      ],
      takeaway:
        'The example shows the reading split between the record’s two sides and the maker’s log: the label and the form are on the record, the batches are not, and the difference between the two bottles is the maker’s log, not a fact the record settles. A buyer who reads the two bottles against the record and keeps the batches as the maker’s statement is reading the bottles correctly, not assuming the record settles the difference it does not carry.',
        takeawayAr:
      'يبيّن المثال قسمة القراءة بين الجانبين الخاصين بالسجل وسجل الصانع: الملصق والشكل على السجل والدفعات ليست، والفرق بين الزجاجتين هو سجل الصانع، ليست حقيقة يحسمها السجل. ومشتري يقرأ الزجاجتين ضدا على السجل ويبقي الدفعات عبارة الصانع يقرأ الزجاجتين صحيحا، لا يفترض أن السجل يحسم الفرق الذي لا يحمله.',
    },
    limitations:
      'This page states what the record settles on the label and the form sides of a bottle, and what it does not: the batch. It does not record a maker’s production run, and it does not settle a difference between two bottles’ batches, because no source in the register does.',
      limitationsAr:
      'تقرر هذه الصفحة ما يحسمه السجل على جانبَي الملصق والشكل من زجاجة، وما لا يحسمه: الدفعة. ولا تسجل جولة إنتاج صانع، ولا تحسم فرقا بين دفعات زجاجتين، لأنه لا مصدر في السجل يفعل ذلك.',
    nextSteps: [
      'Read the page on concentration labels for the label side',
      'Read the page on notes versus ingredients for what the label does not state',
      'Read the page on batch records for what a record of a run carries',
    ],
    nextStepsAr: [
      'اقرأ صفحة ملصقات التركيز لجانب الملصق',
      'اقرأ صفحة الذبذبات مقابل المكونات لما لا يصرح به الملصق',
      'اقرأ صفحة سجل الدفعات لما يحمله سجل جولة',
    ],
    related: [
      { slug: 'fragrance/concentration-labels', label: 'The label side of a bottle' },
      { slug: 'quality/batch-records', label: 'What a record of a run carries' },
      { slug: 'fragrance/oud-accords', label: 'The product form the market carries' },
      { slug: 'products/oud-oil', label: 'The recorded form behind the bottle' },
    ],
  }),

  /* ---------------------------------------------------------------
     fragrance/musk-terminology
     --------------------------------------------------------------- */
  simpleGuide({
    slug: 'fragrance/musk-terminology',
    parent: 'fragrance',
    title: 'Musk terminology in fragrance',
    titleAr: 'مصطلحات المِسك في العطور',
    summary:
      'What the term musk does in a fragrance’s own statement: the recorded position of the term in the standards and the market, and the boundary where the record stops.',
    summaryAr:
      'ما الذي تفعله كلمة المِسك في عبارة العطر الخاصة: الموضع المسجل للكلمة في المعايير والسوق، والحد الذي ينتهي عنده السجل.',
    directAnswer:
      'The term musk in a fragrance’s statement is the term the record carries on two sides, and the two sides are the standards’ own and the market’s own. The standards record states the position of the term in the standards: the term is the standard’s word for a substance, and the standard’s word is what the label carries when it names the term, which is the recorded side of the term. The market record states the forms the market carries under the term, which is the recorded side of the term’s movement. What the record does not carry is the substance the term names: the record does not state what the substance is, does not state the chemistry of it, and does not state whether the substance in a specific bottle is the term’s, and each of those is a statement the record does not make. The term’s position is therefore the record’s on the two sides, and the substance behind the term is the term’s own, and the page states the two and keeps the boundary between them visible, because the boundary is where the record stops and the term’s own statement begins.',
    directAnswerAr:
      'كلمة المِسك في عبارة العطر هي الكلمة التي يحملها السجل على جانبين، والجانبان هما الخاصان بالمعايير والخاصان بالسوق. فسجل المعايير يقرر موضع الكلمة في المعايير: الكلمة هي كلمة القياس لمادة، وكلمة القياس هي ما يحملها المقصق حين يسمي الكلمة، وهذا هو الجانب المسجل للكلمة. وسجل السوق يقرر الأشكال التي يحملها السوق تحت الكلمة، وهذا هو الجانب المسجل من حركة الكلمة. وما لا يحمله السجل هو المادة التي تسميها الكلمة: السجل لا يقرر ما هي المادة، ولا يقرر كيمياءها، ولا يقرر إن كانت المادة في زجاجة معينة هي خاصية بالكلمة، وكل ذلك عبارة لا يصنعها السجل. فموضع الكلمة إذن هو الخاص بالسجل على الجانبين، والمادة خلف الكلمة هي الخاصية بالكلمة، والصفحة تقرّر الاثنين وتبقي الحد بينهما ظاهرا، لأن الحد هو حيث ينتهي السجل وتبدأ عبارة الكلمة الخاصة.',
    sections: [
      {
        heading: 'The term on the two recorded sides',
        headingAr: 'الكلمة على الجانبين المسجلين',
        body: [
          'The record carries the term on two sides, and the two sides are the standards’ own and the market’s own. The standards side is the side the standards record carries: the standards state the position of the term in the standards, and the term is the standard’s word for a substance, and the standard’s word is what the label carries when it names the term. The point for the buyer is that the label’s statement of the term is the standards’ own on the standards side, and the label carries the term as the standards’ word rather than as the maker’s word, which is the recorded side of the label. The market side is the side the market record carries: the market study states the forms the market carries under the term, and the forms are the recorded forms the market moves the term in, which is the recorded side of the term’s movement. The two sides together are the record’s own on the term, and the term’s position is the record’s, not the maker’s.',
        ],
        bodyAr: [
          'السجل يحمل الكلمة على جانبين، والجانبان هما الخاصان بالمعايير والخاصان بالسوق. فجانب المعايير هو الجانب الذي يحمله سجل المعايير: المعايير تقرّر موضع الكلمة في المعايير، والكلمة هي كلمة القياس لمادة، وكلمة القياس هي ما يحمله المقصق حين يسمي الكلمة. وما يهم المشتري أن عبارة المقصق عن الكلمة هي الخاصية بالمعايير على جانب المعايير، والمقصق يحمل الكلمة كلمة المعايير، ليست كلمة الصانع، وهذا هو الجانب المسجل من المقصق. وجانب السوق هو الجانب الذي يحمله سجل السوق: دراسة السوق تقرّر الأشكال التي يحملها السوق تحت الكلمة، والأشكال هي الأشكال المسجلة التي يحرّك بها السوق الكلمة، وهذا هو الجانب المسجل من حركة الكلمة. والجانبان معا هما الخاص بالسجل على الكلمة، وموضع الكلمة هو الخاص بالسجل، ليس الخاص بالصانع.',
        ],
      },
      {
        heading: 'The substance the record does not state',
        headingAr: 'المادة التي لا يقررها السجل',
        body: [
          'The record does not state the substance the term names, and the page states that plainly. The record does not state what the substance is: it does not state the chemistry of the substance, does not state the origin of the substance, and does not state whether the substance in a specific bottle is the term’s substance. Each of those is a statement the record does not make, and each is the term’s own rather than the record’s. The buyer’s position is to read the term on the two recorded sides, and to keep the substance behind the term as the term’s own statement, because the substance is the term’s, not the record’s. The term’s position is the record’s, and the substance is the term’s, and the line between the two is what the page keeps visible, which is the whole of what the record supports on the term it carries.',
        ],
        bodyAr: [
          'السجل لا يقرر المادة التي تسميها الكلمة، والصفحة تقول ذلك بوضوح. فالسجل لا يقرر ما هي المادة: لا يقرر كيمياء المادة، ولا يقرر منشأ المادة، ولا يقرر إن كانت المادة في زجاجة معينة هي مادة الكلمة. وكل ذلك عبارة لا يصنعها السجل، وكلها خاصية بالكلمة، ليست الخاصة بالسجل. وموضع المشتري أن يقرأ الكلمة على الجانبين المسجلين، وأن يبقي المادة خلف الكلمة عبارة الكلمة الخاصة، لأن المادة هي الخاصة بالكلمة، ليست الخاصة بالسجل. فموضع الكلمة هو الخاص بالسجل، والمادة هي الخاصة بالكلمة، والخط بينهما هو ما تَظْهره الصفحة، وهذا هو كل ما يدعمه السجل على الكلمة التي يحملها.',
        ],
      },
      {
        heading: 'How a buyer reads the term',
        headingAr: 'كيف يقرأ المشتري الكلمة',
        body: [
          'The reading is the check of the term against the record’s two sides: the standards side and the market side. The standards check: does the label carry the term as the standards’ word, and does the label’s statement of the term hold against the standards the record states, and the check is whether the label holds against the record. The market check: does the form the market carries under the term hold against the recorded forms the market study names, and the check is whether the form holds against the record. The two checks together are the reading of the term against the record, and the reading is what the record supports on the term, not a fact the substance settles. The buyer’s move is to read the term against the two, and to keep the substance as the term’s own statement, because the substance is the term’s, not the record’s, and the line between the term and the substance is what the page carries rather than a figure the record does not have.',
        ],
        bodyAr: [
          'القراءة هي محاصلة الكلمة ضدا على الجانبين من السجل: جانب المعايير وجانب السوق. فشك المعايير: هل يحمل المقصق الكلمة كلمة المعايير، وهل تصريح المقصق عن الكلمة يصمد أمام المعايير التي يقررها السجل، والشك هل المقصق يصمد أمام السجل. وشك السوق: هل الشكل الذي يحمله السوق تحت الكلمة يصمد أمام الأشكال المسجلة التي تسميها دراسة السوق، والشك هل الشكل يصمد أمام السجل. وشكان معا هما قراءة الكلمة ضدا على السجل، والقراءة هي ما يدعمه السجل على الكلمة، ليست حقيقة تحسمها المادة. وحركة المشتري أن يقرأ الكلمة ضدا على الاثنين، وأن يبقي المادة عبارة الكلمة الخاصة، لأن المادة هي الخاصة بالكلمة، ليست الخاصة بالسجل، والخط بين الكلمة والمادة هو ما تحمل الصفحة، ليس رقما لا يملكه السجل.',
        ],
        list: [
          'Read the term on the standards side: does the label carry the term as the standards’ word.',
          'Read the term on the market side: does the form the market carries hold against the recorded forms.',
          'Keep the substance behind the term as the term’s own statement, because the record does not state it.',
        ],
        listAr: [
          'اقرا الكلمة على جانب المعايير: هل يحمل المقصق الكلمة كلمة المعايير.',
          'واقرا الكلمة على جانب السوق: هل الشكل الذي يحمله السوق يصمد أمام الأشكال المسجلة.',
          'وأبقِ المادة خلف الكلمة عبارة الكلمة الخاصة، لأن السجل لا يقررها.',
        ],
      },
    ],
    sourceIds: ['IFRA_STANDARDS', 'IFRA_LIBRARY'],
    workedExample: {
      situation:
        'A hypothetical buyer sees a bottle labelled with the term and wants to know what the term settles about the substance in the bottle.',
      situationAr:
        'رأى المشتري الافتراضي زجاجة ملصقها بالكلمة، ويريد أن يعرف ما تحسمه الكلمة عن المادة في الزجاجة.',
      steps: [
        'Check the standards side: does the label carry the term as the standards’ word, and does the label’s statement hold against the standards.',
        'Check the market side: does the form the market carries under the term hold against the recorded forms.',
        'Check the substance: the record does not state what the substance is, so the substance is the term’s own statement, not the record’s.',
        'Report: the term’s position is on the record, the substance is not, and the bottle’s statement of the substance is the maker’s word, not the record’s.',
      ],
      stepsAr: [
        'افحص جانب المعايير: هل يحمل المقصق الكلمة كلمة المعايير، وهل تصريح المقصق يصمد أمام المعايير.',
        'وافحص جانب السوق: هل الشكل الذي يحمله السوق تحت الكلمة يصمد أمام الأشكال المسجلة.',
        'وافحص المادة: السجل لا يقرر ما هي المادة، فالمادة عبارة الكلمة الخاصة، ليست السجل.',
        'وقيل: موضع الكلمة على السجل والمادة ليست، وعبارة الزجاجة عن المادة كلمة الصانع، ليست السجل.',
      ],
      takeaway:
        'The example shows the term read on the two recorded sides: the standards side and the market side are on the record, and the substance is not, so the bottle’s statement of the substance is the maker’s word. A buyer who reads the term against the record and keeps the substance as the term’s own statement is reading the term correctly, not buying a fact the record does not carry.',
        takeawayAr:
      'يبيّن المثال قراءة الكلمة على الجانبين المسجلين: جانب المعايير وجانب السوق على السجل والمادة ليست، فعبارة الزجاجة عن المادة كلمة الصانع. ومشتري يقرأ الكلمة ضدا على السجل ويبقي المادة عبارة الكلمة الخاصة يقرأ الكلمة صحيحا، لا يشتري حقيقة لا يحمله السجل.',
    },
    limitations:
      'This page states the term’s position on the two recorded sides, the standards and the market. It does not state the substance the term names, and it does not verify the substance in any specific bottle, because no source in the register does.',
      limitationsAr:
      'تقرر هذه الصفحة موضع الكلمة على الجانبين المسجلين، المعايير والسوق. ولا تقرر المادة التي تسميها الكلمة، ولا تعزز المادة في أي زجاجة بعينها، لأنه لا مصدر في السجل يفعل ذلك.',
    nextSteps: [
      'Read the page on notes versus ingredients for what the label does not state',
      'Read the page on the standards for the term’s position',
      'Read the page on the market for the forms the term moves in',
    ],
    nextStepsAr: [
      'اقرأ صفحة الذبذبات مقابل المكونات لما لا يصرح به المقصق',
      'اقرأ صفحة المعايير لموضع الكلمة',
      'اقرأ صفحة السوق للأشكال التي تتحرك فيها الكلمة',
    ],
    related: [
      { slug: 'fragrance/notes-versus-ingredients', label: 'What the label does not state' },
      { slug: 'fragrance/oud-accords', label: 'The product form the term moves in' },
      { slug: 'products/musk-fragrances', label: 'The recorded form under the term' },
      { slug: 'quality/batch-records', label: 'What a record of a run carries' },
    ],
  }),

  /* ---------------------------------------------------------------
     fragrance/sandalwood-versus-agarwood
     --------------------------------------------------------------- */
  simpleGuide({
    slug: 'fragrance/sandalwood-versus-agarwood',
    parent: 'fragrance',
    title: 'Sandalwood and agarwood: different materials',
    titleAr: 'ما الفرق بين خشب الصندل والعود في العطور والبخور؟',
    summary:
      'Compare sandalwood and agarwood chips, oils and finished fragrances. Learn which details to ask for before comparing prices.',
    summaryAr:
      'تعرّف إلى مصدر الرائحة في كل خشب، وكيف تقرأ وصف الزيت أو البخور قبل مقارنة السعر والمكونات.',
    directAnswer:
      'Indian sandalwood is valued for its fragrant heartwood. Agarwood is the resin-rich wood that forms in certain trees, including Aquilaria and Gyrinops. A perfume can contain both materials, or it can reproduce either scent with an accord. If the ingredient matters, ask what was extracted, how it was prepared and whether anything was added.',
    directAnswerAr:
      'خشب الصندل والعود مادتان مختلفتان. يشتهر الصندل الهندي برائحة خشب القلب العطرية، أما العود فتأتي رائحته من الراتنج المتكوّن داخل خشب أشجار مثل الأكويلاريا. قد يجمعهما عطر واحد، وقد تحاكي تركيبته إحدى الرائحتين من دون استخدام الزيت الطبيعي. تحقّق من وصف المكونات إذا كان مصدر الرائحة يهمك.',
    sections: [
      {
        heading: 'Where the fragrance comes from',
        headingAr: 'من أين تأتي رائحة الصندل والعود؟',
        body: [
          'Start with the tree and the part of it that the supplier is offering. Indian sandalwood, Santalum album, has a sweet-smelling heartwood that can be used as wood or processed for its oil. Agarwood develops where resin accumulates within the wood of a producing tree. The resin can be distributed unevenly, so even pieces from the same source can look quite different. A label that says sandalwood describes a different material from agarwood. It is not a lower grade of oud. Ask for the botanical name and the form being offered before drawing conclusions from the scent. A bottle labelled with a sandalwood note may be a finished perfume, even if a photograph beside the bottle shows a piece of wood.',
        ],
        bodyAr: [
          'الصندل الهندي شجرة اسمها العلمي Santalum album. يتميّز الجزء الداخلي من خشبها برائحة حلوة، ويُستخدم الخشب وزيته في العطور. أما العود فيتكوّن عندما يتراكم الراتنج في أجزاء من خشب أشجار منها Aquilaria وGyrinops. لذلك لا تعني تسمية خشب الصندل أنه عود قليل الراتنج، ولا يتحوّل أحدهما إلى الآخر بالتعتيق. وعند شراء زيت، اسأل عن المادة التي استُخدمت في التقطير، لأن وصف الرائحة على العبوة قد يشير إلى طابع العطر فقط.',
        ],
      },
      {
        heading: 'What to check on the offer and shipping records',
        headingAr: 'كيف تتحقق من هوية الخشب عند الشراء؟',
        body: [
          'For chips, ask for a photograph of several pieces from the actual batch. Ask whether an oil, fragrance or surface treatment has been added. For oil, check whether the seller is quoting a distillation of a single material, an oil diluted in a carrier or a blend. A list of fragrance notes describes an intended smell and may leave all of these questions open. Keep the sample code with the written description. If you are ordering across borders, use the botanical name, physical form and actual route when checking requirements with the authorities involved. A record for an earlier shipment of agarwood does not tell you what is required for a consignment of sandalwood. A finished perfume and a bag of raw chips may also need different records. Compare the description on the quote with what is actually going into the parcel.',
        ],
        bodyAr: [
          'إذا كان المعروض رقائق، فاطلب اسم الخشب وصورة من الدفعة الفعلية واسأل إن أُضيف إليها زيت أو عطر. وإذا كان زيتاً، فاسأل هل هو ناتج تقطير مادة واحدة أم مزيج، وما الزيت الحامل إن وُجد. وعند الشحن بين بلدين، تحقّق من المتطلبات بناءً على الاسم النباتي وشكل المنتج ومسار الشحنة. لا تفترض أن مستندات شحنة عود سابقة تنطبق على الصندل أو أن زجاجة عطر تخضع لمتطلبات رقائق الخشب نفسها.',
        ],
      },
      {
        heading: 'Which costs more, sandalwood or agarwood?',
        headingAr: 'أيهما أغلى، الصندل أم العود؟',
        body: [
          'There is no reliable price order based on the two names alone. A shopper might compare a finished fragrance that smells of sandalwood with an undiluted oud oil and mistake a difference in formulation for a difference in the value of the woods. First decide what you want the material to do. If you need wood for incense, compare net weight, piece sizes, treatment and the proportion of fine fragments. If you need an oil for a perfume trial, compare extraction, dilution and the amount you would need for that trial. When a quote is by volume and another is by weight, ask for a comparable unit from the seller. A millilitre describes volume, so treating it as a gram can distort a close comparison. Record the dates of the quotations and whether delivery is included before making a decision.',
        ],
        bodyAr: [
          'لا يمكن ترتيب السعر اعتماداً على اسم الخشب وحده. قد يقارن أحدهم سعر عطر برائحة الصندل بسعر دهن عود مقطّر، فيكون الفرق بين تركيبتين ودرجتي تركيز مختلفتين. ابدأ بتحديد الاستخدام المقصود. إذا كنت تبحث عن رقائق للتبخير، فقارن الوزن الصافي وحجم القطع وأي معالجة. وإذا كنت تشتري زيتاً لصناعة عطر، فقارن طريقة الاستخلاص والتركيز وتكلفة الكمية المطلوبة من كل عرض.',
        ],
        list: [
          'Identify the form offered, whether wood, oil or finished perfume.',
          'Match the name and batch identifier on the sample to the quotation.',
          'Use the same quantity and include delivery when comparing unit prices.',
        ],
        listAr: [
          'دوّن شكل المادة المعروضة، سواء كانت خشباً أو زيتاً أو عطراً جاهزاً.',
          'طابق اسم المادة ورقم الدفعة في وصف العينة مع عرض السعر.',
          'وحّد كمية المقارنة وأضف الشحن قبل حساب تكلفة الغرام أو الملليلتر.',
        ],
      },
    ],
    sourceIds: ['AGARWOOD_CITES_2022', 'AGARWOOD_REVIEW_2014', 'KEW_SANTALUM_ALBUM'],
    workedExample: {
      situation:
        'A shop offers 12 ml of sandalwood oil for AED 180 and 6 ml of oud oil for AED 150. Which is cheaper per millilitre? These figures are illustrative.',
      situationAr:
        'مثال افتراضي. يعرض متجر زيت صندل بعبوة سعتها ١٢ مل بسعر ١٨٠ درهماً، ودهن عود بعبوة سعتها ٦ مل بسعر ١٥٠ درهماً. أيهما أقل تكلفة للملليلتر؟',
      steps: [
        'Divide 180 by 12. The sandalwood oil costs AED 15 per millilitre.',
        'Divide 150 by 6. The oud oil costs AED 25 per millilitre.',
        'Ask about dilution in each bottle. A lower price per millilitre does not establish the cost of the undiluted ingredient.',
        'Check that the two offers apply to the samples you evaluated.',
      ],
      stepsAr: [
        'اقسم ١٨٠ على ١٢ لتحصل على ١٥ درهماً للملليلتر من زيت الصندل.',
        'اقسم ١٥٠ على ٦ لتحصل على ٢٥ درهماً للملليلتر من دهن العود.',
        'اسأل عن التخفيف في كل عبوة. إذا كان أحد الزيتين مخفّفاً، فإن سعر الملليلتر وحده لا يبيّن تكلفة الزيت الخالص.',
        'تأكّد من أن كل عرض يخص العينة التي جرّبتها قبل اعتماد الطلب.',
      ],
      takeaway:
        'The oud bottle costs less at checkout but more per millilitre. This example cannot establish market prices or rank the quality of the oils.',
        takeawayAr:
      'عبوة العود في المثال أرخص عند الدفع، لكن تكلفة الملليلتر أعلى. هذه مقارنة لعرضين افتراضيين، ولا تدل على أسعار السوق أو تفوّق مادة على الأخرى.',
    },
    limitations:
      'This comparison explains how to read a quotation. It cannot verify the contents or origin of a particular batch, grade the material, or determine the rules for a specific shipment.',
      limitationsAr:
      'تشرح المقارنة الفرق بين المادتين وكيفية قراءة عروض البيع. لا تثبت مكونات عبوة بعينها أو منشأ دفعة أو درجتها، ولا تحدّد المتطلبات النظامية لشحنة محددة.',
    nextSteps: [
      'Read the page on what agarwood is for the producing record',
      'Read the page on the listing for the regulation record',
      'Read the page on what a finished fragrance carries for the form side',
    ],
    nextStepsAr: [
      'كيف يتكوّن العود في الخشب؟',
      'كيف تتحقق من مستندات الشحنة؟',
      'ما الفرق بين المادة العطرية والعطر الجاهز؟',
    ],
    related: [
      { slug: 'products/sandalwood-materials', label: 'The recorded sandalwood form' },
      { slug: 'oud-basics/what-is-agarwood', label: 'What agarwood is on the producing record' },
      { slug: 'oud-basics/which-species-makes-oud', label: 'The producing genera on the record' },
      { slug: 'trade/cites-import-by-market', label: 'What the listing requires' },
    ],
  }),
];
