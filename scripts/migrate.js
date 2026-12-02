#!/usr/bin/env node
/**
 * OudGuide database migration runner.
 *
 * Runs SQL migration files in `packages/db/migrations/` in alphanumeric order.
 * Tracks applied migrations in the `og_private.schema_migrations` table.
 *
 * Usage:
 *   DATABASE_URL=postgres://... node scripts/migrate.js
 *   pnpm db:migrate
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const __dirname = dirname(fileURLToPath(import.meta.url));
const migrationsDir = join(__dirname, '../packages/db/migrations');

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.log('ℹ️  DATABASE_URL is not set. Skipping migrations (in-memory mode).');
  process.exit(0);
}

const { Client } = pg;
const parsed = new URL(connectionString);
const isLocal = ['localhost', '127.0.0.1', '[::1]', '::1'].includes(parsed.hostname);
if (!isLocal) {
  for (const param of ['ssl', 'sslmode', 'sslcert', 'sslkey', 'sslrootcert']) parsed.searchParams.delete(param);
}
const client = new Client({
  connectionString: parsed.toString(),
  ssl: isLocal ? undefined : {
    rejectUnauthorized: true,
    ...(process.env.DATABASE_SSL_CA ? { ca: process.env.DATABASE_SSL_CA } : {}),
  },
});

async function run() {
  await client.connect();
  console.log('Connected to database for migration.');

  // Ensure base schemas and migration tracking table exist
  await client.query(`
    CREATE SCHEMA IF NOT EXISTS og;
    CREATE SCHEMA IF NOT EXISTS og_private;
    CREATE TABLE IF NOT EXISTS og_private.schema_migrations (
      filename text PRIMARY KEY,
      applied_at timestamptz NOT NULL DEFAULT now()
    );
  `);

  const appliedRes = await client.query(
    'SELECT filename FROM og_private.schema_migrations ORDER BY filename ASC'
  );
  const applied = new Set(appliedRes.rows.map((r) => r.filename));

  const files = readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  for (const file of files) {
    if (applied.has(file)) {
      console.log(`⏩  Already applied: ${file}`);
      continue;
    }

    console.log(`▶️  Applying: ${file}...`);
    const rawSql = readFileSync(join(migrationsDir, file), 'utf8');
    // The checked-in reference migrations contain their own BEGIN/COMMIT;
    // remove those wrappers so DDL and migration tracking share one transaction.
    const sql = rawSql
      .replace(/^\s*BEGIN\s*;\s*/im, '')
      .replace(/^\s*COMMIT\s*;\s*$/im, '');
    await client.query('BEGIN');
    try {
      await client.query(sql);
      await client.query(
        'INSERT INTO og_private.schema_migrations (filename) VALUES ($1)',
        [file]
      );
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    }
    console.log(`✅  Applied: ${file}`);
  }

  console.log('✨ All migrations up to date.');
  await client.end();
}

run().catch((err) => {
  console.error('❌ Migration failed:', err);
  process.exit(1);
});
