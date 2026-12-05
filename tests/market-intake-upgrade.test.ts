import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { sealSession } from '../packages/permissions/src/session-token.ts';
import { receipts, addReceipt } from '../apps/web/src/lib/receipt-history.ts';
import { packPlans, packGroups } from '../apps/web/src/lib/pack-plans.ts';
import { retailObservations } from '../apps/web/src/data/retail-observations.ts';
import { parseReview } from '../apps/web/src/lib/partner-review.ts';
import { partnerChanges } from '../apps/web/src/lib/partner-changes.ts';
import snapshot from '../apps/web/src/data/partner-review.json' with { type: 'json' };
import { marketOptions } from '../apps/web/src/lib/market-questions.ts';
import countries from '../apps/web/src/data/country_registry.json' with { type: 'json' };
test('Old receipt works, subsequent submissions preserve independent expiry and limit history to ten', () => {
  const now = Date.now(),
    id = randomUUID(),
    second = randomUUID();
  let token = sealSession(
    { kind: 'rfq', id, issued_at: now, expires_at: now + 7200000 },
    'oudguide-intake-receipt-v1',
  );
  token = addReceipt(token, 'rfq', second, now + 1000);
  assert.deepEqual(
    receipts(token, 'rfq', now + 1000).map((r) => r.id),
    [second, id],
  );
  assert.deepEqual(
    receipts(token, 'rfq', now + 7200000).map((r) => r.id),
    [second],
  );
  assert.deepEqual(receipts(token, 'rfq', now + 7201000), []);
  assert.deepEqual(receipts(token, 'privacy', now + 1000), []);
  assert.deepEqual(receipts(token + 'x', 'rfq', now + 1000), []);
  for (let i = 0; i < 14; i++) token = addReceipt(token, 'rfq', randomUUID(), now + 1500);
  assert.equal(receipts(token, 'rfq', now + 1500).length, 10);
  assert.ok(!token.includes(id));
});
test('Pack totals match whole-pack enumeration, including combined sizes', () => {
  const rows = packGroups(retailObservations).find((g) => g[0].name === 'Hindi Salla')!;
  assert.equal(rows[0].price, 350);
  assert.equal(packPlans(rows, 50)[0].price, 825);
  assert.equal(packPlans(rows, 50)[0].extra, 4);
  for (let n = 1; n <= 180; n++) {
    let min = Infinity;
    for (let a = 0; a <= 10; a++)
      for (let b = 0; b <= 10; b++) if (a * 22 + b * 32 >= n) min = Math.min(min, a * 350 + b * 475);
    assert.equal(packPlans(rows, n)[0].price, min);
  }
  for (const n of [-1, 0, 1.5, Infinity, 5001]) assert.deepEqual(packPlans(rows, n), []);
  assert.deepEqual(packPlans([rows[0], { ...rows[1], seller: 'Other' }], 30), []);
  const unavailable = rows.map((r) => ({ ...r, availability: 'OutOfStock' }));
  assert.deepEqual(packPlans(unavailable, 50), []);
  assert.equal(packPlans(unavailable, 50, true)[0].price, 825);
});
test('Partner comparison distinguishes gaps, failed sources and identity conflicts', () => {
  const base = parseReview(snapshot),
    current = structuredClone(base);
  current.offers[0].listedPrice += 5;
  current.offers[1].sku = 'changed';
  current.failed = [current.offers[2].source];
  current.offers.splice(2, 2);
  const changes = partnerChanges(base, current);
  assert.equal(changes[0].differenceAED, 5);
  assert.equal(changes[1].status, 'identity');
  assert.equal(changes[1].differenceAED, null);
  assert.equal(changes[2].status, 'failed');
  assert.equal(changes[3].status, 'absent');
  assert.throws(() => partnerChanges(base, { ...current, reviewed: '2000-01-01' }));
});
test('Seller markets are unique registry entries in both languages', () => {
  for (const ar of [true, false]) {
    const codes = marketOptions(ar).markets.map((m) => m[0]);
    assert.equal(new Set(codes).size, 24);
    for (const code of codes) assert.ok(countries.some((c) => c.iso2 === code));
  }
});
