// Read-only release check. Limit remote requests to the canonical public site.
import assert from 'node:assert/strict';
const origin = new URL(process.argv[2] || 'https://www.oudguide.com').origin;
if (!['localhost','127.0.0.1'].includes(new URL(origin).hostname) && origin !== 'https://www.oudguide.com') throw Error('Unknown host');
const canonical = 'https://www.oudguide.com';
async function read(path) {
  const res = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(30000) });
  assert.equal(res.status,200,path+' HTTP '+res.status);
  assert.doesNotMatch(res.headers.get('x-robots-tag') || '', /noindex/i);
  return res.text();
}
const xml = await read('/sitemap.xml');
const routes = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
const buy = '/en/guides/buying/in/';
const pages = ['/en/market','/en/market/uae','/en/market/saudi-arabia','/en/guides/trade/agarwood-documentation',
  '/en/guides/using-oud/oud-shelf-life-and-longevity',...['united-arab-emirates','saudi-arabia','india','thailand','united-kingdom','united-states','united-states/fragrance-oils','dubai-deira-perfume-souk-procurement'].map(s=>buy+s)];
for (const path of pages) {
  const html = await read(path);
  assert.ok(routes.has(canonical + path), 'Sitemap missing '+path);
  assert.ok(html.includes('rel="canonical" href="'+canonical+path+'"'), 'Canonical '+path);
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i);
}
console.log('Checked',pages.length,'priority URLs in',routes.size,'sitemap entries');
