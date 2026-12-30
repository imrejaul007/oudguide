import { after } from 'next/server';
import { sendReceipt } from '@/lib/rfq-email';
import { supplierReference } from '@/lib/quote-selection';
import { initialBusinesses } from '@/lib/data';
import { intakeAnswers } from './rfq-review';
import { isRfqIntakeConfigured } from '@/lib/rfq-availability';
import { NextResponse } from 'next/server';
import { readFormBody } from './request-body';
import { checkApiRequest, apiErrorResponse } from './api-errors';
import { createIntakeRequest } from './private-intake';
import { intakeReceiptCookie } from './intake-receipt';
import { allowSharedAttempt } from './shared-rate-limit';

/**
 * Durable provisional RFQ inbox. This is not OTP verification, recipient
 * approval or supplier dispatch. No buyer contact is shared from this queue.
 */
export async function submitManualRfq(request: Request) {
  try {
    const unsafe = checkApiRequest(request);
    if (unsafe) return unsafe;
    if (!isRfqIntakeConfigured())
      return NextResponse.json(
        { error: 'Detailed sourcing intake is temporarily unavailable.' },
        { status: 503 },
      );
    const form = await readFormBody(request);
    const fields: Record<string, string> = {};
    for (const [key, value] of form.entries()) {
      if (!/^[a-z][a-z0-9_]{0,70}$/.test(key) || typeof value !== 'string') continue;
      if (value.length > 2000) return NextResponse.json({ error: 'A field is too long.' }, { status: 400 });
      fields[key] = value.trim();
    }
    if (Object.keys(fields).length > 100)
      return NextResponse.json({ error: 'Too many fields.' }, { status: 400 });
    const locale = fields.locale === 'ar' ? 'ar' : 'en';
    const supplier = supplierReference(initialBusinesses, fields.selected_supplier_slug || undefined, fields.selected_supplier_id || undefined);
    if (supplier === null) {
      return NextResponse.json({ error: 'Please select a published supplier.' }, { status: 400 });
    }
    if (supplier) fields.selected_supplier_id = supplier;
    const channel = fields.preferred_contact_channel || 'email';
    if (
      !fields.consent_approved ||
      fields.consent_approved !== 'true' ||
      !fields.buyer_name ||
      !fields.product_family ||
      !fields.destination_country ||
      !['email', 'phone', 'whatsapp'].includes(channel)
    ) {
      return NextResponse.json(
        { error: 'Please complete the required RFQ fields and consent.' },
        { status: 400 },
      );
    }
    const contact =
      channel === 'email'
        ? fields.buyer_email
        : channel === 'whatsapp'
          ? fields.buyer_whatsapp || fields.buyer_phone
          : fields.buyer_phone;
    if (!contact || (channel === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact))) {
      return NextResponse.json(
        { error: 'A valid contact for the selected channel is required.' },
        { status: 400 },
      );
    }
    if (fields.quantity && /^-?\d+(?:\.\d+)?$/.test(fields.quantity) && Number(fields.quantity) <= 0)
      return NextResponse.json({ error: 'Quantity must be positive.' }, { status: 400 });
    const identity = (contact || '').toLowerCase();
    const clientIp =
      request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
    const checks = await Promise.all([
      allowSharedAttempt('rfq:ip:' + clientIp),
      allowSharedAttempt('rfq:contact:' + identity),
    ]);
    if (!checks.every(Boolean))
      return NextResponse.json({ error: 'Too many requests. Try again later.' }, { status: 429 });
    const answers = intakeAnswers(fields);
    if (
      answers.request_mode === 'selected_supplier' &&
      !answers.selected_supplier_id &&
      !answers.requested_supplier_name
    )
      return NextResponse.json(
        { error: locale === 'ar' ? 'حدد اسم المورد المطلوب.' : 'Enter the requested supplier name.' },
        { status: 400 },
      );
    const id = await createIntakeRequest('rfq', locale, answers);
    const response = NextResponse.json(
      { inquiry_id: id, manual_review: true, status: 'received_unverified' },
      { status: 201, headers: { 'Cache-Control': 'private, no-store' } },
    );
    response.headers.append('Set-Cookie', await intakeReceiptCookie('rfq', id));
    if (process.env.NODE_ENV === 'production' && channel === 'email') {
      after(async () => {
        const status = await sendReceipt({
          kind:'detailed',id,locale,email:contact,ip:clientIp
        },allowSharedAttempt);
        console.info('[rfq-email]',status);
      });
    }
    return response;
  } catch (error) {
    return apiErrorResponse(error);
  }
}
