#!/usr/bin/env bash
set -euo pipefail
cd /opt/oudguide-source
syncdir=/opt/oudguide-db/sync
exec 9>"$syncdir/lock"
flock -n 9 || exit 0
export GIT_TERMINAL_PROMPT=0
test "$(git remote get-url origin)" = https://github.com/imrejaul007/oudguide.git
test "$(git branch --show-current)" = main
git diff --quiet HEAD --
git fetch --quiet origin main
git merge --quiet --ff-only FETCH_HEAD
sha=$(git rev-parse HEAD)
test "$sha" = "$(git rev-parse FETCH_HEAD)"
echo "Oud Guide main $sha"
tmp=$(mktemp -d "$syncdir/job.XXXXXXXX")
trap 'rm -rf -- "$tmp"' EXIT
mkdir -m 755 "$tmp/src"
git archive "$sha" apps/web/src packages scripts/export-knowledge.mjs package.json |
  tar -x -C "$tmp/src"
# New revisions run only as an isolated exporter. The importer and service
# come from the reviewed installation, never from the newly fetched checkout.
docker run --rm --network none --user node --read-only --cap-drop=ALL \
  --security-opt=no-new-privileges --memory=1g --cpus=1 --pids-limit=64 \
  -v oudguide_sync_node:/work:ro -v "$tmp/src:/work/src:ro" -w /work/src \
  node:24-bookworm-slim node scripts/export-knowledge.mjs > "$tmp/records"
# psql can interpret backslash commands, so only host-encoded base64 may
# enter its COPY stream. Finish encoding before starting a transaction.
python3 - "$tmp/records" > "$tmp/data" <<'PY'
import base64, sys
with open(sys.argv[1], 'rb') as rows:
    for row in rows:
        print(base64.b64encode(row).decode('ascii'))
PY
{
  printf '%s\n' 'BEGIN;' 'CREATE TEMP TABLE encoded(line text) ON COMMIT DROP;' 'COPY encoded FROM STDIN;'
  cat "$tmp/data"
  printf '%s\n' '\.'
  cat "$syncdir/import.sql"
} | docker exec -i oudguide-postgres sh -ec \
  'test "$POSTGRES_DB" = oudguide; exec psql -X -q -v ON_ERROR_STOP=1 -v revision="$1" -U "$POSTGRES_USER" -d "$POSTGRES_DB"' sh "$sha"
