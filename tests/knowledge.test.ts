import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buyerQuestions} from '../apps/web/src/lib/buyer-questions.ts';
import {locations,pilot,cityMarkets} from '../apps/web/src/lib/locations.ts';
import {deliveredCost} from '../apps/web/src/lib/quote-check.ts';
import {isPublishedPath} from '../apps/web/src/lib/route-resolver.ts';
import {getArticle,isIndexableInLocale} from '../apps/web/src/lib/articles.ts';
import {studyRows,sallaPacks,uaeSummary} from '../apps/web/src/lib/market-study.ts';
import references from '../apps/web/src/data/delivery-reference.json' with {type:'json'};

for(const lang of ['en','ar']){
 test(lang+' knowledge links respect publication and language checks',()=>{
   const rows=buyerQuestions(lang);
   assert.ok(rows.length>=40);
   assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
   assert.equal(new Set(rows.map(r=>r.key)).size,10);
   for(const row of rows){
     assert.ok(row.answer&&row.question&&row.guideDate);
     assert.ok(isIndexableInLocale(getArticle(row.slug),row.link.lang),row.slug);
     assert.ok(isPublishedPath(row.link.href),row.link.href);
     if(lang==='ar')assert.match(row.question,/[\u0600-\u06ff]/);
   }
   for(const id of ['faq','research'])assert.ok(isPublishedPath('/'+lang+'/'+id));
   const countries=locations(lang);
   assert.equal(countries.length,249);
   assert.ok(countries.filter(c=>c.buyer).length>=71);
   assert.ok(countries.flatMap(c=>c.services).length>=180);
   assert.equal(countries.flatMap(c=>c.cities).length,cityMarkets.length);
   for(const row of countries){
     assert.ok(Object.hasOwn(references,row.iso2));
     for(const link of [...row.cities,...row.services])assert.ok(isPublishedPath(link.href!),link.href);
   }
   for(const [code,[id]] of Object.entries(pilot)){
     assert.ok(rows.some(r=>r.id===id&&r.iso===code));
     assert.equal(countries.find(c=>c.iso2===code)?.services.length,4);
   }
 });
}
test('retail results keep dates, stock and countries separate',()=>{
 assert.equal(studyRows.length,31);
 assert.equal(uaeSummary?.included,5);
 assert.equal(uaeSummary?.excluded,6);
 assert.equal(uaeSummary?.range?.median,15);
 assert.equal(sallaPacks[0].seller,sallaPacks[1].seller);
 assert.equal(sallaPacks[0].price+sallaPacks[1].price,825);
 assert.equal(sallaPacks[0].grams+sallaPacks[1].grams,54);
});
test('delivered costs round whole packs and require explicit fees',()=>{
 assert.deepEqual(deliveredCost(['50','32','475','0','0'],'AED'),{packs:2,net:64,total:950,currency:'AED'});
 assert.equal(deliveredCost(['0.3','0.1','0.1','0.1','0.2'],'USD')?.total,.6);
 for(const input of ['','-1','NaN','1e3','0.0001'])assert.equal(deliveredCost(['50','32','475',input,'0'],'AED'),null);
 assert.equal(deliveredCost(['50','0','475','0','0'],'AED'),null);
});
