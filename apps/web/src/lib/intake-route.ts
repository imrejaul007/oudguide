import { NextResponse } from 'next/server';
import { readJsonBody, readFormBody } from './request-body';
import { checkApiRequest, apiErrorResponse } from './api-errors';
import { createIntakeRequest, type IntakeKind } from './private-intake';
import { intakeReceiptCookie } from './intake-receipt';
import { allowSharedAttempt } from './shared-rate-limit';

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const schema: Record<
  Exclude<IntakeKind, 'rfq'>,
  { fields: string[]; required: string[]; email: string; successPath: string }
> = {
  community: {
    fields: ['email', 'category', 'text', 'disclosure', 'consent'],
    required: ['email', 'category', 'text', 'disclosure', 'consent'],
    email: 'email',
    successPath: 'community',
  },
  privacy: {
    fields: ['subject_email', 'request_type', 'details'],
    required: ['subject_email', 'request_type'],
    email: 'subject_email',
    successPath: 'privacy',
  },
  correction: {
    fields: ['target_url', 'submitter_email', 'correction_details'],
    required: ['target_url', 'submitter_email', 'correction_details'],
    email: 'submitter_email',
    successPath: 'corrections',
  },
  partner: {
    fields: ['email', 'name', 'company_name', 'message'],
    required: ['email', 'name', 'message'],
    email: 'email',
    successPath: 'for-businesses',
  },
  claim: {
    fields: ['business_slug', 'owner_name', 'owner_email', 'verification_notes', 'contact_consent'],
    required: ['business_slug', 'owner_name', 'owner_email', 'verification_notes', 'contact_consent'],
    email: 'owner_email',
    successPath: 'for-businesses',
  },
};

export async function submitPrivateIntake(request: Request, kind: Exclude<IntakeKind, 'rfq'>) {
  try {
    const unsafe = checkApiRequest(request);
    if (unsafe) return unsafe;
    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ error: 'Online submissions are temporarily unavailable.' }, { status: 503 });
    }
    const isJson = (request.headers.get('content-type') ?? '').includes('application/json');
    const source = isJson
      ? ((await readJsonBody(request)) as Record<string, unknown>)
      : Object.fromEntries((await readFormBody(request)).entries());
    if (!source || typeof source !== 'object' || Array.isArray(source))
      return NextResponse.json({ error: 'Invalid submission' }, { status: 400 });
    const config = schema[kind];
    const locale = source.locale === 'ar' ? 'ar' : 'en';
    const fields: Record<string, string> = {};
    for (const key of config.fields) {
      const raw = source[key];
      fields[key] = typeof raw === 'string' ? raw.trim() : '';
      if (fields[key].length > 5000)
        return NextResponse.json({ error: 'One or more fields are too long' }, { status: 400 });
    }
    if (config.required.some((key) => !fields[key])) {
      return NextResponse.json({ error: 'Please complete all required fields' }, { status: 400 });
    }
    if (!emailPattern.test(fields[config.email]) || fields[config.email].length > 254) {
      return NextResponse.json({ error: 'A valid email address is required' }, { status: 400 });
    }
    if (
      kind === 'community' &&
      (fields.consent !== 'true' ||
        !['review', 'question'].includes(fields.category) ||
        fields.text.length < 20 ||
        fields.text.length > 4000 ||
        fields.disclosure.length > 250)
    )
      return NextResponse.json(
        { error: 'Check contribution, disclosure and publication consent.' },
        { status: 400 },
      );
    if (
      kind === 'privacy' &&
      !['erasure', 'access', 'suppression', 'consent_revocation'].includes(fields.request_type)
    ) {
      return NextResponse.json({ error: 'Invalid privacy request type' }, { status: 400 });
    }
    if (kind === 'claim') {
      if (fields.contact_consent !== 'true' || fields.verification_notes.length < 15) {
        return NextResponse.json(
          { error: 'Consent and details supporting your ownership claim are required.' },
          { status: 400 },
        );
      }
      fields.business_slug = fields.business_slug
        .replace(/^https?:\/\/[^/]+\//i, '')
        .replace(/^.*?directory\//, '')
        .replace(/\/.*$/, '')
        .replace(/^\/+|\/+$/g, '')
        .toLowerCase();
      if (!/^[a-z0-9-]{3,100}$/.test(fields.business_slug)) {
        return NextResponse.json({ error: 'Enter a valid business profile slug.' }, { status: 400 });
      }
      const { businessSummaryBySlug } = await import('./data');
      if (!Object.prototype.hasOwnProperty.call(businessSummaryBySlug, fields.business_slug)) {
        return NextResponse.json(
          { error: 'Business profile not found. Please contact the operator about adding a new listing.' },
          { status: 404 },
        );
      }
    }
    if (kind === 'correction') {
      const u = fields.target_url;
      if (u.length > 1200 || (!u.startsWith('/') && !/^https?:\/\//i.test(u))) {
        return NextResponse.json({ error: 'A valid page URL is required' }, { status: 400 });
      }
    }
    const clientIp =
      request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
    const permitted = await Promise.all([
      allowSharedAttempt('intake:ip:' + clientIp),
      allowSharedAttempt('intake:' + kind + ':email:' + fields[config.email].toLowerCase()),
    ]);
    if (!permitted.every(Boolean))
      return NextResponse.json(
        { error: 'Too many submissions. Try again later.' },
        { status: 429, headers: { 'Retry-After': '900' } },
      );
    const id = await createIntakeRequest(kind, locale, fields);
    const wantsJson = isJson || request.headers.get('accept')?.includes('application/json');
    const response = wantsJson
      ? NextResponse.json({ success: true, request_id: id, state: 'received' }, { status: 201 })
      : NextResponse.redirect(
          new URL(
            '/' + locale + '/' + config.successPath + '?submitted=' + encodeURIComponent(id),
            request.url,
          ),
          303,
        );
    response.headers.append('Set-Cookie', await intakeReceiptCookie(kind, id));
    response.headers.set('Cache-Control', 'private, no-store');
    return response;
  } catch (error) {
    return apiErrorResponse(error);
  }
}
