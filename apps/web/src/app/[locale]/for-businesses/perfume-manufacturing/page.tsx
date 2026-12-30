import { SearchPage } from '@/components/search-page';
import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/metadata';
import { ProductionPlanner } from '@/components/rfq/production-planner';

type Props={params: Promise<{locale:string}>};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const {locale}=await params;
  const ar=locale==='ar';
  return buildMetadata({locale,path: `/${locale}/for-businesses/perfume-manufacturing`,
    alternateLocalePath:(ar?'/en':'/ar')+'/for-businesses/perfume-manufacturing',
    title:ar?'تصنيع العطور والعلامات الخاصة في الإمارات والخليج':'Perfume manufacturing and private label in the UAE and GCC',
    description:ar?'احسب حجم دفعة العطر وقارن تكاليف الزجاجات والتعبئة والعيّنات وجهّز طلب تسعير للمراجعة.':'Calculate perfume fill volume and prepare a UAE or GCC manufacturing request with bottle counts, sample requirements and packaging specifications.'});
}
const checklist=[
  ['Formula and ownership','التركيبة وحقوق استخدامها',
  'Ask whether the supplier is offering an existing formula or developing one for you. Record the approved sample code, revision allowance, exclusivity and who may reorder or transfer the formula.',
  'اسأل إن كان المصنع يعرض تركيبة جاهزة أم يطوّر تركيبة خاصة بك. سجّل رمز العيّنة المعتمدة وعدد التعديلات وشروط الحصرية ومن يحق له إعادة الطلب أو نقل التركيبة.'],
  ['Components and minimums','المكوّنات والحد الأدنى للطلب',
  'Request separate minimums for the bottle, pump, cap, printed carton and filling run. If the carton printer requires 3,000 units for a 1,000-bottle order, agree who pays for and stores the remaining 2,000.',
  'اطلب الحد الأدنى لكل من القارورة والمضخّة والغطاء والعلبة المطبوعة وعملية التعبئة. إذا اشترطت المطبعة ثلاثة آلاف علبة لطلب ألف قارورة فاتفق مسبقاً على من يدفع تكلفة الألفين المتبقيتين ومن يخزّنهما.'],
  ['Sample approval','اعتماد العيّنة',
  'Request a filled sample with the proposed pump and decoration. Record spray performance, leakage checks, label fit and the approved artwork version. Keep a matching reference sample for delivery inspection.',
  'اطلب عيّنة معبّأة بالمضخّة والزخرفة المقترحتين. سجّل أداء الرش ونتائج فحص التسرب وملاءمة الملصق وإصدار التصميم المعتمد. احتفظ بعيّنة مرجعية للمقارنة عند الاستلام.'],
  ['Destination and documents','الوجهة والمستندات',
  'Specify the destination country and sales channel. Ask who will review local labelling, arrange any required filings and supply the documents for the chosen formula. Confirm the current requirements with the destination authority before printing.',
  'حدّد دولة البيع وقناة التوزيع. اتفق على الجهة التي ستراجع الملصق وتنجز الإجراءات المطلوبة وتوفّر مستندات التركيبة المختارة. تأكّد من المتطلبات الحالية لدى الجهة المختصة في بلد البيع قبل الطباعة.'],
  ['Price per accepted bottle','تكلفة القارورة المقبولة',
  'Separate one-time development, mould and artwork charges from repeat costs. Compare the total including agreed delivery costs divided by accepted units. Ask for a second quotation for an unchanged repeat order.',
  'افصل تكاليف التطوير والقوالب والتصميم عن التكاليف المتكررة. اقسم الإجمالي شاملاً تكاليف التسليم المتفق عليها على عدد القوارير المقبولة. اطلب تسعيرة ثانية عند تكرار الطلب بالمواصفات نفسها.']
] as const;

export default async function Manufacturing({params}:Props){
  const {locale}=await params;
  const ar=locale==='ar';
  return <div className="section">
      <SearchPage locale={locale} metadata={await generateMetadata({params})} kind="WebPage" /><div className="container" style={{maxWidth:960}}>
    <span className="eyebrow">{ar?'الإمارات ودول الخليج':'UAE and GCC'}</span>
    <h1 className="h1">{ar?'تجهيز طلب تصنيع عطر بعلامتك الخاصة':'Plan your private-label perfume order'}</h1>
    <p className="lede">{ar?'حدّد أولاً من يوفّر التركيبة والعبوات ومن ينفّذ التعبئة. يحيلك هذا الدليل إلى نموذج للمراجعة اليدوية. توافر المصانع وشروط التنفيذ بحاجة إلى تأكيد.':'Decide who supplies the formula, who buys the packaging and who fills the bottles. Use this guide to prepare a request for manual review. Confirm facility availability and terms directly.'}</p>
    <ProductionPlanner locale={locale}/>
    <h2 className="h2">{ar?'خمسة بنود لمقارنة العروض':'Five checks before comparing quotes'}</h2>
    {checklist.map(([en,arabic,body,bodyAr])=><section key={en} style={{marginBlock:22,maxWidth:'74ch'}}>
      <h3>{ar?arabic:en}</h3><p>{ar?bodyAr:body}</p></section>)}
    <nav className="cluster" style={{gap:16,flexWrap:'wrap'}}>
      <Link href={`/${locale}/products/perfume-packaging`}>{ar?'تغليف العطور':'Packaging guide'}</Link>
      <Link href={`/${locale}/products/private-label-perfumes`}>{ar?'عطور العلامة الخاصة':'Private-label formats'}</Link>
      <Link href={`/${locale}/directory`}>{ar?'دليل الموردين':'Supplier directory'}</Link>
      <Link href={`/${locale}/rfq?family=finished%20perfume&purpose=manufacturing`}>{ar?'طلب تصنيع مفصّل':'Detailed manufacturing request'}</Link>
    </nav>
  </div></div>;
}
