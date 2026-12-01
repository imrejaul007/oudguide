import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { NextResponse } from 'next/server';

/** No trusted payment webhook/provider exists yet. Browser fields are not proof of payment. */
export async function POST() {
  try {

  return NextResponse.json({
    error: 'checkout_not_configured',
    message: 'Membership payment processing is not available. Contact the operator to arrange membership.'
  }, { status: 503 });

  } catch (error) { return apiErrorResponse(error); }
}
