import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSourcingAssistant, rankProducers, stripContactFields } from '../apps/web/src/lib/sourcing-assistant.ts';

test('assistant output exposes only discovery fields, even when its source contains extra private data', () => {
  const producer = {
    id: 'test-supplier', slug: 'test-supplier', name: 'Test Oud Supplier',
    description: 'Oud oil for sample evaluation', city: 'Dubai', country_id: 'AE',
    product_families: ['Oud oil'], handles_origins: ['India (Assam)'],
    minimum_order_quantity: '100 g', contact_unlocked: true,
    email: 'private@example.com', phone: '+971000000000', whatsapp: '+971000000000',
    street_address: 'Private street', website_url: 'https://supplier.example',
    postal_code: '00000', contact_person: 'Private contact', tax_id: 'PRIVATE-TAX',
    internal_notes: 'Private operator notes', newly_added_private_field: 'Private future field',
  };
  const allowedKeys = new Set([
    'id', 'slug', 'name', 'description', 'city', 'country_id', 'country_name',
    'category', 'product_families', 'handles_origins', 'contact_unlocked',
    'minimum_order_quantity', 'match_reasons',
  ]);
  const assistant = createSourcingAssistant({ listProducers: () => [producer], listTerritories: () => [] });
  const result = assistant.answerQuery('find Assam oud oil suppliers', 'en');
  assert.equal(result.producers?.length, 1);
  for (const record of [stripContactFields(producer), ...result.producers!]) {
    assert.ok(Object.keys(record).every((key) => allowedKeys.has(key)));
    assert.equal(record.slug, producer.slug);
    assert.equal(record.contact_unlocked, true);
    assert.deepEqual(record.product_families, ['Oud oil']);
    assert.ok(!JSON.stringify(record).includes('Private'));
    assert.ok(!JSON.stringify(record).includes('supplier.example'));
  }
});

test('membership alone cannot change supplier relevance or matching order', () => {
  const base = {
    name: 'Oud supplier', description: 'Assam oud oil', city: 'Dubai',
    product_families: ['Oud oil'], handles_origins: ['India (Assam)'],
    contact_unlocked: false,
  };
  const first = { ...base, id: 'first', slug: 'first' };
  const second = { ...base, id: 'second', slug: 'second' };
  const baseline = rankProducers('Assam oud oil', [first, second]).map((item) => item.id);
  assert.deepEqual(baseline, ['first', 'second']);
  const subscribed = rankProducers('Assam oud oil', [first, { ...second, contact_unlocked: true }]);
  assert.deepEqual(subscribed.map((item) => item.id), baseline);
  assert.equal(subscribed[1].contact_unlocked, true, 'contact visibility badge remains available');
  assert.ok(subscribed[1].match_reasons?.some((reason) => /annual member/i.test(reason)));
  assert.deepEqual(rankProducers('unrelated query', [second]), []);
  assert.deepEqual(rankProducers('unrelated query', [{ ...second, contact_unlocked: true }]), []);
});
