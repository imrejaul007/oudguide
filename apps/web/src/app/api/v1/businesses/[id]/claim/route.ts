import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { NextResponse } from 'next/server';

/** Profile ownership needs operator verification; public requests cannot claim a business. */
export async function POST() {
  try {

  return NextResponse.json({ error: 'Profile claims require operator verification. Please contact the operator.' }, { status: 503 });

  } catch (error) { return apiErrorResponse(error); }
}
