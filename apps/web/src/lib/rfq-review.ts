import { PUBLIC_FIELD_LIST } from '../../../../packages/contracts/src/rfq-public-schema.ts';
import { isFieldVisibleByKey } from '../../../../packages/contracts/src/rfq-visibility.ts';
import { marketQuestions } from './market-questions.ts';

type Answers = Record<string, string | number | boolean>;
export function plannerDefaults(ar: boolean, market: string, family: string, samples?: string) {
  const questions = samples === 'yes' ? marketQuestions(ar, market, family) : '';
  return questions
    ? { sample_questions: questions, same_batch_requirement: 'require bulk from sampled batch' }
    : {};
}

/** Review and submission share the same projection. Never send old answers from hidden branches. */
export function reviewAnswers(values: Answers, supplier?: string): Answers {
  const out: Answers = {};
  for (const field of PUBLIC_FIELD_LIST) {
    const value = values[field.key];
    if (
      field.inputType === 'Read-only' ||
      field.inputType === 'File' ||
      !isFieldVisibleByKey(field.key, values)
    )
      continue;
    if (value === undefined || value === null || String(value).trim() === '') continue;
    out[field.key] = typeof value === 'string' ? value.trim() : value;
  }
  if (values.samples_requested === 'yes' && String(values.sample_questions ?? '').trim())
    out.sample_questions = String(values.sample_questions).trim();
  if (values.request_mode === 'selected_supplier') {
    if (supplier) {
      out.selected_supplier_id = supplier;
      out.selected_supplier_slug = supplier;
    } else if (String(values.requested_supplier_name ?? '').trim())
      out.requested_supplier_name = String(values.requested_supplier_name).trim();
  }
  if (out.preferred_contact_channel === 'whatsapp' && out.buyer_phone) out.buyer_whatsapp = out.buyer_phone;
  return out;
}
export function submissionBody(answers: Answers, locale: string) {
  const body = new URLSearchParams({ locale });
  for (const [key, value] of Object.entries(answers)) body.set(key, String(value));
  const sample = answers.samples_requested;
  body.set('samples_requested', String(sample === true || sample === 'yes' || sample === 'Yes'));
  if (sample === 'advice needed') body.set('sample_advice_requested', 'true');
  return body;
}

// Apply the same visibility rules to older clients and direct form posts.
export function intakeAnswers(raw: Record<string, string>) {
  const yes = ['true', 'yes', 'Yes'].includes(raw.samples_requested);
  const advice = raw.samples_requested === 'advice needed' || raw.sample_advice_requested === 'true';
  const channel = raw.preferred_contact_channel || 'email';
  const clean = reviewAnswers(
    {
      ...raw,
      preferred_contact_channel: channel,
      buyer_phone: channel === 'whatsapp' ? raw.buyer_whatsapp || raw.buyer_phone : raw.buyer_phone,
      samples_requested: yes ? 'yes' : advice ? 'advice needed' : 'no',
    },
    raw.selected_supplier_slug || raw.selected_supplier_id,
  );
  const body = submissionBody(clean, 'en');
  body.delete('locale');
  return Object.fromEntries(body);
}
