// Read-only. No lead submission, personal data or credentials.
import assert from 'node:assert/strict';
const base = new URL(process.argv[2] || 'https://www.oudguide.com');
assert.ok(['localhost','127.0.0.1'].includes(base.hostname) || base.origin === 'https://www.oudguide.com');
async function read(path){
  const response = await fetch(base.origin+path,{redirect:'manual',signal:AbortSignal.timeout(30000)});
  assert.equal(response.status,200,path);
  const html=(await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  assert.match(html,/<h1[ >]/,path);
  return html;
}
for(const language of ['en','ar']){
  const prefix='/'+language;
  for(const route of ['/rfq','/b2b/quote']){
    const html=await read(prefix+route);
    assert.ok(html.includes('data-request-brief="true"'),route);
    const offline=html.includes('data-intake="email-only"');
    if(offline){
      assert.match(html,/href="mailto:/);
      assert.doesNotMatch(html,/id="ql-(name|phone|email)"/);
    }
    console.log(prefix+route,offline?'email fallback':'form configured (submission untested)');
  }
  const storage=await read(prefix+'/guides/using-oud/oud-shelf-life-and-longevity');
  assert.ok(storage.includes('id="buyer-check"'));
  const heat=await read(prefix+'/guides/using-oud/how-to-burn-oud-and-bakhoor');
  assert.ok(heat.includes(language==='en'?'Never burn charcoal indoors':'لا تشعل الفحم داخل المنزل'));
}
for(const path of ['buying/in/thailand','buying/in/singapore','buying/in/cambodia','buying/in/sri-lanka','trade/agarwood-documentation']){
  const html=await read('/en/guides/'+path);
  assert.ok(html.includes('id="buyer-check"'),path);
  if(path.endsWith('thailand')) assert.match(html,/rfq\?market=TH&amp;family=oud%20oil&amp;samples=yes/);
}
assert.ok((await read('/en/glossary/kinam')).includes('id="buyer-check"'));
console.log('Buyer journey checks passed');
