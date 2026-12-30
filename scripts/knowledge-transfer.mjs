import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export async function readKnowledge(base, request = fetch) {
  const records = [];
  const paths = new Set();
  let release;
  for (const locale of ['en', 'ar']) {
    const rows = [];
    const seen = new Set();
    let snapshot, total;
    for (;;) {
      const endpoint = new URL('/api/knowledge/v1', base);
      endpoint.search = new URLSearchParams({lang:locale, offset:String(rows.length), limit:'50'});
      const response = await request(endpoint, {signal:AbortSignal.timeout(30000),cache:'no-store',redirect:'error'});
      if (!response.ok) throw new Error('Knowledge HTTP '+response.status);
      const page = await response.json();
      release ??= page.release;
      if (!release || page.release !== release) throw new Error('Release changed during import');
      snapshot ??= page.snapshot;
      total ??= page.total;
      if (page.version !== 1 || page.locale !== locale || !Array.isArray(page.records) ||
          !Number.isSafeInteger(total) || total < 1 || page.total !== total ||
          !snapshot || snapshot !== page.snapshot || page.offset !== rows.length ||
          page.records.length !== Math.min(50,total-rows.length)) {
        throw new Error('Incomplete or changing '+locale+' snapshot');
      }
      for (const row of page.records) {
        const path = new URL(row.url).pathname;
        if (row.url !== 'https://www.oudguide.com'+path || !path.startsWith('/'+locale+'/') ||
            !row.id || !row.title || !row.answer || seen.has(row.id) || paths.has(path))
          throw new Error('Invalid or duplicate knowledge record');
        paths.add(path);
        seen.add(row.id);
        rows.push(row);
        records.push({locale,path,row});
      }
      if (page.nextOffset !== (rows.length === total ? null : rows.length))
        throw new Error('Invalid pagination');
      if (page.nextOffset === null) break;
    }
    if (createHash('sha256').update(JSON.stringify(rows)).digest('hex') !== snapshot)
      throw new Error('Snapshot mismatch for '+locale);
  }
  return records;
}

export async function transfer(client, records, verifyOnly) {
  // Keep the same validation and retirement rules as the installed VPS importer.
  const sql = readFileSync(new URL('./vps-knowledge-import.sql', import.meta.url),'utf8');
  const revision = 'api:'+createHash('sha256').update(JSON.stringify(records)).digest('hex');
  await client.query(verifyOnly ? 'BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY' : 'BEGIN');
  try {
    if (verifyOnly) {
      const {rows} = await client.query(`
        WITH expected AS (
          SELECT obj->>'locale' locale, obj->'row'->>'id' slug, obj->>'path' path, obj->'row' payload
          FROM jsonb_array_elements($1::jsonb) obj
        ), current_rows AS (SELECT * FROM og_private.knowledge_snapshot WHERE active)
        SELECT count(*) FILTER (WHERE c.slug IS NULL)::int missing,
               count(*) FILTER (WHERE e.slug IS NULL)::int extra,
               count(*) FILTER (WHERE e.slug IS NOT NULL AND c.slug IS NOT NULL AND
                 (e.path,e.payload) IS DISTINCT FROM (c.canonical_path,c.payload))::int modified
        FROM expected e FULL JOIN current_rows c USING(locale,slug)`,[JSON.stringify(records)]);
      const status = await client.query('SELECT revision,completed_at,english,arabic,changed FROM og_private.knowledge_sync_status WHERE singleton');
      await client.query('COMMIT');
      return {...rows[0],status:status.rows[0] ?? null};
    }
    await client.query('CREATE TEMP TABLE encoded(line text) ON COMMIT DROP');
    for (let i=0;i<records.length;i+=50) {
      const lines = records.slice(i,i+50).map(r=>Buffer.from(JSON.stringify(r)).toString('base64'));
      await client.query('INSERT INTO encoded SELECT unnest($1::text[])',[lines]);
    }
    // Only a locally computed hex digest enters the static psql template.
    const body = sql.replace(":'revision'", "'"+revision+"'").replace(/COMMIT;\s*$/, '');
    await client.query(body);
    const {rows} = await client.query('SELECT revision,english,arabic,changed FROM og_private.knowledge_sync_status WHERE singleton');
    await client.query('COMMIT');
    return rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  }
}
