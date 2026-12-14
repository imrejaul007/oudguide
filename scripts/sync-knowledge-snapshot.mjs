import pg from 'pg';
const base = process.env.KNOWLEDGE_SITE_URL || 'https://www.oudguide.com';
const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL required');
const parsed = new URL(url);
const local = ['localhost','127.0.0.1','[::1]','::1'].includes(parsed.hostname);
if (!local) for (const key of ['ssl','sslmode','sslcert','sslkey','sslrootcert']) parsed.searchParams.delete(key);
const records = [];
for (const lang of ['en','ar']) {
  let offset = 0;
  const seen = new Set();
  while (offset !== null) {
    const endpoint = new URL('/api/knowledge/v1', base);
    endpoint.search = new URLSearchParams({lang,offset:String(offset),limit:'50'});
    const response = await fetch(endpoint, {signal:AbortSignal.timeout(30000),cache:'no-store'});
    if (!response.ok) throw new Error('Knowledge endpoint HTTP '+response.status);
    const page = await response.json();
    if (page.version !== 1 || page.locale !== lang || !Array.isArray(page.records)) throw new Error('Unexpected knowledge response');
    for (const record of page.records) {
      const canonical = new URL(record.url);
      if (canonical.origin !== new URL(base).origin || !canonical.pathname.startsWith('/'+lang+'/') || !record.id || !record.title || !record.answer || seen.has(record.id)) throw new Error('Invalid or duplicate knowledge record');
      seen.add(record.id);
      records.push({lang,record,path:canonical.pathname});
    }
    if (page.nextOffset !== null && (!Number.isSafeInteger(page.nextOffset) || page.nextOffset <= offset)) throw new Error('Invalid pagination');
    offset = page.nextOffset;
  }
}
if (!records.some(r=>r.lang==='en')) throw new Error('Empty English snapshot');
const client = new pg.Client({connectionString:parsed.toString(),ssl:local?undefined:{rejectUnauthorized:true,...(process.env.DATABASE_SSL_CA?{ca:process.env.DATABASE_SSL_CA}:{})}});
await client.connect();
try {
  await client.query('BEGIN');
  await client.query("SELECT pg_advisory_xact_lock(hashtext('oudguide-knowledge-sync'))");
  await client.query("CREATE TABLE IF NOT EXISTS og_private.knowledge_snapshot (locale text NOT NULL, slug text NOT NULL, canonical_path text NOT NULL, payload jsonb NOT NULL, synced_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(locale,slug), UNIQUE(canonical_path))");
  for (const {lang,record,path} of records) {
    await client.query("INSERT INTO og_private.knowledge_snapshot(locale,slug,canonical_path,payload) VALUES ($1,$2,$3,$4::jsonb) ON CONFLICT(locale,slug) DO UPDATE SET canonical_path=EXCLUDED.canonical_path,payload=EXCLUDED.payload,synced_at=now() WHERE knowledge_snapshot.payload IS DISTINCT FROM EXCLUDED.payload OR knowledge_snapshot.canonical_path IS DISTINCT FROM EXCLUDED.canonical_path",[lang,record.id,path,JSON.stringify(record)]);
  }
  await client.query('COMMIT');
  console.log('Synchronized '+records.length+' published knowledge records; no records deleted.');
} catch(e) { await client.query('ROLLBACK'); throw e; }
finally { await client.end(); }
