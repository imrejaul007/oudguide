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

import { weight, quote } from '../apps/web/src/lib/buyer-math.ts';
import { retailObservations, latestRetailSnapshot } from '../apps/web/src/data/retail-observations.ts';

test('seller fill affects input mass only and volume requires measured density', () => {
  assert.equal(weight(2, 'tola', undefined, 12), 24);
  assert.equal(weight(2, 'tola', undefined, 0), null);
  assert.equal(weight(2, 'ml', undefined, 12), null);
  assert.equal(weight(2, 'ml', 0.9, 12), 1.8);
  assert.equal(quote(2, 'tola', 0, 220, 20, 1, 12)?.perGram, 10);
});

test('latest retail summary excludes other dates and unavailable stock before computing the median', () => {
  const row = retailObservations[0];
  const available = { ...row, reviewed: '2026-11-30', availability: 'InStock', grams: 2 };
  const unavailable = { ...available, availability: 'OutOfStock' };
  const data = [2, 10, 6, 22].map(price => ({ ...available, price }));
  assert.deepEqual(latestRetailSnapshot([...data, unavailable, {...available, reviewed:'2026-10-01'}]), {
    reviewed: available.reviewed, included: 4, excluded: 1, sellers: 1,
    range: { low: 1, median: 4, high: 11 },
  });
  assert.equal(latestRetailSnapshot([unavailable])?.range, null);
  assert.equal(latestRetailSnapshot([]), null);
});
