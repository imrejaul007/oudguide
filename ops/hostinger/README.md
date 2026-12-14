# Private Hostinger web deployment

The private Next.js instance listens on 127.0.0.1:3186. It is separate from the public website and from the five-minute Git-to-PostgreSQL content sync. A new web build is required for new application code and for website content compiled into the Next.js bundle.

Build from a reviewed commit in the Oud Guide repository. Only tracked files should enter the build context.

```bash
set -euo pipefail
revision=$(git rev-parse --short=12 HEAD)
git archive HEAD | docker build -t "oudguide-web:$revision" -f ops/hostinger/Dockerfile -
docker run --rm --network none --memory=2g --cpus=2 --cap-drop ALL "oudguide-web:$revision" node scripts/smoke-production.mjs
```

The private runtime file at /opt/oudguide-db/web/runtime.env contains DATABASE_URL for the dedicated application role, SESSION_SECRET, OUDGUIDE_ADMIN_KEY and PRIVATE_DATA_KEY. Keep it outside Git. Preserve the original private data key when migrating encrypted records. Back up keys separately from database dumps. The database hostname must match the certificate. Within the app container it resolves to loopback. Pass the public CA certificate via DATABASE_SSL_CA and leave certificate verification enabled.

For initial launch with no existing web container, set DB_HOST to the hostname on the local PostgreSQL certificate and use the built revision above.

```bash
export DATABASE_SSL_CA="$(openssl x509 -in /opt/oudguide-db/tls/ca.crt -outform PEM)"
opts=(--network host --add-host "$DB_HOST:127.0.0.1" --env DATABASE_SSL_CA
      --env-file /opt/oudguide-db/web/runtime.env --cap-drop ALL --security-opt=no-new-privileges
      --memory 2g --cpus 2 --pids-limit 256)
docker run --rm "${opts[@]}" "oudguide-web:$revision" node scripts/check-database.mjs
docker run -d --name oudguide-web --restart unless-stopped "${opts[@]}" \
  --health-cmd='node -e "fetch(\"http://127.0.0.1:3186/en\").then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"' \
  --health-interval=60s --health-start-period=10s --health-timeout=15s "oudguide-web:$revision"
```

Check both language homepages, sitemap, robots and the paginated knowledge API locally. Before a public switch, reconcile existing customer records and keys, test write and mail flows, verify reverse proxy routing and HTTPS for both domains, and retain the previous deployment for rollback. Keep the database private.
