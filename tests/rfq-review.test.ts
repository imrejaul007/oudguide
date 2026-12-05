import test from 'node:test';
import assert from 'node:assert/strict';
import { marketOptions } from '../apps/web/src/lib/market-questions.ts';
import {
  plannerDefaults,
  reviewAnswers,
  submissionBody,
  intakeAnswers,
} from '../apps/web/src/lib/rfq-review.ts';

test('All 72 localized planner combinations survive review and intake without setting origin or sample destination', () => {
  const versions = new Set();
  for (const ar of [true, false]) {
    const { markets, products } = marketOptions(ar);
    for (const [code, name, market] of markets)
      for (const [family, , product] of products) {
        const defaults = plannerDefaults(ar, code, family, 'yes');
        const review = reviewAnswers({
          ...defaults,
          product_family: family,
          samples_requested: 'yes',
          destination_country: 'Oman',
        });
        const saved = intakeAnswers(
          Object.fromEntries(submissionBody(review, ar ? 'ar' : 'en')),
        );
        for (const text of [name, market, product])
          assert.ok(saved.sample_questions.includes(text));
        assert.equal(
          saved.same_batch_requirement,
          'require bulk from sampled batch',
        );
        assert.equal(saved.destination_country, 'Oman');
        assert.equal(saved.origin_preference, undefined);
        assert.equal(saved.sample_destination, undefined);
        versions.add(saved.sample_questions);
      }
  }
  assert.equal(versions.size, 72);
  assert.deepEqual(plannerDefaults(false, 'ZZ', 'oud oil', 'yes'), {});
  assert.deepEqual(plannerDefaults(false, 'VN', 'oud oil', 'no'), {});
});
test('Changing branches excludes previous contact, permission, material and sample answers even on direct posts', () => {
  const hidden = {
    buyer_phone: 'old',
    buyer_whatsapp: 'old',
    sample_questions: 'old',
    sample_destination: 'old',
    same_batch_requirement: 'old',
    trade_grade: 'old',
    selected_supplier_id: 'old',
    selected_supplier_slug: 'old',
    requested_supplier_name: 'old',
    additional_matching_permission: 'true',
    questionDrafts: 'old',
  };
  const values = {
    ...hidden,
    preferred_contact_channel: 'email',
    buyer_email: 'test@example.org',
    request_mode: 'matching',
    samples_requested: 'no',
    product_family: 'oud oil',
  };
  for (const result of [reviewAnswers(values, 'old'), intakeAnswers(values)]) {
    for (const key of Object.keys(hidden))
      assert.equal(result[key], undefined, key);
    assert.equal(result.buyer_email, values.buyer_email);
  }
});
test('Advice survives without ordering samples and WhatsApp retains only the chosen contact', () => {
  const review = reviewAnswers({
    samples_requested: 'advice needed',
    sample_questions: 'old',
    buyer_email: 'old',
    buyer_phone: '123',
    preferred_contact_channel: 'whatsapp',
    request_mode: 'selected_supplier',
    requested_supplier_name: ' Example ',
    max_recipient_cap: 3,
  });
  const saved = intakeAnswers(Object.fromEntries(submissionBody(review, 'ar')));
  assert.equal(saved.samples_requested, 'false');
  assert.equal(saved.sample_advice_requested, 'true');
  assert.equal(saved.sample_questions, undefined);
  assert.equal(saved.buyer_email, undefined);
  assert.equal(saved.buyer_whatsapp, '123');
  assert.equal(saved.requested_supplier_name, 'Example');
  assert.equal(saved.max_recipient_cap, undefined);
});
test('Removing questions keeps them out of the record and a directory selection keeps its identifier', () => {
  const answers = reviewAnswers(
    {
      samples_requested: 'yes',
      sample_questions: '  ',
      request_mode: 'selected_supplier',
      requested_supplier_name: 'old',
    },
    'directory-id',
  );
  const saved = intakeAnswers(
    Object.fromEntries(submissionBody(answers, 'en')),
  );
  assert.equal(saved.sample_questions, undefined);
  assert.equal(saved.requested_supplier_name, undefined);
  assert.equal(saved.selected_supplier_slug, 'directory-id');
});
