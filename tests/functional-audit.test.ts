import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { parseShortlist, shortlistedProducers, removeShortlistedProducer } from '../apps/web/src/lib/shortlist.ts';
import { adminReturnPath, localizedPath } from '../apps/web/src/lib/navigation.ts';
import { detailedRfqHref, initialRfqValues, queryText } from '../apps/web/src/lib/rfq-context.ts';
import { isFieldVisibleByKey } from '../packages/contracts/src/rfq-visibility.ts';

describe('functional audit: saved supplier journey', () => {
  const suppliers = [
    { id: 'biz_almutalib_01', slug: 'al-mutalib-perfumes', name: 'Al Mutalib' },
    { id: 'biz_other_02', slug: 'another-supplier', name: 'Another supplier' },
  ];

  test('a bookmark written as a slug appears in both shortlist and comparison', () => {
    const persisted = parseShortlist('["al-mutalib-perfumes"]');
    assert.deepEqual(shortlistedProducers(suppliers, persisted), [suppliers[0]]);
  });

  test('legacy ID entries still resolve, without duplicate supplier cards', () => {
    assert.deepEqual(shortlistedProducers(suppliers, ['biz_almutalib_01', 'al-mutalib-perfumes']), [suppliers[0]]);
  });

  test('removing a supplier clears both its old ID and canonical slug', () => {
    assert.deepEqual(removeShortlistedProducer(['biz_almutalib_01', 'al-mutalib-perfumes', 'another-supplier'], suppliers[0]), ['another-supplier']);
  });

  test('corrupt or unexpected storage values do not disable bookmarking', () => {
    for (const raw of ['{', 'null', '{}', '"text"', '12']) assert.deepEqual(parseShortlist(raw), []);
    assert.deepEqual(parseShortlist('["al-mutalib-perfumes",null,1,"",{},"al-mutalib-perfumes"]'), ['al-mutalib-perfumes']);
  });
});

describe('functional audit: route context and login navigation', () => {
  test('changing language retains the article or directory page', () => {
    assert.equal(localizedPath('/en/guides/oud-basics/what-is-agarwood', 'ar'), '/ar/guides/oud-basics/what-is-agarwood');
    assert.equal(localizedPath('/ar/directory', 'en'), '/en/directory');
    assert.equal(localizedPath('/en', 'ar'), '/ar');
    assert.equal(localizedPath('/english', 'ar'), '/ar');
  });

  test('admin login rejects script URLs, external URLs and login loops', () => {
    for (const value of ['javascript:alert(1)', '//example.com', 'https://example.com/en/admin', '/\\example.com', '/en/admin/../../directory', '/en/admin/login', '/en/administer', '/en/admin\n']) {
      assert.equal(adminReturnPath(value, 'ar'), '/ar/admin', value);
    }
    assert.equal(adminReturnPath('/ar/admin/leads?status=new', 'ar'), '/ar/admin/leads?status=new');
    assert.equal(adminReturnPath(null, 'ar'), '/ar/admin');
  });

  test('quick-to-detailed RFQ links retain material, volume, country and supplier', () => {
    const href = detailedRfqHref('ar', {
      family: 'Oud oil', quantity: '10-50 kg / 100+ tolas',
      destination: 'United Arab Emirates', supplier: 'al-mutalib-perfumes',
    });
    const url = new URL(href, 'https://oudguide.com');
    assert.equal(url.pathname, '/ar/rfq');
    const values = initialRfqValues(Object.fromEntries(url.searchParams));
    assert.equal(values.product_family, 'oud oil');
    assert.equal(values.quantity, '10-50 kg / 100+ tolas');
    assert.equal(values.destination_country, 'United Arab Emirates');
    assert.equal(values.request_mode, 'selected_supplier');
    assert.equal(values.selected_supplier_id, 'al-mutalib-perfumes');
    assert.equal(isFieldVisibleByKey('oil_category', values), true);
    assert.equal(isFieldVisibleByKey('oil_category', { product_family: 'oud wood' }), false);
  });

  test('free-text material descriptions survive without becoming invalid select values', () => {
    const values = initialRfqValues({ family: 'Aged Assam Oud Oil' });
    assert.equal(values.product_family, 'not sure');
    assert.equal(values.product_trade_name, 'Aged Assam Oud Oil');
    assert.equal(values.request_mode, 'matching');
  });

  test('repeated or malformed URL parameters cannot crash or prefill forms', () => {
    assert.equal(queryText(['Oud oil', 'Oud wood']), '');
    assert.equal(queryText(undefined), '');
    assert.equal(queryText('  Germany  '), 'Germany');
    assert.equal(queryText('x'.repeat(500), 60).length, 60);
  });
});
