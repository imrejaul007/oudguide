/**
 * Authenticated encryption for buyer-owned inquiry state.
 *
 * Kept free of any Next.js import so it can be unit-tested directly under
 * the Node test runner. The cookie access lives in `inquiry-store.ts`.
 */

import { openSession, sealSession, validExpiry } from '../../../../packages/permissions/src/session-token.ts';

/** The subset of inquiry state the buyer needs to carry between requests. */
export interface PersistedInquiry {
  id: string;
  created_at: string;
  expires_at: string;
  state: string;
  verification_token: string;
  channel_verified: boolean;
  preferred_channel: string;
  buyer_name: string;
  buyer_email?: string;
  buyer_phone?: string;
  buyer_whatsapp?: string;
  company_name?: string;
  destination_country: string;
  product_family: string;
  quantity?: string | number;
  quantity_unit?: string;
  target_price_per_unit?: string | number;
  origin_preference?: string;
  samples_requested: boolean;
  required_date?: string;
  form_values: Record<string, any>;
  /** Approved recipients: target_business_id -> grant id. */
  grants: { target_business_id: string; grant_id: string }[];
  /** Releases already dispatched, so the cap survives a page reload. */
  releases: { release_id: string; target_business_id: string }[];
}

/** Encrypt buyer contact and verification state, rather than exposing base64 JSON. */
export function encodeInquiry(inquiry: PersistedInquiry): string {
  return sealSession(inquiry, 'buyer-inquiry');
}

/** Decode and verify a token. Returns null for anything invalid. */
export function decodeInquiry(value: string | undefined | null): PersistedInquiry | null {
  const parsed = openSession(value, 'buyer-inquiry') as PersistedInquiry | null;
  if (!parsed || typeof parsed.id !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(parsed.id)
    || typeof parsed.verification_token !== 'string' || typeof parsed.channel_verified !== 'boolean'
    || typeof parsed.buyer_name !== 'string' || typeof parsed.product_family !== 'string'
    || !Array.isArray(parsed.grants) || !Array.isArray(parsed.releases)
    || !parsed.form_values || typeof parsed.form_values !== 'object' || Array.isArray(parsed.form_values)
    || !validExpiry(Date.parse(parsed.created_at), Date.parse(parsed.expires_at), 14 * 86400000)) return null;
  return parsed;
}

/** The cookie name a given inquiry is stored under. */
export function inquiryCookieName(id: string): string {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new Error('Invalid inquiry ID');
  return `og_inq_${id}`;
}
