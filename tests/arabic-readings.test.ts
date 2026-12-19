import {test} from 'node:test';
import assert from 'node:assert/strict';
import {arabicReading} from '../apps/web/src/lib/arabic-reading.ts';
import {listReviewedArticles,isIndexableInLocale} from '../apps/web/src/lib/articles.ts';

test('Every missing Arabic article has a labelled reading outside the published index',()=>{
  const titles=new Set<string>();
  for(const article of listReviewedArticles()){
    const reading=arabicReading(article);
    if(article.titleAr) {
      assert.equal(reading,undefined);
      continue;
    }
    assert.ok(reading,article.slug);
    assert.equal(isIndexableInLocale(article,'ar'),false);
    assert.match(reading.title,/\p{Script=Arabic}/u);
    assert.match(reading.answer,/\p{Script=Arabic}/u);
    assert.ok(!titles.has(reading.title),reading.title);
    titles.add(reading.title);
    if(article.slug.startsWith('buying/in/') && article.slug.split('/').length===4) {
      assert.ok(reading.example && reading.example.length>160,article.slug);
    }
  }
});
