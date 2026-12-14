SET LOCAL lock_timeout = '15s';
SET LOCAL statement_timeout = '90s';
SELECT pg_advisory_xact_lock(hashtext('oudguide-knowledge-sync'));
CREATE TABLE IF NOT EXISTS og_private.knowledge_snapshot (
  locale text NOT NULL, slug text NOT NULL, canonical_path text NOT NULL UNIQUE,
  payload jsonb NOT NULL, synced_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY(locale, slug)
);
ALTER TABLE og_private.knowledge_snapshot ADD COLUMN IF NOT EXISTS active boolean NOT NULL DEFAULT true;
CREATE TABLE IF NOT EXISTS og_private.knowledge_sync_status (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  revision text NOT NULL, completed_at timestamptz NOT NULL,
  english integer NOT NULL, arabic integer NOT NULL, changed integer NOT NULL
);
CREATE TEMP TABLE incoming (
  locale text NOT NULL CHECK (locale IN ('en', 'ar')), slug text NOT NULL CHECK (slug <> ''),
  path text NOT NULL UNIQUE CHECK (path LIKE '/' || locale || '/%'),
  payload jsonb NOT NULL CHECK (COALESCE(payload->>'title','') <> '' AND COALESCE(payload->>'answer','') <> ''
    AND COALESCE(payload->>'url','') = 'https://www.oudguide.com' || path),
  PRIMARY KEY(locale, slug)
) ON COMMIT DROP;
INSERT INTO incoming
SELECT obj->>'locale', obj->'row'->>'id', obj->>'path', obj->'row'
FROM (SELECT convert_from(decode(line, 'base64'), 'UTF8')::jsonb AS obj FROM encoded) parsed;
DO $$
BEGIN
  IF (SELECT count(DISTINCT locale) FROM incoming) <> 2 THEN
    RAISE EXCEPTION 'Incomplete bilingual snapshot';
  END IF;
  IF EXISTS (
    SELECT 1 FROM og_private.knowledge_snapshot s WHERE s.active GROUP BY s.locale
    HAVING count(*) * 0.8 > (SELECT count(*) FROM incoming i WHERE i.locale = s.locale)
  ) THEN RAISE EXCEPTION 'Unexpected loss of more than 20 percent in a locale. Review before importing.'; END IF;
END $$;
WITH upserted AS (
  INSERT INTO og_private.knowledge_snapshot AS s (locale,slug,canonical_path,payload)
  SELECT locale,slug,path,payload FROM incoming
  ON CONFLICT (locale,slug) DO UPDATE SET canonical_path=EXCLUDED.canonical_path,
    payload=EXCLUDED.payload, active=true, synced_at=now()
  WHERE (s.canonical_path,s.payload,s.active) IS DISTINCT FROM (EXCLUDED.canonical_path,EXCLUDED.payload,true)
  RETURNING 1
), retired AS (
  UPDATE og_private.knowledge_snapshot s SET active=false,synced_at=now()
  WHERE s.active AND NOT EXISTS (SELECT 1 FROM incoming i WHERE (i.locale,i.slug)=(s.locale,s.slug))
  RETURNING 1
)
INSERT INTO og_private.knowledge_sync_status AS h (revision,completed_at,english,arabic,changed)
SELECT :'revision',clock_timestamp(),count(*) FILTER (WHERE locale='en'),count(*) FILTER (WHERE locale='ar'),
  (SELECT count(*) FROM upserted) + (SELECT count(*) FROM retired) FROM incoming
ON CONFLICT (singleton) DO UPDATE SET revision=EXCLUDED.revision,completed_at=EXCLUDED.completed_at,
  english=EXCLUDED.english,arabic=EXCLUDED.arabic,changed=EXCLUDED.changed
RETURNING revision,english,arabic,changed;
COMMIT;
