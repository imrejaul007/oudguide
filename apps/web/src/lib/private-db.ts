import pg from 'pg';

let pool: pg.Pool | undefined;

/** Shared, certificate-verifying server-only connection for private workflows. */
export function privatePool(): pg.Pool {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('Durable private storage is not configured');
  if (pool) return pool;
  const parsed = new URL(url);
  const local = ['localhost', '127.0.0.1', '[::1]', '::1'].includes(parsed.hostname);
  if (!local) for (const name of ['ssl','sslmode','sslcert','sslkey','sslrootcert']) parsed.searchParams.delete(name);
  pool = new pg.Pool({
    connectionString: parsed.toString(),
    max: 3,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000,
    ssl: local ? undefined : {
      rejectUnauthorized: true,
      ...(process.env.DATABASE_SSL_CA ? { ca: process.env.DATABASE_SSL_CA } : {}),
    },
  });
  // pg evicts broken idle clients itself. Handle the event without logging
  // connection details or turning a transient disconnect into a process crash.
  pool.on('error', () => console.error('[private-db] Idle connection lost'));
  return pool;
}
