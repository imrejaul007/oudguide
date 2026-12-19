import notes from '../apps/web/src/data/local-buying.json' with {type:'json'};
// Read-only coverage check against a local production build.
import assert from 'node:assert/strict';
import countries from '../apps/web/src/data/country_registry.json' with { type: 'json' };
import { marketOptions } from '../apps/web/src/lib/market-questions.ts';
const base = process.argv[2] || 'http://127.0.0.1:3492';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const supported = new Set(marketOptions(false).markets.map(([code]) => code));
const queue = countries.flatMap(({ iso2 }) =>
  ['en', 'ar'].map((locale) => ({ locale, iso2 })),
);
let checked = 0,
  markets = 0;
async function run() {
  while (queue.length) {
    const { locale, iso2 } = queue.shift();
    const path = '/' + locale + '/world/' + iso2;
    const res = await fetch(base + path, { redirect: 'manual' });
    assert.equal(res.status, 200, path);
    const html = await res.text();
    assert.match(html, /<meta name="robots" content="noindex/);
    if(notes[iso2]?.product==='hold'){
      assert.ok(html.includes('href="/'+locale+'/guides/buying/in/'+countries.find(c=>c.iso2===iso2).proposed_slug+'"'));
      assert.ok(!html.includes('/sourcing?to='+iso2));
      checked++;
      continue;
    }
    assert.ok(
      html.includes('href="/' + locale + '/sourcing?to=' + iso2 + '#brief"'),
      path,
    );
    const seller = html.includes(
      'href="/' + locale + '/sourcing?market=' + iso2 + '#brief"',
    );
    assert.equal(seller, supported.has(iso2), path);
    checked++;
    if (seller) markets++;
  }
}
await Promise.all([run(), run()]);
console.log({ checked, markets });
