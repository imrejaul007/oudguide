import {localGuide} from '@/lib/local-buying';
import { locations,locationFor,pilot,cityMarkets } from '@/lib/locations';
import {guideLink} from '@/lib/knowledge';
import references from '@/data/delivery-reference.json';
import { QuoteCheck } from './quote-check';

export function LocationIndex({locale}:{locale:string}) {
 const ar=locale==='ar', data=locations(locale);
 return <section className="og-work" id="buying">
  <h2>{ar?'أدلة الشراء حسب البلد':'Buying guides by country'}</h2>
  <p>{ar?'اختر البلد ثم الخدمة المطلوبة. الروابط المميزة بالإنجليزية تفتح الدليل الإنجليزي.':'Choose the destination first. Open its service list to compare samples, wholesale stock, white label and manufacturing.'}</p>
  <div style={{columns:'16rem',columnGap:'2rem'}}>
    {data.filter(c=>c.readerLink).map(c=><div key={c.iso2} style={{breakInside:'avoid',padding:'.55rem 0',borderBottom:'1px solid #d5e1dc'}}>
      <a href={c.readerLink!.href} hrefLang={c.readerLink!.lang}>{ar?c.arabic_seed:c.english_seed}{ar&&c.readerLink!.lang==='en'?' (بالإنجليزية)':''}</a>
      {!!c.services.length&&<details><summary style={{cursor:'pointer'}}>{ar?'خدمات التوريد':'Sourcing services'}</summary>
      <ul>{c.services.map(s=><li key={s.href}><a href={s.href} hrefLang={s.lang}>{s.label}</a></li>)}</ul></details>}
    </div>)}
  </div>
  <h2>{ar?'ملاحظات الوصول والتسليم':'Access and delivery advisories'}</h2>
  <p>{ar?'تحقق من القيود قبل ترتيب أي توصيل.':'These locations require further checks before a purchase or delivery can be considered.'}</p>
  <ul>{data.filter(c=>c.advisory).map(c=><li key={c.iso2}><a href={c.advisory!} hrefLang={locale}>{ar?c.arabic_seed:c.english_seed}</a></li>)}</ul>
  <h2>{ar?'أسواق المدن الخليجية':'Gulf city markets'}</h2>
  <div className="cluster">{data.flatMap(c=>c.cities).map(m=><a key={m.href} href={m.href} hrefLang={m.lang}>{m.label}{ar&&m.lang==='en'?' (بالإنجليزية)':''}</a>)}</div>
  <details style={{marginTop:24}}><summary style={{cursor:'pointer'}}>{ar?'الفهرس الكامل حسب رمز البلد':'Full territory index by country code'}</summary>
   <ul style={{columns:'15rem'}}>{data.map(c=><li key={c.iso2}><a href={'/'+locale+'/world/'+c.iso2}>{c.iso2} · {ar?c.arabic_seed:c.english_seed}</a></li>)}</ul>
  </details>
 </section>
}

export function LocalGuide({slug,locale}:{slug:string;locale:string}) {
 if(!slug.startsWith('buying/in/'))return null;
 const c=locationFor(slug);
 if(!c)return null;
 const ar=locale==='ar', info=pilot[c.iso2], primary='buying/in/'+c.proposed_slug, parent=guideLink(primary,locale);
 const isCity=cityMarkets.some(m=>slug==='buying/in/'+m[1]);
 if(!info&&!isCity&&slug!==primary)return null;
 const towns=cityMarkets.filter(m=>m[0]===c.iso2&&slug!=='buying/in/'+m[1]);
 const detail=info?.[3], target=detail?.startsWith('guides/')?guideLink(detail.slice(7),locale):null;
 return <section className="og-work og-panel">
  <h2>{ar?'خطوات الشراء في '+c.arabic_seed:'Buying in '+c.english_seed}</h2>
  {info&&slug===primary&&<p>{info[ar?2:1]}</p>}
  <div className="cluster">
   {isCity&&parent&&<a href={parent.href}>{ar?'دليل البلد':'Country buying guide'}</a>}
   {towns.map(([,city,en,arabic])=>{
    const route=guideLink('buying/in/'+city,locale);
    return route&&<a key={city} href={route.href} hrefLang={route.lang}>{ar?arabic+(route.lang==='en'?' (بالإنجليزية)':''):en}</a>
   })}
   {info&&<a href={'/'+locale+'/faq#'+info[0]}>{ar?'سؤال محلي':'Local buyer question'}</a>}
   {detail&&detail!=='guides/'+slug&&<a href={target?.href||'/'+locale+'/'+detail}>{ar?'المرجع والأداة'+(target?.lang==='en'?' (بالإنجليزية)':''):({AE:'Compare UAE packs',SA:'Saudi prices',US:'US fragrance samples',IN:'Assam origin',TH:'Trat origin',GB:'Compare costs'} as Record<string,string>)[c.iso2]}</a>}
   <a href={'/'+locale+'/world/'+c.iso2+'#cost'}>{ar?'حساب تكلفة التسليم':'Check delivered cost'}</a>
   <a href={'/'+locale+'/world#buying'}>{ar?'بلدان أخرى':'Other destinations'}</a>
  </div>
 </section>
}

export function Destination({locale,code,name}:{locale:string;code:string;name:string}) {
 const ar=locale==='ar', ref=references[code as keyof typeof references];
 const row=locations(locale).find(c=>c.iso2===code)!;
 const note=localGuide(row.slug);
 if(row.advisory) return <section className="og-work og-panel" id="cost">
   <h2>{ar?'حدود التوصيل':'Check access before arranging delivery'}</h2>
   {ar&&note&&<p>{note.answerAr}</p>}
   <a href={row.advisory} hrefLang={locale}>{ar?'اقرأ ملاحظات الوصول':'Read the advisory for '+name}</a>
 </section>;
 return <section id="cost"  className="og-work og-panel">
   <h2>{ar?'تكلفة التسليم إلى '+name:'Delivered cost in '+name}</h2>
   <p>{ar?ref.regionAr:ref.region} {ref.m49&&' · M49 '+ref.m49} {ref.currency.length>0&&' · '+ref.currency.join(' / ')}</p>
   <p>{ar?'تحقّق من عملة الفاتورة وموقع الإرسال. الأسعار المحلية المرجعية لا تعني أن المورد يشحن إلى الوجهة.':'Confirm the invoice currency and dispatch location first. Currency references do not confirm local availability or delivery.'}</p>
   {ar&&note&&<p>{note.answerAr}</p>}
   <QuoteCheck ar={ar} code={code} name={name} defaultCurrency={ref.currency[0]||''}/>
   <div className="cluster">
    {note?.indexable&&<a href={'/'+locale+'/research#market-'+code.toLowerCase()}>{ar?'بيانات الوجهة ومصادرها':'Destination evidence'}</a>}
    {row.readerLink&&<a href={row.readerLink.href}>{ar?'دليل الشراء'+(row.readerLink.lang==='en'?' (بالإنجليزية)':''):'Buying guide'}</a>}
    {row.origin&&<a href={row.origin.href}>{ar?'دليل المنشأ':'Origin guide'}</a>}
    {row.cities.map(m=><a key={m.href} href={m.href}>{m.label}{ar&&m.lang==='en'?' (بالإنجليزية)':''}</a>)}
   </div>
   <details><summary>{ar?'مصادر البيانات الجغرافية والعملات':'Geography and currency sources'}</summary>
    <a href="https://unstats.un.org/unsd/methodology/m49/overview/">UN M49</a> · <a href="https://github.com/unicode-org/cldr-json/blob/main/cldr-json/cldr-core/supplemental/currencyData.json">Unicode CLDR 49</a> · <a href="https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html">ISO 4217</a> · 2026-12-17
   </details>
 </section>
}
