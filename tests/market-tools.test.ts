import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { candidate, collect } from '../scripts/collect-uae-prices.mjs';
import {
  materials,
  findMaterials,
} from '../apps/web/src/data/material-finder.ts';
import { buyerComparisons } from '../apps/web/src/data/buyer-comparisons.ts';
import { initialRfqValues } from '../apps/web/src/lib/rfq-context.ts';
import {
  blank,
  mergeJournal,
  readJournal,
} from '../apps/web/src/lib/journal-backup.ts';
import { ageDays, missingMonths } from '../apps/web/src/lib/market-periods.ts';
import { retailObservations } from '../apps/web/src/data/retail-observations.ts';
test('material routes have published comparisons and recognized RFQ families', () => {
  for (const m of materials) {
    assert.ok(buyerComparisons.some((c) => c.slug === m.guide));
    assert.equal(
      initialRfqValues({ family: m.family }).product_family,
      m.family,
    );
  }
  assert.equal(findMaterials('wear', 'دُهْـن عُود خالص').length, 1);
  assert.equal(findMaterials('burn', 'BOYA').length, 0);
  assert.equal(findMaterials('blend', 'بويه').length, 1);
});
test('journal restore is idempotent and rejects changes or malformed entries atomically', () => {
  const a = { ...blank, id: 'a', material: 'Hindi' },
    b = { ...a, id: 'b' };
  assert.deepEqual(mergeJournal([a], [a, b]), [a, b]);
  assert.throws(() => mergeJournal([a], [b, { ...a, notes: 'changed' }]));
  for (const v of [
    { rating: '6' },
    { date: '2025-02-29' },
    { notes: 1 },
    { extra: 'private' },
    { material: '' },
  ])
    assert.throws(() => readJournal([{ ...a, ...v }]));
  assert.throws(() => readJournal([a, a]));
});
test('report dates cross year and leap boundaries', () => {
  assert.equal(ageDays('2024-02-29', '2024-03-30'), 30);
  assert.equal(missingMonths('2025-11-01', '2026-02-01'), 2);
  assert.equal(missingMonths('2025-12-31', '2026-01-01'), 0);
  execFileSync(process.execPath, ['scripts/freeze-market.mjs', '--check']);
});
const offer = { '@type': 'Offer', priceCurrency: 'AED', price: '120.50' };
const html = (offers: unknown) =>
  '<script type="application/ld+json">' +
  JSON.stringify({ '@graph': [{ '@type': 'Product', name: 'Test', offers }] }) +
  '</script>';
test('collector rejects ambiguous offers, unsupported currencies and unrelated domains', async () => {
  assert.equal(candidate(html(offer)).price, 120.5);
  for (const v of [
    [offer, offer],
    { ...offer, priceCurrency: 'USD' },
    { ...offer, price: '-1' },
    { ...offer, price: '1,200' },
  ])
    assert.throws(() => candidate(html(v)));
  await assert.rejects(
    collect({ source: 'https://rasasistore.com.example.org/' }, () =>
      assert.fail('unexpected fetch'),
    ),
  );
  const result = await collect(
    retailObservations[0],
    async (_u: URL, init: RequestInit) => {
      assert.equal(init.redirect, 'error');
      return new Response(html(offer), {
        headers: { 'content-type': 'text/html' },
      });
    },
  );
  assert.equal(result.availability, 'unknown');
});
import { applyEvidence } from '../apps/web/src/lib/directory-evidence.ts';
import { initialBusinesses } from '../apps/web/src/lib/data.ts';
import { projectPublicBusiness } from '../packages/permissions/src/contact-policy.ts';
test('membership alone releases neither wholesale contacts nor evidence badges', () => {
  const b = initialBusinesses.find((x) => x.slug === 'al-mutalib-perfumes')!;
  const p = projectPublicBusiness(b);
  assert.equal(p.has_active_membership, true);
  assert.equal(p.contact_unlocked, false);
  assert.equal(p.verification_state, 'seller_declared');
  assert.deepEqual(p.verified_fields, []);
  for (const k of [
    'email',
    'phone',
    'street_address',
    'whatsapp',
    'website_url',
  ])
    assert.ok(!(k in p));
  const retail = projectPublicBusiness({
    ...b,
    roles: ['retailers'],
    category: 'Retail',
    business_type: 'retailer',
  });
  assert.ok(!('website_url' in retail));
});
test('review scope is limited by identity, dates and documented fields', () => {
  const b = initialBusinesses[0];
  const d = {
    businessId: b.id,
    issuer: 'Test',
    reference: 'A',
    checked: '2026-01-01',
    expires: '2026-03-01',
    scope: ['account_control', 'location'],
    summary: 'Synthetic',
  };
  const current = applyEvidence(b, [d], '2026-02-01');
  assert.equal(current.verification?.state, 'owner_verified');
  assert.deepEqual(current.verification?.fields, d.scope);
  for (const date of ['2025-12-31', '2026-03-01'])
    assert.deepEqual(applyEvidence(b, [d], date).verification?.fields, []);
  for (const change of [
    { issuer: '' },
    { businessId: 'other' },
    { expires: '2026-02-30' },
  ])
    assert.deepEqual(
      applyEvidence(b, [{ ...d, ...change }], '2026-02-01').verification
        ?.fields,
      [],
    );
});
