import { readJsonBody } from '@/lib/request-body';
import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { NextResponse } from 'next/server';
import { POST as submitForm } from './form/route';

/** JSON clients use the same validated intake and owner cookie as the browser. */
export async function POST(request: Request) {
  try {
  const unsafeRequest = checkApiRequest(request);
  if (unsafeRequest) return unsafeRequest;

  const body = await readJsonBody(request);
  if (!body || typeof body !== 'object' || Array.isArray(body)) return NextResponse.json({ error: 'A JSON object is required' }, { status: 400 });
  const values = new URLSearchParams();
  for (const [key, value] of Object.entries(body)) {
    if (['string', 'number', 'boolean'].includes(typeof value)) values.set(key, String(value));
  }
  const headers = new Headers(request.headers);
  headers.set('content-type', 'application/x-www-form-urlencoded');
  headers.set('accept', 'application/json');
  headers.delete('content-length');
  return submitForm(new Request(request.url, { method: 'POST', headers, body: values }));

  } catch (error) { return apiErrorResponse(error); }
}
