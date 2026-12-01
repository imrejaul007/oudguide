/** Expiring operator tokens authenticated with a purpose-specific HMAC.
 * Both middleware and server handlers validate expiry, signature, and issuance.
 */

export function getOperatorKey(): string | undefined {
  return process.env.OUDGUIDE_ADMIN_KEY;
}
export const OPERATOR_COOKIE = 'og_admin_session';

export function hex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function digest(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  return hex(await crypto.subtle.digest('SHA-256', data));
}

/** Constant-time string comparison — avoids leaking the digest byte by byte. */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

const OPERATOR_TTL_MS = 8 * 60 * 60 * 1000;

async function signSession(body: string, key: string): Promise<string> {
  const signingKey = await crypto.subtle.importKey('raw', new TextEncoder().encode(key),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', signingKey, new TextEncoder().encode(`operator-session:${body}`)));
}

/** Browser Max-Age is not authorization: every request validates server-side expiry. */
export async function createOperatorSession(now = Date.now()): Promise<string> {
  const key = getOperatorKey();
  if (!key) throw new Error('Operator sign-in is not configured');
  const nonce = hex(crypto.getRandomValues(new Uint8Array(16)).buffer);
  const body = `${now}.${now + OPERATOR_TTL_MS}.${nonce}`;
  return `${body}.${await signSession(body, key)}`;
}

export async function hasOperatorSession(cookieValue: string | undefined | null, now = Date.now()): Promise<boolean> {
  const key = getOperatorKey();
  if (!cookieValue || !key || cookieValue.length > 256) return false;
  const parts = cookieValue.split('.');
  if (parts.length !== 4) return false;
  const [issued, expiry, nonce, signature] = parts;
  const issuedAt = Number(issued), expiresAt = Number(expiry);
  if (!Number.isSafeInteger(issuedAt) || !Number.isSafeInteger(expiresAt)
    || issuedAt > now + 60000 || expiresAt <= now || expiresAt <= issuedAt
    || expiresAt - issuedAt > OPERATOR_TTL_MS || !/^[a-f0-9]{32}$/.test(nonce)
    || !/^[a-f0-9]{64}$/.test(signature)) return false;
  return safeEqual(signature, await signSession(`${issued}.${expiry}.${nonce}`, key));
}
