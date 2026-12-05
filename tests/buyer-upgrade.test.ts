import test from 'node:test';
import assert from 'node:assert/strict';
import { weight, quote, csv } from '../apps/web/src/lib/buyer-math.ts';
import { publicCopy } from '../apps/web/src/lib/community-validation.ts';
import { retailObservations } from '../apps/web/src/data/retail-observations.ts';
import { directoryCounts } from '../apps/web/src/lib/data.ts';
import { isPublishedPath } from '../apps/web/src/lib/route-resolver.ts';

test('weight never assumes oil density or confuses fluid and weight ounces', () => {
  assert.equal(weight(1, 'tola'), 11.6638);
  assert.equal(weight(1, 'oz'), 28.349523125);
  assert.equal(weight(12, 'ml'), null);
  assert.equal(weight(12, 'ml', 0.9), 10.8);
  for (const n of [NaN, Infinity, -1, 0]) assert.equal(weight(n, 'g'), null);
});
test('landed quotes convert expenses and reject invalid entries', () => {
  assert.deepEqual(quote(100, 'g', 0, 1200, 50, 1), {
    grams: 100,
    total: 1250,
    perGram: 12.5,
  });
  assert.equal(quote(1, 'kg', 0, 100, 20, 3.6)?.perGram, 0.432);
  assert.equal(quote(12, 'ml', 0, 50, 0, 1), null);
  assert.equal(quote(1, 'g', 0, 5, -1, 1), null);
  assert.equal(quote(1, 'g', 0, 5, 0, 0), null);
});
test('spreadsheet export escapes quotes, line breaks and formula prefixes', () => {
  assert.equal(
    csv([{ note: '  =1+2', name: 'a,"b"\nc' }]),
    '"note","name"\r\n"\'  =1+2","a,""b""\nc"',
  );
});
test('public moderation projection drops private keys and rejects ordinary contact details', () => {
  const copy = {
    headline: 'Choosing a sample',
    body: 'Compare samples from the offered lot.',
    disclosure: 'Purchased',
  };
  assert.deepEqual(
    publicCopy({ ...copy, email: 'private@example.org', id: 'secret' }),
    copy,
  );
  for (const body of [
    'Write to private@example.org',
    'Call me on +971 50 123 4567',
    'تفاصيل التواصل على ٠٥٠١٢٣٤٥٦٧',
    'Visit https://example.org now',
    'short',
  ])
    assert.equal(publicCopy({ ...copy, body }), null);
});
test('demo fixtures are excluded from the research queue', () =>
  assert.equal(directoryCounts.inResearchReview, 0));
test('UAE observations keep the original source, date, SKU and unit basis', () => {
  const seen = new Set();
  for (const row of retailObservations) {
    assert.equal(new URL(row.source).protocol, 'https:');
    assert.ok(row.sku.trim());
    assert.equal(row.perGram, row.price / row.grams);
    assert.ok(row.grams > 0 && row.price > 0);
    const id = JSON.stringify([row.reviewed, row.seller, row.sku, row.grams]);
    assert.ok(!seen.has(id));
    seen.add(id);
  }
});
test('new destinations resolve in both languages', () => {
  for (const locale of ['en', 'ar'])
    for (const path of [
      'compare',
      'tools',
      'market/uae',
      'community',
      'collection',
    ])
      assert.ok(isPublishedPath('/' + locale + '/' + path), path);
});
