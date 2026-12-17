import {localGuide} from './local-buying.ts';
import countries from '../data/country_registry.json' with {type:'json'};
import {guideLink} from './knowledge.ts';
import {destinationLinks} from './destination-links.ts';

export const cityMarkets: [string,string,string,string][] = [
 ['AE','dubai-deira-perfume-souk-procurement','Dubai · Deira','دبي · ديرة'],
 ['AE','abu-dhabi-oud-perfume-shopping','Abu Dhabi','أبوظبي'],
 ['SA','riyadh-souq-al-zal-procurement','Riyadh · Souq Al Zal','الرياض · سوق الزل'],
 ['SA','jeddah-al-balad-oud-perfume','Jeddah · Al Balad','جدة · البلد'],
 ['SA','taif-rose-and-oud-perfume','Taif','الطائف'],
 ['QA','doha-souq-waqif-oud-perfume','Doha · Souq Waqif','الدوحة · سوق واقف'],
 ['KW','kuwait-al-mubarakiya-oud','Kuwait City · Mubarakiya','الكويت · المباركية'],
 ['BH','manama-suq-oud-perfume','Manama','المنامة'],
 ['OM','muscat-muttrah-souq-fragrance','Muscat · Muttrah','مسقط · مطرح'],
 ['OM','salalah-al-haffa-frankincense','Salalah · Al Haffa','صلالة · الحافة'],
];
export const pilot:Record<string,[string,string,string,string,string]> = {
 AE:['dubai','At a Deira counter, write the seller’s lot number on the sample bag. If a warehouse dispatches the order, ask for a photo of both labels before paying. Compare the quote with the UAE pack study only after checking the grade and weight.',
 'في ديرة دوّن رقم الدفعة على كيس العينة. إذا أرسل المستودع الطلب فاطلب صورة الملصقين قبل الدفع وقارن العرض بدراسة العبوات بعد التحقق من الوزن والدرجة.','market/uae#packs','AED'],
 SA:['saudi','For an order collected in Riyadh or shipped from Jeddah, ask each branch for the net grams in its tola and a stock confirmation. Compare delivered SAR totals for your target weight.',
 'إذا استلمت في الرياض أو شحنت من جدة فاسأل الفرع عن وزن التولة بالغرام وتوفر الكمية. قارن مجموع التكلفة بالريال للوزن المطلوب.','market/saudi-arabia','SAR'],
 IN:['assam','Request two records for an Assam oil. Match the intake district to the distillation log, then check that the lot code appears on the sample and the full bottle. Keep domestic freight separate in the INR quote.',
 'اطلب سجل الاستلام وسجل التقطير لدهن آسام وطابق رقم الدفعة على العينة والعبوة. افصل الشحن المحلي في عرض الروبية.','guides/origins/india/assam','INR'],
 TH:['thai-doc','For a Trat sample repacked in Bangkok, ask who changed the label and how the new vial number maps to the original batch. Ask which shipment a document covers before relying on a certification claim.',
 'لعينة من ترات أعيد تعبئتها في بانكوك اسأل عن ربط رقم العبوة الجديدة بالدفعة الأصلية وحدد الشحنة التي تغطيها الوثيقة.','guides/origins/thailand/trat','THB'],
 US:['us','Example in USD for identical samples. A domestic quote of $48 plus $7 delivery costs $55. An imported sample at $36 plus $17 freight leaves just $2 for other charges before the two offers tie. Confirm who pays them.',
 'مثال لعينتين متماثلتين بالدولار. سعر محلي ٤٨ مع توصيل ٧ يساوي ٥٥. عينة مستوردة بسعر ٣٦ وشحن ١٧ تترك دولارين فقط قبل تساوي العرضين. تحقّق ممن يتحمل الرسوم.','guides/buying/in/united-states/fragrance-oils','USD'],
 GB:['uk','For a UK quote, specify the delivery postcode and confirm the dispatch location. Ask for the invoice currency and a GBP total with delivery, handling and any outstanding charges shown separately.',
 'حدّد الرمز البريدي للتسليم في المملكة المتحدة وتحقق من موقع الإرسال. اطلب عملة الفاتورة والمجموع بالجنيه مع فصل التوصيل والمناولة والرسوم المعلّقة.','tools','GBP'],
};
export function locations(locale:string){
 return countries.map(c=>{
   const slug='buying/in/'+c.proposed_slug;
   const note=localGuide(slug);
   const buyer=guideLink(slug,locale)??(note?.indexable?{href:note.href,lang:'en'}:null);
   const readerLink=locale==='ar' && note?.indexable?{href:note.hrefAr,lang:'ar'}:buyer;
   const advisory=note&&!note.indexable?(locale==='ar'?note.hrefAr:note.href):null;
   return {...c,slug,buyer,readerLink,advisory,origin:guideLink('origins/'+c.proposed_slug,locale),
     services:buyer?destinationLinks(slug,locale):[],
     cities:cityMarkets.filter(m=>m[0]===c.iso2).map(([,city,en,ar])=>({
       ...guideLink('buying/in/'+city,locale),label:locale==='ar'?ar:en
     })).filter(m=>m.href)};
 });
}
export function locationFor(slug:string){
 const [, ,name]=slug.split('/');
 const city=cityMarkets.find(m=>m[1]===name);
 return countries.find(c=>c.iso2===city?.[0]||c.proposed_slug===name);
}
