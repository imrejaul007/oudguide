-- Run once inside the dedicated migrated Oud Guide database after first sync.
-- Reapplying these grants does not remove rights from other services.
BEGIN;
DO $$
BEGIN
  IF current_database() <> 'oudguide' OR NOT EXISTS (
    SELECT 1 FROM pg_roles WHERE rolname='oudguide_app' AND rolcanlogin AND NOT rolsuper
  ) THEN RAISE EXCEPTION 'Expected Oud Guide application role and database'; END IF;
END $$;
GRANT USAGE ON SCHEMA og_private TO oudguide_app;
GRANT SELECT ON og_private.knowledge_snapshot TO oudguide_app;
GRANT SELECT, INSERT, UPDATE ON og_private.b2b_leads, og_private.lead_assignments,
  og_private.intake_requests, og_private.supplier_products, og_private.supplier_accounts,
  og_private.request_throttle TO oudguide_app;
GRANT SELECT, INSERT ON og_private.supplier_quotes, og_private.supplier_research TO oudguide_app;
GRANT SELECT, INSERT, DELETE ON og_private.community_publications TO oudguide_app;
GRANT INSERT ON og_private.intake_access_audit TO oudguide_app;
GRANT USAGE ON SEQUENCE og_private.intake_access_audit_id_seq TO oudguide_app;
GRANT SELECT (managed, completed_at, cancelled_at, failed_at, lease_until, available_at)
  ON og_private.outbox TO oudguide_app;
COMMIT;
