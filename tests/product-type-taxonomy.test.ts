import test from 'node:test';
import assert from 'node:assert/strict';
import { productTypeGroups, productTypeCount } from '../apps/web/src/data/product-type-taxonomy.ts';

test('independent taxonomy has unique stable IDs and bilingual labels', () => {
  const types = productTypeGroups.flatMap(group => group.types);
  assert.equal(types.length, productTypeCount);
  assert.equal(new Set(types.map(type => type.id)).size, types.length);
  assert.equal(new Set(productTypeGroups.map(group => group.id)).size, productTypeGroups.length);
  for (const group of productTypeGroups) {
    assert.ok(group.en && group.ar && group.fields && group.evidence && group.parent && group.types.length);
    for (const type of group.types) {
      assert.match(type.id, /^[a-z0-9-]+$/);
      assert.ok(type.en && /[\u0600-\u06ff]/.test(type.ar));
      assert.deepEqual(Object.keys(type).sort(), ['ar','en','id']);
    }
  }
  assert.ok(!/aromasouq|aroma souq/i.test(JSON.stringify(productTypeGroups)));
});
