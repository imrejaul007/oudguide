import { readJsonBody } from '@/lib/request-body';
import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { requireOperator } from '@/lib/operator-auth';
import { seed, domain } from '@/lib/data';
import { NextResponse } from 'next/server';





export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
  const unsafeRequest = checkApiRequest(request);
  if (unsafeRequest) return unsafeRequest;
  const denied = await requireOperator();
  if (denied) return denied;
  if (process.env.NODE_ENV === 'production') return NextResponse.json({ error: 'Durable introduction dispatch is not configured.' }, { status: 503 });

  const { id } = await params;
  const body = await readJsonBody(request);
  if (typeof body.target_business_id !== 'string' || body.target_business_id.length > 128) return NextResponse.json({ error: 'A valid supplier is required' }, { status: 400 });
  const result = domain.executeRelease(id, body.target_business_id);
  return NextResponse.json(result, { status: result.success ? 200 : 400 });

  } catch (error) { return apiErrorResponse(error); }
}
