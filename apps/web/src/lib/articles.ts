import {inArabicRelease,arabicVersionDate} from './arabic-release.ts';
import {reviewStatus} from './destination-review.ts';
import articleDecisions from '../data/article-reviews.json' with {type:'json'};
import {resolveSources} from '../data/articles/sources.ts';
import {hasReaderEdition,translatedSections} from '../data/articles/arabic-editions.ts';
import { searchCopy } from './search-copy.ts';
/**
 * The content layer.
 *
 * OG-A01's core defect was structural: the route manifest held 772 route
 * *candidates*, every one of them marked
 * `content_status: "Research/planning; no finished article supplied"`, and
 * the guide renderer served one hard-coded fallback article for all of
 * them. The titles changed; the answer did not.
 *
 * This module separates the two things that were conflated:
 *
 *   - A route candidate is a plan. It lives in `route_manifest.json` and
 *     its `index_state` decides whether it may be published.
 *   - An article is a reviewed body. It lives under `data/articles/` and
 *     must carry a reviewer, a date, sources with explicit scope, and its
 *     own limitations.
 *
 * A path is published only when BOTH are true: the manifest publishes the
 * route, and a reviewed article exists for it. Everything else is a
 * candidate, and candidates are not linked, not indexed, and not served as
 * finished content.
 */

import type { Article, ArticleKind, ArticleSource } from '../data/articles/types.ts';
import { seed } from './data.ts';
import { englishArticleEditions } from '../data/articles/english-editions.ts';
import { articles, pendingArabicReviewSlugs } from '../data/articles/index.ts';


export type { Article, ArticleKind, ArticleSource, ArticleSection, ArticleRelated } from '../data/articles/types.ts';

/** Locales the site publishes. */
export const SUPPORTED_LOCALES = ['en', 'ar'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export function isSupportedLocale(locale: string): locale is SupportedLocale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(locale);
}

/**
 * Normalise a locale to one the site publishes.
 *
 * The middleware used to accept any first path segment and prefix it with
 * `/en`, so `/%24/directory/al-mutalib-perfumes` became
 * `/en/%24/directory/al-mutalib-perfumes` — a URL with a literal `$24`
 * segment that can never match a route (OG-A17). Only the two real locales
 * are recognised; anything else is not a locale.
 */
export function normaliseLocale(raw: string | undefined | null): SupportedLocale {
  const value = String(raw ?? '').trim().toLowerCase();
  return value === 'ar' ? 'ar' : 'en';
}

/** Every article in the content layer, reviewed or draft. */
export function listArticles(kind?: ArticleKind): Article[] {
  return kind ? articles.filter((a) => a.kind === kind) : [...articles];
}

/** Articles with a finished, reviewed body. */
export function listReviewedArticles(): Article[] {
  return articles.filter((a) => a.state === 'reviewed');
}

/** Research briefs. Published as clearly-labelled, non-indexable drafts. */
export function listDraftArticles(): Article[] {
  return articles.filter((a) => a.state === 'draft');
}

/**
 * Look up an article by its content-layer slug (no leading slash).
 */
export function getArticle(slug: string): Article | null {
  const key = normaliseSlug(slug);
  return articles.find((a) => a.slug === key) ?? null;
}

export function normaliseSlug(slug: string): string {
  return String(slug ?? '')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .trim();
}

/**
 * Look up an article by its public path, in either locale.
 */
export function getArticleByPath(path: string): Article | null {
  const match = String(path ?? '').match(
    /^\/(?:en|ar)\/(guides|glossary|products)\/([^?#]+)/i
  );
  if (!match) return null;

  const section = match[1].toLowerCase();
  const rest = normaliseSlug(match[2]);
  const slug = section === 'guides' ? rest : `${section}/${rest}`;
  return getArticle(slug);
}

/**
 * The section an article belongs to, which is also its path prefix.
 *
 * The encyclopedia lives under `/guides/`. A glossary term and a product
 * family do not: the manifest puts them at `/glossary/{term}` and
 * `/products/{family}`, and those are the paths the site promised. The
 * guides catch-all used to serve them as well, which gave every term and
 * every family two URLs, one body, and two different canonicals.
 */
export function articleSection(slug: string): 'guides' | 'glossary' | 'products' {
  const clean = normaliseSlug(slug);
  if (clean === 'glossary' || clean.startsWith('glossary/')) return 'glossary';
  if (clean === 'products' || clean.startsWith('products/')) return 'products';
  return 'guides';
}

/**
 * The canonical path for an article, without a trailing slash.
 */
export function articlePath(locale: string, slug: string): string {
  const clean = normaliseSlug(slug);
  const section = articleSection(clean);

  if (section === 'guides') return `/${locale}/guides/${clean}`;
  if (clean === section) return `/${locale}/${section}`;
  return `/${locale}/${section}/${clean.slice(section.length + 1)}`;
}

/**
 * True when the article may appear in the sitemap, in navigation, and in
 * the indexable set.
 *
 * A draft is never indexable. It is not in the sitemap and it is not
 * linked from a public index — it is reachable by direct URL only, and
 * renders with a `noindex` directive so a crawler that finds it elsewhere
 * is told not to index it.
 */
export function isIndexable(article: Article | null): boolean {
  return Boolean(article && article.state === 'reviewed');
}


/**
 * The manifest record for a guide path, if the manifest declares it.
 *
 * The manifest is a register of route *candidates*. Every one of its
 * records carries `content_status: "Research/planning; no finished
 * article supplied"`, which is exactly what a research brief is: a
 * declared question with the evidence still to be collected.
 */
export function manifestRouteFor(slug: string): any | null {
  const key = normaliseSlug(slug);
  const routes = seed.routes as any[];
  const withSlash = `/en/guides/${key}/`;
  const withoutSlash = `/en/guides/${key}`;
  return (
    routes.find((r: any) => r.path === withSlash || r.path === withoutSlash) ?? null
  );
}

/**
 * A guide path that has no reviewed article.
 *
 * These are the manifest's candidate routes that have not been written
 * yet. They are served as research briefs: the question the page is
 * meant to answer, the scope it will cover, and the evidence that still
 * has to be gathered. A brief states its own status; it never presents
 * planning metadata as a finished article.
 */
export function getBrief(slug: string): {
  slug: string;
  record: any;
} | null {
  const key = normaliseSlug(slug);
  const article = getArticle(key);
  if (article) return null;

  const record = manifestRouteFor(key);
  if (!record) return null;

  // Only the editorial families have a brief worth showing. A directory
  // filter path is not a writing project.
  const BRIEFABLE = new Set([
    'Editorial guide',
    'Editorial hub',
    'Origin country',
    'Origin region',
    'Destination buying guide',
    'Origin comparison',
    'Trade terminology',
  ]);
  if (!BRIEFABLE.has(record.family)) return null;

  return { slug: key, record };
}

/**
 * The count of published articles against research briefs.
 *
 * The encyclopedia's own coverage, stated the same way the directory
 * states its own: what is finished, and what is still in progress.
 */
export function articleCounts(): { reviewed: number; briefs: number } {
  let briefs = 0;
  for (const route of seed.routes as any[]) {
    if (!BRIEFABLE_FAMILIES.has(route.family)) continue;
    const slug = manifestPathToSlug(route.path);
    if (slug === null) continue;
    if (slug && getArticle(slug)) continue;
    briefs++;
  }
  return { reviewed: listReviewedArticles().length, briefs };
}

/**
 * The content-layer slug a manifest path names, or null when the path
 * is not an article path at all.
 *
 * The manifest declares a route under one of three article sections:
 * `/en/guides/{slug}` for the encyclopedia, `/en/glossary/{term}` for the
 * terminology, and `/en/products/{family}` for the product families. The
 * brief count has to resolve all three, or it reports a written page as
 * an unwritten brief — which is how a coverage number becomes wrong
 * without anything failing.
 */
export function manifestPathToSlug(path: string): string | null {
  const clean = String(path ?? '').split('#')[0].split('?')[0].replace(/\/+$/, '');
  const match = clean.match(/^\/(?:en|ar)\/(.*)$/);
  if (!match) return null;

  const rest = match[1];
  if (rest === 'guides') return '';
  if (rest.startsWith('guides/')) return rest.slice('guides/'.length);
  if (rest === 'glossary') return 'glossary';
  if (rest.startsWith('glossary/')) return rest;
  if (rest === 'products') return 'products';
  if (rest.startsWith('products/')) return rest;
  return null;
}

const BRIEFABLE_FAMILIES = new Set([
  'Editorial guide',
  'Editorial hub',
  'Origin country',
  'Origin region',
  'Destination buying guide',
  'Origin comparison',
  'Trade terminology',
  'Product family',
]);

// The site-wide release flag and the individual Arabic review queue both apply.
// New translations awaiting editorial clearance stay out of discovery feeds.
export const ARABIC_HUMAN_REVIEW_COMPLETE = true;

type Approval={digest:string;date:string;reviewer:string;evidence:string};
const decisions:Record<string,Approval>=articleDecisions;

// Bind the editor's decision to the specific edition, including search copy.
export function arabicDecision(article:Article){
  if(!pendingArabicReviewSlugs.has(article.slug)||!hasReaderEdition(article.slug))return;
  const sections=articleSections(article,'ar');
  if(!article.titleAr?.trim()||!article.directAnswerAr?.trim()||!article.summaryAr?.trim()||
    !sections.length||sections.some(s=>!s.headingAr?.trim()||!s.bodyAr?.length||s.bodyAr.some(p=>!p.trim())))return;
  const row=Object.hasOwn(decisions,article.slug)?decisions[article.slug]:undefined;
  const status=reviewStatus('article:'+article.slug,{
    article,sections,search:searchCopy[article.slug],original:englishArticleEditions[article.slug],
    sources:resolveSources(article.sourceIds)
  },row??null);
  const aiReleased=!status.approved && !row && inArabicRelease('article:'+article.slug,status.digest);
  return {...status,aiReleased,date:status.approved?row?.date:aiReleased?arabicVersionDate(status.digest):undefined,reviewer:status.approved?row?.reviewer:undefined};
}
export function isIndexableInLocale(article: Article | null, locale: string): boolean {
  if (!isIndexable(article)) return false;
  if (locale === 'ar'){
    if(!ARABIC_HUMAN_REVIEW_COMPLETE)return false;
    if(!pendingArabicReviewSlugs.has(article!.slug))return true;
    const decision=arabicDecision(article!);
    return Boolean(decision?.approved || decision?.aiReleased);
  }
  return true;
}

/**
 * The locale-aware title of an article.
 */
export function articleSections(article: Article, locale: string) {
  if (locale === 'ar' && hasReaderEdition(article.slug)){
    const current=englishArticleEditions[article.slug]?.sections??article.sections;
    return translatedSections(article.slug,current);
  }
  if (locale === 'ar') return article.sections.filter((section) => !section.englishOnly);

  const edition = englishArticleEditions[article.slug];
  if (!edition) return article.sections;

  return article.dataset ? [...article.sections, ...edition.sections] : edition.sections;
}

export function articleTitle(article: Article, locale: string): string {
  const copy = searchCopy[article.slug]?.[locale]?.[0];
  if (copy && !article.slug.startsWith('glossary/')) return copy;
  if (locale === 'ar' && article.titleAr) return article.titleAr;
  return (locale === 'en' ? englishArticleEditions[article.slug]?.title : undefined) ?? article.title;
}

export function articleH1(article: Article, locale: string): string {
  const copy = searchCopy[article.slug]?.[locale]?.[0];
  if (copy && !article.slug.startsWith('glossary/')) return copy;
  if (locale === 'ar' && article.h1Ar) return article.h1Ar;
  return (locale === 'en' ? englishArticleEditions[article.slug]?.title : undefined) ?? article.h1;
}

export function articleSummary(article: Article, locale: string): string {
  const copy = searchCopy[article.slug]?.[locale]?.[1];
  if (copy) return copy;
  if (locale === 'ar' && article.summaryAr) return article.summaryAr;
  return (locale === 'en' ? englishArticleEditions[article.slug]?.summary : undefined) ?? article.summary;
}

/**
 * The direct answer — the paragraph that exists to be the answer to the
 * page's question. OG-A01's acceptance test compares these between pages.
 */
export function articleDirectAnswer(article: Article, locale: string): string {
  const copy = searchCopy[article.slug]?.[locale]?.[2];
  if (copy) return copy;
  if (locale === 'ar' && article.directAnswerAr) return article.directAnswerAr;
  if (locale === 'en' && !article.dataset) {
    return englishArticleEditions[article.slug]?.directAnswer ?? article.directAnswer;
  }
  return article.directAnswer;
}

export function articleLimitations(article: Article, locale: string): string {
  if (locale === 'ar' && article.limitationsAr) return article.limitationsAr;
  return article.limitations;
}

// A site-wide role cannot establish who reviewed an individual article.
export function articleReviewer(article: Article, locale: string): string {
  if (locale === 'ar') return article.reviewerAr || 'فريق تحرير دليل العود';
  return article.reviewer;
}

export function articleReviewMethod(article: Article, locale: string): string {
  if (locale === 'ar' && article.reviewMethodAr) return article.reviewMethodAr;
  return article.reviewMethod;
}

/**
 * The related articles of a page, resolved against the content layer.
 *
 * A related link whose target does not exist as a reviewed article is
 * dropped rather than rendered: the audit found related-content cards
 * pointing at unpublished candidates, which is how broken internal links
 * reached the public site in the first place (OG-A02, OG-A14).
 */
export function resolvedRelated(article: Article, locale: string): Array<{
  slug: string;
  label: string;
  href: string;
  summary: string;
}> {
  const out: Array<{ slug: string; label: string; href: string; summary: string }> = [];

  const originalLinks = article.related ?? [];
  const editionLinks = locale === 'en' ? englishArticleEditions[article.slug]?.related ?? [] : [];
  const links = new Map(originalLinks.map((link) => [link.slug, link]));
  for (const link of editionLinks) links.set(link.slug, link);
  for (const rel of links.values()) {
    // Country guides link to relevant services and the disclosed catalogue, without a rotating house promotion.
    if (article.slug.startsWith('buying/in/') && rel.slug.startsWith('fragrance/') &&
        (rel.slug.endsWith('-catalog-guide') || rel.slug.endsWith('seven-fragrance-oil-houses'))) continue;
    const target = getArticle(rel.slug);
    if (!target) continue;
    if (!isIndexableInLocale(target, locale)) continue;

    out.push({
      slug: target.slug,
      label: locale === 'ar' ? rel.labelAr || articleTitle(target, locale) : rel.label,
      href: articlePath(locale, target.slug),
      summary: articleSummary(target, locale),
    });
  }

  return out;
}

/**
 * The published children of a hub, in the order the hub lists them.
 */
export function hubChildren(article: Article, locale: string): Array<{
  slug: string;
  label: string;
  blurb: string;
  href: string;
}> {
  const out: Array<{ slug: string; label: string; blurb: string; href: string }> = [];

  for (const child of article.children ?? []) {
    const target = getArticle(child.slug);
    if (!target || !isIndexableInLocale(target, locale)) continue;

    out.push({
      slug: target.slug,
      label: locale === 'ar' ? child.labelAr || articleTitle(target, locale) : child.label,
      blurb: locale === 'ar' ? child.blurbAr || articleSummary(target, locale) : child.blurb,
      href: articlePath(locale, target.slug),
    });
  }

  // Retain curated order, then include every other published term or family.
  if (article.slug === 'glossary' || article.slug === 'products') {
    const seen = new Set(out.map(row => row.href));
    for (const entry of listReviewedArticles()) {
      if (!entry.slug.startsWith(article.slug + '/') || !isIndexableInLocale(entry, locale)) continue;
      const href = articlePath(locale, entry.slug);
      if (seen.has(href)) continue;
      seen.add(href);
      out.push({slug: entry.slug, href, label: articleTitle(entry, locale), blurb: articleSummary(entry, locale)});
    }
  }
  return out;
}

/**
 * The breadcrumb trail for an article: Home › Encyclopedia › hub › article.
 */
export function articleBreadcrumbs(
  article: Article,
  locale: string
): Array<{ label: string; href: string }> {
  const section = articleSection(article.slug);

  const crumbs: Array<{ label: string; href: string }> = [
    { label: locale === 'ar' ? 'الرئيسية' : 'Home', href: `/${locale}` },
  ];

  if (section === 'guides') {
    crumbs.push({
      label: locale === 'ar' ? 'الموسوعة' : 'Encyclopedia',
      href: `/${locale}/guides`,
    });

    if (article.parent) {
      const parent = getArticle(article.parent);
      if (parent) {
        crumbs.push({
          label: locale === 'ar' && parent.titleAr ? parent.titleAr : parent.title,
          href: articlePath(locale, parent.slug),
        });
      }
    }
  } else {
    // A glossary term and a product family are not in the encyclopedia,
    // so their trail is Home › the section › the page.
    crumbs.push({
      label:
        section === 'glossary'
          ? locale === 'ar'
            ? 'المفردات'
            : 'Glossary'
          : locale === 'ar'
            ? 'الأصناف'
            : 'Products',
      href: `/${locale}/${section}`,
    });
  }

  crumbs.push({
    label: articleTitle(article, locale),
    href: articlePath(locale, article.slug),
  });

  return crumbs;
}

/**
 * Every published article path for a locale. Used by the sitemap and by
 * the link crawler.
 */
export function publishedArticlePaths(locale: string): string[] {
  return listReviewedArticles().map((a) => articlePath(locale, a.slug));
}

/**
 * A stable fingerprint of an article's body, used by the duplicate-content
 * regression test.
 *
 * Navigation, referral modules and calls to action are excluded, so two
 * pages that differ only in their surroundings still collide. OG-A01's
 * acceptance criterion is exactly this comparison.
 */
/**
 * ==========================================================================
   The article-tier word measure.
   ==========================================================================

   The editorial runbook sets a 600-word floor on the main content of a
   question-specific guide. This is the one place that floor is measured,
   so the runbook, the audit matrix and the test cannot drift apart.

   The measure is the one recorded in `docs/AUDIT_REMEDIATION_MATRIX.csv`
   for REGRESSION-04:

     the direct answer, section headings and bodies, lists, callouts,
     limitations and next steps,

   and nothing else. Navigation, breadcrumbs, the sources block, the
   referral call to action and the related links are excluded, because
   they are chrome and would let a thin page pass a gate it has not
   earned.

   Two things are deliberately NOT counted, and the reason matters:

     - The worked example. The runbook describes it as hypothetical and
       the manifest-gate test requires it to say so. Counting it would
       let a guide clear the gate on the strength of an illustration
       rather than on the prose.
     - The checklist. It is a list of questions to ask, not an answer.

   Reference-tier pages — hubs, glossary entries, origin and destination
   pages — have no word floor. They are judged on completeness, on
   scoped sources and on stated limitations. `isReferenceTier` records
   that distinction so the gate applies to exactly the pages it is
   written for.
   ========================================================================== */

/** The article tier's floor, in words of main content. */
export const ARTICLE_TIER_MIN_WORDS = 600;

/** Count words the way the corpus counts them. */
export function countWords(text: string | undefined | null): number {
  return String(text ?? '')
    .split(/\s+/)
    .filter(Boolean).length;
}

/**
 * Whether a page is judged on length (article tier) or on completeness
 * (reference tier).
 */
export function isReferenceTier(article: Article): boolean {
  return article.kind !== 'guide';
}

/**
 * The main-content word count of an article, on the matrix measure.
 *
 * Sections are counted in full because the corpus merge in
 * `data/articles/index.ts` folds the deepening sections into
 * `article.sections` before the article is stored. An article that has
 * been deepened is therefore measured on its deepened body.
 */
export function mainWordCount(article: Article): number {
  let total = countWords(article.directAnswer);

  for (const section of article.sections) {
    total += countWords(section.heading);
    total += countWords((section.body ?? []).join(' '));
    total += (section.list ?? []).reduce((n, item) => n + countWords(item), 0);
    if (section.callout) {
      total += countWords(section.callout.title);
      total += countWords(section.callout.body);
    }
  }

  total += countWords(article.limitations);
  total += (article.nextSteps ?? []).reduce((n, step) => n + countWords(step), 0);

  return total;
}

export function bodyFingerprint(article: Article): string {
  const parts: string[] = [article.directAnswer];

  for (const section of article.sections) {
    parts.push(section.heading);
    parts.push(...(section.body ?? []));
    parts.push(...(section.list ?? []));
    if (section.callout) {
      parts.push(section.callout.title);
      parts.push(section.callout.body);
    }
  }

  parts.push(article.limitations);

  return parts
    .join('\n')
    .toLowerCase()
    .replace(/[^a-z0-9\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
