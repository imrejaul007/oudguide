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
const xml=await read('/sitemap.xml');
const world=await read('/en/world');
const faq=await read('/en/faq');
let index=0;
async function worker(){
  while(index<localGuides.length){
    const g=localGuides[index++];
    const page=await read(g.href);
    assert.ok(world.includes('href="'+g.href+'"'),g.iso);
    assert.ok(page.includes('rel="canonical" href="'+site+g.href+'"'),g.href);
    assert.equal(xml.includes('<loc>'+site+g.href+'</loc>'),g.indexable,g.iso);
    assert.ok(!xml.includes('<loc>'+site+g.href.replace('/en/','/ar/')+'</loc>'));
    assert.equal(/<meta name="robots" content="noindex/.test(page),!g.indexable,g.iso);
    assert.equal(page.includes('id="cost"'),g.indexable,g.iso);
    assert.equal(faq.includes('id="destination-'+g.iso.toLowerCase()+'"'),g.indexable,g.iso);
    const visible=page.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replaceAll('&#x27;',"'").replaceAll('&amp;','&');
    assert.ok(visible.includes(g.question) && visible.includes(g.answer),g.iso);
    for(const url of [...g.sources.map(x=>x[1]),...g.rows.map(r=>r.url)]) assert.ok(visible.includes('href="'+url+'"'),url);
  }
}
await Promise.all([worker(),worker(),worker()]);
console.log('Verified',index,'destination pages, canonical URLs, local sources, FAQ and sitemap decisions');
