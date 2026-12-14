#!/usr/bin/env bash
set -euo pipefail
test "$(id -u)" = 0
test -f /opt/oudguide-db/.env
test -d /opt/oudguide-source/.git
install -d -m 700 /opt/oudguide-db/sync
cat > /opt/oudguide-db/sync/run.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
cd /opt/oudguide-source
git pull --ff-only origin main
docker run --rm --network host \
  --env-file /opt/oudguide-db/.env \
  -v /opt/oudguide-source/scripts:/source:ro \
  -v oudguide_sync_node:/work \
  -w /work node:22-bookworm-slim sh -ec '
    if [ ! -d node_modules/pg ]; then npm install --no-audit --no-fund --no-save pg@8; fi
    cp /source/sync-knowledge-snapshot.mjs /work/sync.mjs
    export DATABASE_URL="postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@127.0.0.1:5432/${POSTGRES_DB}"
    node /work/sync.mjs
  '
EOF
chmod 700 /opt/oudguide-db/sync/run.sh
cat > /etc/systemd/system/oudguide-knowledge-sync.service <<'EOF'
[Unit]
Description=Oud Guide published knowledge synchronization
After=docker.service network-online.target
Requires=docker.service
[Service]
Type=oneshot
ExecStart=/opt/oudguide-db/sync/run.sh
TimeoutStartSec=900
EOF
cat > /etc/systemd/system/oudguide-knowledge-sync.timer <<'EOF'
[Unit]
Description=Refresh Oud Guide knowledge snapshot
[Timer]
OnBootSec=2min
OnUnitInactiveSec=5min
[Install]
WantedBy=timers.target
EOF
systemctl daemon-reload
systemctl enable --now oudguide-knowledge-sync.timer
systemctl start oudguide-knowledge-sync.service
systemctl list-timers oudguide-knowledge-sync.timer
