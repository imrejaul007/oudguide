import { readFormBody } from '@/lib/request-body';
import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { NextResponse } from 'next/server';
import { domain } from '@/lib/data';
import { loadInquiry, toPersisted } from '@/lib/inquiry-session';
import { inquiryCookieHeader } from '@/lib/inquiry-store';
import { allowSharedAttempt } from '@/lib/shared-rate-limit';

/**
 * Buyer channel verification (form submission).
 *
 * This route previously redirected with `?verified=true` without ever
 * checking the OTP — so any six digits "verified" the inquiry in
 * production. It now calls the domain's `verifyInquiryChannel`, which
 * compares the submitted token against the one issued for that inquiry.
 *
 * A wrong code leaves the inquiry pending and reports the failure.
 */
export async function POST(request: Request) {
  try {
  const unsafeRequest = checkApiRequest(request);
  if (unsafeRequest) return unsafeRequest;

  const formData = await readFormBody(request);
  const locale = formData.get('locale') === 'ar' ? 'ar' : 'en';
  const inquiryId = formData.get('inquiry_id');
  if (typeof inquiryId !== 'string' || !inquiryId) {
    return NextResponse.json({ error: 'Inquiry ID is required' }, { status: 400 });
  }
  const token = (formData.get('token') || '').toString().trim();

  const loaded = await loadInquiry(inquiryId);
  if (!loaded) {
    return NextResponse.redirect(
      new URL(`/${locale}/inquiries/${encodeURIComponent(inquiryId)}?error=Inquiry+not+found`, request.url),
      303
    );
  }

  if (!(await allowSharedAttempt(`inquiry:${inquiryId}`))) return NextResponse.json({ error: 'Too many attempts. Please try again later.' }, { status: 429 });
  const result = domain.verifyInquiryChannel(inquiryId, token);

  if (!result.success) {
    return NextResponse.redirect(
      new URL(
        `/${locale}/inquiries/${encodeURIComponent(inquiryId)}?error=That+verification+code+was+not+recognised`,
        request.url
      ),
      303
    );
  }

  // Persist the advanced state so it survives the next serverless
  // invocation.
  const updated = await loadInquiry(inquiryId);
  const response = NextResponse.redirect(
    new URL(`/${locale}/inquiries/${encodeURIComponent(inquiryId)}?verified=true`, request.url),
    303
  );

  if (updated) {
    response.headers.append('Set-Cookie', inquiryCookieHeader(toPersisted(updated)));
  }

  return response;

  } catch (error) { return apiErrorResponse(error); }
}
