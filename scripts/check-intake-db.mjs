// Transaction-scoped deployment diagnostics. No credentials or customer data are printed.
import {encryptPrivateJson, decryptPrivateJson} from '../packages/db/src/contact-crypto.ts';
import pg from 'pg';
if (process.env.VERCEL_ENV === 'production' && process.env.DATABASE_URL) {
  const url=new URL(process.env.DATABASE_URL);
  for(const key of ['ssl','sslmode','sslcert','sslkey','sslrootcert']) url.searchParams.delete(key);
  const db=new pg.Client({connectionString:url.href,ssl:{rejectUnauthorized:true,
    ...(process.env.DATABASE_SSL_CA?{ca:process.env.DATABASE_SSL_CA}:{})},
    connectionTimeoutMillis:8000,query_timeout:8000});
  try {
    await db.connect();
    await db.query('BEGIN');
    for(const name of ['intake_requests','request_throttle','b2b_leads']){
      const {rows}=await db.query("SELECT has_table_privilege(to_regclass($1),'INSERT') AS writable, has_table_privilege(to_regclass($1),'SELECT') AS readable",[ 'og_private.'+name ]);
      console.log('[intake]',name,rows[0]);
    }
    if (process.env.INTAKE_ROLLBACK_TEST === '1' && process.env.PRIVATE_DATA_KEY_V2) {
      const token=encryptPrivateJson({test:'rollback'},'review-rfq-v1');
      const insert=await db.query("INSERT INTO og_private.intake_requests(kind,locale,payload_ciphertext) VALUES ('rfq','ar',$1) RETURNING payload_ciphertext",[token]);
      if(decryptPrivateJson(insert.rows[0].payload_ciphertext,'review-rfq-v1').test!=='rollback') throw Error('round trip');
      console.log('[intake] encrypted insert verified');
    }
    await db.query('ROLLBACK');
    console.log('[intake] rolled back');
  } catch(error) {
    console.warn('[intake] database check failed',String(error.code || 'unavailable').replace(/[^A-Z0-9_]/gi,''));
  } finally {await db.end().catch(()=>{});}
}
