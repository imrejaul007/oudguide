import candidates from '@/data/supplier-candidates.json';
import { requireOperator } from '@/lib/operator-auth';
import { privatePool } from '@/lib/private-db';
import { checkApiRequest, apiErrorResponse } from '@/lib/api-errors';
import { readJsonBody } from '@/lib/request-body';
import { validateReview, type Evidence } from '@/lib/supplier-research';
import {
  encryptPrivateJson,
  decryptPrivateJson,
} from '../../../../../../../../packages/db/src/contact-crypto.ts';

export const dynamic = 'force-dynamic';
const respond = (data: unknown, status = 200) =>
  Response.json(data, {
    status,
    headers: { 'Cache-Control': 'private, no-store' },
  });
export async function GET(request: Request) {
  try {
    const denied = await requireOperator();
    if (denied) return denied;
    const id = new URL(request.url).searchParams.get('id');
    if (!id) {
      const { rows } = await privatePool().query(
        'SELECT DISTINCT ON (candidate) candidate,state,revision,recorded_at,review_by::text AS review_by FROM og_private.supplier_research ORDER BY candidate,revision DESC',
      );
      return respond({ rows });
    }
    if (!candidates.some((c) => c.id === id)) return respond({}, 404);
    const { rows } = await privatePool().query(
      'SELECT revision,state,evidence_ciphertext,recorded_at FROM og_private.supplier_research WHERE candidate=$1 ORDER BY revision DESC',
      [id],
    );
    return respond({
      rows: rows.map((r) => ({
        ...(decryptPrivateJson(
          r.evidence_ciphertext,
          'supplier-review-v1',
        ) as Evidence),
        revision: r.revision,
        state: r.state,
        recorded: r.recorded_at,
      })),
    });
  } catch (e) {
    return apiErrorResponse(e);
  }
}
export async function POST(request: Request) {
  try {
    const denied = await requireOperator();
    if (denied) return denied;
    const unsafe = checkApiRequest(request);
    if (unsafe) return unsafe;
    const input = (await readJsonBody(request)) as Record<string, unknown>;
    if (!candidates.some((c) => c.id === input?.id)) return respond({}, 404);
    const review = validateReview(input);
    if (!review) return respond({}, 400);
    const ciphertext = encryptPrivateJson(
      review.evidence,
      'supplier-review-v1',
    );
    // The current revision check and unique key jointly reject stale and concurrent edits.
    const result = await privatePool().query(
      `INSERT INTO og_private.supplier_research(candidate,revision,state,evidence_ciphertext,review_by)
 SELECT $1,$2::integer+1,$3,$4,$5 WHERE $2::integer=COALESCE((SELECT max(revision) FROM og_private.supplier_research WHERE candidate=$1),0)
 ON CONFLICT(candidate,revision) DO NOTHING RETURNING revision`,
      [
        input.id,
        review.revision,
        review.state,
        ciphertext,
        review.evidence.reviewBy || null,
      ],
    );
    return result.rowCount ? respond(result.rows[0], 201) : respond({}, 409);
  } catch (e) {
    return apiErrorResponse(e);
  }
}
