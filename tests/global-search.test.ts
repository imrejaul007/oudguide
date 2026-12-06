import test from 'node:test';
import assert from 'node:assert/strict';
import { publishableBusinesses } from '../apps/web/src/lib/data.ts';
import { supplierDescription, supplierStatus } from '../apps/web/src/lib/supplier-search.ts';

test('public supplier snippets distinguish profiles in both languages and hide fixtures', () => {
  for (const ar of [true, false]) {
    const seen = new Set<string>();
    for (const record of publishableBusinesses) {
      const text = supplierDescription(record, ar);
      if (!record.publishable) {
        assert.equal(text, supplierDescription(undefined, ar));
        continue;
      }
      assert.ok(text.includes(record.displayTitle));
      assert.ok(text.includes(supplierStatus(record.verificationState, ar)));
      assert.ok(!seen.has(text));
      seen.add(text);
    }
    assert.notEqual(supplierStatus('owner_verified', ar), supplierStatus('seller_declared', ar));
    assert.equal(supplierStatus('expired', ar), supplierStatus('unverified', ar));
  }
});

import { destinationAnswers } from '../apps/web/src/data/articles/destination-answers.ts';
import { articleDirectAnswer, articleSummary, listReviewedArticles } from '../apps/web/src/lib/articles.ts';
import { answerUpdated } from '../apps/web/src/lib/search-copy.ts';

test('destination answers and snippets remain distinct and English edits preserve Arabic dates', () => {
  const articles = listReviewedArticles().filter(a => destinationAnswers[a.slug]);
  assert.equal(articles.length, Object.keys(destinationAnswers).length);
  const openings = new Set<string>(), snippets = new Set<string>();
  for (const a of articles) {
    const answer = articleDirectAnswer(a, 'en');
    assert.doesNotMatch(answer, /Start by identifying the product/);
    openings.add(answer.slice(0, 80));
    snippets.add(articleSummary(a, 'en'));
    assert.notEqual(answerUpdated(a.slug, 'ar'), '2026-12-06');
  }
  assert.equal(openings.size, articles.length);
  assert.equal(snippets.size, articles.length);
});
