import test from 'node:test';
import assert from 'node:assert/strict';
import { marketReport } from '../scripts/market-report.mjs';
const a = {
  date: '2026-01-01',
  seller: 'A',
  listing: '1',
  source: 'https://example.org/1',
  country: 'AE',
  city: 'Dubai',
  origin: 'Assam',
  material: 'wood',
  grade: 'shared definition',
  channel: 'retail',
  quantityTier: '100 g pack',
  delivery: 'collection',
  currency: 'AED',
  unit: 'g',
  price: 10,
  basis: 'reviewed_public_listing',
};
const b = { ...a, seller: 'B', source: 'https://example.org/2', price: 20 };
test('market reports separate currencies, channels and units and suppress single-seller summaries', () => {
  const rows = marketReport([
    a,
    b,
    { ...a, seller: 'C', currency: 'USD' },
    { ...a, channel: 'wholesale' },
    { ...a, seller: 'D', unit: 'kg' },
  ]);
  assert.equal(rows.length, 4);
  assert.deepEqual(rows[0].periods[0].stats, {
    min: 10,
    max: 20,
    mean: 15,
    median: 15,
  });
  assert.equal(rows[1].periods[0].stats, null);
});
test('only matched baskets get a change, with exact prior date', () => {
  const date = '2026-03-01';
  const periods = marketReport([
    { ...a, date, price: 20 },
    b,
    a,
    { ...b, date, price: 40 },
    { ...a, date: '2026-05-01' },
    { ...b, date: '2026-05-01', seller: 'C' },
  ])[0].periods;
  assert.deepEqual(periods[1].change, { since: a.date, medianPercent: 100 });
  assert.equal(periods[2].change, null);
});
test('duplicates, private fields, invalid dates and invalid price bases are rejected', () => {
  for (const row of [
    a,
    { ...b, email: 'private' },
    { ...b, date: '2026-02-30' },
    { ...b, basis: 'buyer_budget' },
    { ...b, price: 0 },
  ])
    assert.throws(() => marketReport([a, row]));
});
