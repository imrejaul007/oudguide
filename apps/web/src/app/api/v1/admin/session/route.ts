import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

import {
  digest,
  getOperatorKey,
  hasOperatorSession,
  OPERATOR_COOKIE,
  safeEqual,
} from '../../../../../../../../packages/permissions/src/operator-session.ts';

/**
 * Operator session endpoint.
 *
 * POST /api/v1/admin/session   { "key": "..." }   -> sets the session cookie
 * DELETE /api/v1/admin/session                    -> clears it
 * GET  /api/v1/admin/session                      -> reports whether a session is live
 */
export async function POST(request: Request) {
  const key = getOperatorKey();
  if (!key) {
    return NextResponse.json({ error: 'Operator sign-in is not configured' }, { status: 503 });
  }

  let body: { key?: string } | null;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const supplied = body?.key;
  if (typeof supplied !== 'string' || !supplied) {
    return NextResponse.json({ error: 'An operator key is required' }, { status: 400 });
  }

  const expected = await digest(key);
  const actual = await digest(supplied);

  if (!safeEqual(expected, actual)) {
    return NextResponse.json(
      { error: 'That operator key was not recognised' },
      { status: 401 }
    );
  }

  const cookieStore = await cookies();
  cookieStore.set(OPERATOR_COOKIE, expected, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 8, // 8-hour operator session
  });

  return NextResponse.json({ success: true, authenticated: true });
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(OPERATOR_COOKIE);
  return NextResponse.json({ success: true, authenticated: false });
}

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get(OPERATOR_COOKIE)?.value;
  return NextResponse.json({ authenticated: await hasOperatorSession(session) });
}
