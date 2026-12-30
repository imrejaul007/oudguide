// Run with Node 20+ after deployment. Read-only checks of public pages.
import assert from 'node:assert/strict';
const home = 'https://www.oudguide.com';
const release = '2026-12-30';

async function read(path) {
  const response = await fetch(home+path, {redirect:'manual',signal:AbortSignal.timeout(30000)});
  assert.equal(response.status,200,path);
  assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i,path);
  return response.text();
}

const xml = await read('/sitemap.xml');
const pages = new Map();
for (const [,entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const url = new URL(entry.match(/<loc>(.*?)<\/loc>/)[1]);
  assert.equal(url.origin,home);
  assert.equal(url.href,home+url.pathname);
  assert.ok(!pages.has(url.pathname),'Duplicate '+url.pathname);
  const date = entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
  if (date) assert.ok(Date.parse(date)<=Date.now(),url.pathname);
  pages.set(url.pathname,date);
}
for (const locale of ['en','ar']) {
  const prefix = '/'+locale;
  const index = prefix+'/site-index';
  assert.ok(pages.get(index)>=release,index);
  const html = await read(index);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main,index);
  const links = new Set([...main.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(m=>m[1]));
  for (const path of pages.keys()) {
    if (path!==index && (path===prefix||path.startsWith(prefix+'/'))) assert.ok(links.has(path),path);
  }
  for (const path of links) if (path.startsWith('/')) assert.ok(pages.has(path),path);
  for (const suffix of ['/guides/origins/bhutan','/guides/buying/in/italy']) {
    const path = prefix+suffix;
    assert.ok(pages.get(path)>=release,path);
    assert.match(await read(path),/<nav\b[^>]*data-reading="true"/,path);
  }
}
console.log('Verified both indexes against',pages.size,'sitemap entries.');
