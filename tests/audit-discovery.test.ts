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
