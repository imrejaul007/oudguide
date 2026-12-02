-- Claim submissions are encrypted and manually reviewed; never auto-grant ownership.
BEGIN;
ALTER TABLE og_private.intake_requests DROP CONSTRAINT IF EXISTS intake_requests_kind_check;
ALTER TABLE og_private.intake_requests ADD CONSTRAINT intake_requests_kind_check
  CHECK (kind IN ('privacy','correction','partner','rfq','claim'));
COMMIT;
