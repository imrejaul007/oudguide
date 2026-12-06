import test from 'node:test';
import assert from 'node:assert/strict';
import { publishableBusinesses } from '../apps/web/src/lib/data.ts';
import { supplierDescription, supplierStatus } from '../apps/web/src/lib/supplier-search.ts';

test('public supplier snippets distinguish profiles in both languages and hide fixtures', () => {
  for (const ar of [true, false]) {
    const seen = new Set<string>();
    for (const record of publishableBusinesses) {
      const text = supplierDescription(record, ar);
      if (!record.publishable) {
        assert.equal(text, supplierDescription(undefined, ar));
        continue;
      }
      assert.ok(text.includes(record.displayTitle));
      assert.ok(text.includes(supplierStatus(record.verificationState, ar)));
      assert.ok(!seen.has(text));
      seen.add(text);
    }
    assert.notEqual(supplierStatus('owner_verified', ar), supplierStatus('seller_declared', ar));
    assert.equal(supplierStatus('expired', ar), supplierStatus('unverified', ar));
  }
});
