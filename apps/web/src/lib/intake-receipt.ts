import { cookies } from 'next/headers';
import type { IntakeKind } from './private-intake';
import { addReceipt, receipts } from './receipt-history';
function cookieName(kind: IntakeKind) {
  return 'og_intake_receipt_' + kind;
}
export async function intakeReceiptCookie(kind: IntakeKind, id: string) {
  const previous = (await cookies()).get(cookieName(kind))?.value;
  return (
    cookieName(kind) +
    '=' +
    addReceipt(previous, kind, id) +
    '; Path=/; Max-Age=7200; HttpOnly; SameSite=Lax' +
    (process.env.NODE_ENV === 'production' ? '; Secure' : '')
  );
}
export async function ownedReceipts(kind: IntakeKind) {
  return receipts((await cookies()).get(cookieName(kind))?.value, kind);
}
export async function hasIntakeReceipt(kind: IntakeKind, id: string | undefined) {
  return !!id && (await ownedReceipts(kind)).some((r) => r.id === id);
}
