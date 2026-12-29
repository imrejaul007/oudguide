// Run with node --experimental-strip-types scripts/check-local-guides.mjs [origin]
import assert from 'node:assert/strict';
import {localGuides} from '../apps/web/src/lib/local-buying.ts';
const base=process.argv[2] || 'http://127.0.0.1:3000';
const site='https://www.oudguide.com';
assert.ok(['localhost','127.0.0.1','www.oudguide.com'].includes(new URL(base).hostname));
async function read(path){
  const r=await fetch(base+path,{redirect:'manual',signal:AbortSignal.timeout(30000)});
  assert.equal(r.status,200,path);
  return r.text();
}
// Decode HTML entities once in both languages, including query separators.
function rendered(html){
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
    .replaceAll('&#x27;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&');
}
const xml=await read('/sitemap.xml');
const world=await read('/en/world');
const [worldAr,faqAr,researchAr]=await Promise.all(['/ar/world','/ar/faq','/ar/research'].map(read));
const faq=await read('/en/faq');
let index=0;
async function worker(){
  while(index<localGuides.length){
    const g=localGuides[index++];
    const page=await read(g.href);
    assert.ok(world.includes('href="'+g.href+'"'),g.iso);
    assert.ok(page.includes('rel="canonical" href="'+site+g.href+'"'),g.href);
    assert.equal(xml.includes('<loc>'+site+g.href+'</loc>'),g.indexable,g.iso);
    const ar=rendered(await read(g.hrefAr));
    assert.ok(worldAr.includes('href="'+g.hrefAr+'"'),g.iso);
    assert.ok(ar.includes('rel="canonical" href="'+site+g.hrefAr+'"'),g.iso);
    assert.equal(xml.includes('<loc>'+site+g.hrefAr+'</loc>'),g.indexableAr,g.iso);
    assert.equal(/<meta name="robots" content="noindex/.test(ar),!g.indexableAr,g.iso);
    assert.equal(ar.includes('id="cost"'),g.indexable,g.iso);
    for(const hub of [faqAr,researchAr])assert.equal(hub.includes('href="'+g.hrefAr+'"'),g.indexable,g.iso);
    const text=ar.replace(/<[^>]*>/g,'');
    for(const copy of [g.questionAr,g.answerAr,g.exampleAr]) if(copy) assert.ok(text.includes(copy),g.iso);
    for(const url of [...g.sourcesAr.map(x=>x[1]),...g.rows.map(r=>r.url)])assert.ok(ar.includes('href="'+url+'"'),url);
    assert.equal(/<meta name="robots" content="noindex/.test(page),!g.indexable,g.iso);
    assert.equal(page.includes('id="cost"'),g.indexable,g.iso);
    assert.equal(faq.includes('id="destination-'+g.iso.toLowerCase()+'"'),g.indexable,g.iso);
    const visible=rendered(page);
    assert.ok(visible.includes(g.question) && visible.includes(g.answer),g.iso);
    for(const url of [...g.sources.map(x=>x[1]),...g.rows.map(r=>r.url)]) assert.ok(visible.includes('href="'+url+'"'),url);
  }
}
await Promise.all([worker(),worker(),worker()]);
console.log('Verified',index*2,'destination pages, canonical URLs, local sources, FAQ and sitemap decisions');
