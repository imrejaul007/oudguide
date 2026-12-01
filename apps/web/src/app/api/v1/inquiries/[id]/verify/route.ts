import { readJsonBody } from '@/lib/request-body';
import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { domain } from '@/lib/data';
import { NextResponse } from 'next/server';
import { loadInquiry, toPersisted } from '@/lib/inquiry-session';
import { inquiryCookieHeader } from '@/lib/inquiry-store';
import { allowAuthAttempt } from '@/lib/auth-rate-limit';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
  const unsafeRequest = checkApiRequest(request);
  if (unsafeRequest) return unsafeRequest;

  const { id } = await params;
  const inquiry = await loadInquiry(id);
  if (!inquiry) return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
  if (!allowAuthAttempt(`inquiry:${id}`)) return NextResponse.json({ error: 'Too many attempts. Please try again later.' }, { status: 429 });
  const body = await readJsonBody(request);
  if (typeof body.token !== 'string' || !/^\d{6}$/.test(body.token)) return NextResponse.json({ error: 'A six-digit verification code is required' }, { status: 400 });
  const result = domain.verifyInquiryChannel(id, body.token);
  const response = NextResponse.json(result, { status: result.success ? 200 : 400, headers: { 'Cache-Control': 'private, no-store' } });
  const updated = await loadInquiry(id);
  if (result.success && updated) response.headers.append('Set-Cookie', inquiryCookieHeader(toPersisted(updated)));
  return response;

  } catch (error) { return apiErrorResponse(error); }
}
