import { readJsonBody } from '@/lib/request-body';
import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { domain } from '@/lib/data';
import { NextResponse } from 'next/server';
import { loadInquiry, toPersisted } from '@/lib/inquiry-session';
import { inquiryCookieHeader } from '@/lib/inquiry-store';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
  const unsafeRequest = checkApiRequest(request);
  if (unsafeRequest) return unsafeRequest;

  const { id } = await params;
  const inquiry = await loadInquiry(id);
  if (!inquiry) return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
  const body = await readJsonBody(request);
  if (typeof body.target_business_id !== 'string' || body.target_business_id.length > 128) return NextResponse.json({ error: 'A valid supplier is required' }, { status: 400 });
  const result = domain.approveRecipient(id, body.target_business_id);
  const response = NextResponse.json(result, { status: result.success ? 200 : 400, headers: { 'Cache-Control': 'private, no-store' } });
  if (result.success && result.grant_id) {
    if (!inquiry.grants.some(grant => grant.target_business_id === body.target_business_id)) {
      inquiry.grants.push({ target_business_id: body.target_business_id, grant_id: result.grant_id });
    }
    response.headers.append('Set-Cookie', inquiryCookieHeader(toPersisted(inquiry)));
  }
  return response;

  } catch (error) { return apiErrorResponse(error); }
}
