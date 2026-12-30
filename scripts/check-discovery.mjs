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
const alternates = new Map();
for (const [,entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const url = new URL(entry.match(/<loc>(.*?)<\/loc>/)[1]);
  assert.equal(url.origin,home);
  assert.equal(url.href,home+url.pathname);
  assert.ok(!pages.has(url.pathname),'Duplicate '+url.pathname);
  const date = entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
  if (date) assert.ok(Date.parse(date)<=Date.now(),url.pathname);
  const pair = new Map();
  for (const [,lang,href] of entry.matchAll(/<xhtml:link\b[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/g)) {
    const target = new URL(href);
    assert.equal(target.href,home+target.pathname);
    assert.ok(!pair.has(lang),'Duplicate alternate '+lang+' on '+url.pathname);
    pair.set(lang,target.pathname);
  }
  if (pair.size) alternates.set(url.pathname,pair);
  pages.set(url.pathname,date);
}
for (const [path,pair] of alternates) {
  assert.equal(pair.get(path.split('/')[1]),path,'Missing self alternate '+path);
  assert.equal(pair.get('x-default'),pair.get('en'),path);
  for (const lang of ['en','ar']) {
    const target = pair.get(lang);
    assert.ok(pages.has(target),'Missing alternate '+target+' for '+path);
    assert.deepEqual(alternates.get(target),pair,'Nonreciprocal alternate '+path);
  }
}
for (const locale of ['en','ar']) {
  const prefix = '/'+locale;
  const index = prefix+'/site-index';
  assert.ok(pages.get(index)>=release,index);
  const html = await read(index);
  for (const service of ['', '/fragrance-oils']) {
    const path = prefix+'/guides/buying/in/united-arab-emirates'+service;
    const guide = await read(path);
    const comparisons = guide.match(/<nav\b[^>]*data-reading="true"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(comparisons,path);
    const destinations = [...comparisons.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(destinations).size,2,path);
    for (const target of destinations) {
      assert.ok(pages.has(target),target);
      assert.ok(['kuwait','oman','saudi-arabia','qatar','bahrain'].some(
        country=>target===prefix+'/guides/buying/in/'+country+service),target);
    }
  }
  const footer = html.match(/<footer\b[^>]*class="site-footer"[^>]*>([\s\S]*?)<\/footer>/)?.[1];
  assert.ok(footer,'Missing site footer on '+index);
  for (const region of ['india/assam','cambodia/koh-kong']) {
    const path = prefix+'/guides/origins/'+region;
    assert.ok(pages.has(path),'Missing origin in sitemap '+path);
    assert.ok(footer.includes('href="'+path+'"'),'Missing footer link '+path);
    const guide = await read(path);
    assert.ok(guide.includes('rel="canonical" href="'+home+path+'"'),path);
    assert.doesNotMatch(guide,/<meta\b[^>]*name="(?:robots|googlebot)"[^>]*content="[^"]*noindex/i,path);
  }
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
    const mode = suffix.includes('/buying/') ? 'true' : 'topic';
    assert.ok((await read(path)).includes('data-reading="'+mode+'"'),path);
  }
}
console.log('Verified both indexes against',pages.size,'sitemap entries.');
