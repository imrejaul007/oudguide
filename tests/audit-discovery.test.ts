import {test} from 'node:test';
import assert from 'node:assert/strict';
import {listReviewedArticles, resolvedRelated, hubChildren, getArticle, isIndexableInLocale} from '../apps/web/src/lib/articles.ts';

test('Published Arabic articles never suggest a pending translation', () => {
  for (const a of listReviewedArticles().filter(a => isIndexableInLocale(a,'ar'))) {
    for (const link of [...resolvedRelated(a,'ar'), ...hubChildren(a,'ar')]) {
      assert.ok(isIndexableInLocale(getArticle(link.slug),'ar'), a.slug + ' → ' + link.slug);
    }
  }
});

import { originRegionArticles } from '../apps/web/src/data/articles/origin-regions.ts';
test('Regional buying examples stay distinct in both languages', () => {
  for (const key of ['directAnswer', 'directAnswerAr'] as const) {
    const answers = originRegionArticles.map(a=>a[key]);
    assert.equal(new Set(answers).size,40);
    assert.ok(answers.every(answer=>answer && answer.length > 80 && !answer.includes('undefined')));
  }
});
