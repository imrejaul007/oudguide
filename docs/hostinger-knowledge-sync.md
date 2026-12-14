# Oud Guide knowledge sync on Hostinger

The source is the reviewed article registry on GitHub main. Every five minutes after the last run the VPS fast-forwards its clean checkout and exports both languages from that commit. The export shares the public API's eligibility and localization logic. It works even when the public deployment lags. Planning files, unregistered drafts, users, inquiries, suppliers and database migrations are outside its scope.

On the Oud Guide VPS with the existing local oudguide-postgres container, migrated oudguide database, Docker, Git, Python 3 and systemd, run `bash scripts/install-vps-knowledge-sync.sh` from the verified checkout in /opt/oudguide-source. Back up before installing. The installer runs the initial sync before enabling the timer. Reinstall after reviewing any changes to the host runner, SQL or service definition. Content changes need no reinstall.

Check `systemctl list-timers oudguide-knowledge-sync.timer` and `journalctl -u oudguide-knowledge-sync.service -n 25`. Run `systemctl start oudguide-knowledge-sync.service` to refresh immediately. In PostgreSQL, query `SELECT * FROM og_private.knowledge_sync_status` for the last successful commit and counts. Filter knowledge_snapshot with `WHERE active` to exclude archived articles. The changed count should be zero on an identical second run.

A failed export or import leaves the previous snapshot intact. A missing language or a drop above 20% in either language blocks the import. Review the changes on main, repair or revert the affected content commit, and rerun. To pause scheduled updates, use `systemctl disable --now oudguide-knowledge-sync.timer`. Never expose port 5432 for this job or put the database credentials into the article exporter.
