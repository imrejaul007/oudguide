export const materials = [
  {
    family: 'oud wood',
    guide: 'buying/choosing-oud-wood',
    use: 'burn',
    name: ['Raw oud chips', 'خشب العود للتبخير'],
    aliases:
      'agarwood oudh aloeswood Hindi Silani Cambodian بخور طبيعي هندي سيلاني كمبودي عود خام',
    detail: [
      'Choose by the size of piece you use in one sitting. Ask for a photo of the whole lot beside a ruler and the weight of fines. A hand-picked large piece can misrepresent a mixed bag.',
      'اختر الحجم المناسب لكل تبخيرة. اطلب صورة للدفعة كاملة بجانب مسطرة ووزن الفتات. قد تختلف القطعة الكبيرة المنتقاة عن بقية الكيس.',
    ],
    ask: [
      'Which district supplied this lot, what size range is included and was anything added?',
      'ما منطقة المنشأ ونطاق أحجام القطع وهل أُضيفت أي مواد؟',
    ],
  },
  {
    family: 'bakhoor/incense',
    guide: 'fragrance/bakhoor-versus-raw-wood',
    use: 'burn',
    name: ['Scented bakhoor', 'البخور المعطّر'],
    aliases: 'dukhoon muattar mamool دخون معمول معطر مجلس',
    detail: [
      'For a majlis, compare the opening scent and the impression left in the room. Record the base and added fragrance separately. The total pack weight includes the base.',
      'للمجلس، قارن الرائحة في البداية وأثرها في المكان. سجّل نوع القاعدة والعطر المضاف كلّاً على حدة. وزن العبوة يشمل القاعدة.',
    ],
    ask: [
      'What is the base, what fragrance is added and how many portions does the pack contain?',
      'ما القاعدة والعطر المضاف وكم تبخيرة تكفي العبوة؟',
    ],
  },
  {
    family: 'oud oil',
    guide: 'fragrance/oud-oil-vs-attar',
    use: 'wear',
    name: ['Distilled oud oil', 'دهن العود المقطّر'],
    aliases: 'dehn al oud dehnal oudh dahn دهن عود خالص معتق',
    detail: [
      'For a single distillation, match the vial code to the run and ask about wood origin, distillation date and later blending. Record the opening and dry-down on the same type of scent strip.',
      'لطلب دهن من تقطيرة واحدة، طابق رمز العينة مع الدفعة واسأل عن منشأ الخشب وتاريخ التقطير وأي خلط لاحق. قارن البداية والنهاية على أوراق عطر من النوع نفسه.',
    ],
    ask: [
      'Is this one run, a blend of runs or diluted oil? What is the net weight?',
      'هل الدهن من تقطيرة واحدة أم خليط أم مخفف؟ وكم وزنه الصافي؟',
    ],
  },
  {
    family: 'perfume oil',
    guide: 'fragrance/oud-oil-vs-attar',
    use: 'wear',
    name: ['Attar and mukhallat', 'العطر الزيتي والمخلّط'],
    aliases: 'ittar attar mukhallat musk rose مسك ورد عطر دهني مخلط',
    detail: [
      'For gifting, ask which notes lead and how the blend settles. A rose and oud attar can smell strongly of oud even when the actual distillate share is undisclosed.',
      'للإهداء اسأل عن النوتات البارزة وكيف تستقر الرائحة. قد تظهر رائحة العود بقوة في مخلط الورد حتى لو لم تُذكر نسبة دهن العود.',
    ],
    ask: [
      'Which carrier and fragrance materials are declared, and is a matching gift size available?',
      'ما الزيت الحامل والمكونات المعلنة وهل يتوفر حجم للإهداء من الدفعة نفسها؟',
    ],
  },
  {
    family: 'finished perfume',
    guide: 'fragrance/oud-oil-vs-attar',
    use: 'wear',
    name: ['Oud perfume and accords', 'عطر العود وتركيباته'],
    aliases: 'spray edp accord perfume بخاخ أكورد عطر',
    detail: [
      'Choose this route for a finished spray. Oud in the scent description may describe the effect of a composition. Check the exact edition and concentration before comparing a tester with a bottle.',
      'اختر هذا المسار للبخاخ الجاهز. قد يشير العود في وصف الرائحة إلى طابع التركيبة. تأكد من الإصدار والتركيز عند مقارنة العينة بالعبوة.',
    ],
    ask: [
      'Does the maker declare distilled oud, and is the sample the same concentration as the bottle?',
      'هل يذكر المصنّع وجود دهن عود مقطّر وهل تركيز العينة مطابق للعبوة؟',
    ],
  },
  {
    family: 'oud oil',
    guide: 'quality/boya-and-fat-oud-grades',
    use: 'blend',
    name: ['Boya and fat oud', 'البويا ودهن العود الثقيل'],
    aliases: 'booya boya fat base عود دهن بويا بوية قاعدة',
    detail: [
      'For compounding, get a written description of the supplied fraction and any carrier. Compare retained samples at the same evaluation strength. Keep weight quotes separate from volume quotes unless the batch density is documented.',
      'للتركيب اطلب وصفاً مكتوباً للمادة والزيت الحامل إن وجد. قارن العينات المحفوظة بالتركيز نفسه وافصل عروض الوزن عن الحجم ما لم تتوفر كثافة موثقة للدفعة.',
    ],
    ask: [
      'What does Boya mean for this batch, what was added and can you provide its specification and density?',
      'ماذا تعني البويا لهذه الدفعة وما الإضافات وهل تتوفر المواصفات والكثافة؟',
    ],
  },
];
export function normalizeTerm(s: string) {
  return s
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[\p{M}ـ]/gu, '')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}
export function findMaterials(use: string, q: string) {
  const words = normalizeTerm(q).split(' ');
  return materials.filter(
    (m) =>
      (!use || m.use === use) &&
      words.every((w) =>
        normalizeTerm([...m.name, m.aliases, m.family].join(' ')).includes(w),
      ),
  );
}
