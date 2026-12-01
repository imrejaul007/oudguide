/** Buyer-owned inquiry cookies, encrypted and authenticated with SESSION_SECRET.
 * This preserves a buyer's view across requests; it is not a shared operational
 * database or notification outbox. Production intake remains disabled until a
 * durable verification and dispatch workflow is implemented.
 */

import { cookies } from 'next/headers';
import {
  decodeInquiry,
  encodeInquiry,
  inquiryCookieName,
  type PersistedInquiry,
} from './inquiry-codec';

export type { PersistedInquiry } from './inquiry-codec';

const COOKIE_PREFIX = 'og_inq_';

/** Read every inquiry cookie the browser is carrying. */
export async function readPersistedInquiries(): Promise<PersistedInquiry[]> {
  let store: Awaited<ReturnType<typeof cookies>>;
  try {
    store = await cookies();
  } catch {
    // `cookies()` is unavailable outside a request scope — during static
    // prerendering, or in a module evaluated outside a request. That is not
    // an error: it simply means there is no buyer session to read.
    return [];
  }

  const out: PersistedInquiry[] = [];
  try {
    for (const { name, value } of store.getAll()) {
      if (!name.startsWith(COOKIE_PREFIX)) continue;
      const decoded = decodeInquiry(value);
      if (decoded && name === inquiryCookieName(decoded.id)) out.push(decoded);
    }
  } catch {
    return out;
  }
  return out;
}

/** Read one inquiry by id, from the buyer's own cookie jar. */
export async function readPersistedInquiry(id: string): Promise<PersistedInquiry | null> {
  const all = await readPersistedInquiries();
  return all.find((i) => i.id === id) ?? null;
}

/** Build the Set-Cookie header for a persisted inquiry. */
export function inquiryCookieHeader(inquiry: PersistedInquiry): string {
  const value = encodeInquiry(inquiry);
  const maxAge = 60 * 60 * 24 * 14; // 14 days, matching the inquiry expiry
  return `${inquiryCookieName(inquiry.id)}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; SameSite=Lax${
    process.env.NODE_ENV === 'production' ? '; Secure' : ''
  }`;
}

/** Build the Set-Cookie header that clears a persisted inquiry. */
export function clearInquiryCookieHeader(id: string): string {
  return `${inquiryCookieName(id)}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`;
}
