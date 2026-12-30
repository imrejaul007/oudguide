import {readKnowledge,transfer} from './knowledge-transfer.mjs';
import pg from 'pg';
const base = process.env.KNOWLEDGE_SITE_URL || 'https://www.oudguide.com';
const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL required');
const parsed = new URL(url);
const local = ['localhost','127.0.0.1','[::1]','::1'].includes(parsed.hostname);
if (!local) for (const key of ['ssl','sslmode','sslcert','sslkey','sslrootcert']) parsed.searchParams.delete(key);
const args = process.argv.slice(2);
if (args.length > 1 || (args.length && args[0] !== '--verify')) throw new Error('Expected --verify or no arguments');
const verifyOnly = args[0] === '--verify';
if (!verifyOnly && !local && new URL(base).origin !== 'https://www.oudguide.com')
  throw new Error('Remote database writes require the production knowledge source');
const records = await readKnowledge(base);
const client = new pg.Client({connectionTimeoutMillis:10000,connectionString:parsed.toString(),ssl:local?undefined:{rejectUnauthorized:true,...(process.env.DATABASE_SSL_CA?{ca:process.env.DATABASE_SSL_CA}:{})}});
await client.connect();
try {
  const report = await transfer(client, records, verifyOnly);
  console.log(JSON.stringify(report));
  if (verifyOnly && (!report.status || report.missing || report.extra || report.modified)) process.exitCode = 1;
} finally { await client.end(); }
