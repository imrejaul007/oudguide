import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { NextResponse } from 'next/server';

/** No durable review queue is configured; never fabricate a submission receipt. */
export async function POST() {
  try {

  return NextResponse.json({ error: 'This submission service is temporarily unavailable. Please contact the operator directly.' }, { status: 503 });

  } catch (error) { return apiErrorResponse(error); }
}
