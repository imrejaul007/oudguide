BEGIN;
ALTER TABLE og_private.intake_requests DROP CONSTRAINT IF EXISTS intake_requests_kind_check;
ALTER TABLE og_private.intake_requests ADD CONSTRAINT intake_requests_kind_check
 CHECK(kind IN ('privacy','correction','partner','rfq','claim','community'));
CREATE TABLE IF NOT EXISTS og_private.community_publications (
 request_id uuid PRIMARY KEY REFERENCES og_private.intake_requests(id) ON DELETE CASCADE,
 category text NOT NULL CHECK(category IN ('question','review')),
 headline text NOT NULL CHECK(length(headline) BETWEEN 5 AND 160),
 body text NOT NULL CHECK(length(body) BETWEEN 20 AND 4000),
 disclosure text NOT NULL CHECK(length(disclosure) BETWEEN 2 AND 250),
 published_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON og_private.community_publications FROM PUBLIC;
COMMIT;
