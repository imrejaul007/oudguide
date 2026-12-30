import { getSessionSecret } from '../../../../packages/permissions/src/session-token.ts';

/** Check the configuration needed to encrypt a request and sign its receipt. */
export function isRfqIntakeConfigured(): boolean {
  if (process.env.NODE_ENV === 'production' &&
      (!process.env.DATABASE_URL || Buffer.byteLength(process.env.PRIVATE_DATA_KEY_V2 || process.env.PRIVATE_DATA_KEY || '') < 32)) {
    return false;
  }

  try {
    getSessionSecret();
    return true;
  } catch {
    return false;
  }
}
