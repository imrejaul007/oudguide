import { guideIndex } from '@/lib/guide-search';

const decisions = [
  {
    pages: ['oud-basics/getting-started','oud-basics/what-is-agarwood','buying/how-to-buy-oud','comparisons/attar-oud-oil-fragrance-oil','buying/choosing-oud-oil','buying/choosing-oud-wood','buying/buying-bakhoor'],
    heading: ['Which kind of oud should I try?', 'أي نوع من العود أجرّب أولاً؟'],
    example: ['For a burner, ask for a small wood sample and a treatment disclosure. For a bottle, ask for the ingredients and dilution. Record the batch code before you reorder.', 'للتبخير، اطلب عينة خشب صغيرة واسأل عن أي معالجة خضع لها الخشب. وللدهن، اسأل عن المكوّنات ونسبة التخفيف. سجّل رقم الدفعة لتطلب منها مرة أخرى.'],
    links: ['quality/natural-oil-blends-and-accords','buying/evaluating-agarwood-samples','quality/treatment-disclosures']
  },
  {
    pages: ['buying/oud-oil-price-framework','buying/comparing-oud-oil-offers','buying/oud-price-comparison','quality/gulf-price-baseline','buying/net-weight-and-volume','sourcing/comparing-supplier-quotes'],
    heading: ['Which offer costs less per gram?', 'أي العرضين أقل تكلفة للغرام؟'],
    example: ['Example with equal delivery costs and comparable oils. AED 360 for 3 g is AED 120/g. AED 550 for 5 g is AED 110/g. The larger bottle saves AED 10 per gram but costs AED 190 more today. If a label gives only ml, ask for the net weight first.', 'مثال لزيتين متقاربين بتكلفة توصيل متساوية. سعر ٣ غرامات بـ٣٦٠ درهماً يعادل ١٢٠ درهماً للغرام، وسعر ٥ غرامات بـ٥٥٠ درهماً يعادل ١١٠ دراهم للغرام. توفّر ١٠ دراهم للغرام وتدفع ١٩٠ درهماً إضافية اليوم. إذا ذُكر الحجم فقط فاطلب الوزن الصافي.'],
    links: ['quality/gulf-market-grade-labels','sourcing/sample-to-bulk-matching','buying/supplier-questions']
  },
  {
    pages: ['quality/oud-authenticity-protocol','quality/fraud-identification','quality/lab-report-reading','quality/oud-misdescription-warning-signs','quality/treatment-disclosures','quality/natural-oil-blends-and-accords','buying/evaluating-agarwood-samples','comparisons/agarwood-origins','origins/india/assam','origins/cambodia'],
    heading: ['Does the evidence match this sample?', 'هل يخصّ الدليل هذه العينة؟'],
    example: ['If a report identifies sample A17 and the bottle says B21, ask for the record linking them. Until the seller can explain the two codes, keep the origin and composition of B21 marked as unconfirmed.', 'إذا حمل التقرير رقم A17 والعبوة رقم B21، فاطلب سجلاً يربط الرمزين. إلى أن يوضّح البائع الصلة بينهما، اترك خانتي منشأ العينة B21 وتركيبها بلا تأكيد.'],
    links: ['buying/assessing-suppliers','production/distilled-oil-versus-extract','sourcing/sample-to-bulk-matching']
  },
  {
    pages: ['buying/assessing-suppliers','buying/supplier-questions','sourcing/wholesale-sample-plan','sourcing/sample-to-bulk-matching','sourcing/wholesale-vs-retail-buying-guide','buying/wholesale-versus-retail','sourcing/choosing-a-distiller','sourcing/packaging-and-repeat-orders'],
    heading: ['What should I put in a wholesale request?', 'ماذا أكتب في طلب عرض سعر للجملة؟'],
    example: ['Copy and adapt this request. “Please quote a sample and a bulk order from the same lot. Include the lot code, net quantity, minimum order, destination delivery charge and quote expiry. What happens if this lot sells out before approval?”', 'صيغة يمكنك تعديلها «أرجو تسعير عينة وطلب جملة من الدفعة نفسها مع ذكر رقمها والكمية الصافية والحد الأدنى للطلب وتكلفة التوصيل إلى وجهتي ومدة صلاحية العرض. ما الإجراء إذا نفدت الدفعة قبل اعتماد العينة؟»'],
    links: ['quality/lab-report-reading','sourcing/comparing-supplier-quotes','buying/net-weight-and-volume']
  }
];

export function BuyerSteps({locale,slug}:{locale:string;slug?:string}) {
  const i = locale === 'ar' ? 1 : 0;
  const decision = decisions.find(d=>d.pages.includes(slug || ''));
  if (slug && !decision) return null;
  const rows = guideIndex(locale).rows;
  const targets = decision ? decision.links : decisions.map(d=>d.pages[0]);
  const links = targets.map(target=>rows.find(r=>r.slug===target && r.slug!==slug));
  if (!links.some(Boolean)) return null;
  const title = decision ? decision.heading[i] : i ? 'ابدأ بسؤالك عن العود' : 'Start with your oud question';
  return <aside data-buyer-steps="" aria-label={title} style={{marginBlock:'1.5rem',padding:'1rem',borderInlineStart:'3px solid var(--green-700)',overflowWrap:'anywhere'}}>
    <h2 style={{fontSize:'1.2rem',marginTop:0}}>{title}</h2>
    {decision && <p>{decision.example[i]}</p>}
    <ul style={{paddingInlineStart:'1.25rem',marginBottom:0}}>
      {links.map((r,j)=>r && <li key={r.href} style={{marginBlock:'0.6rem'}}>
        <a style={{textDecoration:'underline'}} href={r.href}>{decision ? r.title : decisions[j].heading[i]}</a>
      </li>)}
    </ul>
  </aside>;
}
