import { guideIndex } from '@/lib/guide-search';
import { localGuides } from '@/lib/local-buying';

type Entry = {slug:string; href:string; title:string};
const shelves = new Map<string, Map<string,Entry[]>>();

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
  const rows = shelf(locale,slug);
  const i = rows.findIndex(row=>row.slug===slug);
  if (i < 0 || rows.length < 2) return null;
  const ar = locale === 'ar';
  const nearby = [rows[i-1],rows[i+1]].filter(Boolean);
  const label = slug.startsWith('buying/in/')
    ? ar ? 'أدلة شراء في وجهات أخرى' : 'Buying guides for other destinations'
    : ar ? 'تابع القراءة في الموسوعة' : 'Continue reading in the encyclopedia';
  return <nav data-reading="true" aria-label={label} style={{marginBlock:'2rem',borderBlockStart:'1px solid #b4a184',overflowWrap:'anywhere'}}>
    <h2>{label}</h2>
    <ul>{nearby.map(row=><li key={row.href}><a style={{display:'block',paddingBlock:10}} href={row.href}>{row.title}</a></li>)}</ul>
  </nav>;
}
