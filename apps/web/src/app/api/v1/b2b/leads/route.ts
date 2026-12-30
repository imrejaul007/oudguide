import { after } from 'next/server';
import { sendReceipt } from '@/lib/rfq-email';
import { allowSharedAttempt } from '@/lib/shared-rate-limit';
import { supplierReference } from '@/lib/quote-selection';
import { initialBusinesses } from '@/lib/data';
import { isRfqIntakeConfigured } from '@/lib/rfq-availability';
import { readFormBody } from '@/lib/request-body';
import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { NextResponse } from 'next/server';
import { domain } from '@/lib/data';
import { leadReceiptCookie } from '@/lib/lead-receipt-session';

/**
 * POST /api/v1/b2b/leads
 *
 * The quick lead intake. The public form posts here as urlencoded
 * values; the domain service persists the lead through the lead store
 * (Postgres when `DATABASE_URL` is set, in-memory otherwise).
 *
 * What is returned to the browser:
 *   - `lead_id` — the receipt reference the buyer keeps.
 *   - `next_url` — where to send the buyer.
 *
 * What is NOT returned: the buyer's own PII back at submission. The
 * receipt page re-reads the lead through the operator accessor on the
 * server, so the browser never round-trips the contact fields.
 */
export async function POST(request: Request) {
  try {
  const unsafeRequest = checkApiRequest(request);
  if (unsafeRequest) return unsafeRequest;

  if (!isRfqIntakeConfigured()) {
    return NextResponse.json({ error: 'Quote requests are temporarily unavailable. Please contact the operator directly.' }, { status: 503 });
  }
  const form = await readFormBody(request);
  const values = Object.fromEntries(Array.from(form.entries()).map(([k, v]) => [k, typeof v === 'string' ? v : '']));
  if (Object.values(values).some(value => value.length > 2000)) return NextResponse.json({ error: 'One or more fields are too long' }, { status: 400 });
  if (values.consent_to_contact !== 'true' || values.consent_to_quote !== 'true') {
    return NextResponse.json({ error: 'Consent to contact and supplier quotes is required' }, { status: 400 });
  }

  const supplier = supplierReference(initialBusinesses, values.selected_supplier_slug || undefined, values.selected_supplier_id || undefined);
  if (supplier === null) {
    return NextResponse.json({ error: 'Please select a published supplier.' }, { status: 400 });
  }
  if (supplier) values.selected_supplier_id = supplier;
  const destination = values.destination_country?.trim();
  if (!destination || destination.length > 200) {
    return NextResponse.json({ error: 'Choose a delivery destination.' }, { status: 400 });
  }
  const rawName = (values.buyer_name ?? '').trim();
  const rawEmail = (values.buyer_email ?? '').trim().toLowerCase();
  const rawFamily = (values.product_family ?? '').trim();

  if (!rawName || rawName.length > 120) {
    return NextResponse.json({ error: 'A buyer name is required' }, { status: 400 });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(rawEmail)) {
    return NextResponse.json({ error: 'A valid email is required' }, { status: 400 });
  }
  if (!rawFamily || rawFamily.length > 60) {
    return NextResponse.json({ error: 'A product family is required' }, { status: 400 });
  }

  // A flag that comes in as "true"/"false" from a checkbox.
  const flag = (v: string | undefined) => v === 'true';

  const phone = (values.buyer_whatsapp ?? values.buyer_phone ?? '').trim();

  const result = await domain.submitLead({
    source: values.source ?? 'quick-form',
    source_url: values.source_url,
    locale: values.locale === 'ar' ? 'ar' : 'en',
    product_family: rawFamily,
    quantity: values.quantity?.trim() || undefined,
    destination_country: destination,
    timeline: values.timeline?.trim() || undefined,
    notes: values.notes?.trim() || undefined,
    samples_requested: flag(values.samples_requested),
    selected_supplier_id: supplier,
    buyer_name: rawName,
    buyer_email: rawEmail,
    buyer_whatsapp: phone || undefined,
    company_name: values.company_name?.trim() || undefined,
    preferred_channel: 'email',
    consent_to_contact: flag(values.consent_to_contact),
    consent_to_quote: flag(values.consent_to_quote),
  });

  const response = NextResponse.json({
    success: true,
    lead_id: result.lead_id,
    status: result.status,
  }, { status: 201, headers: { 'Cache-Control': 'private, no-store' } });
  response.headers.append('Set-Cookie', leadReceiptCookie(result.lead_id));
  if (process.env.NODE_ENV === 'production') {
      after(async () => {
        const status = await sendReceipt({
          kind:'quick',id:result.lead_id,locale:values.locale,email:rawEmail,
          ip:request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown'
        },allowSharedAttempt);
        console.info('[rfq-email]',status);
      });
    }
    return response;

  } catch (error) { return apiErrorResponse(error); }
}
