import translations from '../apps/web/src/data/arabic-editions.json' with {type:'json'};
import registry from '../apps/web/src/data/country_registry.json' with {type:'json'};
import editions from '../apps/web/src/data/destination-ar.json' with {type:'json'};
const readerPages=new Map(registry.filter(c=>Object.hasOwn(editions,c.iso2))
  .map(c=>['/ar/guides/buying/in/'+c.proposed_slug,c.iso2]));
import { isDeepStrictEqual } from 'node:util';
import {
  expectedLanguageLinks,
  languageLinks,
} from './search-language-links.mjs';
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
const ids = new Map(),
  anchors = new Map(),
  alternates = new Map(),
  redirects = [];
const origin = new URL(urls[0]).origin;
let images = 0, illustratedPages = 0, previewPages = 0, cacheablePages = 0;
const draftLinks = new Map();
const translatedPaths=new Map(Object.keys(translations).map(slug=>['/ar/guides/'+slug,slug]));
function inspect(path, html) {
  ids.set(
    path,
    new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1])),
  );
  const languages = new Map();
  for (const m of html.matchAll(/<link\s[^>]*rel="alternate"[^>]*>/gi)) {
    const lang = m[0].match(/hreflang="([^"]+)"/i)?.[1],
      href = m[0].match(/href="([^"]+)"/i)?.[1];
    if (lang && href && lang !== 'x-default')
      languages.set(lang, new URL(href, origin).pathname);
  }
  alternates.set(path, languages);
  for (const m of html.matchAll(/<a\s[^>]*?href="([^"]+)"/gi)) {
    const u = new URL(m[1].replaceAll('&amp;', '&'), origin + path);
    if (u.origin !== origin || u.pathname.startsWith('//')) continue;
    links.add(u.pathname);
    if (u.pathname.startsWith('/ar/guides/') && !sitemapUrls.has(origin + u.pathname)
        && sitemapUrls.has(origin + u.pathname.replace(/^\/ar\//, '/en/'))) {
      if (!readerPages.has(u.pathname) && !translatedPaths.has(u.pathname)) draftLinks.set(u.pathname, path);
    }
    if (u.hash && !u.search) anchors.set(u.pathname + u.hash, path);
  }
}
const sitemapUrls = new Set(urls);
const xmlLanguages = new Map();
for (const [,block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const url = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
  xmlLanguages.set(url,languageLinks(block.replaceAll('<xhtml:link','<link')));
}
for (const locale of ['en','ar']) {
  const res = await fetch(base+'/data/answers-'+locale+'.json',{redirect:'manual'});
  if (!res.ok || !res.headers.get('x-robots-tag')?.includes('noindex'))
    throw Error('Invalid answer feed response for '+locale+' '+res.status);
  const feed = await res.json();
  if (feed.language!==locale || !feed.count || feed.count!==feed.answers.length)
    throw Error('Invalid feed count or language');
  for (const row of feed.answers) {
    if (!sitemapUrls.has(row.url) || (row.alternate && !sitemapUrls.has(row.alternate)))
      throw Error('Unlisted answer or translation '+row.url);
  }
}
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
      const expected = expectedLanguageLinks(canonical, sitemapUrls);
      if (!isDeepStrictEqual(xmlLanguages.get(canonical),expected ?? {}))
        errors.push('incorrect XML hreflang');
      if (!isDeepStrictEqual(languageLinks(html), expected ?? {}))
        errors.push('incorrect hreflang');
      if (/noindex/i.test(r.headers.get('x-robots-tag') ?? ''))
        errors.push('noindex header');
      if (r.status !== 200) errors.push('HTTP ' + r.status);
      if (!html.includes('rel="canonical" href="' + canonical + '"'))
        errors.push('canonical');
      if (/<meta name="robots" content="[^"]*noindex/i.test(html))
        errors.push('noindex');
      if ((html.match(/<h1[ >]/g) || []).length !== 1) errors.push('h1 count');
      if ((html.match(/<main[ >]/g) || []).length !== 1) errors.push('main landmark count');
      if (html.includes('src="/images/hero-')) illustratedPages++;
      if (html.includes('property="og:image" content="' + origin + '/previews/')) previewPages++;
      if (/s-maxage=[1-9]/.test(r.headers.get('cache-control') || '')) cacheablePages++;
      for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
        images++;
        if (!/\swidth="[1-9]\d*"/.test(tag) || !/\sheight="[1-9]\d*"/.test(tag))
          errors.push('missing intrinsic dimensions ' + tag.match(/src="([^"]*)"/)?.[1]);
      }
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
      inspect(path, html);
      if (errors.length) issues.push({ path, errors });
    } catch (e) {
      issues.push({ path, error: String(e) });
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
for (const [target, from] of draftLinks) issues.push({ from, unpublishedArabicGuide: target });
for(const path of [...readerPages.keys(),...translatedPaths.keys()]) links.add(path);
const extra = [...links].filter((p) => !ids.has(p));
async function checkLinks() {
  while (extra.length) {
    const path = extra.pop();
    try {
      const r = await fetch(base + path, {
        redirect: 'manual',
        signal: AbortSignal.timeout(30000),
      });
      if(translatedPaths.has(path)){
        const html=await r.clone().text();
        if(r.status!==200 || !html.includes('data-translation="'+translatedPaths.get(path)+'"')
          || !/<meta[^>]*name="robots"[^>]*noindex/i.test(html))
          issues.push({path,error:'Translated edition missing or unexpectedly indexable'});
      }
      if (readerPages.has(path)) {
        const html=await r.clone().text();
        if (r.status!==200 || !html.includes('data-destination="'+readerPages.get(path)+'"')
            || !/<meta[^>]*name="robots"[^>]*noindex/i.test(html))
          issues.push({path,error:'Arabic preview missing or unexpectedly indexable'});
      }
      if (r.status >= 300 && r.status < 400)
        redirects.push({ path, to: r.headers.get('location') });
      else if (r.status !== 200) issues.push({ path, status: r.status });
      else if (r.headers.get('content-type')?.includes('text/html'))
        ids.set(
          path,
          new Set(
            Array.from(
              (await r.text()).matchAll(/\sid="([^"]+)"/g),
              (m) => m[1],
            ),
          ),
        );
      if (!r.bodyUsed) await r.body?.cancel();
    } catch (e) {
      issues.push({ path, error: String(e) });
    }
  }
}
await Promise.all(Array.from({ length: 4 }, checkLinks));
for (const [href, from] of anchors) {
  const u = new URL(href, origin);
  if (
    ids.has(u.pathname) &&
    !ids.get(u.pathname).has(decodeURIComponent(u.hash.slice(1)))
  )
    issues.push({ from, missingAnchor: href });
}
for (const [path, langs] of alternates)
  for (const [lang, target] of langs) {
    if (
      !alternates.has(target) ||
      ![...alternates.get(target).values()].includes(path)
    )
      issues.push({ path, lang, nonreciprocal: target });
  }
console.log(
  JSON.stringify(
    {
      pages: urls.length,
      linkedPaths: links.size,
      images, illustratedPages, previewPages, cacheablePages,
      fragments: anchors.size,
      redirects,
      issues,
    },
    null,
    2,
  ),
);
if (issues.length) process.exitCode = 1;
