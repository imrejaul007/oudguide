import { cookies } from 'next/headers';
import { sealSession, openSession, validExpiry } from '../../../../packages/permissions/src/session-token.ts';
import type { IntakeKind } from './private-intake';

function cookieName(kind: IntakeKind): string { return 'og_intake_receipt_' + kind; }
const lifetime = 2 * 60 * 60 * 1000;

export function intakeReceiptCookie(kind: IntakeKind, id: string): string {
  const now = Date.now();
  const token = sealSession({kind,id,issued_at:now,expires_at:now+lifetime}, 'oudguide-intake-receipt-v1');
  return cookieName(kind) + '=' + token + '; Path=/; Max-Age=7200; HttpOnly; SameSite=Lax' + (process.env.NODE_ENV === 'production' ? '; Secure' : '');
}

export async function hasIntakeReceipt(kind: IntakeKind, id: string | undefined): Promise<boolean> {
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return false;
  const value = (await cookies()).get(cookieName(kind))?.value;
  const record = openSession(value, 'oudguide-intake-receipt-v1') as {
    kind?: string; id?: string; issued_at?: number; expires_at?: number
  } | null;
  return record?.kind === kind && record.id === id
    && validExpiry(record.issued_at, record.expires_at, lifetime);
}
