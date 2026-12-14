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

import { findProductTypes, productTaxonomyResponse } from '../apps/web/src/lib/product-type-search.ts';
test('taxonomy search supports Arabic, English, group filtering and an empty result', () => {
  assert.equal(productTaxonomyResponse().count, productTypeCount);
  assert.ok(findProductTypes('Boya').flatMap(g => g.types).some(t => t.id === 'boya-oil-fat-oud'));
  assert.ok(findProductTypes('البويا').length > 0);
  assert.deepEqual(findProductTypes('no-such-material-987654'), []);
  assert.equal(productTaxonomyResponse('', 'equipment').count, 26);
  assert.equal(productTaxonomyResponse('', 'invalid').count, 0);
});

import { productTypeGuideLinks } from '../apps/web/src/data/product-type-guide-links.ts';
import { getArticle } from '../apps/web/src/lib/articles.ts';
test('mapped type links refer to existing reviewed guides', () => {
  const ids = new Set(productTypeGroups.flatMap(group => group.types.map(type => type.id)));
  for (const [id, slug] of Object.entries(productTypeGuideLinks)) {
    assert.ok(ids.has(id), id);
    assert.equal(getArticle(slug)?.state, 'reviewed', slug);
  }
});
