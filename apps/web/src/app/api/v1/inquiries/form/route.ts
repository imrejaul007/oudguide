import { supplierReference } from '@/lib/quote-selection';
import { initialBusinesses } from '@/lib/data';
import { readFormBody } from '@/lib/request-body';
import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { domain } from '@/lib/data';
import { NextResponse } from 'next/server';
import { inquiryCookieHeader, type PersistedInquiry } from '@/lib/inquiry-store';
import { getSessionSecret } from '../../../../../../../../packages/permissions/src/session-token.ts';
import { submitManualRfq } from '@/lib/durable-rfq';

import type { RfqFormValues } from '../../../../../../../../packages/contracts/src/rfq-fields.ts';

/**
 * RFQ intake endpoint.
 *
 * Accepts the full conditional field set from the 67-field wizard. Fields
 * the buyer did not see (because their branch never opened) arrive absent and
 * are simply not recorded — which is exactly the intended behaviour: the
 * stored brief mirrors what the buyer actually specified.
 *
 * The previously hard-coded handler read only 13 named fields, silently
 * discarding everything else the buyer had entered.
 */
export async function POST(request: Request) {
  try {
  const unsafeRequest = checkApiRequest(request);
  if (unsafeRequest) return unsafeRequest;

  // The current outbox is process memory and has no delivery transport. Do not
  // collect production PII or promise a verification message that cannot arrive.
  if (process.env.NODE_ENV === 'production') {
    return submitManualRfq(request);
  }
  getSessionSecret();
  const formData = await readFormBody(request);
  const locale = formData.get('locale') === 'ar' ? 'ar' : 'en';
  const channel = (formData.get('preferred_contact_channel') as string) || 'email';

  // Collect every submitted value that is not a server-owned control.
  const SERVER_OWNED = new Set(['locale']);
  const raw: Record<string, string> = {};
  for (const [key, entry] of formData.entries()) {
    if (SERVER_OWNED.has(key)) continue;
    if (typeof entry === 'string') raw[key] = entry;
  }

  if (!raw.product_family || !raw.destination_country || !raw.buyer_name
    || Object.keys(raw).length > 100 || Object.values(raw).some(value => value.length > 2000)
    || !['email', 'phone', 'whatsapp'].includes(channel)) {
    return NextResponse.json({ error: 'Please complete the required fields with valid values.' }, { status: 400 });
  }
  const supplier = supplierReference(initialBusinesses, raw.selected_supplier_slug || undefined, raw.selected_supplier_id || undefined);
  if (supplier === null) {
    return NextResponse.json({ error: 'Please select a published supplier.' }, { status: 400 });
  }
  if (supplier) raw.selected_supplier_id = supplier;
  const contact = channel === 'email' ? raw.buyer_email : channel === 'whatsapp' ? raw.buyer_whatsapp || raw.buyer_phone : raw.buyer_phone;
  if (!contact || (channel === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact))) {
    return NextResponse.json({ error: 'A valid contact for the selected channel is required.' }, { status: 400 });
  }
  if (raw.quantity && /^-?\d+(?:\.\d+)?$/.test(raw.quantity.trim()) && Number(raw.quantity) <= 0) {
    return NextResponse.json({ error: 'Quantity must be a positive number.' }, { status: 400 });
  }
  const values: RfqFormValues = {
    ...raw,
    // The public wizard accepts a quantity with its unit (for example 5 kg).
    quantity: raw.quantity?.trim() || undefined,
    max_recipient_cap: raw.max_recipient_cap
      ? Number(raw.max_recipient_cap)
      : 3,

    // Normalise the fields the lead policy and brief builder depend on.
    product_family: (raw.product_family as string) || 'Oud oil',
    destination_country: raw.destination_country || 'United Arab Emirates',
    quantity_unit: raw.quantity_unit?.trim() || undefined,
    preferred_contact_channel: channel,
    buyer_name: raw.buyer_name || 'Commercial Buyer',
    buyer_email: channel === 'email' ? raw.buyer_email : undefined,
    buyer_phone: channel !== 'email' ? raw.buyer_phone : undefined,
    buyer_whatsapp: channel === 'whatsapp' ? raw.buyer_whatsapp : undefined,
    samples_requested:
      raw.samples_requested === 'true' || raw.samples_requested === 'Yes',
    request_mode: (raw.request_mode as string) || 'matching',
  };

  const result = domain.submitInquiry(values);
  if (!result.inquiry_id) return NextResponse.json({ error: 'The selected supplier could not be found.' }, { status: 400 });

  /**
   * Persist the inquiry to the buyer's own signed cookie.
   *
   * The domain service holds inquiries in memory, which does not survive
   * between serverless invocations. Without this, the status page cannot
   * find the inquiry the buyer just created and falls back to a synthetic
   * record. The cookie is HMAC-signed, so the buyer cannot tamper with
   * their own verification token or approved-recipient set.
   */
  const record = domain.getInquiry(result.inquiry_id);
  let persisted: PersistedInquiry | null = null;

  if (record) {
    persisted = {
      id: record.id,
      created_at: record.created_at.toISOString(),
      expires_at: record.expires_at.toISOString(),
      state: record.state,
      verification_token: record.verification_token,
      channel_verified: record.channel_verified,
      preferred_channel: record.preferred_channel,
      buyer_name: record.buyer_name,
      buyer_email: record.buyer_email,
      buyer_phone: record.buyer_phone,
      buyer_whatsapp: record.buyer_whatsapp,
      company_name: record.company_name,
      destination_country: record.destination_country,
      product_family: record.product_family,
      quantity: record.quantity,
      quantity_unit: record.quantity_unit,
      target_price_per_unit: record.target_price_per_unit,
      origin_preference: record.origin_preference,
      samples_requested: record.samples_requested,
      required_date: record.required_date,
      form_values: record.form_values as Record<string, any>,
      grants: [],
      releases: [],
    };
  }

  const response = request.headers.get('accept')?.includes('application/json')
    ? NextResponse.json({ inquiry_id: result.inquiry_id }, { status: 201 })
    : NextResponse.redirect(new URL(`/${locale}/inquiries/${result.inquiry_id}`, request.url), 303);

  if (persisted) {
    response.headers.append('Set-Cookie', inquiryCookieHeader(persisted));
  }

  return response;

  } catch (error) { return apiErrorResponse(error); }
}
