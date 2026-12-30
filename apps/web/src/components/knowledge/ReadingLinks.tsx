import { topicReading } from '@/lib/topic-reading';
import { guideIndex } from '@/lib/guide-search';
import { localGuides } from '@/lib/local-buying';

import countries from '@/data/country_registry.json';
import references from '@/data/delivery-reference.json';

type Entry = {slug:string; href:string; title:string};
const shelves = new Map<string, Map<string,Entry[]>>();

const gulf = new Set(['AE','BH','KW','OM','QA','SA']);
const markets = new Map(countries.map(c=>[c.proposed_slug,c.iso2]));

function regionOf(slug:string) {
  const market = slug.split('/')[2];
  const code = markets.get(market);
  if (!code) return null;
  // Navigation grouping only. Leave the underlying M49 record untouched.
  if (code==='TW') return {region:'Eastern Asia',regionAr:'شرقي آسيا'};
  if (gulf.has(code)) return {region:'Gulf Cooperation Council',regionAr:'دول مجلس التعاون الخليجي'};
  const data = references[code as keyof typeof references];
  return data?.region ? data : null;
}

// Keep service comparisons within their own category. Avoid treating a city
// shopping walk as a country or recommending the current page back to itself.
function compareDestinations(rows:Entry[],slug:string) {
  const current = regionOf(slug);
  const peers = rows.filter(row=>regionOf(row.slug)?.region===current?.region);
  const regional = peers.length>=2;
  // Compare single-market regions within the same service, so they also
  // receive inbound links instead of only pointing to larger groups.
  let pool = peers;
  if (!regional) {
    const counts = new Map<string|undefined,number>();
    for (const row of rows) {
      const key = regionOf(row.slug)?.region;
      counts.set(key,(counts.get(key) || 0)+1);
    }
    const singletons = rows.filter(row=>counts.get(regionOf(row.slug)?.region)===1);
    pool = singletons.length>1 ? singletons : rows;
  }
  const i = pool.findIndex(row=>row.slug===slug);
  const nearby = pool.length===2 ? [pool[1-i]] :
    [pool[(i+pool.length-1)%pool.length],pool[(i+1)%pool.length]];
  return {nearby,area:regional ? current : null};
}

function shelf(locale:string, slug:string) {
  const key = (s:string) => {
    const parts = s.split('/');
    if (s.startsWith('buying/in/')) return parts[3] || 'destinations';
    return parts.length === 1 ? 'introductions' : parts[0];
  };
  if (!shelves.has(locale)) {
    const groups = new Map<string,Entry[]>();
    const entries = new Map<string,Entry>();
    for (const row of guideIndex(locale).rows) entries.set(row.slug,row);
    for (const g of localGuides) {
      const ar = locale === 'ar';
      if (!g.retail || !(ar ? g.indexableAr : g.indexable)) {
        entries.delete(g.slug);
        continue;
      }
      entries.set(g.slug,{slug:g.slug,href:ar?g.hrefAr:g.href,title:ar?g.titleAr:g.title});
    }
    for (const row of entries.values()) {
      const id = key(row.slug);
      if (!groups.has(id)) groups.set(id,[]);
      groups.get(id)!.push(row);
    }
    for (const rows of groups.values()) rows.sort((a,b)=>a.slug.localeCompare(b.slug,'en'));
    shelves.set(locale,groups);
  }
  return shelves.get(locale)!.get(key(slug)) || [];
}

export function ReadingLinks({locale,slug}:{locale:string;slug:string}) {
  if (!slug.startsWith('buying/in/')) {
    const matches=topicReading(locale,slug);
    if (!matches.length) return null;
    const label=locale==='ar'?'قراءات مرتبطة بالموضوع':'Explore this topic';
    return <nav data-reading="topic" aria-label={label} style={{marginBlock:'2rem',overflowWrap:'anywhere'}}>
      <h2>{label}</h2>
      <ul style={{paddingInlineStart:'1.2rem'}}>
        {matches.map(row=><li key={row.href} style={{marginBlock:'1rem'}}>
          <a style={{fontWeight:600}} href={row.href}>{row.title}</a>
          {row.summary && row.summary!==row.title && row.summary.length<=240 &&
            (locale!=='ar'||/[\u0600-\u06ff]/.test(row.summary)) &&
            <p style={{marginBlock:'0.25rem'}}>{row.summary}</p>}
        </li>)}
      </ul>
    </nav>;
  }
  const rows = shelf(locale,slug);
  const i = rows.findIndex(row=>row.slug===slug);
  if (i < 0 || rows.length < 2) return null;
  const ar = locale === 'ar';
  const {nearby,area} = compareDestinations(rows,slug);
  let label = ar ? 'أدلة شراء في وجهات أخرى' : 'Buying guides for other destinations';
  if (area) label = ar ? 'أدلة شراء أخرى في '+area.regionAr : 'More buying guides in '+area.region;
  return <nav data-reading="true" data-region={area?.region} aria-label={label} style={{marginBlock:'2rem',borderBlockStart:'1px solid #b4a184',overflowWrap:'anywhere'}}>
    <h2>{label}</h2>
    <ul>{nearby.map(row=><li key={row.href}><a style={{display:'block',paddingBlock:10}} href={row.href}>{row.title}</a></li>)}</ul>
  </nav>;
}
