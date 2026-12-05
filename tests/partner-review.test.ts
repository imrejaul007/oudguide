import test from 'node:test';
import assert from 'node:assert/strict';
import { discover, inspect } from '../scripts/collect-aroma-souq.mjs';
import { parseReview } from '../apps/web/src/lib/partner-review.ts';
import snapshot from '../apps/web/src/data/partner-review.json' with { type: 'json' };
const url = 'https://aromasouq.shop/product/example';
test('only local canonical product paths enter discovery', () => {
  assert.deepEqual(
    discover(
      '<a href="/product/example"><a href="/product/example"><a href="//other/product/a"><a href="/product/a?token=1">',
    ),
    [url],
  );
});
test('seller offer conflicts never become inferred quantities or available stock', () => {
  const offer = {
    '@type': 'Offer',
    priceCurrency: 'AED',
    price: '650',
    availability: 'https://schema.org/PreOrder',
    url: url + '?variant=test-3ml',
  };
  const page = (o: unknown) =>
    '<script type="application/ld+json">' +
    JSON.stringify({
      '@graph': [{ '@type': 'Product', url, name: 'Example', offers: o }],
    }) +
    '</script> / 1L Bottle In Stock — Ready to dispatch';
  const [r] = inspect(page(offer), url);
  assert.equal(r.availability, 'PreOrder');
  assert.deepEqual(r.issues, [
    'confirm_pack_and_channel',
    'conflicting_stock',
    'conflicting_size',
  ]);
  assert.ok(!('grams' in r));
  for (const change of [
    { price: -1 },
    { priceCurrency: 'USD' },
    { url: 'https://example.org/product/example' },
  ])
    assert.throws(() => inspect(page({ ...offer, ...change }), url));
});
test('operator import rejects untrusted links, duplicates and missing review flags', () => {
  const data = parseReview(snapshot);
  assert.ok(data.offers.length);
  const row = data.offers[0];
  for (const offers of [
    [row, row],
    [{ ...row, source: 'javascript:alert(1)' }],
    [{ ...row, issues: [] }],
    [{ ...row, listedPrice: Infinity }],
  ]) {
    assert.throws(() => parseReview({ ...snapshot, offers }));
  }
  assert.throws(() => parseReview({ ...snapshot, affiliated: false }));
  assert.throws(() =>
    parseReview({ ...snapshot, failed: ['https://other.example/'] }),
  );
});
