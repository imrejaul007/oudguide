import { encryptPrivateJson, decryptPrivateJson } from '../../../../packages/db/src/contact-crypto.ts';
import { privatePool } from './private-db';

export type IntakeKind = 'privacy' | 'correction' | 'partner' | 'rfq' | 'claim' | 'community';
export type IntakeState = 'received' | 'in_review' | 'resolved' | 'rejected';

export interface IntakeSummary {
  id: string;
  kind: IntakeKind;
  locale: 'en' | 'ar';
  state: IntakeState;
  created_at: Date;
}

export async function createIntakeRequest(kind: IntakeKind, locale: 'en' | 'ar', fields: Record<string, string>): Promise<string> {
  const sealed = encryptPrivateJson(fields, 'review-' + kind + '-v1');
  const result = await privatePool().query<{id: string}>(
    `INSERT INTO og_private.intake_requests(kind, locale, payload_ciphertext)
     VALUES ($1,$2,$3) RETURNING id`,
    [kind, locale, sealed],
  );
  if (!result.rows[0]?.id) throw new Error('Private intake record not saved');
  return result.rows[0].id;
}

export async function listIntakeRequests(state?: IntakeState): Promise<IntakeSummary[]> {
  const result = await privatePool().query<IntakeSummary>(
    `SELECT id,kind,locale,state,created_at
     FROM og_private.intake_requests
     WHERE ($1::text IS NULL OR state = $1)
     ORDER BY created_at DESC LIMIT 100`,
    [state ?? null],
  );
  return result.rows;
}

/** PII is available only after operator authorization; detail reads are audited. */
export async function readIntakeRequest(id: string) {
  const pool = privatePool();
  const result = await pool.query<IntakeSummary & {payload_ciphertext: string}>(
    `SELECT id,kind,locale,state,created_at,payload_ciphertext
     FROM og_private.intake_requests WHERE id = $1::uuid`, [id]);
  const row = result.rows[0];
  if (!row) return null;
  const fields = decryptPrivateJson(row.payload_ciphertext, 'review-' + row.kind + '-v1');
  await pool.query(
    "INSERT INTO og_private.intake_access_audit(request_id,action,actor_role) VALUES ($1,'read','operator')",
    [id],
  );
  const { payload_ciphertext, ...summary } = row;
  void payload_ciphertext;
  return { ...summary, fields };
}

export async function updateIntakeState(id: string, state: IntakeState): Promise<boolean> {
  const pool = privatePool();
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await client.query(
      'UPDATE og_private.intake_requests SET state=$2,updated_at=now() WHERE id=$1::uuid RETURNING id,kind',
      [id, state],
    );
    if (result.rows[0]?.kind === 'community' && state !== 'resolved') await client.query('DELETE FROM og_private.community_publications WHERE request_id=$1',[id]);
    if (result.rowCount) {
      await client.query(
        "INSERT INTO og_private.intake_access_audit(request_id,action,actor_role) VALUES ($1,'status_change','operator')",
        [id],
      );
    }
    await client.query('COMMIT');
    return Boolean(result.rowCount);
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally { client.release(); }
}
