import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { redirect } from 'next/navigation';
import { hasOperatorSession, OPERATOR_COOKIE } from '../../../../packages/permissions/src/operator-session.ts';

/** Defense in depth: sensitive handlers must not depend on middleware alone. */
export async function requireOperator(): Promise<NextResponse | null> {
  const session = (await cookies()).get(OPERATOR_COOKIE)?.value;
  if (await hasOperatorSession(session)) return null;
  return NextResponse.json({ error: 'Operator authentication required' }, {
    status: 401,
    headers: { 'Cache-Control': 'private, no-store' },
  });
}

export async function requireOperatorPage(locale: string): Promise<void> {
  const session = (await cookies()).get(OPERATOR_COOKIE)?.value;
  if (!(await hasOperatorSession(session))) redirect(`/${locale === 'ar' ? 'ar' : 'en'}/admin/login`);
}
