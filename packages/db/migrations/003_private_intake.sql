-- Durable private intake, shared rate limits and encrypted buyer contacts.
-- This migration is non-destructive and retains existing historical rows.
BEGIN;

ALTER TABLE og_private.b2b_leads
  ADD COLUMN IF NOT EXISTS encrypted_contact text;

CREATE TABLE IF NOT EXISTS og_private.intake_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('privacy', 'correction', 'partner')),
  locale text NOT NULL DEFAULT 'en' CHECK (locale IN ('en','ar')),
  payload_ciphertext text NOT NULL,
  state text NOT NULL DEFAULT 'received'
    CHECK (state IN ('received', 'in_review', 'resolved', 'rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  delete_after timestamptz NOT NULL DEFAULT (now() + interval '90 days')
);

CREATE INDEX IF NOT EXISTS intake_requests_state_created
  ON og_private.intake_requests (state, created_at DESC);
CREATE INDEX IF NOT EXISTS intake_requests_retention
  ON og_private.intake_requests (delete_after);

CREATE TABLE IF NOT EXISTS og_private.intake_access_audit (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  request_id uuid NOT NULL REFERENCES og_private.intake_requests(id) ON DELETE CASCADE,
  action text NOT NULL CHECK (action IN ('read','status_change')),
  actor_role text NOT NULL DEFAULT 'operator',
  happened_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS og_private.request_throttle (
  key_hash text PRIMARY KEY,
  attempts integer NOT NULL DEFAULT 0,
  reset_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS request_throttle_expiry ON og_private.request_throttle(reset_at);

REVOKE ALL ON ALL TABLES IN SCHEMA og_private FROM PUBLIC;
COMMIT;
