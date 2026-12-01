import { cookies } from 'next/headers';
import { openSession, sealSession, validExpiry } from '../../../../packages/permissions/src/session-token.ts';

const COOKIE_NAME = 'og_supplier_session';
const SESSION_TTL_SECONDS = 60 * 60 * 12;

export interface SupplierSession {
  business_id: string;
  email: string;
  credential_version: string;
  issued_at: number;
  expires_at: number;
}

export async function readSupplierSession(): Promise<SupplierSession | null> {
  const raw = (await cookies()).get(COOKIE_NAME)?.value;
  const session = openSession(raw, 'supplier-session') as SupplierSession | null;
  if (!session || typeof session.business_id !== 'string' || typeof session.email !== 'string'
    || typeof session.credential_version !== 'string'
    || !validExpiry(session.issued_at, session.expires_at, SESSION_TTL_SECONDS * 1000)) return null;
  return session;
}

export function setSupplierSession(session: SupplierSession): string {
  if (!validExpiry(session.issued_at, session.expires_at, SESSION_TTL_SECONDS * 1000)) {
    throw new Error('Invalid supplier session lifetime');
  }
  return `${COOKIE_NAME}=${sealSession(session, 'supplier-session')}; Path=/; Max-Age=${SESSION_TTL_SECONDS}; HttpOnly; SameSite=Lax${
    process.env.NODE_ENV === 'production' ? '; Secure' : ''
  }`;
}

export function clearSupplierSession(): string {
  return `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
}

export const SUPPLIER_SESSION_COOKIE = COOKIE_NAME;
