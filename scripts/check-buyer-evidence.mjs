// Run after deployment with node scripts/check-buyer-evidence.mjs.
import assert from 'node:assert/strict';
const base='https://www.oudguide.com';
async function read(path) {
  const response=await fetch(base+path,{redirect:'error'});
  assert.equal(response.status,200,path);
  return response.text();
}
const sitemap=await read('/sitemap.xml');
for(const locale of ['en','ar']){
  const prefix='/'+locale;
  const report=await read(prefix+'/research');
  for (const token of ['id="evidence"','id="sample-evidence"','AHP1647','AHP1190','AHP1413','131.69','5.31','5.02',prefix+'/site-index',prefix+'/tools#lot-check']) assert.ok(report.includes(token),token);
  const tool=await read(prefix+'/tools');
  assert.ok(tool.includes('id="lot-check"'));
  assert.ok(tool.includes(prefix+'/research#sample-evidence'));
  const feed=JSON.parse(await read('/data/answers-'+locale+'.json'));
  for (const key of ['title','url']) assert.equal(new Set(feed.answers.map(x=>x[key])).size,feed.answers.length,key);
  for(const row of feed.answers){
    assert.ok(sitemap.includes('<loc>'+row.url+'</loc>'),row.url);
    assert.ok(row.references.length,row.url);
    assert.doesNotMatch(row.answer,/blood of oud|«دم العود»|أوز(?!ان|بكستان|بكي)/i);
  }
  console.log(locale,feed.answers.length,'answers checked');
}
