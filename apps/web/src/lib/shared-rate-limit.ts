import { createHmac } from 'node:crypto';
import { getSessionSecret } from '../../../../packages/permissions/src/session-token.ts';
import { allowAuthAttempt } from './auth-rate-limit';
import { privatePool } from './private-db';

/** Consistent across serverless instances; only keyed hashes are stored. */
export async function allowSharedAttempt(subject: string): Promise<boolean> {
  if (!process.env.DATABASE_URL) return allowAuthAttempt(subject);
  const fingerprint = createHmac('sha256', getSessionSecret()).update(subject).digest('hex');
  const result = await privatePool().query<{attempts: number}>(
    `INSERT INTO og_private.request_throttle AS limits(key_hash,attempts,reset_at)
     VALUES ($1,1,now() + interval '15 minutes')
     ON CONFLICT (key_hash) DO UPDATE
       SET attempts=CASE WHEN limits.reset_at <= now() THEN 1 ELSE limits.attempts + 1 END,
           reset_at=CASE WHEN limits.reset_at <= now() THEN EXCLUDED.reset_at ELSE limits.reset_at END
     RETURNING attempts`,
    [fingerprint],
  );
  return (result.rows[0]?.attempts ?? 999) <= 10;
}
