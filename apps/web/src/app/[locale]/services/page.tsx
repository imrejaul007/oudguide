import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata, SITE_URL } from '@/lib/metadata';
import { serializeJsonLd } from '@/lib/jsonld';
import { directoryCounts } from '@/lib/data';

type Props = { params: Promise<{locale: string}> };
const sections = [
  ['learn','Understand the material','تعرّف على المادة',
    'Check a trade name, look up a production method or read the evidence behind a market figure.',
    'تحقّق من معنى الاسم التجاري وطريقة الإنتاج ومصدر الأرقام الواردة في تقارير السوق.', [
    ['guides','Encyclopedia','الموسوعة'],['products','Product families','أصناف المنتجات'],
    ['products#product-type-catalogue','Search product types','البحث في أنواع المنتجات'],
    ['glossary','Trade terms','المصطلحات التجارية'],['research','Research and data','الأبحاث والبيانات'],
    ['world','Origins and buying guides by country','مناطق المنشأ وأدلة الشراء حسب الدولة'],
    ['faq','Frequently asked questions','الأسئلة الشائعة'],['community','Questions and sample reviews','الأسئلة وتقييمات العيّنات']]],
  ['compare','Compare prices and suppliers','قارن الأسعار والمورّدين',
    'Compare weight, delivery costs and minimum orders. Check the lot number before treating a sample as representative of a larger order.',
    'قارن الوزن وتكلفة التوصيل والحد الأدنى للطلب. طابق رقم دفعة العيّنة مع رقم دفعة طلب الجملة.', [
    ['directory','Supplier directory','دليل المورّدين'],['directory/map','Producer map','خريطة المنتجين'],
    ['directory/brands','Brand directory','دليل العلامات التجارية'],['shortlist','Saved suppliers','المورّدون المحفوظون'],
    ['compare','Compare offers and guides','مقارنة الخيارات والأدلة'],['tools','Delivered cost calculator','حاسبة التكلفة بعد التوصيل'],
    ['market','Dated price observations','الأسعار حسب تاريخ الرصد'],['collection','Sample journal on this device','سجلّ العيّنات على هذا الجهاز']]],
  ['source','Request samples or a quotation','اطلب عيّنات أو عرض سعر',
    'Include the quantity, unit and destination. OudGuide reviews detailed requests manually. You approve each supplier by name before sharing contact details.',
    'حدّد الكمية ووحدة القياس والوجهة. يراجع فريقنا الطلبات المفصّلة يدوياً. اختر كل مورّد بالاسم قبل مشاركة بيانات التواصل.', [
    ['sourcing','Sourcing assistant','مساعد التوريد'],['b2b','Wholesale portal','بوابة الجملة'],
    ['b2b/suppliers','Supplier storefronts','صفحات المورّدين'],['rfq?samples=yes','Request samples first','طلب عيّنات أولاً'],
    ['b2b/quote','Quick quote request','طلب تسعير سريع'],['rfq','Detailed sourcing request','طلب توريد مفصّل'],
    ['inquiries','Requests from this browser','طلبات هذا المتصفح'],['how-supplier-matching-works','How introductions work','طريقة التواصل مع المورّدين']]],
  ['business','Manage a business profile','إدارة ملف المنشأة',
    'Claim your listing for free. Annual membership covers publication of your chosen contact details. Checkout is currently closed. Membership does not change ranking or verify a batch.',
    'اطلب إثبات ملكية ملفك مجاناً. تتيح العضوية السنوية عرض بيانات التواصل التي تختارها. الدفع غير متاح حالياً. لا تؤثر العضوية في ترتيب النتائج ولا تثبت أصالة الدفعة.', [
    ['for-businesses','Claim your listing','إثبات ملكية الملف'],['membership','Membership terms','شروط العضوية'],
    ['partners/opportunities','Partner access','دخول الشركاء'],['for-businesses/perfume-manufacturing','Contract and private-label manufacturing guide','دليل التصنيع التعاقدي والعلامات الخاصة'],
    ['verification','Profile evidence','أدلة التحقق من الملفات'],['directory/ranking-policy','Ranking policy','سياسة الترتيب']]],
  ['help','Get help or make a correction','المساعدة وتصحيح المعلومات',
    'Include the page address and the claim you want reviewed. Keep private details out of public reviews.',
    'أرفق رابط الصفحة والمعلومة المراد مراجعتها. تجنّب ذكر بياناتك الخاصة في التقييمات العامة.', [
    ['contact','Contact routes','قنوات التواصل'],['corrections','Request a correction','طلب تصحيح'],
    ['privacy','Personal data requests','طلبات البيانات الشخصية'],['about','About OudGuide','عن دليل العود'],
    ['about/ownership','Ownership and commercial relationships','الملكية والعلاقات التجارية'],['editorial-policy','Editorial standards','سياسة التحرير']]]
] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const {locale}=await params;
  const ar=locale==='ar';
  return buildMetadata({locale,path: `/${locale}/services`,alternateLocalePath:ar?'/en/services':'/ar/services',
    title:ar?'خدمات دليل العود للمشترين والمورّدين':'OudGuide services for buyers and suppliers',
    description:ar?'ابحث عن مورّدي العود وقارن الأسعار واطلب عيّنات أو عرض سعر وتعرّف على إدارة ملف منشأتك.':'Find oud suppliers, compare delivered prices, request samples, manage a business profile or correct a listing.'});
}

export default async function Services({params}:Props) {
  const {locale}=await params;
  const ar=locale==='ar', root='/'+locale+'/';
  const title=ar?'خدمات دليل العود':'OudGuide services';
  const visible=sections.map(([id,en,arabic,desc,descAr,items])=>({
    id, heading:ar?arabic:en, intro:ar?descAr:desc,
    links:items.map(([path,label,labelAr])=>({href:root+path,name:ar?labelAr:label}))
  }));
  const schema={'@context':'https://schema.org','@type':'CollectionPage',name:title,url:SITE_URL+root+'services',inLanguage:locale,
    mainEntity:{'@type':'ItemList',itemListElement:visible.flatMap(s=>s.links).map((l,i)=>({
      '@type':'ListItem',position:i+1,name:l.name,url:SITE_URL+l.href
    }))}};
  return <div className="section"><div className="container" style={{maxWidth:1060}}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}} />
    <h1 className="h1">{title}</h1>
    <p className="lede">{ar?'تصفّح أدلة العود وقارن بين المورّدين قبل إرسال طلبك. عدد الملفات المنشورة في الدليل':'Research oud and compare suppliers before sending a request. Published supplier profiles'} · {directoryCounts.published}</p>
    <nav className="cluster" aria-label={title} style={{gap:8,flexWrap:'wrap'}}>
      {visible.map(s=><a className="chip" href={'#'+s.id} key={s.id}>{s.heading}</a>)}
    </nav>
    {visible.map(s=><section key={s.id} id={s.id} style={{scrollMarginTop:120,marginTop:40}}>
      <h2 className="h2">{s.heading}</h2><p style={{maxWidth:'75ch',marginBlock:14}}>{s.intro}</p>
      <div style={{display:'grid',gap:10,gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,235px),1fr))'}}>
        {s.links.map(l=><Link key={l.href} prefetch={false} className="card-frame" style={{padding:16,display:'block',textDecoration:'underline',textUnderlineOffset:4}} href={l.href}>{l.name}</Link>)}
      </div>
    </section>)}
  </div></div>;
}
