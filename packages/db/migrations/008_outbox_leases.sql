BEGIN;
ALTER TABLE og_private.outbox
 ADD COLUMN IF NOT EXISTS lease_token uuid,
 ADD COLUMN IF NOT EXISTS lease_until timestamptz,
 ADD COLUMN IF NOT EXISTS receipt_ciphertext text,
 ADD COLUMN IF NOT EXISTS failed_at timestamptz,
 ADD COLUMN IF NOT EXISTS managed boolean NOT NULL DEFAULT false;
CREATE INDEX IF NOT EXISTS outbox_managed_ready ON og_private.outbox(event_type,available_at,id)
 WHERE managed AND completed_at IS NULL AND cancelled_at IS NULL AND failed_at IS NULL;
REVOKE ALL ON og_private.outbox FROM PUBLIC;
COMMIT;
