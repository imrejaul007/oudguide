BEGIN;
CREATE TABLE IF NOT EXISTS og_private.supplier_research (
 candidate text NOT NULL,
 revision integer NOT NULL CHECK (revision > 0),
 state text NOT NULL CHECK (state IN ('reviewing','hold','duplicate','declined','ready')),
 evidence_ciphertext text NOT NULL,
 review_by date,
 recorded_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(candidate,revision)
);
REVOKE ALL ON og_private.supplier_research FROM PUBLIC;
COMMIT;
