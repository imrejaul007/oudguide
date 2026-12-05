// Preserve reviewed monthly editions. Corrections append a revision with a reason.
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { createHash } from 'node:crypto';
import {
  retailObservations,
  prepareRetail,
} from '../apps/web/src/data/retail-observations.ts';
const file = new URL(
  '../apps/web/src/data/market-editions.json',
  import.meta.url,
);
const editions = JSON.parse(readFileSync(file, 'utf8'));
const hash = (rows) =>
  createHash('sha256').update(JSON.stringify(rows)).digest('hex');
const [month, reason = '', reasonAr = ''] = process.argv.slice(2);
const seen = new Map();
for (const e of editions) {
  const n = (seen.get(e.month) || 0) + 1;
  if (
    e.revision !== n ||
    !e.rows.length ||
    e.rows.some((r) => !r.reviewed.startsWith(e.month + '-')) ||
    hash(e.rows) !== e.sha256 ||
    !e.reason ||
    !e.reasonAr
  )
    throw Error('Invalid edition ' + e.month);
  prepareRetail(e.rows.map(({ perGram, ...r }) => r)).forEach((r, i) => {
    if (r.perGram !== e.rows[i].perGram) throw Error('Invalid unit price');
  });
  seen.set(e.month, n);
}
if (month === '--check') {
  console.log(editions.length + ' editions verified');
  process.exit(0);
}
if (
  !/^\d{4}-(0[1-9]|1[0-2])$/.test(month) ||
  !reason.trim() ||
  !/[؀-ۿ]/.test(reasonAr)
)
  throw Error(
    'Provide YYYY-MM, English and Arabic publication or correction notes',
  );
const rows = retailObservations
  .filter((r) => r.reviewed.startsWith(month + '-'))
  .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b), 'en'));
const sha256 = hash(rows);
if (
  !rows.length ||
  editions.filter((e) => e.month === month).at(-1)?.sha256 === sha256
)
  throw Error('Empty or unchanged edition');
editions.push({
  month,
  revision: (seen.get(month) || 0) + 1,
  issued: new Date().toISOString().slice(0, 10),
  reason,
  reasonAr,
  sha256,
  rows,
});
const tmp = new URL(file.href + '.tmp');
writeFileSync(tmp, JSON.stringify(editions, null, 2) + '\n', { flag: 'wx' });
renameSync(tmp, file);
