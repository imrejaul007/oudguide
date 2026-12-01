import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import { deflateRawSync, inflateRawSync } from 'node:zlib';

const developmentSecret = randomBytes(48).toString('base64url');
const PLACEHOLDER = 'dev-secret-at-least-32-characters-long';

export function getSessionSecret(): string {
  const configured = process.env.SESSION_SECRET;
  if (configured && configured !== PLACEHOLDER && Buffer.byteLength(configured) >= 32) return configured;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET must be a unique random value of at least 32 bytes');
  }
  return developmentSecret;
}

/** Confidential, authenticated browser state with separation between uses. */
export function sealSession(value: unknown, purpose: string): string {
  const key = createHash('sha256').update(getSessionSecret()).digest();
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from(purpose));
  const plaintext = Buffer.from(JSON.stringify(value));
  if (plaintext.byteLength > 64 * 1024) throw new Error('Session payload is too large');
  const ciphertext = Buffer.concat([cipher.update(deflateRawSync(plaintext)), cipher.final()]);
  const token = `v1.${Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString('base64url')}`;
  if (token.length > 3800) throw new Error('Session payload exceeds the browser cookie limit');
  return token;
}

export function openSession(value: string | null | undefined, purpose: string): unknown | null {
  if (!value || value.length > 3800 || !/^v1\.[A-Za-z0-9_-]+$/.test(value)) return null;
  try {
    const bytes = Buffer.from(value.slice(3), 'base64url');
    if (bytes.length <= 28 || bytes.toString('base64url') !== value.slice(3)) return null;
    const key = createHash('sha256').update(getSessionSecret()).digest();
    const decipher = createDecipheriv('aes-256-gcm', key, bytes.subarray(0, 12));
    decipher.setAAD(Buffer.from(purpose));
    decipher.setAuthTag(bytes.subarray(12, 28));
    const plaintext = Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]);
    return JSON.parse(inflateRawSync(plaintext, { maxOutputLength: 64 * 1024 }).toString('utf8'));
  } catch {
    return null;
  }
}

export function validExpiry(issuedAt: unknown, expiresAt: unknown, maximumAgeMs: number, now = Date.now()): boolean {
  return typeof issuedAt === 'number' && typeof expiresAt === 'number'
    && Number.isFinite(issuedAt) && Number.isFinite(expiresAt)
    && issuedAt <= now + 60_000 && expiresAt > now
    && expiresAt > issuedAt && expiresAt - issuedAt <= maximumAgeMs;
}
