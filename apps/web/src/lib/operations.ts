import { privatePool } from './private-db';
// Aggregates only. The dashboard never fetches contact details, evidence or receipts.
export async function operations() {
  try {
    const { rows } = await privatePool().query(`WITH latest AS (
 SELECT DISTINCT ON(candidate) candidate,review_by,state FROM og_private.supplier_research ORDER BY candidate,revision DESC
 ),queue AS (SELECT CASE WHEN completed_at IS NOT NULL THEN 'completed'
 WHEN cancelled_at IS NOT NULL THEN 'cancelled'
 WHEN failed_at IS NOT NULL THEN 'failed'
 WHEN lease_until>now() THEN 'processing'
 WHEN lease_until<=now() THEN 'interrupted'
 WHEN available_at>now() THEN 'scheduled' ELSE 'waiting' END AS stage
 FROM og_private.outbox WHERE managed)
 SELECT
 (SELECT count(*)::int FROM og_private.b2b_leads WHERE status IN ('new','assigned','in_progress')) leads,
 (SELECT count(*)::int FROM og_private.intake_requests WHERE state IN ('received','in_review') AND delete_after>now()) reviews,
 (SELECT count(*)::int FROM og_private.intake_requests WHERE delete_after<=now()) expired,
 (SELECT count(*)::int FROM og_private.supplier_accounts WHERE status='pending') accounts,
 (SELECT count(*)::int FROM og_private.supplier_products WHERE status='pending') listings,
 (SELECT count(*)::int FROM latest WHERE review_by<=current_date AND state NOT IN ('duplicate','declined')) overdue,
 (SELECT count(*)::int FROM latest WHERE state='ready' AND review_by>current_date) ready,
 (SELECT count(*)::int FROM og_private.community_publications p JOIN og_private.intake_requests i ON i.id=p.request_id WHERE i.delete_after>now()) published,
 (SELECT json_object_agg(stage,n) FROM (SELECT stage,count(*) AS n FROM queue GROUP BY stage) q) queue`);
    return rows[0];
  } catch {
    return null;
  }
}
