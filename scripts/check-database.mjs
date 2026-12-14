import pg from 'pg';
const raw = process.env.DATABASE_URL;
if (!raw) { console.error('DATABASE_URL is required'); process.exit(1); }
let client;
try {
  const url = new URL(raw);
  const local = ['localhost','127.0.0.1','[::1]','::1'].includes(url.hostname);
  if (!['postgres:', 'postgresql:'].includes(url.protocol)) throw new Error('Expected PostgreSQL URL');
  if (!local) for (const key of ['ssl','sslmode','sslcert','sslkey','sslrootcert']) url.searchParams.delete(key);
  client = new pg.Client({connectionString:url.toString(),connectionTimeoutMillis:10000,statement_timeout:10000,ssl:local?undefined:{rejectUnauthorized:true,...(process.env.DATABASE_SSL_CA?{ca:process.env.DATABASE_SSL_CA}:{})}});
  await client.connect();
  const {rows:[r]} = await client.query("SELECT current_database() AS database, current_setting('server_version_num') AS version, to_regclass('og_private.schema_migrations') IS NOT NULL AS migrated, COALESCE((SELECT ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid()),false) AS tls");
  if (!local && !r.tls) throw new Error('Remote connection is not encrypted');
  console.log(JSON.stringify({connected:true,version:r.version,migrated:r.migrated,tls:r.tls}));
  if (!r.migrated) process.exitCode=1;
} catch (error) {
  console.error('Database readiness failed:', error.code ?? error.name);
  process.exitCode=1;
} finally { if(client) await client.end().catch(()=>{}); }
