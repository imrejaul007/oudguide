import assert from 'node:assert/strict';
import { retailObservations } from '../apps/web/src/data/retail-observations.ts';
import { buyerComparisons } from '../apps/web/src/data/buyer-comparisons.ts';
import { articlePath } from '../apps/web/src/lib/articles.ts';
const base = process.argv[2] || 'http://127.0.0.1:3000';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
for (const locale of ['en', 'ar']) {
  const index = await (await fetch(base + '/' + locale + '/compare')).text();
  for (const c of buyerComparisons) {
    const path = articlePath(locale, c.slug);
    assert.ok(index.includes(path + '#buyer-comparison'), path);
    const res = await fetch(base + path, { redirect: 'manual' });
    assert.equal(res.status, 200, path);
    const html = await res.text();
    assert.ok(html.includes('id="buyer-comparison"'), path);
    assert.ok(html.includes(c.title[locale === 'ar' ? 1 : 0]), path);
    assert.ok(html.includes('/directory?samples=yes'), path);
  }
}
const feed = await (await fetch(base + '/data/uae-retail-prices')).json();
assert.deepEqual(feed.observations, retailObservations, 'Stale UAE price feed');
assert.ok(feed.observations.length >= 11);
assert.ok(new Set(feed.observations.map((r) => r.seller)).size >= 3);
console.log(
  'All 24 comparison panels, sample links and the UAE price feed passed.',
);
