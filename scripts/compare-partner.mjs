// Compare two validated public snapshots offline. Never publish or infer private stock.
import { readFileSync } from 'node:fs';
import { parseReview } from '../apps/web/src/lib/partner-review.ts';
import { partnerChanges } from '../apps/web/src/lib/partner-changes.ts';
const [current, baseline = 'apps/web/src/data/partner-review.json'] = process.argv.slice(2);
if (!current) throw Error('Supply the new JSON path and optionally an earlier baseline path');
const load = (path) => parseReview(JSON.parse(readFileSync(path, 'utf8')));
const report = load(current),
  prior = load(baseline);
console.log(
  JSON.stringify(
    {
      source: 'Aroma Souq',
      affiliated: true,
      publication: 'operator review only',
      baseline: prior.reviewed,
      reviewed: report.reviewed,
      failed: report.failed,
      changes: partnerChanges(prior, report),
    },
    null,
    2,
  ),
);
