import { NextResponse } from 'next/server';
import { RequestBodyError } from './request-body';
import { checkRequestSafety } from './request-security';

export function checkApiRequest(request: Request): NextResponse | null {
  const failure = checkRequestSafety(request);
  return failure ? NextResponse.json({ error: failure.error }, { status: failure.status }) : null;
}

export function apiErrorResponse(error: unknown): NextResponse {
  if (error instanceof RequestBodyError) return NextResponse.json({ error: error.message }, { status: error.status });
  // Do not put database credentials, submitted PII, or tokens into logs/responses.
  console.error('[API] Request failed', error instanceof Error ? error.name : 'UnknownError');
  return NextResponse.json({ error: 'The request could not be completed. Please try again later.' }, { status: 503 });
}
