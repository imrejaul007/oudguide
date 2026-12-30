import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articleSections,articleTitle,articleSummary,articleH1,articleDirectAnswer,getArticle,articlePath,isIndexableInLocale} from '../apps/web/src/lib/articles.ts';
import {resolveSources} from '../apps/web/src/data/articles/sources.ts';
import editions from '../apps/web/src/data/arabic-editions.json' with {type:'json'};

test('Arabic reader editions match the original queue and the live English section structure',()=>{
  const urls=Array.from(readFileSync('docs/global-search/legacy-arabic-queue.csv','utf8').matchAll(/^"(https:[^"]+)"/gm),m=>new URL(m[1]).pathname);
  const slugs=Object.keys(editions);
  assert.equal(slugs.length,328);
  assert.deepEqual(slugs.map(s=>articlePath('en',s)).sort(),urls.sort());
  const titles=new Set<string>();
  for(const slug of slugs){
    const a=getArticle(slug)!;
    assert.ok(a,slug);
    const check=(text?:string)=>{
      assert.ok(text?.trim() && /[ء-ي]/.test(text) && !/أُدخل هنا|^مؤقت$|مؤقت مؤقت|<unk>|undefined/.test(text),slug+' '+text);
    };
    const title=articleTitle(a,'ar');
    titles.add(title);
    for(const value of [title,articleSummary(a,'ar'),articleH1(a,'ar'),articleDirectAnswer(a,'ar'),a.reviewMethodAr,a.limitationsAr,...a.nextStepsAr!])check(value);
    const en=articleSections(a,'en'),ar=articleSections(a,'ar');
    assert.equal(ar.length,en.length,slug);
    for(const [i,s] of ar.entries()){
      check(s.headingAr);
      assert.equal(s.bodyAr?.length,en[i].body.length,slug);
      for(const p of s.bodyAr!) check(p);
      assert.equal(s.listAr?.length??0,en[i].list?.length??0,slug);
      for(const v of s.listAr??[])check(v);
    }
    assert.equal(a.nextStepsAr?.length??0,a.nextSteps?.length??0,slug);
    assert.equal(a.faqAr?.length??0,a.faq?.length??0,slug);
    for(const q of a.faqAr??[]){check(q.question);check(q.answer)}
    for(const s of resolveSources(a.sourceIds)){check(s.scopeAr);assert.ok(s.labelAr && s.publisherAr)}
    assert.equal(isIndexableInLocale(a,'ar'),false,slug);
  }
  assert.equal(titles.size,328);
});

test('Arabic buyer guidance retains essential terminology and trade instructions',()=>{
  let permitSections = 0;
  for(const slug of Object.keys(editions)){
    const a=getArticle(slug)!;
    const en=articleSections(a,'en');
    const ar=articleSections(a,'ar');
    assert.doesNotMatch(JSON.stringify(editions[slug]),/الوجبات|العيطرة|سوق العبير|العطر المنتهي/,slug);
    for(const [i,section] of en.entries()){
      const text=ar[i].bodyAr!.join(' ');
      if(section.heading==='Check the agarwood form before requesting permits'){
        permitSections++;
        for(const term of ['CITES','14','رقائق','المسابح','المنحوتات','الاستيراد'])assert.ok(text.includes(term),slug+' '+term);
      }
      if(section.heading==='Describe the actual item on the shipping paperwork'){
        for(const term of ['الفاتورة','تركيبة','ملصق'])assert.ok(text.includes(term),slug+' '+term);
      }
      if(section.heading.startsWith('Key takeaways'))assert.match(ar[i].headingAr!,/أهم النقاط/,slug);
    }
  }
  assert.ok(permitSections>=35);
  for(const [market,authority] of [['qatar','الجمارك القطرية'],['kuwait','الهيئة العامة للصناعة'],['bahrain','أفق']]){
    for(const service of ['fragrance-oils','wholesale-perfumes','white-label-perfume','perfume-manufacturing']){
      const slug='buying/in/'+market+'/'+service;
      const text=articleSections(getArticle(slug)!,'ar').flatMap(s=>s.bodyAr).join(' ');
      assert.ok(text.includes(authority),slug);
    }
  }
});
