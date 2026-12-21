import test from 'node:test';
import assert from 'node:assert/strict';
import { applyEvidence } from '../apps/web/src/lib/directory-evidence.ts';
import { reviewStatus } from '../apps/web/src/lib/destination-review.ts';
import type { RawBusinessProfile } from '../packages/permissions/src/contact-policy.ts';

const business: RawBusinessProfile = {
  id: 'example', slug: 'example', name: 'Fixture', country_id: 'AE',
  is_claimed: true, has_active_membership: false, contact_display_enabled: false,
  verification: { state: 'unverified', fields: [] },
};
const valid = { businessId: business.id, issuer: 'Fixture issuer', reference: 'Fixture reference',
  checked: '2026-01-01', expires: '2027-01-01', scope: ['account_control'], summary: 'Fixture only' };

test('malformed, expired and unscoped decisions cannot verify a business', () => {
  for (const value of [null, {}, [null], [{ ...valid, issuer: 7 }], [{ ...valid, scope: 'account_control' }],
    [{ ...valid, scope: [] }], [{ ...valid, scope: [7] }], [{ ...valid, scope: [' account_control'] }],
    [{ ...valid, reference: '' }], [{ ...valid, expires: '2026-06-01' }],
    [{ ...valid, checked: '2027-01-01' }], [{ ...valid, businessId: 'other' }]]) {
    const result = applyEvidence(business, value, '2026-06-01');
    assert.equal(result.verification?.state, 'unverified');
    assert.deepEqual(result.verification?.fields, []);
  }
  assert.equal(applyEvidence(business, [valid], 'invalid').verification?.state, 'unverified');
  assert.equal(applyEvidence(business, [valid], '2026-06-01').verification?.state, 'owner_verified');
  assert.equal(applyEvidence({ ...business, is_claimed: false }, [valid], '2026-06-01').verification?.state, 'seller_declared');
});

test('a malformed destination review is not an editorial approval', () => {
  const content = { sample: 'placeholder' };
  const { digest } = reviewStatus('ZZ', content);
  const validReview = { digest, reviewer: 'Fixture reviewer', date: '2026-12-17', evidence: 'Fixture only' };
  for (const review of [null, [], { ...validReview, digest: 'wrong' },
    { ...validReview, reviewer: 1 }, { ...validReview, evidence: [] },
    { ...validReview, date: 20261217 }, { ...validReview, date: '2026-02-30' }])
    assert.equal(reviewStatus('ZZ', content, review).approved, false);
});
