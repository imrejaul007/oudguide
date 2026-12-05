import test from 'node:test';
import { prepareRetail } from '../apps/web/src/data/retail-observations.ts';
import assert from 'node:assert/strict';
import { buyerComparisons } from '../apps/web/src/data/buyer-comparisons.ts';
import {
  articlePath,
  getArticle,
  isIndexableInLocale,
} from '../apps/web/src/lib/articles.ts';
import { isPublishedPath } from '../apps/web/src/lib/route-resolver.ts';
import {
  histories,
  retailObservations,
} from '../apps/web/src/data/retail-observations.ts';
import {
  checks,
  validateReview,
} from '../apps/web/src/lib/supplier-research.ts';
import candidates from '../apps/web/src/data/supplier-candidates.json' with { type: 'json' };
test('all twelve buying comparisons and supporting articles resolve in both languages', () => {
  assert.equal(new Set(buyerComparisons.map((c) => c.slug)).size, 12);
  for (const c of buyerComparisons) {
    assert.ok(c.options.length >= 2);
    for (const locale of ['en', 'ar']) {
      for (const slug of [c.slug, ...c.related]) {
        const a = getArticle(slug);
        assert.ok(a, slug);
        assert.ok(isIndexableInLocale(a, locale), slug + locale);
        assert.ok(isPublishedPath(articlePath(locale, slug)), slug);
      }
      for (const pair of [c.title, c.decision, ...c.options.flat()])
        assert.match(pair[1], /\p{Script=Arabic}/u);
    }
  }
});
test('histories order dates and never merge different sellers or packs', () => {
  const a = retailObservations[0],
    b = { ...a, reviewed: '2026-01-01' };
  const result = histories([
    a,
    b,
    { ...a, seller: 'Other' },
    { ...a, grams: 1, perGram: a.price },
  ]);
  assert.equal(result.length, 3);
  assert.equal(result[0][0], b);
  assert.throws(() => histories([a, a]));
  assert.throws(() => histories([{ ...a, reviewed: '2026-02-30' }]));
  assert.ok(histories(retailObservations).length >= 10);
});
test('research readiness requires complete evidence and an unexpired date', () => {
  const v = {
    revision: 0,
    reviewer: 'editor',
    state: 'ready',
    source: 'https://example.org/evidence',
    reviewBy: '2027-01-01',
    notes: 'Review source evidence',
    checks: [...checks],
  };
  const check = (r: unknown) => validateReview(r, '2026-12-05');
  assert.ok(check(v));
  for (const patch of [
    { revision: -1 },
    { state: 'published' },
    { reviewBy: '2026-12-05' },
    { reviewBy: '2027-02-30' },
    { checks: checks.slice(1) },
    { source: 'javascript:alert(1)' },
    { source: '' },
    { reviewer: '' },
  ])
    assert.equal(check({ ...v, ...patch }), null);
  assert.ok(
    check({ ...v, state: 'hold', checks: [], source: '', reviewBy: '' }),
  );
});
test('research candidates have unique identifiers and traceable discovery sources', () => {
  assert.equal(candidates.length, 56);
  assert.equal(new Set(candidates.map((c) => c.id)).size, candidates.length);
  for (const c of candidates)
    assert.equal(new URL(c.source).protocol, 'https:');
});

test('retail intake calculates unit prices and rejects private fields, non-UAE currencies and ambiguous sources', () => {
  const { perGram, ...row } = retailObservations[0];
  assert.equal(prepareRetail([row])[0].perGram, perGram);
  for (const patch of [
    { email: 'private' },
    { currency: 'USD' },
    { grams: 0 },
    { source: 'https://example.org/?token=private' },
    { price: '100' },
    { ar: '' },
  ])
    assert.throws(() => prepareRetail([{ ...row, ...patch }]));
});
