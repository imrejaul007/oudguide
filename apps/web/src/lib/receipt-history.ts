import { openSession, sealSession, validExpiry } from '../../../../packages/permissions/src/session-token.ts';
const purpose = 'oudguide-intake-receipt-v1';
const lifetime = 7200000;
export const reference = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
type Entry = { id: string; issued_at: number; expires_at: number };
export function receipts(value: string | undefined, kind: string, now = Date.now()): Entry[] {
  if (!value) return [];
  const data = openSession(value, purpose) as (Entry & { kind: string; entries?: Entry[] }) | null;
  if (data?.kind !== kind) return [];
  const rows = Array.isArray(data.entries) ? data.entries : [data];
  return rows
    .filter((r) => r && reference.test(r.id) && validExpiry(r.issued_at, r.expires_at, lifetime, now))
    .slice(0, 10);
}
export function addReceipt(value: string | undefined, kind: string, id: string, now = Date.now()) {
  if (!reference.test(id)) throw Error('Invalid receipt reference');
  const previous = kind === 'rfq' ? receipts(value, kind, now).filter((r) => r.id !== id) : [];
  const entries = [{ id, issued_at: now, expires_at: now + lifetime }, ...previous].slice(0, 10);
  return sealSession({ kind, entries }, purpose);
}
