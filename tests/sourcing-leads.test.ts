import assert from 'node:assert/strict';
import test from 'node:test';
import candidates from '../apps/web/src/data/supplier-candidates.json' with { type: 'json' };
import leads from '../apps/web/src/data/supplier-leads.json' with { type: 'json' };
import {
  detailedRfqHref,
  initialRfqValues,
} from '../apps/web/src/lib/rfq-context.ts';
test('Every screened candidate has a dated lead, a distinct next check and no automatic decision', () => {
  assert.deepEqual(
    Object.keys(leads).sort(),
    candidates.map((c) => c.id).sort(),
  );
  const notes = new Set();
  for (const item of Object.values(leads)) {
    assert.deepEqual(Object.keys(item).sort(), [
      'followUp',
      'kind',
      'lead',
      'screened',
    ]);
    assert.ok(['business', 'external', 'ambiguous'].includes(item.kind));
    assert.match(item.screened, /^\d{4}-\d\d-\d\d$/);
    const u = new URL(item.lead);
    assert.equal(u.protocol, 'https:');
    assert.equal(u.username + u.password, '');
    assert.ok(item.followUp.length > 35);
    notes.add(item.followUp);
  }
  assert.equal(notes.size, candidates.length);
});
test('Bilingual sample requests preserve all four wizard families and the buyer destination', () => {
  for (const locale of ['ar', 'en'])
    for (const family of [
      'oud wood',
      'oud oil',
      'perfume oil',
      'bakhoor/incense',
    ]) {
      const url = new URL(
        detailedRfqHref(locale, {
          family,
          quantity: '٢٥٠ غ',
          destination: 'عُمان',
          samples: 'yes',
        }),
        'https://www.oudguide.com',
      );
      assert.equal(url.pathname, '/' + locale + '/rfq');
      const values = initialRfqValues(Object.fromEntries(url.searchParams));
      assert.equal(values.product_family, family);
      assert.equal(values.quantity, '٢٥٠ غ');
      assert.equal(values.destination_country, 'عُمان');
      assert.equal(values.samples_requested, 'yes');
    }
});
