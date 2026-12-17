import type { Metadata } from 'next';
import {buildMetadata} from '@/lib/metadata';
import { KnowledgeCenter } from '@/components/knowledge/center';
import { LibraryFilter, type Entry } from '@/components/knowledge/filter';
import { center, guideLink } from '@/lib/knowledge';
import { getArticle, articleTitle, articleReviewer } from '@/lib/articles';
import { resolveSources } from '@/data/articles/sources';
import { uaeSummary as summary, sallaPacks, saudiEdition } from '@/lib/market-study';

type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:{params:Promise<{locale:string}>}): Promise<Metadata> {
  const {locale}=await params;
  const {title,description}=center('research',locale);
  return buildMetadata({
    path: `/${locale}/research`, locale, title, description,
    alternateLocalePath: `/${locale==="ar"?'en':'ar'}/research`,
  });
}
export default async function Research({params}:Props) {
 const {locale}=await params, ar=locale==='ar', t=(en:string,arabic:string)=>ar?arabic:en;
 const prices=t('Market prices','أسعار السوق'), quality=t('Grades and testing','الدرجات والفحص'), trade=t('Origin and trade','المنشأ والتجارة');
 const [small,large]=sallaPacks;
 const reports=[
  [prices,'quality/gulf-price-baseline',t('Gulf','الخليج'),t('Check currency, unit and observation period before comparing bands.','راجع العملة والوحدة وتاريخ الرصد قبل مقارنة نطاقين.'),'gulf-price-baseline'],
  [quality,'quality/grade-label-dataset','',t('Compare each seller’s definition with the physical sample.','قارن تعريف البائع للدرجة بعينة من نفس الدفعة.'),'grade-label-catalogue'],
  [quality,'quality/oud-authenticity-protocol','',t('Separate repeatable observations from conclusions requiring laboratory evidence.','ميّز الملاحظات القابلة للتكرار عن النتائج التي تحتاج إلى فحص مخبري.')],
  [trade,'origins/india/assam',t('India','الهند'),t('Compare the harvest district with the distillation site.','قارن منطقة الحصاد بموقع التقطير.')],
  [trade,'origins/thailand/trat',t('Thailand','تايلاند'),t('A species range gives geographic context. A specific lot needs its own records.','يبيّن نطاق النوع السياق الجغرافي وتحتاج الدفعة إلى وثائق تخصها.')],
  [trade,'trade/agarwood-documentation','',t('Identify material, route and use before contacting the authorities.','حدّد المادة والمسار والغرض من الاستخدام قبل مراجعة الجهات المختصة.')],
 ];
 const entries:Entry[]=reports.map(([group,slug,market,note,file])=>{
   const article=getArticle(slug)!, link=guideLink(slug,locale)!, title=articleTitle(article,link.lang);
   const sources=resolveSources(article.sourceIds);
   return {id:slug,group,market,text:title+' '+note,content:<article className="og-panel" style={{marginBlock:14}}>
     <small>{group} · {articleReviewer(article,locale)} · {article.reviewedOn}</small>
     <h3><a href={link.href} lang={link.lang}>{title}</a></h3><p>{note}</p>
     {file&&<a href={'/data/'+file}>{t('Download data','تنزيل البيانات')} (JSON)</a>}
     <details><summary>{t('Source records','سجل المصادر')} ({sources.length})</summary>
       <ul>{sources.map((s,i)=><li key={i}><a href={s.url}>{ar&&s.labelAr||s.label}</a> · {s.retrievedOn}<p>{ar&&s.scopeAr||s.scope}</p></li>)}</ul>
     </details></article>}
 });
 for(const [name,region,path,file,note] of [
   [t('UAE pack prices','أسعار العبوات الإماراتية'),t('United Arab Emirates','الإمارات'),'uae','uae-retail-prices',t('Inspect seller, weight and availability for each AED asking price.','راجع البائع والوزن والتوفر لكل سعر بالدرهم.')],
   [t('Saudi pack prices','أسعار العبوات السعودية'),t('Saudi Arabia','السعودية'),'saudi-arabia','saudi-wood-2026-12-06',t('Compare pack weights and SAR prices. Availability is unknown.','قارن الأوزان والأسعار بالريال. التوفر غير معلوم.')]
 ]) entries.push({id:path,group:prices,market:region,text:name+' '+note,content:<article className="og-panel" style={{marginBlock:14}}><small>{prices} · {path==='uae'?summary?.reviewed:saudiEdition[0].reviewed}</small><h3><a href={'/'+locale+'/market/'+path}>{name}</a></h3><p>{note}</p><a href={'/data/'+file}>JSON</a></article>});
 return <KnowledgeCenter kind="research" locale={locale}>
 <section id="destinations">
   <h2>{t('How we research buying destinations','منهجية البحث حسب الوجهة')}</h2>
   <p>{t('The December 2026 edition adds 169 English buying guides and nine access advisories. Each starts with a local purchase or delivery question. Examples illustrate a decision and do not represent a shop visit or a live quotation.','تضيف نسخة ديسمبر ٢٠٢٦ ١٦٩ دليل شراء بالإنجليزية وتسع ملاحظات بشأن الوصول. الأمثلة توضيحية ولا تمثل زيارة متجر أو عرض سعر حالي.')}</p>
   <p>{t('For 145 destinations we selected named trading partners in the 2024 WITS tables for perfumes (330300) or incense preparations (330741). Destination imports take priority over reports by exporters. Missing or ambiguous entries are omitted. Neither category measures pure oud.','اخترنا شركاء تجاريين من جداول عام ٢٠٢٤ للعطور أو مستحضرات البخور في ١٤٥ وجهة. نعطي الأولوية لواردات الوجهة ونستبعد البيانات الملتبسة. لا تقيس هذه الفئات العود الخالص.')}</p>
   <a href={'/'+locale+'/world#buying'}>{t('Explore destinations and local sources','تصفح الوجهات والمصادر المحلية')}</a>
 </section>
 <section id="packs"  className="og-panel">
   <span className="eyebrow">{t('Retail study · December 2026','دراسة تجزئة · ديسمبر ٢٠٢٦')}</span>
   <h2>{t('Does the lowest price per gram give the lowest total?','هل يعني أقل سعر للغرام أقل تكلفة للطلب؟')}</h2>
   {small&&large&&small.seller===large.seller&&<>
   <p>{t('For a 50 g target, compare three ways of ordering whole packs from the same seller. Assume enough stock from one batch at the recorded prices.','لطلب ٥٠ غراماً، قارن ثلاث طرق لشراء عبوات كاملة من البائع نفسه. نفترض توفر كمية كافية من دفعة واحدة بالأسعار المسجلة.')}</p>
   <table><caption>{small.seller} · {ar?small.ar:small.name} · {small.reviewed}</caption><thead><tr><th>{t('Packs','العبوات')}</th><th>{t('Net grams','الغرامات')}</th><th>{t('Total AED','المجموع بالدرهم')}</th><th>{t('AED/g','درهم للغرام')}</th></tr></thead>
   <tbody>{[[small,large],[large,large],[small,small,small]].map(list=>{
     const g=list.reduce((sum,r)=>sum+r.grams,0), cost=list.reduce((sum,r)=>sum+r.price,0);
     return <tr key={g}><td dir="ltr">{list.map(r=>r.grams).join(' + ')} g</td><td>{g}</td><td>{cost}</td><td>{(cost/g).toFixed(2)}</td></tr>
   })}</tbody></table>
   <p>{t('Mixing sizes saves','يوفر الجمع بين الحجمين')} {large.price-small.price} AED {t('compared with two large packs.','مقارنة بعبوتين كبيرتين.')} <a href={'/'+locale+'/market/uae#packs'}>{t('Try another weight','جرّب وزناً آخر')}</a></p></>}
   <h3>{t('Method and exclusions','الطريقة والاستبعادات')}</h3>
   <p>{t('UAE, 5 December. Divide price by net grams and count each available listing once.','الإمارات، ٥ ديسمبر. نقسم السعر على الوزن بالغرام ونحسب كل عرض متاح مرة واحدة.')} {t('Median','الوسيط')} {summary?.range?.median} AED/g · {summary?.included} {t('included','عروض متاحة')} · {summary?.excluded} {t('excluded for stock status','مستبعدة بسبب حالة المخزون')} · {summary?.sellers} {t('sellers','بائعين')}.</p>
   <p>{t('Saudi Arabia, 6 December. All 20 pack prices came from one seller with unconfirmed stock. Keep SAR and AED separate. Both snapshots exclude delivery and cannot establish current stock, grade, origin or national prices.','السعودية، ٦ ديسمبر. الأسعار العشرون لبائع واحد دون تأكيد المخزون. نفصل الريال عن الدرهم. لا تشمل البيانات التوصيل ولا تثبت التوفر الحالي أو الدرجة أو المنشأ أو السعر الوطني.')}</p>
   <a href="/data/oud-pack-study.csv">{t('Download both snapshots with source URLs','تنزيل بيانات البلدين وروابط المصادر')} (CSV)</a>
 </section>
 <h2>{t('Reports, methods and data','التقارير والمنهجية والبيانات')}</h2><LibraryFilter ar={ar} entries={entries}/>
 <details id="changes"><summary>{t('Versions and corrections','الإصدارات والتصحيحات')}</summary>
 <p>{t('17 December 2026 · First comparison using archived listings. Dates refer to source review. For corrections include seller, pack size, date and source URL.','١٧ ديسمبر ٢٠٢٦ · أول مقارنة بالعروض المحفوظة. التواريخ تخص مراجعة المصدر. للتصحيح اذكر البائع والوزن والتاريخ ورابط المصدر.')}</p></details>
 </KnowledgeCenter>
}
