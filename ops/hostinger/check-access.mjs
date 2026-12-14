import pg from 'pg';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 10000,
  statement_timeout: 10000,
  ssl: { rejectUnauthorized: true, ca: process.env.DATABASE_SSL_CA }
});
try {
  await client.connect();
  const {rows:[db]} = await client.query("SELECT current_user, current_database(), ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid()");
  assert.equal(db.current_database, 'oudguide');
  assert.equal(db.current_user, 'oudguide_app');
  assert.equal(db.ssl, true);
  const {rows} = await client.query('SELECT locale, count(*) FROM og_private.knowledge_snapshot WHERE active GROUP BY locale ORDER BY locale');
  assert.deepEqual(rows.map(r => r.locale), ['ar','en']);
  const key = randomBytes(32).toString('hex');
  await client.query('BEGIN');
  try {
    const stmt = "INSERT INTO og_private.request_throttle AS t(key_hash,attempts,reset_at) VALUES ($1,1,now()+interval '15 minutes') ON CONFLICT (key_hash) DO UPDATE SET attempts=t.attempts+1 RETURNING attempts";
    for (const i of [1,2]) assert.equal((await client.query(stmt, [key])).rows[0].attempts, i);
    const {rows:[rights]} = await client.query("SELECT has_table_privilege('og_private.knowledge_snapshot','UPDATE') AS can_edit_snapshot, has_table_privilege('og_private.schema_migrations','INSERT') AS can_migrate");
    assert.deepEqual(rights, {can_edit_snapshot:false,can_migrate:false});
  } finally {
    await client.query('ROLLBACK');
  }
  assert.equal((await client.query('SELECT 1 FROM og_private.request_throttle WHERE key_hash=$1',[key])).rowCount,0);
  console.log({tls:true, active:rows, rollbackVerified:true, snapshotReadOnly:true});
} catch (error) {
  console.error('Oud Guide app access check failed:', error.code || error.name);
  process.exitCode=1;
} finally {
  await client.end().catch(()=>{});
}
