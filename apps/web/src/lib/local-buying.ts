import {inArabicRelease} from './arabic-release.ts';
import {reviewStatus} from './destination-review.ts';
import labels from '../data/destination-labels-ar.json' with {type:'json'};
import guidance from '../data/destination-ar.json' with {type:'json'};
import registry from '../data/country_registry.json' with {type:'json'};
import notes from '../data/local-buying.json' with {type:'json'};
import observations from '../data/local-trade.json' with {type:'json'};

export const compiledOn = '2026-12-17';
export const subjects = {
  oil: 'Oud oil and attar',
  chips: 'Agarwood chips',
  incense: 'Incense and bakhoor',
  perfume: 'Oud perfume',
  hold: 'Access and delivery limits',
};
type Note = {
  product: keyof typeof subjects;
  question: string;
  answer: string;
  example?: string;
  postal?: boolean;
  extra?: [string,string][];
};
type Observation = {
  hs: '330300'|'330741';
  flow: 'imports'|'exports';
  code: string;
  partners: [string,number][];
};
function validNote(n:typeof notes[keyof typeof notes]): n is typeof n & Note {
  return Object.hasOwn(subjects,n.product) && n.answer.length>100 && n.question.endsWith('?')
    && (!('extra' in n) || n.extra.every(pair=>pair.length===2 && pair[1].startsWith('https://')));
}
function validRow(r:typeof observations[keyof typeof observations][number]):r is typeof r & Observation {
  return ['330300','330741'].includes(r.hs) && ['imports','exports'].includes(r.flow)
    && /^[A-Z]{3}$/.test(r.code) && r.partners.length>0
    && r.partners.every(p=>p.length===2 && typeof p[0]==='string' && typeof p[1]==='number' && p[1]>0);
}
const records:Record<string,Note>={};
for(const [iso,n] of Object.entries(notes)){
  if(!validNote(n)) throw new Error('Invalid destination note '+iso);
  records[iso]=n;
}
const trade:Record<string,Observation[]>={};
for(const [iso,rows] of Object.entries(observations)){
  trade[iso]=rows.map((r):Observation=>{
    if(!validRow(r)) throw new Error('Invalid trade evidence '+iso);
    return r;
  });
}
function citation({hs,code,flow}:Observation){
  const path=flow==='imports' ? code+'/year/2024/tradeflow/Imports/partner/ALL' :
    'ALL/year/2024/tradeflow/Exports/partner/'+code;
  return 'https://wits.worldbank.org/trade/comtrade/en/country/'+path+'/product/'+hs;
}

export function labelAr(name:string){
  const label=labels[name as keyof typeof labels];
  if(!label) throw new Error('Missing Arabic destination label '+name);
  return label;
}
export const localGuides = registry.flatMap(c=>{
  const iso=c.iso2, note=records[iso];
  if(!note) return [];
  const slug='buying/in/'+c.proposed_slug;
  const href='/en/guides/'+slug;
  const name=c.english_seed;
  const ar=guidance[iso as keyof typeof guidance];
  const answerAr=ar.answer, questionAr=ar.question, exampleAr='example' in ar?ar.example:undefined;
  const hrefAr='/ar/guides/'+slug;
  const topicAr={oil:'دهن العود والعطور الزيتية',chips:'رقائق العود',incense:'البخور',perfume:'عطر العود',hold:'قيود الوصول والتسليم'}[note.product];
  const titleAr=(note.product==='hold'?'':'دليل شراء ')+topicAr+' في '+c.arabic_seed;
  const sourcesAr=(note.extra??[]).map(([label,url])=>[labelAr(label),url]);
  const sources=[...(note.extra??[])];
  if(note.postal) sources.push(['Universal Postal Union · '+name+' address sheet',
    'https://www.upu.int/UPU/media/upu/PostalEntitiesFiles/addressingUnit/'+c.iso3.toLowerCase()+'En.pdf']);
  if(note.postal) sourcesAr.push(['الاتحاد البريدي العالمي · كتابة العنوان في '+c.arabic_seed,sources[sources.length-1][1]]);
  const rows=(trade[iso]??[]).map(row=>({...row,url:citation(row)}));
  const retail=note.product!=='hold';
  const indexable=retail && sources.length>0 && Boolean(rows.length||note.example);
  const review=reviewStatus(iso,{note,ar,titleAr,sourcesAr,rows,partners:rows.flatMap(r=>r.partners.map(([p])=>labelAr(p)))});
  const aiReleased=!review.approved && inArabicRelease('destination:'+iso,review.digest);
  // A sourced access advisory can be read independently of retail eligibility.
  const advisory=!retail && sourcesAr.length>0 && questionAr.trim().length>0 && answerAr.trim().length>0;
  const indexableAr=(indexable || advisory) && (review.approved || aiReleased);
  return [{...note,iso,review,aiReleased,indexableAr,answerAr,questionAr,exampleAr,titleAr,hrefAr,sourcesAr,name,nameAr:c.arabic_seed,slug,href,sources,rows,retail,indexable,
    title:subjects[note.product]+(retail?' buying guide for ':' in ')+name}];
});
export type LocalGuideRecord = typeof localGuides[number];
const bySlug=new Map(localGuides.map(row=>[row.slug,row]));
export function localGuide(slug:string) {return bySlug.get(slug)}

export const buyingGuides=localGuides.filter(g=>g.indexable);
export const researchLimit='Desk research only. Carrier acceptance, local stock, permits and retail prices require separate confirmation.';
export function localReferences(g:LocalGuideRecord){
  return [
    ...g.sources.map(([title,url])=>({title,url,scope:'Local context and addressing. Check service conditions with the operator.',publisher:new URL(url).hostname})),
    ...g.rows.map(r=>({title:'WITS 2024 · HS '+r.hs+' · '+r.flow,url:r.url,scope:'Selected partners in thousands of USD. These categories do not isolate oud.',publisher:'World Bank WITS'})),
  ];
}
export const tradeExport=buyingGuides.flatMap(g=>g.rows.flatMap(r=>r.partners.map(([partner,value])=>({
  destination:g.name,iso:g.iso,year:2024,hs:r.hs,reported_flow:r.flow,
  reporter:r.flow==='imports'?g.name:partner,partner:r.flow==='imports'?partner:g.name,
  thousand_USD:value.toFixed(2),source:r.url,guide:g.href,
}))));

export const researchLimitAr='بحث مكتبي. تحقّق من قبول الناقل للشحنة والمخزون المحلي والتصاريح وأسعار التجزئة على حدة.';
export function localReferencesAr(g:LocalGuideRecord){
  return [
    ...g.sourcesAr.map(([title,url])=>({title,url,scope:'العناوين والسياق المحلي. راجع شروط الخدمة مع الناقل.',publisher:new URL(url).hostname})),
    ...g.rows.map(r=>({title:'بيانات التجارة لعام 2024 · '+r.hs+' · '+(r.flow==='imports'?'الواردات':'الصادرات'),
      url:r.url,scope:'قيم تخص شركاء مختارين بآلاف الدولارات الأمريكية وتشمل منتجات أخرى غير العود.',publisher:'البنك الدولي'})),
  ];
}
export const tradeExportAr=buyingGuides.flatMap(g=>g.rows.flatMap(r=>r.partners.map(([partner,value])=>({
  'الوجهة':g.nameAr,'رمز الوجهة':g.iso,'السنة':2024,'رمز النظام المنسق':r.hs,
  'التدفق التجاري':r.flow==='imports'?'واردات':'صادرات',
  'الجهة المبلّغة':r.flow==='imports'?g.nameAr:labelAr(partner),
  'الشريك التجاري':r.flow==='imports'?labelAr(partner):g.nameAr,
  'القيمة بآلاف الدولارات الأمريكية':value.toFixed(2),'المصدر':r.url,'الدليل':g.hrefAr,
}))));
