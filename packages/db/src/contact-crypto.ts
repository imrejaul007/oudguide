import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from 'node:crypto';
import { getSessionSecret } from '../../permissions/src/session-token.ts';
import type { LeadContact } from './lead-store.ts';

const SALT = Buffer.from('oudguide-private-storage-v1');
function privateDataSecret(): string {
  const secret = process.env.PRIVATE_DATA_KEY;
  if (secret && Buffer.byteLength(secret) >= 32) return secret;
  if (process.env.NODE_ENV === 'production') throw new Error('PRIVATE_DATA_KEY is required for encrypted production storage');
  return getSessionSecret();
}
function keyFor(purpose: string, version: string): Buffer {
  if (!/^[a-z0-9:-]{3,80}$/.test(purpose)) throw new Error('Invalid encryption purpose');
  const secret = version === 'v2' ? process.env.PRIVATE_DATA_KEY_V2 : privateDataSecret();
  if (!secret || Buffer.byteLength(secret) < 32) throw new Error('Private storage key unavailable');
  return Buffer.from(hkdfSync('sha256', Buffer.from(secret, 'utf8'), SALT, Buffer.from(version === 'v2' ? 'v2:'+purpose : purpose), 32));
}

/** AES-GCM with independent HKDF keys per private-record purpose. */
export function encryptPrivateJson(value: unknown, purpose: string): string {
  const data = Buffer.from(JSON.stringify(value), 'utf8');
  if (data.length > 64 * 1024) throw new Error('Private payload too large');
  const iv = randomBytes(12);
  const version = process.env.PRIVATE_DATA_KEY_V2 ? 'v2' : 'v1';
  const cipher = createCipheriv('aes-256-gcm', keyFor(purpose, version), iv);
  cipher.setAAD(Buffer.from(purpose));
  const encrypted = Buffer.concat([cipher.update(data), cipher.final()]);
  return [version, iv.toString('base64url'), cipher.getAuthTag().toString('base64url'), encrypted.toString('base64url')].join('.');
}

export function decryptPrivateJson(value: string, purpose: string): unknown {
  if (!/^v[12]\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(value) || value.length > 100000) {
    throw new Error('Invalid encrypted private payload');
  }
  const parts = value.split('.');
  const iv = Buffer.from(parts[1], 'base64url');
  const tag = Buffer.from(parts[2], 'base64url');
  if (iv.length !== 12 || tag.length !== 16) throw new Error('Invalid private payload integrity metadata');
  const decipher = createDecipheriv('aes-256-gcm', keyFor(purpose, parts[0]), iv);
  decipher.setAAD(Buffer.from(purpose));
  decipher.setAuthTag(tag);
  const raw = Buffer.concat([decipher.update(Buffer.from(parts[3], 'base64url')), decipher.final()]);
  if (raw.length > 64 * 1024) throw new Error('Decrypted payload too large');
  return JSON.parse(raw.toString('utf8'));
}

export function encryptLeadContact(contact: LeadContact): string {
  return encryptPrivateJson(contact, 'b2b-contact-v1');
}
export function decryptLeadContact(value: string): LeadContact {
  const contact = decryptPrivateJson(value, 'b2b-contact-v1') as Partial<LeadContact> | null;
  if (!contact || typeof contact.buyer_name !== 'string' || !contact.buyer_name ||
    !['email', 'phone', 'whatsapp'].includes(String(contact.preferred_channel))) {
    throw new Error('Invalid lead contact data');
  }
  return contact as LeadContact;
}
