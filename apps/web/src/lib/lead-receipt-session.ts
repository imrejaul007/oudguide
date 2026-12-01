import { cookies } from 'next/headers';
import { openSession, sealSession, validExpiry } from '../../../../packages/permissions/src/session-token.ts';

const TTL = 14 * 86400000;
export function leadReceiptCookie(id: string): string {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new Error('Invalid lead ID');
  const now = Date.now();
  const value = sealSession({ id, issued_at: now, expires_at: now + TTL }, 'lead-receipt');
  return `og_lead_${id}=${value}; Path=/; Max-Age=${TTL / 1000}; HttpOnly; SameSite=Lax${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
}
export async function ownsLeadReceipt(id: string): Promise<boolean> {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(id)) return false;
  const raw = (await cookies()).get(`og_lead_${id}`)?.value;
  const value = openSession(raw, 'lead-receipt') as { id?: string; issued_at?: number; expires_at?: number } | null;
  return !!value && value.id === id && validExpiry(value.issued_at, value.expires_at, TTL);
}

export async function listOwnedLeadReceipts(): Promise<string[]> {
  const all = (await cookies()).getAll();
  const owned: string[] = [];
  for (const { name, value: raw } of all) {
    if (!name.startsWith('og_lead_')) continue;
    const id = name.slice('og_lead_'.length);
    const value = openSession(raw, 'lead-receipt') as { id?: string; issued_at?: number; expires_at?: number } | null;
    if (value?.id === id && /^[A-Za-z0-9_-]{1,128}$/.test(id) && validExpiry(value.issued_at, value.expires_at, TTL)) owned.push(id);
  }
  return owned;
}
