import assert from 'node:assert/strict';
import {listReviewedArticles,articlePath,articleSections,articleH1,articleDirectAnswer} from '../apps/web/src/lib/articles.ts';
import {arabicReading} from '../apps/web/src/lib/arabic-reading.ts';

const base=process.argv[2] || 'http://127.0.0.1:3000';
assert.ok(['127.0.0.1','localhost'].includes(new URL(base).hostname));
import {hasReaderEdition} from '../apps/web/src/data/articles/arabic-editions.ts';
const pending=listReviewedArticles().filter(a=>hasReaderEdition(a.slug));
assert.equal(pending.length,328);
let cursor=0;
async function worker(){
  while(cursor<pending.length){
    const article=pending[cursor++];
    const path=articlePath('ar',article.slug);
    const response=await fetch(base+path,{redirect:'manual',signal:AbortSignal.timeout(60000)});
    assert.equal(response.status,200,path);
    const html=(await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
    const reading=arabicReading({...article,titleAr:undefined});
    assert.match(html,/<meta name="robots" content="noindex/,path);
    const visible=html.replaceAll('&#x27;',"'").replaceAll('&amp;','&').replaceAll('&quot;','"');
    for(const value of [articleH1(article,'ar'),articleDirectAnswer(article,'ar'),...articleSections(article,'ar').flatMap(s=>[s.headingAr,...s.bodyAr])])
      assert.ok(visible.includes(value),path);
    assert.ok(html.includes('href="'+articlePath('en',article.slug)+'"'),path);
    if(reading) assert.ok(html.includes('قارن تكلفة التسليم'),path);
    if(reading?.example){
      assert.ok(html.includes(reading.example),path);
      assert.ok(html.includes('destination=') && html.includes('family='),path);
    }
  }
}
await Promise.all(Array.from({length:3},worker));
console.log(pending.length,'Arabic reading pages verified');
