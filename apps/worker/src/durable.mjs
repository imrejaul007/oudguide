// Supply the same pg transaction client as the originating write.
// Only opaque UUID references belong here. Resolve authorization at delivery time.
import { createHash } from 'node:crypto';
import { encryptPrivateJson } from '../../../packages/db/src/contact-crypto.ts';
const typePattern = /^[A-Z][A-Z0-9_]{1,63}$/;
const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
export async function enqueue(db, type, aggregate, reference) {
  if (!typePattern.test(type) || !uuid.test(aggregate) || !uuid.test(reference))
    throw Error('Use an event type and opaque IDs');
  const key = createHash('sha256')
    .update([type, aggregate.toLowerCase(), reference.toLowerCase()].join('/'))
    .digest('hex');
  const { rows } = await db.query(
    `INSERT INTO og_private.outbox(event_key,event_type,aggregate_id,payload_reference,managed)
 VALUES($1,$2,$3,$4,true) ON CONFLICT(event_key) DO NOTHING RETURNING id`,
    [key, type, aggregate, reference],
  );
  return rows[0]?.id ?? null;
}
export async function cancel(db, id) {
  return (
    (
      await db.query(
        `UPDATE og_private.outbox SET cancelled_at=now(),lease_token=NULL,lease_until=NULL,locked_at=NULL
 WHERE id=$1 AND managed AND completed_at IS NULL AND cancelled_at IS NULL AND failed_at IS NULL`,
        [id],
      )
    ).rowCount === 1
  );
}
export async function runOne(db, type, deliver) {
  if (!typePattern.test(type) || typeof deliver !== 'function')
    throw Error('An explicit delivery adapter is required');
  await db.query(
    `UPDATE og_private.outbox SET failed_at=now(),last_error_code='lease_exhausted',lease_token=NULL,lease_until=NULL,locked_at=NULL
 WHERE managed AND event_type=$1 AND attempts>=5 AND lease_until<=now() AND completed_at IS NULL AND cancelled_at IS NULL AND failed_at IS NULL`,
    [type],
  );
  const { rows } = await db.query(
    `WITH candidate AS (SELECT id FROM og_private.outbox
 WHERE managed AND event_type=$1 AND attempts<5 AND available_at<=now() AND (lease_until IS NULL OR lease_until<=now())
 AND completed_at IS NULL AND cancelled_at IS NULL AND failed_at IS NULL
 ORDER BY available_at,id FOR UPDATE SKIP LOCKED LIMIT 1)
 UPDATE og_private.outbox o SET attempts=attempts+1,locked_at=now(),lease_until=now()+interval '2 minutes',lease_token=gen_random_uuid()
 FROM candidate c WHERE o.id=c.id RETURNING o.*`,
    [type],
  );
  const job = rows[0];
  if (!job) return 'idle';
  const guard =
    ' WHERE id=$1 AND lease_token=$2 AND lease_until>now() AND cancelled_at IS NULL AND completed_at IS NULL AND failed_at IS NULL';
  const params = [job.id, job.lease_token];
  let receipt;
  try {
    // Adapters must recheck consent, use this stable provider key and respect the deadline.
    const id = await deliver({
      aggregate: job.aggregate_id,
      reference: job.payload_reference,
      idempotencyKey: job.event_key,
      signal: AbortSignal.timeout(90000),
    });
    if (typeof id !== 'string' || !id.trim() || id.length > 500)
      throw Error('Missing receipt');
    receipt = encryptPrivateJson({ id }, 'outbox-receipt:' + job.id);
  } catch {
    const result = await db.query(
      `UPDATE og_private.outbox SET locked_at=NULL,lease_token=NULL,lease_until=NULL,last_error_code='delivery_unconfirmed',
  failed_at=CASE WHEN attempts>=5 THEN now() END,available_at=now()+interval '1 minute'*power(2,attempts-1)` +
        guard,
      params,
    );
    return !result.rowCount ? 'lost' : job.attempts >= 5 ? 'failed' : 'retry';
  }
  const result = await db.query(
    'UPDATE og_private.outbox SET completed_at=now(),receipt_ciphertext=$3,locked_at=NULL,lease_token=NULL,lease_until=NULL,last_error_code=NULL' +
      guard,
    [...params, receipt],
  );
  return result.rowCount ? 'completed' : 'lost';
}
