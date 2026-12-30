import {arabicReleaseDate} from '../lib/arabic-release.ts';
import {localGuides,compiledOn} from '../lib/local-buying.ts';
import { answerUpdated } from '../lib/search-copy.ts';
import { SITE_URL } from '@/lib/metadata';
import { MetadataRoute } from 'next';
import { publishableBusinesses, seed } from '@/lib/data';
import {
  ARABIC_HUMAN_REVIEW_COMPLETE,
  arabicDecision,
  articlePath,
  listReviewedArticles,
  isIndexableInLocale,
} from '@/lib/articles';
import { isPublishedPath, normalizePath } from '@/lib/route-resolver';

/**
 * The sitemap.
 *
 * A sitemap is an explicit promise that every URL in it resolves and is
 * worth indexing. Two corrections over the previous version:
 *
 * 1. It publishes only what is genuinely published. The manifest's 772
 *    routes are route *candidates* — every one of them still carries
 *    `content_status: "Research/planning; no finished article supplied"`.
 *    Publishing them produced 572 URLs that returned 404.
 *
 * 2. It publishes only what is genuinely worth indexing. The 249
 *    territory pages are ISO registry records: they establish that a
 *    place exists and is a valid destination for a customs form, and
 *    nothing about agarwood. They remain reachable and honest, but they
 *    are not answers, so they are not offered to search engines as
 *    answers. The same reasoning applies to the research briefs.
 *
 * Every URL below is checked against the published-route resolver, so
 * the sitemap and the app cannot disagree about what exists.
 */

/** The static pages the site serves and that are worth indexing. */
const STATIC_PAGES: string[] = [
  '/en',
  '/en/guides',
  '/en/site-index',
  '/en/glossary',
  '/en/products',
  '/en/directory',
  '/en/directory/brands',
  '/en/directory/map',
  '/en/world', '/en/research', '/en/faq', '/en/services',
  '/en/sourcing',
  '/en/rfq',
  '/en/membership',
  '/en/for-businesses',
  '/en/for-businesses/perfume-manufacturing',
  '/en/contact',
  // The public market-data surface: the visual face of the price-observation
  // baseline. It is a real, static page (not a dynamic route), so it is
  // indexable and belongs in the sitemap alongside the other shells.
  '/en/market', '/en/market/uae', '/en/market/saudi-arabia', '/en/community', '/en/tools', '/en/compare',
  // The B2B wholesale portal's public pages: the landing, the quick
  // requirement form, and the supplier storefront index. The per-buyer
  // receipts (/b2b/quote/<id>) and the supplier console (/b2b/supplier)
  // are dynamic/gated and are deliberately not listed.
  '/en/b2b',
  '/en/b2b/quote',
  '/en/b2b/suppliers',
  '/en/policies',
  '/en/privacy',
  '/en/corrections',
  // The eleven public policy and legal pages. The audit found every one
  // of them returning 404 while the manifest declared them published.
  '/en/about',
  '/en/about/ownership',
  '/en/editorial-policy',
  '/en/verification',
  '/en/directory/how-it-works',
  '/en/directory/ranking-policy',
  '/en/terms',
  '/en/cookies',
  '/en/accessibility',
  '/en/advertising',
  '/en/how-supplier-matching-works',
];

/**
 * The Arabic tree.
 *
 * An Arabic page is published only where the Arabic version actually
 * exists. The article layer carries a reviewed Arabic body for every
 * published article, so the Arabic encyclopedia is real; the static
 * Arabic pages are published because their shells are translated.
 */
const ARABIC_STATIC_PAGES: string[] = [
  '/ar',
  '/ar/guides',
  '/ar/site-index',
  '/ar/glossary',
  '/ar/products',
  '/ar/directory',
  '/ar/directory/brands',
  '/ar/directory/map',
  '/ar/world', '/ar/research', '/ar/faq', '/ar/services',
  '/ar/sourcing',
  '/ar/rfq',
  '/ar/membership',
  '/ar/for-businesses',
  '/ar/for-businesses/perfume-manufacturing',
  '/ar/contact',
  // The Arabic market-data surface, mirroring the English shell.
  '/ar/market', '/ar/market/uae', '/ar/market/saudi-arabia', '/ar/community', '/ar/tools', '/ar/compare',
  // The B2B wholesale portal's public pages, mirroring the English tree.
  '/ar/b2b',
  '/ar/b2b/quote',
  '/ar/b2b/suppliers',
  '/ar/policies',
  '/ar/privacy',
  '/ar/corrections',
  '/ar/about',
  '/ar/about/ownership',
  '/ar/editorial-policy',
  '/ar/verification',
  '/ar/directory/how-it-works',
  '/ar/directory/ranking-policy',
  '/ar/terms',
  '/ar/cookies',
  '/ar/accessibility',
  '/ar/advertising',
  '/ar/how-supplier-matching-works',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const urls: MetadataRoute.Sitemap = [];
  const seen = new Map<string, MetadataRoute.Sitemap[number]>();

  function push(path: string, reviewedOn?: string) {
    const clean = normalizePath(path);
    if (!clean || !isPublishedPath(clean)) return;
    const previous = seen.get(clean);
    if (previous) {
      if (reviewedOn && (!previous.lastModified || Date.parse(reviewedOn) > Date.parse(String(previous.lastModified)))) {
        previous.lastModified = reviewedOn;
      }
      return;
    }
    const entry = {
      url: SITE_URL + clean,
      ...(reviewedOn ? { lastModified: reviewedOn } : {}),
    };
    seen.set(clean, entry);
    urls.push(entry);
  }

  const locales = ARABIC_HUMAN_REVIEW_COMPLETE ? ['en', 'ar'] : ['en'];
  STATIC_PAGES.forEach((path) => push(path));
  if (ARABIC_HUMAN_REVIEW_COMPLETE) ARABIC_STATIC_PAGES.forEach((path) => push(path));

  for (const note of localGuides) {
    const modified = answerUpdated(note.slug, 'en') || compiledOn;
    if(note.indexable) push(note.href,modified > compiledOn ? modified : compiledOn);
    if(ARABIC_HUMAN_REVIEW_COMPLETE && note.indexableAr) push(note.hrefAr,[note.aiReleased?arabicReleaseDate:compiledOn,answerUpdated(note.slug,'ar') || ''].sort().at(-1));
  }
  const articles = listReviewedArticles();
  const businesses = publishableBusinesses.filter((business) => business.publishable && business.isDirectoryRecord);
  for (const locale of locales) {
    for (const article of articles) {
      if (isIndexableInLocale(article, locale)) push(articlePath(locale, article.slug), [answerUpdated(article.slug, locale) || article.reviewedOn,locale==='ar' ? arabicDecision(article)?.date || '' : ''].sort().at(-1));
    }
    for (const business of businesses) {
      push(`/${locale}/directory/${business.slug}`);
      push(`/${locale}/directory/${business.slug}/verification`);
      push(`/${locale}/b2b/suppliers/${business.slug}`);
    }
  }

  // Production release d48a6ff added contextual navigation to retail guides
  // and reviewed articles. Keep this fixed to the actual release date.
  // Access advisories have no reading links. Never promote their dates.
  const navigationReleased = '2026-12-30';
  const advisories = new Set<string>(localGuides.filter(g => !g.retail)
    .flatMap(g => [g.href, g.hrefAr]));
  for (const row of urls) {
    const path = new URL(row.url).pathname;
    if (!/^\/(en|ar)\/(site-index$|guides\/)/.test(path) || advisories.has(path)) continue;
    if (!row.lastModified || Date.parse(String(row.lastModified)) < Date.parse(navigationReleased)) {
      row.lastModified = navigationReleased;
    }
  }

  const included = new Set(urls.map(row => row.url));
  for (const row of urls) {
    const path = new URL(row.url).pathname;
    if (!/^\/(en|ar)(?:\/|$)/.test(path)) continue;
    const en = SITE_URL + '/en' + path.slice(3);
    const ar = SITE_URL + '/ar' + path.slice(3);
    if (included.has(en) && included.has(ar)) {
      row.alternates = { languages: { en, ar, 'x-default': en } };
    }
  }
  // Translated slugs may differ. Pair only reviewed routes already in the sitemap.
  function pair(english: string, arabic: string) {
    const left = seen.get(normalizePath(english) || '');
    const right = seen.get(normalizePath(arabic) || '');
    if (!left || !right || left === right) return;
    const languages = { en: left.url, ar: right.url, 'x-default': left.url };
    left.alternates = right.alternates = { languages };
  }
  if (ARABIC_HUMAN_REVIEW_COMPLETE) {
    for (const guide of localGuides) {
      if (guide.indexable && guide.indexableAr) pair(guide.href, guide.hrefAr);
    }
    for (const article of articles) {
      if (isIndexableInLocale(article, 'en') && isIndexableInLocale(article, 'ar')) {
        pair(articlePath('en', article.slug), articlePath('ar', article.slug));
      }
    }
  }
  return urls;
}

/**
 * The territory pages are reachable but not indexed.
 *
 * They are listed here so the reason is recorded in one place rather
 * than being re-decided by each consumer of the route manifest.
 */
export const NON_INDEXABLE_TERRITORY_COUNT = (seed.countries as any[]).length;
