// Import only editor-reviewed public pack prices. Default to validation and a summary.
import { readFileSync, writeFileSync, renameSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  prepareRetail,
  histories,
} from '../apps/web/src/data/retail-observations.ts';
const [file, mode, ...extra] = process.argv.slice(2);
if (!file || (mode && mode !== '--apply') || extra.length)
  throw Error(
    'Usage: node scripts/import-uae-prices.mjs observations.json [--apply]',
  );
const target = fileURLToPath(
  new URL('../apps/web/src/data/uae-retail.json', import.meta.url),
);
const lock = target + '.lock',
  tmp = target + '.' + process.pid;
const incoming = JSON.parse(readFileSync(file, 'utf8'));
prepareRetail(incoming);
if (incoming.some((r) => r.reviewed > new Date().toISOString().slice(0, 10)))
  throw Error('Review dates cannot be in the future');
if (mode) writeFileSync(lock, String(process.pid), { flag: 'wx' });
try {
  const combined = [...JSON.parse(readFileSync(target, 'utf8')), ...incoming];
  const rows = prepareRetail(combined);
  console.log({
    added: incoming.length,
    total: rows.length,
    series: histories(rows).length,
  });
  if (mode) {
    writeFileSync(tmp, JSON.stringify(combined, null, 2) + '\n', {
      flag: 'wx',
    });
    renameSync(tmp, target);
    console.log(
      'Updated the local dataset. Review the diff and rebuild to publish.',
    );
  } else console.log('Validation only. No files changed.');
} finally {
  if (mode) unlinkSync(lock);
}
