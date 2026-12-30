# Oud Guide knowledge sync on Hostinger

The source is the reviewed article registry on GitHub main. Every five minutes after the last run the VPS fast-forwards its clean checkout and exports both languages from that commit. The export shares the public API's eligibility and localization logic. It works even when the public deployment lags. Planning files, unregistered drafts, users, inquiries, suppliers and database migrations are outside its scope.

On the Oud Guide VPS with the existing local oudguide-postgres container, migrated oudguide database, Docker, Git, Python 3 and systemd, run `bash scripts/install-vps-knowledge-sync.sh` from the verified checkout in /opt/oudguide-source. Back up before installing. The installer runs the initial sync before enabling the timer. Reinstall after reviewing any changes to the host runner, SQL or service definition. Content changes need no reinstall.

Check `systemctl list-timers oudguide-knowledge-sync.timer` and `journalctl -u oudguide-knowledge-sync.service -n 25`. Run `systemctl start oudguide-knowledge-sync.service` to refresh immediately. In PostgreSQL, query `SELECT * FROM og_private.knowledge_sync_status` for the last successful commit and counts. Filter knowledge_snapshot with `WHERE active` to exclude archived articles. The changed count should be zero on an identical second run.

A failed export or import leaves the previous snapshot intact. A missing language or a drop above 20% in either language blocks the import. Review the changes on main, repair or revert the affected content commit, and rerun. To pause scheduled updates, use `systemctl disable --now oudguide-knowledge-sync.timer`. Never expose port 5432 for this job or put the database credentials into the article exporter.

## Verify an installed snapshot

The export includes eligible destination research with direct references alongside editorial articles. Advisory-only destinations and translations awaiting review are excluded. Each API page carries a locale snapshot digest and a bilingual release identifier. The reader rejects mixed releases, duplicate paths, missing pages and changed content before opening a database transaction.

On a host with the existing database environment and CA loaded, run `node scripts/sync-knowledge-snapshot.mjs --verify`. This uses a read-only transaction. It compares active paths and complete payloads against the public API and reports missing, extra and modified counts plus the last sync status. Check the recorded Git revision against the intended release. A deployment in progress can cause transient differences. Wait for the site and the next timer cycle before diagnosing drift.

The separate API importer without --verify writes to the database. It now uses the same transactional SQL as the VPS timer, including retirement, reactivation and loss limits. API imports record an api-prefixed content digest instead of a Git revision. Use one writer per database. Keep the Git timer as the default writer. Deploy the updated API before using the API client.
