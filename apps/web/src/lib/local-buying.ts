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

// This evidence series is English-only. No mirrored translations or invented sign-offs.
export const localGuides = registry.flatMap(c=>{
  const iso=c.iso2, note=records[iso];
  if(!note) return [];
  const slug='buying/in/'+c.proposed_slug;
  const href='/en/guides/'+slug;
  const name=c.english_seed;
  const sources=[...(note.extra??[])];
  if(note.postal) sources.push(['Universal Postal Union · '+name+' address sheet',
    'https://www.upu.int/UPU/media/upu/PostalEntitiesFiles/addressingUnit/'+c.iso3.toLowerCase()+'En.pdf']);
  const rows=(trade[iso]??[]).map(row=>({...row,url:citation(row)}));
  const retail=note.product!=='hold';
  const indexable=retail && sources.length>0 && Boolean(rows.length||note.example);
  return [{...note,iso,name,slug,href,sources,rows,retail,indexable,
    title:subjects[note.product]+(retail?' buying guide for ':' in ')+name}];
});
export type LocalGuideRecord = typeof localGuides[number];
const bySlug=new Map(localGuides.map(row=>[row.slug,row]));
export function localGuide(slug:string) {return bySlug.get(slug)}
