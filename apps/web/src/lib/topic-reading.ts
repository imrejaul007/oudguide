import { guideIndex, words } from './guide-search.ts';
import { getArticle, resolvedRelated } from './articles.ts';

type Row = ReturnType<typeof guideIndex>['rows'][number];
const cache = new Map<string,Map<string,Row[]>>();

// Count each term once per document. Shared specialist terms carry more
// weight than general words repeated across the entire publication.
function build(locale:string) {
  const rows = guideIndex(locale).rows.filter(r =>
    !r.slug.startsWith('buying/in/') && !['glossary','products'].includes(r.slug));
  const output = new Map<string,Row[]>();
  const freq = new Map<string,number>();
  const docs = rows.map(row=>{
    const article = getArticle(row.slug);
    const curated = new Set(article ? resolvedRelated(article,locale).map(x=>x.href) : []);
    const terms = new Map<string,number>();
    const add = (tokens:Iterable<string>,weight:number)=>{
      for (const t of tokens) if (t.length>2 && !/^\d+$/.test(t)) terms.set(t,weight);
    };
    add(row.body,1);
    add(words(row.slug.split('/').at(-1)!),3);
    add(words(row.title),4);
    for (const t of terms.keys()) freq.set(t,(freq.get(t)||0)+1);
    const links:Row[]=[];
    output.set(row.slug,links);
    return {row,terms,curated,links,topic:row.slug.split('/')[0]};
  });
  const pairs:{a:number;b:number;score:number}[]=[];
  for(let a=0;a<docs.length;a++){
    const left=docs[a];
    for(let b=a+1;b<docs.length;b++){
      const right=docs[b];
      if(left.curated.has(right.row.href)||right.curated.has(left.row.href)) continue;
      let score=0;
      for(const [word,weight] of left.terms){
        const other=right.terms.get(word);
        if(!other || (weight===1 && other===1)) continue;
        const n=freq.get(word)!;
        if(n>docs.length/5) continue;
        score+=Math.log(docs.length/n)*weight*other;
      }
      const same=left.topic===right.topic;
      if(same||score>=12) pairs.push({a,b,score:score+(same?14:0)});
    }
  }
  // Serve the strongest pairs first. Reserve capacity for pages with
  // fewer matches before adding a third suggestion to popular pages.
  pairs.sort((x,y)=>y.score-x.score);
  for(const limit of [2,3,4]) for(const {a,b} of pairs){
    const x=docs[a],y=docs[b];
    if(x.links.length>=limit||y.links.length>=limit||x.links.includes(y.row)) continue;
    if(limit>2&&x.links.length>=2&&y.links.length>=2) continue;
    x.links.push(y.row);
    y.links.push(x.row);
  }
  for(const {a,b} of pairs){
    const x=docs[a],y=docs[b];
    if(x.links.length && y.links.length) continue;
    if(x.links.length>=5||y.links.length>=5) continue;
    x.links.push(y.row);
    y.links.push(x.row);
  }
  return output;
}

export function topicReading(locale:string,slug:string) {
  const language=locale==='ar'?'ar':'en';
  if(!cache.has(language)) cache.set(language,build(language));
  return cache.get(language)!.get(slug) || [];
}
