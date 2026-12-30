// Non-destructive deployment diagnostics. No credentials or customer data are printed.
import pg from 'pg';
if (process.env.VERCEL_ENV === 'production' && process.env.DATABASE_URL) {
  const url=new URL(process.env.DATABASE_URL);
  for(const key of ['ssl','sslmode','sslcert','sslkey','sslrootcert']) url.searchParams.delete(key);
  const db=new pg.Client({connectionString:url.href,ssl:{rejectUnauthorized:true,
    ...(process.env.DATABASE_SSL_CA?{ca:process.env.DATABASE_SSL_CA}:{})},
    connectionTimeoutMillis:8000,query_timeout:8000});
  try {
    await db.connect();
    await db.query('BEGIN READ ONLY');
    for(const name of ['intake_requests','request_throttle','b2b_leads']){
      const {rows}=await db.query("SELECT has_table_privilege(to_regclass($1),'INSERT') AS writable, has_table_privilege(to_regclass($1),'SELECT') AS readable",[ 'og_private.'+name ]);
      console.log('[intake]',name,rows[0]);
    }
    await db.query('ROLLBACK');
  } catch(error) {
    console.warn('[intake] database check failed',String(error.code || 'unavailable').replace(/[^A-Z0-9_]/gi,''));
  } finally {await db.end().catch(()=>{});}
}
