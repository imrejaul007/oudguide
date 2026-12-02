/** Read-only checks for the deployed sourcing journey and optional CrUX measurements. */
import { expectedLanguageLinks, languageLinks } from './search-language-links.mjs';

const site = 'https://www.oudguide.com';
const priorityPaths = ['', '/products', '/products/perfume-oils',
  '/guides/buying/in/united-arab-emirates', '/products/sample-sets', '/b2b', '/b2b/quote', '/rfq']
  .flatMap((path) => ['/en' + path, '/ar' + path]);
const fieldMetrics = ['LARGEST_CONTENTFUL_PAINT_MS', 'INTERACTION_TO_NEXT_PAINT', 'CUMULATIVE_LAYOUT_SHIFT_SCORE'];
const fetchPage = (url) => fetch(url, { signal: AbortSignal.timeout(30_000), redirect: 'manual' });

const [sitemapResponse, robotsResponse] = await Promise.all([
  fetchPage(site + '/sitemap.xml'), fetchPage(site + '/robots.txt'),
]);
const robots = await robotsResponse.text();
const robotsSitemaps = [...robots.matchAll(/^sitemap:\s*(\S+)\s*$/gim)].map((match) => match[1]);
const urls = [...(await sitemapResponse.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const locations = new Set(urls);
const pages = await Promise.all(priorityPaths.map(async (path) => {
  const url = site + path;
  const response = await fetchPage(url);
  const html = await response.text();
  const alternates = languageLinks(html);
  const expected = expectedLanguageLinks(url, locations);
  return {
    path,
    http: response.status,
    declaredCanonical: html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1] ?? null,
    indexBlocked: /noindex/i.test(response.headers.get('x-robots-tag') ?? '') ||
      /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html),
    inSitemap: locations.has(url),
    alternates,
    validLanguageLinks: !expected || Object.entries(expected).every(([language, href]) => alternates[language] === href),
  };
}));

async function mobileFieldData(path) {
  const endpoint = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  endpoint.searchParams.set('url', site + path);
  endpoint.searchParams.set('strategy', 'mobile');
  if (process.env.PAGESPEED_API_KEY) endpoint.searchParams.set('key', process.env.PAGESPEED_API_KEY);
  try {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(75_000) });
    if (!response.ok) return { path, status: 'unavailable', http: response.status };
    const result = await response.json();
    const read = (experience) => Object.fromEntries(fieldMetrics.map((metric) => [
      metric, experience?.metrics?.[metric]?.percentile ?? null,
    ]));
    return { path, page: read(result.loadingExperience), origin: read(result.originLoadingExperience) };
  } catch {
    return { path, status: 'request-failed' };
  }
}

const field = process.argv.includes('--field')
  ? await Promise.all(['/en', '/en/products/perfume-oils', '/en/b2b'].map(mobileFieldData))
  : undefined;
console.log(JSON.stringify({
  checkedAt: new Date().toISOString(),
  site,
  robots: { http: robotsResponse.status, sitemaps: robotsSitemaps },
  sitemap: { http: sitemapResponse.status, total: urls.length, duplicates: urls.length - locations.size },
  pages,
  mobileFieldData: field,
}, null, 2));
if (!robotsResponse.ok || !robotsSitemaps.includes(site + '/sitemap.xml') ||
    !sitemapResponse.ok || urls.length !== locations.size ||
    pages.some((page) => page.http !== 200 || page.declaredCanonical !== site + page.path || page.indexBlocked || !page.inSitemap || !page.validLanguageLinks)) {
  process.exitCode = 1;
}
