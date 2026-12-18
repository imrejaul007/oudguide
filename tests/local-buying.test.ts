import test from 'node:test';
import assert from 'node:assert/strict';
import {localGuides,localGuide} from '../apps/web/src/lib/local-buying.ts';
import {locations} from '../apps/web/src/lib/locations.ts';
import {getArticle} from '../apps/web/src/lib/articles.ts';
import {isPublishedPath,resolvePublishedPath} from '../apps/web/src/lib/route-resolver.ts';
import registry from '../apps/web/src/data/country_registry.json' with {type:'json'};

test('all unfilled destination slugs have a unique researched record',()=>{
  const gaps=registry.filter(c=>!getArticle('buying/in/'+c.proposed_slug));
  assert.equal(gaps.length,178);
  assert.deepEqual(localGuides.map(g=>g.iso),gaps.map(c=>c.iso2));
  for(const key of ['slug','answer','title','question'] as const){
    assert.equal(new Set(localGuides.map(g=>g[key])).size,178,key);
  }
  for(const g of localGuides){
    assert.equal(localGuide(g.slug),g);
    assert.ok(g.sources.length>0,g.iso);
    assert.ok(g.answer.length>=140,g.iso);
    assert.ok(g.sources.every(([label,url])=>label && new URL(url).protocol==='https:'));
    assert.equal(isPublishedPath(g.href),g.indexable);
    assert.equal(isPublishedPath(g.hrefAr),g.indexableAr);
    assert.equal(resolvePublishedPath(g.href,'ar'),g.indexableAr?g.hrefAr:g.indexable?g.href:null);
    assert.equal(g.indexable,g.product!=='hold');
    assert.ok(!g.indexable || g.rows.length>0 || (g.example?.length??0)>100);
  }
});
test('country links separate buyer destinations from restricted or uncertain endpoints',()=>{
  for(const locale of ['ar','en']){
    const all=locations(locale);
    assert.equal(all.filter(c=>c.buyer).length,240);
    assert.deepEqual(all.filter(c=>c.advisory).map(c=>c.iso2).sort(),'AQ BV EH GS HM IO KP TF UM'.split(' '));
    for(const c of all){
      assert.notEqual(!!c.buyer,!!c.advisory);
      assert.ok(c.buyer?isPublishedPath(c.buyer.href):!isPublishedPath(c.advisory!));
    }
  }
});
test('historical table rows keep the product, destination and reporting direction',()=>{
  const rows=localGuides.flatMap(g=>g.rows);
  assert.equal(localGuides.filter(g=>g.rows.length).length,145);
  assert.equal(new Set(rows.map(r=>r.url)).size,274);
  assert.equal(rows.filter(r=>r.flow==='imports').length,159);
  for(const g of localGuides){
    const legacy:Record<string,string>={CD:'ZAR',SD:'SUD',ME:'MNT'};
    for(const r of g.rows){
      assert.equal(r.code,legacy[g.iso]||registry.find(c=>c.iso2===g.iso)?.iso3);
      assert.ok(r.url.endsWith('/product/'+r.hs));
      assert.ok(r.url.includes(r.flow==='imports' ? '/'+r.code+'/year/2024/tradeflow/Imports/partner/ALL/' :
        '/ALL/year/2024/tradeflow/Exports/partner/'+r.code+'/'));
      assert.ok(r.partners.length>=1 && r.partners.length<=2);
      assert.ok(r.partners.every(([name,v])=>v>0 && !['World','European Union','Unspecified'].includes(name)));
    }
  }
});

import {buyingGuides,tradeExport} from '../apps/web/src/lib/local-buying.ts';
import {findGuides} from '../apps/web/src/lib/guide-search.ts';
import {GET as map} from '../apps/web/src/app/llms.txt/route.ts';
import {GET as full} from '../apps/web/src/app/llms-full.txt/route.ts';

test('the two machine maps include every eligible destination and no access advisory',async()=>{
  const maps=await Promise.all([map().text(),full().text()]);
  for(const g of localGuides) for(const body of maps) assert.equal(body.includes(g.href),g.indexable,g.iso);
});
test('Arabic guidance is distinct and destination search works across scripts',()=>{
  assert.equal(new Set(localGuides.map(g=>g.answerAr)).size,178);
  for(const g of localGuides) assert.match(g.answerAr,/[ء-ي]/);
  for(const q of ['Lusaka','لوساكا','Zambia','زامبيا','buy oud in Zambia']){
    assert.equal(findGuides('en',q,'destinations','1').items[0]?.slug,'buying/in/zambia',q);
  }
  assert.equal(findGuides('en','Antarctica','destinations','1').total,0);
});
test('every exported observation preserves the direction and units of its source',()=>{
  assert.equal(tradeExport.length,521);
  for(const g of buyingGuides)for(const row of g.rows){
    const values=tradeExport.filter(r=>r.iso===g.iso && r.hs===row.hs);
    assert.equal(values.length,row.partners.length);
    for(const [i,[name,value]] of row.partners.entries()){
      assert.equal(values[i].reporter,row.flow==='imports'?g.name:name);
      assert.equal(values[i].partner,row.flow==='imports'?name:g.name);
      assert.equal(values[i].thousand_USD,value.toFixed(2));
      assert.equal(values[i].source,row.url);
    }
  }
});

import {labelAr} from '../apps/web/src/lib/local-buying.ts';
test('Arabic editions preserve all local evidence, examples, numbers and route boundaries',()=>{
  for(const key of ['titleAr','hrefAr','questionAr','answerAr'] as const)
    assert.equal(new Set(localGuides.map(g=>g[key])).size,178,key);
  assert.equal(localGuides.filter(g=>g.exampleAr).length,24);
  for(const g of localGuides){
    assert.equal(g.hrefAr,'/ar/guides/'+g.slug);
    assert.match(g.questionAr,/[ء-ي].*؟$/);
    assert.ok(g.answerAr.length>=100 && g.answerAr.endsWith('.'),g.iso);
    assert.equal(Boolean(g.exampleAr),Boolean(g.example));
    assert.deepEqual(g.sourcesAr.map(x=>x[1]),g.sources.map(x=>x[1]));
    for(const [label] of g.sourcesAr) assert.match(label,/[ء-ي]/);
    for(const r of g.rows)for(const [partner] of r.partners)assert.match(labelAr(partner),/[ء-ي]/);
    const ar=[g.questionAr,g.answerAr,g.exampleAr].join(' ');
    for(const n of [g.question,g.answer,g.example].join(' ').match(/\d+/g)??[])
      assert.ok(ar.match(/\d+/g)?.includes(n),g.iso+' '+n);
  }
  assert.equal(findGuides('ar','لوساكا','destinations','1').items[0]?.href,'/ar/guides/buying/in/zambia');
});

import {deliveredCost} from '../apps/web/src/lib/quote-check.ts';
test('Arabic decimal input uses the same invoice arithmetic',()=>{
  assert.deepEqual(deliveredCost(['١٠','٥','١٢٫٥','۳','٠'],'AED'),{packs:2,net:10,total:28,currency:'AED'});
  assert.equal(deliveredCost(['١٠','٥','١٢٫٥','۳',''],'AED'),null);
});

import {reviewStatus} from '../apps/web/src/lib/destination-review.ts';
import {tradeExportAr} from '../apps/web/src/lib/local-buying.ts';
test('Arabic trade file matches all reported values, partner directions and sources',()=>{
  assert.equal(tradeExportAr.length,521);
  for(const [i,row] of tradeExportAr.entries()){
    const source=tradeExport[i];
    const g=localGuide(source.guide.slice('/en/guides/'.length))!;
    assert.equal(row['الدليل'],g.hrefAr);
    assert.equal(row['المصدر'],source.source);
    assert.equal(row['القيمة بآلاف الدولارات الأمريكية'],source.thousand_USD);
    assert.equal(row['الجهة المبلّغة'],source.reported_flow==='imports'?g.nameAr:labelAr(source.reporter));
    assert.equal(row['الشريك التجاري'],source.reported_flow==='imports'?labelAr(source.partner):g.nameAr);
  }
});
test('a decision only applies to the exact reviewed edition with dated evidence',()=>{
  const {digest}=reviewStatus('XX','fixture');
  const valid={digest,reviewer:'test',date:'2026-12-17',evidence:'fixture'};
  assert.ok(reviewStatus('XX','fixture',valid).approved);
  assert.ok(!reviewStatus('XX','change',valid).approved);
  for(const patch of [{date:'2099-01-01'},{date:'bad'},{evidence:''},{reviewer:' '}])
    assert.ok(!reviewStatus('XX','fixture',{...valid,...patch}).approved);
  for(const g of localGuides)assert.equal(g.indexableAr,g.indexable && g.review.approved);
});
