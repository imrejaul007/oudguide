-- Preserve all existing records; allow the encrypted manual-review RFQ type.
BEGIN;
ALTER TABLE og_private.intake_requests DROP CONSTRAINT IF EXISTS intake_requests_kind_check;
ALTER TABLE og_private.intake_requests ADD CONSTRAINT intake_requests_kind_check
  CHECK (kind IN ('privacy','correction','partner','rfq'));
COMMIT;
