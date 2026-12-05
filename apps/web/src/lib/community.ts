import { privatePool } from './private-db';
import { readIntakeRequest } from './private-intake';
import { publicCopy } from './community-validation';
export async function publishedCommunity(locale: string) {
  if (!process.env.DATABASE_URL) return null;
  try {
    const { rows } = await privatePool().query<{
      category: string;
      headline: string;
      body: string;
      disclosure: string;
      published_at: Date;
    }>(
      `
 SELECT p.category,p.headline,p.body,p.disclosure,p.published_at
 FROM og_private.community_publications p JOIN og_private.intake_requests r ON r.id=p.request_id
 WHERE r.kind='community' AND r.locale=$1 AND r.state='resolved' AND r.delete_after>now()
 ORDER BY p.published_at DESC LIMIT 100`,
      [locale],
    );
    return rows;
  } catch {
    return null;
  }
}
export async function publishCommunity(id: string, input: unknown) {
  const copy = publicCopy(input);
  if (!copy) return false;
  const r = await readIntakeRequest(id);
  if (
    !r ||
    r.kind !== 'community' ||
    r.fields.consent !== 'true' ||
    !['review', 'question'].includes(r.fields.category)
  )
    return false;
  const db = await privatePool().connect();
  try {
    await db.query('BEGIN');
    const changed = await db.query(
      "UPDATE og_private.intake_requests SET state='resolved',updated_at=now() WHERE id=$1 AND kind='community' AND state IN ('received','in_review') AND delete_after>now()",
      [id],
    );
    if (!changed.rowCount) {
      await db.query('ROLLBACK');
      return false;
    }
    await db.query(
      'INSERT INTO og_private.community_publications(request_id,category,headline,body,disclosure) VALUES($1,$2,$3,$4,$5)',
      [id, r.fields.category, copy.headline, copy.body, copy.disclosure],
    );
    await db.query(
      "INSERT INTO og_private.intake_access_audit(request_id,action,actor_role) VALUES ($1,'status_change','operator')",
      [id],
    );
    await db.query('COMMIT');
    return true;
  } catch (e) {
    await db.query('ROLLBACK');
    throw e;
  } finally {
    db.release();
  }
}
