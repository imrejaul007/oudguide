import {localGuide,localGuides} from './local-buying.ts';
/**
 * The published-route resolver.
 *
 * The audit found twelve published internal destinations returning 404
 * (OG-A02), plus a malformed locale path (OG-A17). The root cause was
 * that link targets were written by hand in half a dozen components, and
 * the route manifest's 772 candidates were treated as if they were all
 * live pages.
 *
 * This module is the single place that answers two questions:
 *
 *   1. `resolvePublishedPath()` — given a candidate path, what published
 *      page should this actually point at? Returns null when there is no
 *      true equivalent, so the caller omits the link rather than emitting
 *      a 404.
 *   2. `resolveRedirect()` — given an arbitrary path, is there a genuine
 *      equivalent elsewhere that deserves a permanent redirect?
 *
 * Two rules from the audit are enforced here:
 *
 *   - A redirect is only returned when a real equivalent page exists. The
 *     old behaviour of catching every missing page and sending it to the
 *     homepage (or the RFQ) is not repeated.
 *   - A path is only published when the manifest publishes it AND a
 *     reviewed article exists for it.
 */

import { seed } from './data.ts';
import { publishableBusinesses } from './data.ts';
import {
  countryCodeForSlug as registryCountryCodeForSlug,
  countrySlugForCode as registryCountrySlugForCode,
} from './country-registry.ts';
import {
  articlePath,
  getArticle,
  isIndexable,
  listReviewedArticles,
  normaliseSlug,
} from './articles.ts';
import {
  DIRECTORY_ROLES,
  DIRECTORY_ROLE_PATTERN,
  DIRECTORY_ROLE_SLUGS,
} from '../../../../packages/contracts/src/directory-roles.ts';

export interface PublishedRoute {
  /** The path that is actually served, without a trailing slash. */
  path: string;
  /** A readable label for link text. Never a raw route fragment. */
  label: string;
  /** Which family of page it is. */
  family: string;
}

/* -------------------------------------------------------------------------
 * Alias table
 *
 * Each entry maps a path that was published somewhere to the page that is
 * its true equivalent. These are the twelve destinations the audit
 * reported as 404, plus the malformed-locale shape. Each one is a real
 * equivalent, not a catch-all.
 * ---------------------------------------------------------------------- */

interface Alias {
  from: string;
  to: string;
  /** Why this alias exists — recorded so the table stays auditable. */
  reason: string;
}

/**
 * Aliases are written with the `/en` prefix because that is the shape the
 * manifest and the audit both used. The resolver rewrites the locale
 * prefix for the requested locale.
 */
const ALIASES: Alias[] = [
  {
    from: '/en/brands',
    to: '/en/directory/brands',
    reason: 'The brand register is published in the directory; the former scope page is obsolete.',
  },
  {
    from: '/en/request-quote',
    to: '/en/rfq',
    reason: 'The quote-journey alias. The RFQ form is the wholesale intake; no separate quote page exists.',
  },
  {
    from: '/en/world/united-arab-emirates',
    to: '/en/world/AE',
    reason: 'The country page is served by ISO2 code. The country-name slug is an equivalent page for the same territory.',
  },
  {
    from: '/en/guides/cites-regulations',
    to: '/en/guides/trade/agarwood-documentation',
    reason: 'Footer "CITES & Export Laws". The conservation and trade documentation guide is the same subject.',
  },
  {
    from: '/en/guides/copper-deg-distillation',
    to: '/en/guides/production/oud-extraction-methods',
    reason: 'Footer "Copper-Deg Alembics". The distillation comparison guide covers the same question.',
  },
  {
    from: '/en/guides/wild-vs-cultivated',
    to: '/en/guides/sourcing/wild-and-cultivated-oud',
    reason: 'Footer "Wild vs Plantation". The manifest route uses the fuller slug.',
  },
  {
    from: '/en/guides/sourcing/wholesale-sample-plan',
    to: '/en/guides/sourcing/wholesale-sample-plan',
    reason: 'Identity — kept so the resolver can be checked against its own table.',
  },
  {
    from: '/en/glossary/hindi-muri',
    to: '/en/glossary/hindi-muri',
    reason: 'Glossary terms are served by the glossary route; identity check.',
  },
];

/**
 * The manifest's territory records use country-name slugs
 * (`/en/world/united-arab-emirates/`) while the route resolves on the ISO2
 * code (`/en/world/AE`). Every country-name slug is a true equivalent of
 * its ISO2 page, so they are all aliases rather than 404s.
 */
function territoryAlias(from: string): string | null {
  const match = from.match(/^\/(en|ar)\/world\/([a-z][a-z0-9-]*)$/i);
  if (!match) return null;

  const slug = match[2].toLowerCase();
  const country = (seed.countries as any[]).find(
    (c: any) => c.proposed_slug === slug || c.english_seed.toLowerCase().replace(/\s+/g, '-') === slug
  );
  if (!country) return null;

  return `/${match[1].toLowerCase()}/world/${country.iso2.toUpperCase()}`;
}

/**
 * The directory's located-in / serving / by-origin pages. The audit found
 * these 404 in three different shapes:
 *
 *   /en/directory/retailers/in/united-arab-emirates/dubai
 *   /en/directory/wholesalers/serving/united-arab-emirates
 *   /en/directory/wholesalers/in/united-arab-emirates
 *   /en/directory/wholesalers/in/india/hojai
 *
 * The directory route now serves these shapes from a single handler that
 * reads the filters from the path, so each of them is a real page rather
 * than a redirect.
 */
/**
 * The public policy and legal pages.
 *
 * They are the manifest's own routes — OG-0008 to OG-0013, OG-0022,
 * OG-0023 and OG-0761 — and every one of them returned 404 until the
 * policy page renderers existed. Two of them live under /directory/,
 * which is why they are checked before the business-profile shape.
 */
export const POLICY_PAGE_PATHS: ReadonlySet<string> = new Set([
  'about',
  'about/ownership',
  'editorial-policy',
  'verification',
  'directory/how-it-works',
  'directory/ranking-policy',
  'terms',
  'cookies',
  'accessibility',
  'advertising',
  'how-supplier-matching-works',
]);

export const DIRECTORY_FILTER_SHAPES: RegExp[] = [
  new RegExp(`^/(en|ar)/directory/(${DIRECTORY_ROLE_PATTERN})$`),
  new RegExp(`^/(en|ar)/directory/(${DIRECTORY_ROLE_PATTERN})/in/[a-z0-9-]+$`),
  new RegExp(`^/(en|ar)/directory/(${DIRECTORY_ROLE_PATTERN})/in/[a-z0-9-]+/[a-z0-9-]+$`),
  new RegExp(
    `^/(en|ar)/directory/(${DIRECTORY_ROLE_PATTERN})/in/[a-z0-9-]+/[a-z0-9-]+/[a-z0-9-]+$`
  ),
  new RegExp(`^/(en|ar)/directory/(${DIRECTORY_ROLE_PATTERN})/serving/[a-z0-9-]+$`),
  new RegExp(`^/(en|ar)/directory/(${DIRECTORY_ROLE_PATTERN})/by-origin/[a-z0-9-]+$`),
];

/**
 * The business-profile shape.
 *
 * It is checked against the business register rather than against a
 * pattern, because a quarantined fixture must resolve to null rather
 * than to a page.
 */
export const BUSINESS_PROFILE_SHAPE = /^\/(en|ar)\/directory\/(?!(?:map|brands)$)[a-z0-9-]+(\/verification)?$/;

/* -------------------------------------------------------------------------
 * Resolution
 * ---------------------------------------------------------------------- */

/**
 * True when the app can serve this path.
 *
 * This replaces the old `isRouteServable`, which only recognised the
 * English locale and a narrow list of shapes. The old implementation was
 * why a live page could link to a path it could not serve.
 */
export function isPublishedPath(path: string): boolean {
  const clean = normalizePath(path);
  if (!clean) return false;

  if (ALIASES.some((a) => a.from === clean)) return true;

  // The public policy and legal pages. They are checked before the
  // business-profile shape, because two of them live under /directory/
  // and that shape matches any single-segment /directory/<slug> path:
  // /en/directory/how-it-works would be read as a business profile named
  // "how-it-works", and would 404 even with the page renderer in place.
  if (POLICY_PAGE_PATHS.has(clean.replace(/^\/(en|ar)\//, ''))) return true;

  // The role filter shapes come FIRST. The business-profile shape below
  // matches any single-segment /directory/<slug> path, so a role checked
  // after it would be swallowed: /en/directory/importers would be read as
  // a business profile named "importers" and would 404. That ordering is
  // what makes all twenty-four roles reachable rather than six.
  if (DIRECTORY_FILTER_SHAPES.some((re) => re.test(clean))) return true;

  // A business profile resolves against the business register, so a
  // quarantined fixture is not published.
  if (BUSINESS_PROFILE_SHAPE.test(clean)) {
    const slug = clean.split('/')[3] ?? '';
    return isPublishedBusinessSlug(slug);
  }

  const locale = clean.split('/')[1];
  if (locale !== 'en' && locale !== 'ar') return false;

  const rest = clean.slice(locale.length + 2);

  // Guide articles: served only when a reviewed article exists.
  if (rest.startsWith('guides/')) {
    const slug = normaliseSlug(rest.slice('guides/'.length));
    if (!slug) return false;
    const destination=localGuide(slug);
    if(destination) return locale==='ar'?destination.indexableAr:destination.indexable;
    // A glossary term and a product family are served at their own
    // paths. The guides catch-all used to serve them too, which is how
    // one body came to have two URLs and two canonicals; the guides
    // path now redirects to the manifest path.
    if (slug === 'glossary' || slug.startsWith('glossary/')) return false;
    if (slug === 'products' || slug.startsWith('products/')) return false;
    const article = getArticle(slug);
    return Boolean(article && isIndexable(article));
  }

  // Glossary terms. The manifest's terminology routes are keyed
  // `glossary/<term>` while the content layer uses `glossary/<term>`
  // too, so a term with a reviewed entry is served.
  if (rest.startsWith('glossary/')) {
    const slug = normaliseSlug(rest.slice('glossary/'.length));
    return Boolean(getArticle(`glossary/${slug}`));
  }

  // The glossary index.
  if (rest === 'glossary') {
    return Boolean(getArticle('glossary'));
  }

  // Product families, and the product index. A family is served when
  // it has a reviewed article; the index when it has a reviewed hub.
  if (rest.startsWith('products/')) {
    const slug = normaliseSlug(rest.slice('products/'.length));
    return Boolean(getArticle(`products/${slug}`));
  }

  if (rest === 'products') {
    return Boolean(getArticle('products'));
  }

  // Static, always-published shells.
  const STATIC: string[] = [
    '',
    'directory',
    'directory/map',
    'directory/brands',
    'world', 'research', 'faq', 'services', 'site-index',
    'brands',
    'guides',
    'glossary',
    'products',
    'rfq',
    'sourcing',
    'shortlist',
    'membership',
    'for-businesses',
    'for-businesses/perfume-manufacturing',
    'contact',
    'market', 'market/uae', 'market/saudi-arabia', 'community', 'tools', 'compare', 'collection',
    'policies',
    'privacy',
    'corrections',
    'partners/opportunities',
    // The public policy and legal pages. They are the manifest's own
    // routes — OG-0008 to OG-0013, OG-0022, OG-0023 and OG-0761 — and
    // every one of them returned 404 until the policy pages existed.
    'about',
    'about/ownership',
    'editorial-policy',
    'verification',
    'directory/how-it-works',
    'directory/ranking-policy',
    'terms',
    'cookies',
    'accessibility',
    'advertising',
    'how-supplier-matching-works',
  ];
  if (STATIC.includes(rest)) return true;

  // Territory pages are served for every ISO2 code in the registry.
  if (rest.startsWith('world/')) {
    const iso2 = rest.slice('world/'.length).toUpperCase();
    return (seed.countries as any[]).some((c: any) => c.iso2.toUpperCase() === iso2);
  }

  // The B2B wholesale portal. The landing, the quick-requirement page and
  // the supplier storefront index are always-published; the receipt page
  // (/b2b/quote/<id>) is served for a buyer to check their requirement;
  // the supplier storefront detail is served for every publishable
  // business slug, mirroring the directory profile shape; and the
  // supplier console (/b2b/supplier[/login]) is served but gated by its
  // own session, exactly as /inquiries/ is.
  if (rest === 'b2b' || rest === 'b2b/quote' || rest === 'b2b/suppliers' || rest === 'b2b/supplier' || rest === 'b2b/supplier/login') {
    return true;
  }
  if (rest.startsWith('b2b/quote/')) return true;
  if (rest.startsWith('b2b/suppliers/')) {
    const slug = rest.slice('b2b/suppliers/'.length);
    return isPublishedBusinessSlug(slug);
  }

  // The admin workspace is served but gated; it is never in the sitemap.
  if (rest === 'admin' || rest.startsWith('admin/')) return true;

  // The inquiry status page is served for a buyer to check their request.
  if (rest === 'inquiries' || rest.startsWith('inquiries/')) return true;

  return false;
}


/**
 * True when the slug is a business the site is willing to publish.
 *
 * The directory excludes development fixtures. A link to a quarantined
 * record must resolve to null rather than to a page that says "not
 * found" — the resolver's job is to keep broken destinations out of the
 * markup in the first place.
 */
export function isPublishedBusinessSlug(slug: string): boolean {
  return publishableBusinesses.some(
    (b) => b.slug === slug && b.publishable && b.isDirectoryRecord
  );
}

/**
 * Normalise a path: strip the query and hash, drop a trailing slash, and
 * collapse repeated slashes. Case is preserved because the country codes
 * are upper-case by convention.
 */
export function normalizePath(path: string): string {
  let clean = String(path ?? '').split('#')[0].split('?')[0].trim();
  if (!clean) return '';
  if (!clean.startsWith('/')) clean = `/${clean}`;
  clean = clean.replace(/\/{2,}/g, '/');
  if (clean.length > 1) clean = clean.replace(/\/+$/, '');
  return clean;
}

/**
 * Rewrite the locale prefix of a path.
 */
export function withLocale(path: string, locale: string): string {
  const clean = normalizePath(path);
  const rest = clean.replace(/^\/(en|ar)(?=\/|$)/, '');
  return rest ? `/${locale}${rest}` : `/${locale}`;
}

/**
 * Find the true equivalent of a path, or null.
 *
 * Null means "there is no equivalent" — the caller must not invent a
 * redirect. This is the difference between a redirect registry and a
 * catch-all.
 */
export function resolveRedirect(path: string, locale = 'en'): string | null {
  const clean = normalizePath(path);

  const aliasPath = clean.replace(/^\/ar(?=\/|$)/, '/en');
  const alias = ALIASES.find((a) => a.from === aliasPath);
  if (alias) return withLocale(alias.to, locale);

  const territory = territoryAlias(clean);
  if (territory) return withLocale(territory, locale);

  return null;
}

/**
 * Resolve a candidate path to the published path it should link to.
 *
 * Returns null when the candidate is not published and has no true
 * equivalent — the caller then omits the link entirely.
 */
export function resolvePublishedPath(path: string, locale = 'en'): string | null {
  const clean = normalizePath(path);
  if (!clean) return null;

  const redirected = resolveRedirect(clean, locale);
  if (redirected) return redirected;

  if (!isPublishedPath(clean)) return null;

  const destination=localGuide(clean.replace(/^\/(en|ar)\/guides\//,''));
  if(destination) return locale==='ar' && destination.indexableAr?destination.hrefAr:destination.href;
  return withLocale(clean, locale);
}

/**
 * The published label for a path — used for link text so a link never
 * renders its own route fragment.
 */
export function publishedLabel(path: string, locale = 'en'): string | null {
  const resolved = resolvePublishedPath(path, locale);
  if (!resolved) return null;

  const rest = resolved.split('/').slice(2).join('/');

  if (rest.startsWith('guides/')) {
    const note = localGuide(rest.slice('guides/'.length));
    if (note?.indexable) return resolved===note.hrefAr?note.titleAr:note.title;
    const article = getArticle(rest.slice('guides/'.length));
    if (article) {
      if (locale === 'ar' && article.titleAr) return article.titleAr;
      return article.title;
    }
  }

  const manifest = findManifestRecord(path) || findManifestRecord(resolved);
  if (manifest) {
    const title = String(manifest.h1_brief || manifest.title_brief || '').trim();
    if (title) return title;
  }

  return null;
}

/**
 * The manifest record for a path, tolerating the trailing slash the
 * manifest uses.
 */
export function findManifestRecord(path: string): any | null {
  const clean = normalizePath(path);
  const routes = seed.routes as any[];
  return (
    routes.find((r: any) => normalizePath(r.path) === clean) ?? null
  );
}

/**
 * Every path the site publishes, as canonical locale-less paths.
 */
export function publishedPaths(): string[] {
  const out = new Set(localGuides.filter(g=>g.indexable).map(g=>g.href));

  for (const article of listReviewedArticles()) {
    out.add(articlePath('en', article.slug));
  }

  for (const path of [
    '/en',
    '/en/directory',
    '/en/directory/map',
    '/en/directory/brands',
    '/en/world', '/en/research', '/en/faq', '/en/services',
    '/en/guides',
    '/en/glossary',
    '/en/products',
    '/en/rfq',
    '/en/sourcing',
    '/en/shortlist',
    '/en/membership',
    '/en/for-businesses',
    '/en/for-businesses/perfume-manufacturing',
    '/en/contact',
    '/en/market', '/en/market/uae', '/en/market/saudi-arabia', '/en/community', '/en/tools', '/en/compare', '/en/collection',
    '/en/policies',
    '/en/privacy',
    '/en/corrections',
    '/en/partners/opportunities',
  ]) {
    out.add(path);
  }

  for (const country of seed.countries as any[]) {
    out.add(`/en/world/${country.iso2.toUpperCase()}`);
  }

  return Array.from(out);
}

/**
 * Every internal link target the site emits, for the link-crawler test.
 */
export function publishedLinkTargets(): string[] {
  return publishedPaths();
}

/* -------------------------------------------------------------------------
 * Directory filter paths
 *
 * The audit found five published directory destinations returning 404:
 *
 *   /en/directory/retailers/in/united-arab-emirates/dubai
 *   /en/directory/wholesalers/serving/united-arab-emirates
 *   /en/directory/wholesalers/in/united-arab-emirates
 *   /en/directory/retailers/in/united-arab-emirates
 *   /en/directory/wholesalers/in/india/hojai
 *
 * These are real journeys, not typos. The directory has to answer four
 * independent questions — what the business does, where it is located,
 * what origin of material it handles, and which destinations it serves
 * — and each combination has its own URL. They are rewritten onto the
 * directory page with the filters applied, so the URL keeps its shape
 * and its meaning.
 * ---------------------------------------------------------------------- */

/**
 * The controlled role vocabulary.
 *
 * The list itself lives in `packages/contracts/src/directory-roles.ts`,
 * because the domain package needs it and must not import app code. It
 * is re-exported here so the resolver, the directory page and the
 * browser component can all reach it from the place that already owns
 * the published-route rules.
 *
 * `next.config.mjs` keeps its own copy of the list, because it is plain
 * JavaScript and cannot import a TypeScript module. The three copies
 * are asserted to agree by a test rather than by a comment.
 */
export {
  DIRECTORY_ROLES,
  DIRECTORY_ROLE_SLUGS,
  DIRECTORY_ROLE_PATTERN,
  directoryRoleLabel,
  hasOnlyKnownRoles,
  isDirectoryRole,
} from '../../../../packages/contracts/src/directory-roles.ts';

export type DirectoryRole = (typeof DIRECTORY_ROLE_SLUGS)[number];

export interface DirectoryFilter {
  role?: string;
  /** A country name slug or an ISO2 code. */
  country?: string;
  /** A city slug. */
  city?: string;
  /** A neighbourhood slug. */
  area?: string;
  /** An origin slug the business handles. */
  origin?: string;
  /** A destination the business ships to. */
  destination?: string;
}

export interface ResolvedDirectoryFilter extends DirectoryFilter {
  /** The query parameters the directory page reads. */
  query: Record<string, string>;
  /** The canonical path for this filter set. */
  canonical: string;
}

/**
 * Parse a directory filter path.
 *
 * Returns null when the path is not one of the published filter shapes,
 * so a genuinely wrong URL keeps its 404.
 */
export function parseDirectoryFilterPath(path: string, locale = 'en'): ResolvedDirectoryFilter | null {
  const clean = normalizePath(path);
  const match = clean.match(/^\/(en|ar)\/directory\/([^/]+)(?:\/(.+))?$/);
  if (!match) return null;

  const [, pathLocale, role, rest] = match;
  if (!DIRECTORY_ROLE_SLUGS.includes(role)) return null;

  const loc = locale || pathLocale;
  const query: Record<string, string> = { role };

  const build = (extra: DirectoryFilter): ResolvedDirectoryFilter => {
    const filters: DirectoryFilter = { role, ...extra };
    const segments: string[] = [role];

    if (filters.country) {
      segments.push('in', filters.country);
      if (filters.city) segments.push(filters.city);
      if (filters.area) segments.push(filters.area);
    } else if (filters.destination) {
      segments.push('serving', filters.destination);
    } else if (filters.origin) {
      segments.push('by-origin', filters.origin);
    }

    return {
      ...filters,
      query,
      canonical: `/${loc}/directory/${segments.join('/')}`,
    };
  };

  // /directory/<role>
  if (!rest) return build({});

  // /directory/<role>/in/<country>[/<city>[/<area>]]
  const inMatch = rest.match(/^in\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?(?:\/([a-z0-9-]+))?$/);
  if (inMatch) {
    return build({
      country: inMatch[1],
      city: inMatch[2],
      area: inMatch[3],
    });
  }

  // /directory/<role>/serving/<country>
  const servingMatch = rest.match(/^serving\/([a-z0-9-]+)$/);
  if (servingMatch) {
    return build({ destination: servingMatch[1] });
  }

  // /directory/<role>/by-origin/<origin>
  const originMatch = rest.match(/^by-origin\/([a-z0-9-]+)$/);
  if (originMatch) {
    return build({ origin: originMatch[1] });
  }

  return null;
}

/**
 * The ISO2 code for a country name slug.
 *
 * The filter paths use country-name slugs; the data layer uses ISO2
 * codes. The two are kept apart here so a page never has to guess.
 *
 * The lookup itself lives in `lib/country-registry.ts`, because the
 * directory page needs it on the server and the browser component needs
 * the same answer, and two implementations of a slug-to-code lookup are
 * two answers waiting to disagree.
 */
export function countryCodeForSlug(slug: string): string | null {
  return registryCountryCodeForSlug(slug);
}

/**
 * The country-name slug for an ISO2 code.
 */
export function countrySlugForCode(iso2: string): string | null {
  return registryCountrySlugForCode(iso2);
}
