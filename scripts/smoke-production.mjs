/** Exercise the built Next application, including middleware and route handlers. */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes, createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { expectedLanguageLinks, languageLinks } from './search-language-links.mjs';

const webRoot = fileURLToPath(new URL('../apps/web/', import.meta.url));
const require = createRequire(new URL('../apps/web/package.json', import.meta.url));
const port = Number(process.env.SMOKE_PORT || 3191);
const origin = `http://127.0.0.1:${port}`;
const adminKey = randomBytes(32).toString('hex');
const env = { ...process.env, NODE_ENV: 'production', SESSION_SECRET: randomBytes(32).toString('hex'), OUDGUIDE_ADMIN_KEY: adminKey };
// These checks intentionally use no external database, payment or mail service.
delete env.DATABASE_URL;
delete env.OUDGUIDE_ENABLE_DEMO;
const server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', String(port)], {
  cwd: webRoot, env, stdio: ['ignore', 'pipe', 'pipe'],
});
let logs = '';
for (const stream of [server.stdout, server.stderr]) stream.on('data', (chunk) => { logs = (logs + chunk).slice(-8_000); });
let checks = 0;
async function get(path, expected = 200, options = {}) {
  const response = await fetch(`${origin}${path}`, { redirect: 'manual', signal: AbortSignal.timeout(30_000), ...options });
  assert.equal(response.status, expected, `${options.method || 'GET'} ${path}: expected ${expected}, received ${response.status}`);
  checks++;
  return response;
}
async function jsonPost(path, body, expected, headers = {}) {
  return get(path, expected, { method: 'POST', headers: { 'content-type': 'application/json', origin, ...headers }, body: JSON.stringify(body) });
}

try {
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error(`Next server exited: ${logs}`);
    try { await fetch(`${origin}/robots.txt`, { signal: AbortSignal.timeout(500) }); ready = true; break; } catch { await delay(200); }
  }
  assert.ok(ready, `Next server did not start: ${logs}`);

  const homepage = await get('/en');
  const html = await homepage.text();
  const homeBytes = Buffer.byteLength(html);
  assert.ok(homeBytes < 500_000, `Homepage serialized ${homeBytes} bytes; expected bounded previews`);
  assert.ok(!html.includes('"sections":'), 'Full article bodies should not be homepage props');
  assert.equal(homepage.headers.get('x-content-type-options'), 'nosniff');
  assert.ok(homepage.headers.get('content-security-policy')?.includes("object-src 'none'"));
  assert.equal(homepage.headers.get('x-powered-by'), null);

  const publicPaths = ['/ar', '/en/directory', '/en/directory/brands', '/en/directory/map', '/en/directory/al-mutalib-perfumes', '/en/guides', '/en/products', '/en/products/oud-oil', '/en/products/attars', '/en/products/private-label-perfumes', '/en/glossary', '/en/world', '/en/world/AE', '/en/market', '/en/shortlist', '/en/rfq', '/en/b2b', '/en/b2b/quote', '/en/b2b/suppliers', '/en/inquiries', '/en/privacy', '/en/corrections', '/en/contact', '/robots.txt', '/llms.txt', '/llms-full.txt'];
  for (const path of publicPaths) await (await get(path)).arrayBuffer();

  for (const [from, to] of [['/', '/en'], ['/en/brands', '/en/directory/brands'], ['/ar/brands', '/ar/directory/brands'], ['/en/products/dehn-al-oud', '/en/products/oud-oil'], ['/en/products/agarwood-chips', '/en/products/oud-wood'], ['/en/products/traditional-attars', '/en/products/attars'], ['/en/products/private-label', '/en/products/private-label-perfumes'], ['/en/request-quote/status', '/en/inquiries']]) {
    const response = await get(from, 308);
    assert.equal(new URL(response.headers.get('location'), origin).pathname, to);
  }
  for (const path of ['/zz/directory', '/en/products/not-a-real-product', '/en/guides/not-a-real-guide', '/en/directory/not-a-real-supplier', '/data/constructor', '/data/__proto__', '/data/toString']) await (await get(path, 404)).arrayBuffer();

  // Anonymous requests cannot reach operator data, including encoded path variants.
  for (const path of ['/api/v1/admin/leads', '/api/v1/admin/claims', '/api/v1/admin/listings', '/api/v1/admin/supplier-accounts', '/api/v1/directory/businesses/al-mutalib-perfumes/report']) await (await get(path, 401)).arrayBuffer();
  await jsonPost('/api/v1/internal/releases/invalid/dispatch', {}, 401);
  for (const path of ['/en/admin', '/en/admin/inquiries', '/en/%61dmin', '/en/%61dmin/inquiries', '/ar/admin']) {
    const response = await fetch(`${origin}${path}`, { redirect: 'manual' });
    assert.ok([307, 308, 401, 403, 404].includes(response.status), `Anonymous ${path} exposed HTTP ${response.status}`);
    checks++;
  }
  for (const path of ['/api/v1/b2b/supplier/leads', '/api/v1/b2b/supplier/listings', '/api/v1/b2b/supplier/quotes']) await (await get(path, 401)).arrayBuffer();

  await jsonPost('/api/v1/admin/session', { key: adminKey }, 403, { origin: 'https://example.org' });
  await jsonPost('/api/v1/admin/session', null, 400);
  await jsonPost('/api/v1/admin/session', { key: 'x'.repeat(70_000) }, 413);
  const legacyCookie = `og_admin_session=${createHash('sha256').update(adminKey).digest('hex')}`;
  await get('/api/v1/admin/leads', 401, { headers: { cookie: legacyCookie } });
  const signedIn = await jsonPost('/api/v1/admin/session', { key: adminKey }, 200);
  const cookieHeader = signedIn.headers.getSetCookie().find((value) => value.startsWith('og_admin_session='));
  assert.ok(cookieHeader?.includes('HttpOnly') && cookieHeader.includes('Secure'));
  const cookie = cookieHeader.split(';')[0];
  const session = await get('/api/v1/admin/session', 200, { headers: { cookie } });
  assert.equal((await session.json()).authenticated, true);
  const admin = await get('/en/admin', 200, { headers: { cookie } });
  assert.ok(admin.headers.get('cache-control')?.includes('no-store'));
  await admin.arrayBuffer();
  const logout = await get('/api/v1/b2b/supplier/login', 200, { method: 'DELETE', headers: { origin } });
  assert.ok(logout.headers.getSetCookie().some((value) => /og_supplier_session=;/.test(value) && /Max-Age=0|Expires=Thu, 01 Jan 1970/i.test(value)), 'Supplier logout must expire its cookie');
  await get('/api/v1/admin/session', 403, { method: 'DELETE', headers: { origin: 'https://example.org', cookie } });

  // Missing persistence/transport cannot produce a false successful receipt.
  for (const path of ['/api/v1/inquiries', '/api/v1/b2b/leads', '/api/v1/privacy/requests', '/api/v1/corrections', '/api/v1/businesses/invalid/membership-checkout']) {
    await jsonPost(path, {}, 503);
  }

  const fragrance = await (await get('/en/products/perfume-oils')).text();
  assert.match(fragrance, /<h1[^>]*>Fragrance Oil Buying Guide<\/h1>/);
  assert.match(fragrance, /href="\/en\/products\/sample-sets"/);
  assert.match(fragrance, /href="https:\/\/aromasouq\.shop\/fragrance-oils"/);
  for (const match of fragrance.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(match[1]);
    const entries = data['@graph'] || [data];
    assert.ok(entries.every((entry) => !['Product', 'Offer'].includes(entry['@type'])));
  }
  const sampleGuide = await (await get('/en/products/sample-sets')).text();
  assert.match(sampleGuide, /href="\/en\/rfq\?family=perfume\+oil&amp;samples=yes"/);
  assert.match(sampleGuide, /href="https:\/\/aromasouq\.shop\/order-sample"/);
  for (const locale of ['en', 'ar']) {
    const uaeGuide = await (await get(`/${locale}/guides/buying/in/united-arab-emirates`)).text();
    assert.ok(uaeGuide.includes(`href="/${locale}/rfq?family=perfume+oil&amp;quantity=100+ml&amp;destination=United+Arab+Emirates"`));
    assert.ok(uaeGuide.includes(`href="/${locale}/products/perfume-oils"`));
    assert.ok(uaeGuide.includes(`href="/${locale}/products/sample-sets"`));
  }
  assert.ok(fragrance.includes('href="/en/guides/buying/in/united-arab-emirates"'));
  assert.ok(sampleGuide.includes('href="/en/guides/sourcing/wholesale-sample-plan"'));
  const samplePlan = await (await get('/en/guides/sourcing/wholesale-sample-plan')).text();
  assert.ok(samplePlan.includes('href="/en/products/sample-sets"'));
  const serviceGuide = await (await get('/en/guides/buying/in/costa-rica/white-label-perfume')).text();
  assert.ok(serviceGuide.includes('destination=Costa+Rica&amp;family=finished+perfume&amp;purpose=private+label'));
  const arabicMarket = await (await get('/ar/guides/buying/in/costa-rica')).text();
  assert.ok(arabicMarket.includes('href="/en/guides/buying/in/costa-rica/white-label-perfume"'));
  const filteredDirectory = await (await get('/en/directory?family=Perfume+oil')).text();
  assert.match(filteredDirectory, /<meta[^>]*name="robots"[^>]*content="noindex, follow"/);
  assert.match(filteredDirectory, /<link[^>]*rel="canonical"[^>]*href="[^"]+\/en\/directory"/);

  const sitemapResponse = await get('/sitemap.xml');
  const sitemap = await sitemapResponse.text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  const sitemapUrls = new Set(urls);
  const paths = urls.map((url) => new URL(url).pathname);
  assert.ok(paths.length > 600, 'Expected the complete published bilingual article sitemap');
  assert.equal(paths.length, new Set(paths).size, 'Duplicate sitemap destinations');
  let crawled = 0;
  if (process.argv.includes('--crawl')) {
    let next = 0;
    await Promise.all(Array.from({ length: 4 }, async () => {
      while (next < paths.length) {
        const index = next++;
        const path = paths[index];
        const response = await get(path);
        const body = await response.text();
        const canonical = body.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/);
        assert.ok(canonical, `${path}: missing canonical`);
        assert.equal(canonical[1], urls[index], `${path}: canonical mismatch`);
        assert.ok(!/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/.test(body), `${path}: sitemap contains a noindex page`);
        assert.doesNotMatch(response.headers.get('x-robots-tag') ?? '', /noindex/i, path);
        const expected = expectedLanguageLinks(urls[index], sitemapUrls);
        if (expected) assert.deepEqual(languageLinks(body), expected, `${path}: incorrect hreflang links`);
        for (const match of body.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
        crawled++;
      }
    }));
  }
  console.log(JSON.stringify({ success: true, httpChecks: checks, homepageHtmlBytes: homeBytes, sitemapUrls: paths.length, sitemapUrlsCrawled: crawled }, null, 2));
} finally {
  server.kill('SIGTERM');
  await new Promise((resolve) => { if (server.exitCode !== null) return resolve(); server.once('exit', resolve); setTimeout(() => { server.kill('SIGKILL'); resolve(); }, 3_000).unref(); });
}
