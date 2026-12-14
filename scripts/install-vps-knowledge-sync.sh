#!/usr/bin/env bash
set -euo pipefail
test "$(id -u)" = 0
cd /opt/oudguide-source
test -d .git
test -f /opt/oudguide-db/.env
docker run --rm -v oudguide_sync_node:/work -w /work node:24-bookworm-slim sh -ec '
  mkdir -p src
  npm install --ignore-scripts --no-audit --no-fund --no-save pg@8.23.1
'
install -d -m 700 /opt/oudguide-db/sync
install -m 700 scripts/vps-knowledge-sync.sh /opt/oudguide-db/sync/run.sh
install -m 600 scripts/vps-knowledge-import.sql /opt/oudguide-db/sync/import.sql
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
systemctl start oudguide-knowledge-sync.service
systemctl enable --now oudguide-knowledge-sync.timer
systemctl --no-pager list-timers oudguide-knowledge-sync.timer
