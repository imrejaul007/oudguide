import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import pg from 'pg';
import { enqueue, runOne, cancel } from '../apps/worker/src/durable.mjs';
import { decryptPrivateJson } from '../packages/db/src/contact-crypto.ts';
if (
  !['localhost', '127.0.0.1', '[::1]'].includes(
    new URL(process.env.DATABASE_URL).hostname,
  ) ||
  process.env.OUDGUIDE_DISPOSABLE_DB !== 'yes'
)
  throw Error('Disposable loopback database only');
const db = new pg.Client({ connectionString: process.env.DATABASE_URL });
await db.connect();
const type = 'LOCAL_TEST_' + randomUUID().replaceAll('-', '').toUpperCase(),
  a = randomUUID(),
  r = randomUUID();
try {
  await db.query('BEGIN');
  await enqueue(db, type, a, r);
  await db.query('ROLLBACK');
  const id = await enqueue(db, type, a, r);
  assert.ok(id);
  assert.equal(await enqueue(db, type, a, r), null);
  const get = async (id) =>
    (await db.query('SELECT * FROM og_private.outbox WHERE id=$1', [id]))
      .rows[0];
  let key;
  assert.equal(
    await runOne(db, type, async (job) => {
      key = job.idempotencyKey;
      assert.equal(await runOne(db, type, () => assert.fail()), 'idle');
      throw Error('private detail');
    }),
    'retry',
  );
  assert.equal((await get(id)).last_error_code, 'delivery_unconfirmed');
  assert.equal(await runOne(db, type, () => assert.fail()), 'idle');
  await db.query(
    "UPDATE og_private.outbox SET available_at=now(),lease_until=now()-interval '1 minute' WHERE id=$1",
    [id],
  );
  assert.equal(
    await runOne(db, type, async (job) => {
      assert.equal(job.idempotencyKey, key);
      return 'test-receipt';
    }),
    'completed',
  );
  const row = await get(id);
  assert.equal(row.attempts, 2);
  assert.equal(
    decryptPrivateJson(row.receipt_ciphertext, 'outbox-receipt:' + id).id,
    'test-receipt',
  );
  const second = await enqueue(db, type, a, randomUUID());
  assert.equal(
    await runOne(db, type, async () => {
      assert.ok(await cancel(db, second));
      return 'late';
    }),
    'lost',
  );
  const third = await enqueue(db, type, a, randomUUID());
  await db.query('UPDATE og_private.outbox SET attempts=4 WHERE id=$1', [
    third,
  ]);
  assert.equal(await runOne(db, type, () => null), 'failed');
  assert.equal(await runOne(db, type, () => assert.fail()), 'idle');
  console.log(
    'Rollback, deduplication, lease recovery, backoff, encrypted receipts, cancellation and retry limits passed.',
  );
} finally {
  await db.query('ROLLBACK');
  await db.query('DELETE FROM og_private.outbox WHERE event_type=$1', [type]);
  await db.end();
}
