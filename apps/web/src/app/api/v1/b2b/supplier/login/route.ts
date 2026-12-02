import { readJsonBody } from '@/lib/request-body';
import { apiErrorResponse, checkApiRequest } from '@/lib/api-errors';
import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { getSessionSecret } from '../../../../../../../../../packages/permissions/src/session-token.ts';
import { allowSharedAttempt } from '@/lib/shared-rate-limit';
import { domain } from '@/lib/data';
import {
  clearSupplierSession,
  setSupplierSession,
} from '@/lib/supplier-session';

/**
 * /api/v1/b2b/supplier/login
 *
 * POST   { email, password }  -> verifies the scrypt hash, sets the
 *        signed session cookie, returns the business profile.
 * DELETE                        -> clears the session.
 */
export async function POST(request: Request) {
  try {
  const unsafeRequest = checkApiRequest(request);
  if (unsafeRequest) return unsafeRequest;

  let body: { email?: string; password?: string };
  try {
    body = await readJsonBody(request);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  if (!body || typeof body.email !== 'string' || typeof body.password !== 'string' || body.email.length > 254 || body.password.length > 256) {
    return NextResponse.json({ error: 'A valid email and password are required' }, { status: 400 });
  }
  const email = body.email.trim().toLowerCase();
  const password = body.password;
  getSessionSecret();
  if (!(await allowSharedAttempt(`supplier:${email}`))) return NextResponse.json({ error: 'Too many sign-in attempts. Please try again later.' }, { status: 429, headers: { 'Retry-After': '900' } });
  if (!email || !password) {
    return NextResponse.json(
      { error: 'Email and password are required' },
      { status: 400 }
    );
  }

  const result = await domain.authenticateSupplier(email, password);
  if (!result.success || !result.account) {
    return NextResponse.json({ error: 'Email or password was not recognised' }, { status: 401 });
  }

  const now = Date.now();
  const cookieHeader = setSupplierSession({
    business_id: result.account.business_id,
    email: result.account.email,
    credential_version: createHash('sha256').update(`${result.account.password_salt}:${result.account.password_hash}`).digest('hex'),
    issued_at: now,
    expires_at: now + 60 * 60 * 12 * 1000,
  });

  const response = NextResponse.json({
    success: true,
    business_id: result.account.business_id,
    must_change_password: result.account.must_change_password,
  });
  response.headers.set('Set-Cookie', cookieHeader);
  return response;

  } catch (error) { return apiErrorResponse(error); }
}

export async function DELETE(request: Request) {
  try {
  const unsafeRequest = checkApiRequest(request);
  if (unsafeRequest) return unsafeRequest;

  const response = NextResponse.json({ success: true });
  response.headers.set('Set-Cookie', clearSupplierSession());
  return response;

  } catch (error) { return apiErrorResponse(error); }
}
