import Link from 'next/link';

const checks = {
  'trade/agarwood-documentation': {
    title: ['Before paying for a documented lot', 'قبل دفع ثمن دفعة موثّقة'],
    rows: [
      ['Quotation', 'عرض السعر', 'Identify the seller, product form, scientific name where known and net quantity. Keep the quote reference.', 'حدّد البائع وشكل المنتج والاسم العلمي إن عُرف والكمية الصافية. احتفظ برقم العرض.'],
      ['Batch record', 'سجل الدفعة', 'Match the lot code on the sample to the packing list. Record any split, blend or change of container.', 'طابق رمز دفعة العينة بقائمة التعبئة. سجّل أي تجزئة أو خلط أو تغيير للعبوة.'],
      ['Shipment record', 'وثيقة الشحن', 'Check the issuing authority, dates, quantity and destination on any permit provided. Confirm requirements with the relevant authorities.', 'راجع الجهة المصدرة والتواريخ والكمية والوجهة في أي تصريح مقدّم. أكّد المتطلبات لدى الجهات المختصة.'],
    ],
  },
  'buying/in/thailand': {
    title: ['Reading a Thai oud oil offer', 'قراءة عرض دهن عود تايلاندي'],
    rows: [
      ['Trat on the label', 'اسم ترات على الملصق', 'Ask separately for the wood source, distillation address and exporter. Record any difference between the three.', 'اطلب مصدر الخشب وعنوان التقطير واسم المصدّر كلّاً على حدة وسجّل الاختلافات بينها.'],
      ['Certification claim', 'ادعاء الاعتماد', 'Ask which document covers this shipment. A business certificate alone cannot identify the wood used in your vial.', 'حدّد الوثيقة التي تخص الشحنة. شهادة المنشأة وحدها لا تحدد الخشب الذي استُخدم في قارورتك.'],
      ['Sample approval', 'اعتماد العينة', 'Agree how long the supplier will reserve the sampled batch and whether a substitution requires another sample.', 'اتفق على مدة حجز دفعة العينة وما إذا كان استبدالها يتطلب عينة أخرى.'],
    ],
  },
  'using-oud/oud-shelf-life-and-longevity': {
    title: ['A simple storage inspection log', 'سجل مبسّط لفحص العود المخزّن'],
    rows: [
      ['Wood', 'الخشب', 'Note the date, bag code and any new moisture or surface change. Keep affected material separate for assessment.', 'سجّل التاريخ ورمز الكيس وأي رطوبة أو تغير على السطح. افصل المادة المتأثرة لتقييمها.'],
      ['Oil', 'الدهن', 'Record the opening date, seal condition and changes in the scent of the stored oil. Log wear time separately.', 'سجّل تاريخ الفتح وحالة الغطاء وتغير رائحة الدهن المخزّن. دوّن مدة الثبات على الجلد بشكل مستقل.'],
      ['Bakhoor', 'البخور', 'Retain the pack instructions and compare the unheated aroma with your notes from first opening.', 'احتفظ بتعليمات العبوة وقارن الرائحة قبل التسخين بما سجلته عند فتحها أول مرة.'],
    ],
  },
} as const;

export function BuyerChecks({ slug, ar }: { slug: string; ar: boolean }) {
  if (slug === 'buying/in/united-arab-emirates') {
    const locale = ar ? 'ar' : 'en';
    return <aside className="card-frame" style={{ padding: 18, marginBottom: 24 }}>
      <h2 className="h3">{ar ? 'مقارنة عرض جملة في دبي' : 'Comparing a Dubai wholesale offer'}</h2>
      <p>{ar ? 'قارن سعر الغرام بالدرهم بعد إضافة تكلفة التوصيل. تأكد من مكان الاستلام وموعده وتوفر العينة مباشرة مع المورد.' : 'Compare the delivered price in AED per gram. Confirm sample availability, pickup point and timing with the seller before travelling.'}</p>
      <Link href={`/${locale}/directory/wholesalers/in/united-arab-emirates/dubai`}>{ar ? 'تجار الجملة المدرجون في دبي' : 'Dubai wholesale listings'}</Link>
      {' · '}<Link href={`/${locale}/market/uae`}>{ar ? 'أسعار مرصودة في الإمارات' : 'Dated UAE retail observations'}</Link>
    </aside>;
  }
  if (!Object.hasOwn(checks, slug)) return null;
  const item = checks[slug as keyof typeof checks];
  const i = ar ? 1 : 0;
  return <section className="card-frame" style={{ padding: 18, marginBottom: 24 }}>
    <h2 className="h3">{item.title[i]}</h2>
    <dl>{item.rows.map(row => <div key={row[0]} style={{marginTop: 12}}>
      <dt><strong>{row[i]}</strong></dt><dd style={{marginInlineStart: 0}}>{row[ar ? 3 : 2]}</dd>
    </div>)}</dl>
    {slug === 'using-oud/oud-shelf-life-and-longevity' &&
      <a download href={ar ? '/inspection-ar.csv' : '/inspection-en.csv'}>
        {ar ? 'تحميل سجل الفحص' : 'Download a blank inspection log (CSV)'}
      </a>}
  </section>;
}
