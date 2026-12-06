import Link from 'next/link';

export function MaterialComparison({ locale }: { locale: string }) {
  const ar = locale === 'ar';
  const rows = ar ? [
    ['خشب العود', 'قطع خشب راتنجية تُسخّن لتعطير المكان.', 'اطلب وزن الخشب الصافي وصورة الدفعة وبيان أي معالجة أو تعطير.'],
    ['دهن العود', 'زيت يُستخلص من خشب العود. قد تحتوي المنتجات التجارية على مزيج من مواد أخرى.', 'اسأل عن التقطير وأي إضافات ووزن الدهن من دون العبوة.'],
    ['العطر الزيتي أو العطر التقليدي', 'تركيبة عطرية تختلف مكوناتها باختلاف الصانع. قد يدخل فيها دهن العود.', 'اطلب وصف التركيبة والاستخدام المقصود. اسم الرائحة وحده لا يحدد المكونات.'],
    ['البخور', 'اسم واسع قد يشمل خشباً معطراً أو خليطاً معداً للتبخير.', 'اسأل عن المادة الأساسية والعطر المضاف. قارن المنتجات المتشابهة في التركيب.'],
  ] : [
    ['Oud wood', 'Resinous wood pieces used to scent a space when heated.', 'Ask for net wood weight, a lot photograph and any treatment or added fragrance.'],
    ['Dehn al oud', 'Oil distilled from agarwood. A commercial bottle may contain a blend.', 'Ask what was distilled, what was added and how much oil the bottle holds without the glass.'],
    ['Attar', 'A perfume oil whose ingredients vary by maker. It may contain distilled oud.', 'Ask about the composition and intended use. A scent name alone cannot establish the ingredients.'],
    ['Bakhoor', 'A broad incense term that can include scented wood or a prepared mixture.', 'Identify the base and added perfume before comparing its price with raw chips.'],
  ];
  return <section className="og-panel">
    <h2>{ar ? 'ما الفرق بين خشب العود ودهنه والعطر الزيتي والبخور؟' : 'What is the difference between oud, oud oil, attar and bakhoor?'}</h2>
    <p>{ar ? 'للمقارنة، اطلب من البائع تحديد المادة أولاً ثم اختر عينة من الدفعة المعروضة.' : 'Start with the material you want to use, then request a sample from the lot on offer.'}</p>
    <dl>{rows.map(([name, use, check]) => <div key={name}>
      <dt><strong>{name}</strong></dt>
      <dd style={{marginInlineStart:0, marginBottom:16}}>{use} {check}</dd>
    </div>)}</dl>
    <Link href={`/${locale}/guides/fragrance/bakhoor-versus-raw-wood`}>{ar ? 'البخور والخشب الخام' : 'Compare incense and raw wood'}</Link>
    {' · '}<Link href={`/${locale}/guides/fragrance/oud-oil-vs-attar`}>{ar ? 'دهن العود والعطر الزيتي' : 'Compare oud oil and attar'}</Link>
  </section>;
}
