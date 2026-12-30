import { ReadingLinks } from '@/components/knowledge/ReadingLinks';
import { fieldCheck } from '@/lib/field-checks';
import { AnswerContext } from '@/components/answer-context';
import {SITE_URL} from '@/lib/metadata';
import {serializeJsonLd} from '@/lib/jsonld';
import {compiledOn,labelAr,type LocalGuideRecord} from '@/lib/local-buying';
import references from '@/data/delivery-reference.json';
import {QuoteCheck} from './quote-check';

const checks={
  chips:['افحص عينة تمثّل الدفعة','اسأل عن نوع الشجرة ومكان الحصاد والمعالجة ورقم الدفعة. اتفق على اختيار الرقائق يدويًا أو سحبها عشوائيًا. إذا احتوت دفعة وزنها 12 غ على غرامين من الفتات الذي لن تستخدمه، فالوزن المفيد 10 غ. اقسم التكلفة شاملة التوصيل على هذا الوزن.','trade/agarwood-documentation','وثائق خشب العود'],
  oil:['قارن كمية الدهن الفعلية','اسأل إن كانت القارورة تحتوي على دهن عود مقطّر أو خليط أو مركّز عطري. وحّد وحدة القياس ودوّن نسبة التخفيف. أربع قوارير في كل منها 2 مل تعطيك 8 مل حتى لو اتّسعت كل قارورة لثلاثة ملليلترات. احتفظ بعينة مرقّمة لمقارنتها بالطلب التالي.','comparisons/attar-oud-oil-fragrance-oil','مقارنة العطور الزيتية ودهن العود'],
  perfume:['طابق إصدار العطر بدقة','قارن الاسم والتركيز والكمية وحالة كل عبوة. بخاخان سعة كل منهما 30 مل يعطيان 60 مل، وقد تُحسب رسوم المناولة مرتين. قبل الاعتماد على خيار الإرجاع، تأكد من قبول الناقل لتركيبة العطر عند الإرسال والإرجاع.','quality/fraud-identification','التحقق من المورّد'],
  incense:['احسب سعر البخور من دون العبوة','اسأل إن كان البخور خشبًا خالصًا أو رقائق معطّرة أو خليطًا مضغوطًا. إذا بلغ وزن المرطبان 100 غ مع البخور و40 غ فارغًا، فالوزن الصافي 60 غ. قارن البخور السائب بالوزن الصافي، والأقراص بعدد القطع السليمة.','using-oud/how-to-burn-oud-and-bakhoor','طريقة تبخير العود والبخور'],
} as const;

function isolate(text:string){
  return text.split(/([A-Z0-9]+(?:\+[0-9]+)?)/g).map((s,i)=>i%2?<bdi key={i} dir="ltr">{s}</bdi>:s);
}

function Trade({guide:g}:{guide:LocalGuideRecord}){
  if(!g.rows.length)return null;
  return <section id="trade">
    <h2>ماذا تُظهر بيانات التجارة لعام 2024؟</h2>
    <p>قيم التبادل التجاري بين {g.nameAr} وشركاء مختارين بآلاف الدولارات الأمريكية. يفتح كل رابط الجدول الأصلي في قاعدة بيانات البنك الدولي للتجارة العالمية.</p>
    <div className="og-grid">{g.rows.map(row=><div className="og-panel" key={row.hs}>
      <small>رمز النظام المنسق <bdi>{row.hs}</bdi> · 2024</small>
      <h3>{row.hs==='330300'?'العطور ومياه التواليت':'البخور والمستحضرات الأخرى المعدّة للحرق'}</h3>
      <p>{row.flow==='imports'?'الواردات التي أبلغت عنها '+g.nameAr+' من الشركاء الآتين':'الصادرات إلى '+g.nameAr+' بحسب بيانات الشركاء المصدّرين'}</p>
      <ul>{row.partners.map(([name,v])=><li key={name}>{labelAr(name)} · <strong><bdi>{v.toLocaleString('ar',{minimumFractionDigits:2,maximumFractionDigits:2})}</bdi></strong></li>)}</ul>
      <a href={row.url}>جدول {row.flow==='imports'?'الواردات':'الصادرات'} · <bdi>WITS · HS {row.hs}</bdi></a>
    </div>)}</div>
    <p>تشمل هذه الفئات منتجات كثيرة، فلا يمكن منها تحديد حصة العود وحده أو مكان نمو الشجرة أو سعر زجاجة بعينها. وقد يكون المصدّر وسيطًا يعيد البيع. راجع وثائق الدفعة لدى المورّد على حدة.</p>
    <details><summary>كيف اخترنا الأرقام؟</summary>
      <p>اعتمدنا واردات الوجهة لعام 2024 حيث توفرت، وإلا رجعنا إلى الصادرات التي أبلغ عنها الشركاء. اخترنا من كل جدول شريكين على الأكثر من أصحاب القيم المرتفعة، واستبعدنا إجمالي العالم والاتحاد الأوروبي. قد تختلف بيانات الواردات عن بيانات الصادرات المقابلة، لذلك لا نجمعهما ولا نعدّ غياب البيانات قيمة صفرية.</p>
    </details>
  </section>
}

export function LocalBuyingAr({guide:g}:{guide:LocalGuideRecord}){
  const ref=references[g.iso as keyof typeof references];
  const check=g.product==='hold'?null:checks[g.product];
  const code=g.iso.toLowerCase();
  const schema={'@context':'https://schema.org','@type':'Article',inLanguage:'ar',headline:g.titleAr,
    description:g.questionAr,abstract:g.answerAr,url:SITE_URL+g.hrefAr,mainEntityOfPage:SITE_URL+g.hrefAr,
    ...(g.indexable?{translationOfWork:{'@type':'Article',url:SITE_URL+g.href,inLanguage:'en'}}:{}),
    isPartOf:{'@type':'WebPage',url:SITE_URL+g.hrefAr,breadcrumb:{'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'دليل العود',item:SITE_URL+'/ar'},
      {'@type':'ListItem',position:2,name:'البلدان والأقاليم',item:SITE_URL+'/ar/world'},
      {'@type':'ListItem',position:3,name:g.nameAr,item:SITE_URL+g.hrefAr},
    ]}},
    author:{'@type':'Organization',name:'دليل العود',url:SITE_URL+'/ar/about'},
    spatialCoverage:{'@type':'Place',name:g.nameAr},citation:[...g.sourcesAr.map(s=>s[1]),...g.rows.map(r=>r.url)]};
  return <article lang="ar" dir="rtl" data-review-digest={g.review.digest} data-destination={g.iso} className="container og-work" style={{maxWidth:860,paddingBlock:24}}>
    {g.indexableAr&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}}/>}
    <nav className="cluster" aria-label="مسار التصفّح"><a href="/ar">دليل العود</a>
      <a href="/ar/world#buying">الوجهات</a><span>{g.nameAr}</span>
      <a href={g.href} hrefLang="en" lang="en">English</a></nav>
    <h1>{g.titleAr}</h1>
    <p className="meta">دليل العود · بحث مكتبي · <time dateTime={compiledOn}>17 ديسمبر 2026</time> · <bdi>{g.iso}</bdi></p>
    {g.aiReleased?<p className="meta">تُرجمت هذه الصفحة وروجعت بمساعدة الذكاء الاصطناعي. لم يراجعها محرّر بشري مستقل.</p>:!g.review.approved&&<p className="meta">الترجمة العربية بانتظار مراجعة محرّر ناطق بالعربية.</p>}
    {!g.retail&&<p className="og-panel">هذه صفحة معلومات عن قيود الوصول. لا يقدّم دليل العود خدمة البيع أو الشحن إلى هذه الوجهة، ولا يعني ذكرها أن التسليم ممكن. راجع الجهة المسؤولة قبل اتخاذ أي إجراء.</p>}
    <section id="answer" className="direct-answer-box">
      <h2>{isolate(g.questionAr)}</h2><p>{isolate(g.answerAr)}</p>
    </section>
    <nav className="cluster" aria-label="محتويات الصفحة">
      {check&&<a href="#compare">مقارنة العروض</a>}{g.rows.length>0&&<a href="#trade">بيانات التجارة</a>}
      {check&&<a href="#cost">حساب التكلفة</a>}<a href="#sources">المصادر المحلية</a>
    </nav>
    {check&&<section id="compare"><h2>{check[0]}</h2>
      {g.exampleAr&&<p>{isolate(g.exampleAr)}</p>}<p>{check[1]}</p>
      <a href={'/ar/guides/'+check[2]} hrefLang="ar">{check[3]}</a></section>}
    {g.retail && fieldCheck(g.slug) && <AnswerContext slug={g.slug} locale="ar"/>}
    <Trade guide={g}/>
    {check&&<p><a href={'/ar/faq#destination-'+code}>المزيد من الأسئلة عن الشراء في {g.nameAr}</a> · <a href={'/ar/research#market-'+code}>بيانات {g.nameAr} ومصادرها</a></p>}
    {check&&<section className="og-panel" id="cost">
      <h2>قارن التكلفة الإجمالية مع التوصيل إلى {g.nameAr}</h2>
      <p>اطلب من كل مورّد عرضًا للكمية نفسها إلى عنوان التسليم نفسه. سجّل السعر بعملة الفاتورة واسأل عن رسوم المناولة والتخليص قبل إضافتها، حتى لا تحسبها مرتين.</p>
      <QuoteCheck ar code={g.iso} name={g.nameAr} defaultCurrency={ref.currency[0]||''} initialUnit={g.product==='oil'||g.product==='perfume'?'ml':'g'}/>
    </section>}
    <section id="sources"><h2>المصادر المحلية وحدود البحث</h2>
      <ul>{g.sourcesAr.map(([label,link])=><li key={link}><a href={link}>{label}</a></li>)}</ul>
      <p>تشرح هذه المراجع كيفية كتابة العنوان والوصول إلى الوجهة. اسأل الناقل إن كان يقبل شحن المنتج إلى عنوانك. لم نتحقق من توافر المنتج لدى متجر بعينه أو من مسار شحنتك ورسومها والتصاريح المطلوبة لها.</p>
      <div className="cluster">{check&&<a href={'/ar/world/'+g.iso+'#cost'}>مصادر بيانات الجغرافيا والعملات</a>}
        <a href="/ar/research#destinations">منهجية البحث</a><a href="/ar/faq">أسئلة المشترين</a><a href="/ar/corrections">اقتراح تصحيح</a></div>
    </section>
  {!g.retail && <nav aria-label="مراجع الوصول" className="cluster">
    <a href="/ar/guides#topic-advisories">ملاحظات الوصول إلى وجهات أخرى</a>
    <a href="/ar/world">سجل البلدان والأقاليم</a>
    <a href="/ar/editorial-policy">كيف نراجع المعلومات</a>
    <a href="#sources">مصادر هذه الصفحة</a>
  </nav>}
  {g.retail && <ReadingLinks locale="ar" slug={g.slug} />}
    </article>
}
