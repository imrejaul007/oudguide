import assert from 'node:assert/strict';
const base=process.argv[2]||'http://127.0.0.1:3000';
const u=new URL(base);
assert.ok(['localhost','127.0.0.1','www.oudguide.com'].includes(u.hostname));
async function read(path){
 const r=await fetch(base+path,{redirect:'manual',signal:AbortSignal.timeout(30000)});
 assert.equal(r.status,200,path);
 return (await r.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
}
const xml=await read('/sitemap.xml');
for(const lang of ['en','ar']){
 const path='/'+lang+'/';
 const home=await read('/'+lang);
 for(const kind of ['faq','research']){
   assert.ok(home.includes('href="'+path+kind+'"'));
   assert.ok(xml.includes('<loc>https://www.oudguide.com'+path+kind+'</loc>'));
   const html=await read(path+kind);
   assert.ok(html.includes('rel="canonical" href="https://www.oudguide.com'+path+kind+'"'));
   if(kind==='faq')assert.ok((html.match(/<details id=/g)||[]).length>=40);
   else for(const check of ['825','950','/data/oud-pack-study.csv','/market/uae','/market/saudi-arabia'])assert.ok(html.includes(check),check);
 }
 const world=await read(path+'world');
 assert.equal(new Set([...world.matchAll(/href="\/(?:en|ar)\/world\/([A-Z]{2})"/g)].map(m=>m[1])).size,249);
 for(const item of ['united-states/fragrance-oils','dubai-deira-perfume-souk-procurement'])assert.ok(world.includes('/en/guides/buying/in/'+item));
 for(const country of ['US','AE','TH','SA','IN','GB']){
   const html=await read(path+'world/'+country);
   assert.ok(html.includes('id="cost"'));
   assert.match(html,/name="robots" content="noindex/);
 }
}
assert.equal((await read('/data/oud-pack-study.csv')).trim().split('\n').length,32);
console.log('Bilingual centers, 249 territory links, 12 pilot records and study export passed');
