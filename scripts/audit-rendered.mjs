// Run against a local production build. No remote links are requested.
const base = process.argv[2] || 'http://127.0.0.1:3000';
if (!['localhost', '127.0.0.1'].includes(new URL(base).hostname))
  throw Error('Use a local server');
const xml = await (await fetch(base + '/sitemap.xml')).text();
const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
if (!urls.length || new Set(urls).size !== urls.length)
  throw Error('Empty or duplicate sitemap');
const issues = [],
  links = new Set(),
  titles = new Map();
let i = 0;
async function worker() {
  while (i < urls.length) {
    const canonical = urls[i++],
      path = new URL(canonical).pathname;
    try {
      const r = await fetch(base + path, {
        redirect: 'manual',
        signal: AbortSignal.timeout(45000),
      });
      const html = await r.text(),
        errors = [];
      if (r.status !== 200) errors.push('HTTP ' + r.status);
      if (!html.includes('rel="canonical" href="' + canonical + '"'))
        errors.push('canonical');
      if (/<meta name="robots" content="[^"]*noindex/i.test(html))
        errors.push('noindex');
      if ((html.match(/<h1[ >]/g) || []).length !== 1) errors.push('h1 count');
      const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
      if (!title) errors.push('missing title');
      else if (titles.has(title))
        errors.push('same title as ' + titles.get(title));
      else titles.set(title, path);
      if (!html.includes('name="description"')) errors.push('description');
      for (const m of html.matchAll(
        /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs,
      ))
        JSON.parse(m[1]);
      for (const m of html.matchAll(/<a\s[^>]*?href="(\/[^"?#]*)/g))
        links.add(m[1]);
      if (errors.length) issues.push({ path, errors });
    } catch (e) {
      issues.push({ path, error: String(e) });
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
console.log(
  JSON.stringify(
    { pages: urls.length, linkedPaths: links.size, issues },
    null,
    2,
  ),
);
if (issues.length) process.exitCode = 1;
