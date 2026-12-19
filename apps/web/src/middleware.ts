import { NextResponse, type NextRequest } from 'next/server';
import { digest, hasOperatorSession, OPERATOR_COOKIE } from '../../../packages/permissions/src/operator-session.ts';
import { checkRequestSafety } from './lib/request-security.ts';

/**
 * OudGuide edge middleware.
 *
 * Responsibilities:
 *  1. Gate the operator workspace (`/[locale]/admin/*`) behind a signed,
 *     httpOnly session cookie. The admin APIs are gated by the same check.
 *  2. Normalise the locale prefix so `/`, `/ar/...` and trailing-slash
 *     variants all resolve to the same canonical URL.
 *
 * Operator sessions are signed and expire on the server. API handlers also
 * enforce ownership and operator permissions independently of middleware.
 */

const LOCALES = ['en', 'ar'];

/**
 * The route roots the site serves.
 *
 * A path that begins with one of these and has no locale prefix is a
 * request for a real page that was reached without its prefix, so it is
 * redirected to the default locale. A path that begins with anything
 * else is a genuine 404 and must be answered with one.
 */
const KNOWN_UNPREFIXED_ROOTS = new Set([
  'guides',
  'directory',
  'world', 'research', 'faq', 'services',
  'products',
  'glossary',
  'rfq',
  'sourcing',
  'shortlist',
  'membership',
  'for-businesses',
  // The public market-data surface, a shell page like the others above.
  'market',
  'community', 'tools', 'compare', 'collection',
  'brands',
  'policies',
  'privacy',
  'corrections',
  'partners',
  'sign-in',
  'account',
  'inquiries',
  'contact',
  // The B2B wholesale portal. A bare /b2b request (no locale prefix) is a
  // real page, so it redirects to the default locale like every other
  // root instead of 404ing.
  'b2b',
  // The public policy and legal pages. A request that reaches one of
  // these without its locale prefix is a request for a real page, and
  // redirecting it to the default locale is the same treatment every
  // other root gets. A root that is missing from this set 404s instead
  // of redirecting, which is right for a malformed URL and wrong for a
  // page the site actually serves.
  'about',
  'editorial-policy',
  'verification',
  'terms',
  'cookies',
  'accessibility',
  'advertising',
  'how-supplier-matching-works',
]);

function isAdminPath(pathname: string): boolean {
  return LOCALES.some(
    (locale) =>
      pathname === `/${locale}/admin` ||
      pathname.startsWith(`/${locale}/admin/`) ||
      pathname === '/admin' ||
      pathname.startsWith('/admin/')
  );
}

function isAdminApi(pathname: string): boolean {
  return ['/api/v1/admin', '/api/admin', '/api/v1/internal'].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

/**
 * Paths that must stay reachable while unauthenticated, otherwise the
 * operator could never sign in: the login page itself and the session
 * endpoint that mints the cookie.
 */
function isExemptPath(pathname: string): boolean {
  if (LOCALES.some((locale) => pathname === `/${locale}/admin/login`)) return true;
  // The session endpoint is the way IN — gating it would lock everyone out.
  if (pathname === '/api/v1/admin/session') return true;
  return false;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/api/')) {
    const failure = checkRequestSafety(request);
    if (failure) {
      return NextResponse.json({ error: failure.error }, {
        status: failure.status,
        headers: { 'Cache-Control': 'private, no-store' },
      });
    }
  }

  // 1. Admin gating ---------------------------------------------------
  const needsGate = isAdminPath(pathname) || isAdminApi(pathname);
  if (needsGate && !isExemptPath(pathname)) {
    const session = request.cookies.get(OPERATOR_COOKIE)?.value;

    if (!(await hasOperatorSession(session))) {
      if (isAdminApi(pathname)) {
        return NextResponse.json(
          { error: 'Operator authentication required' },
          { status: 401, headers: { 'Cache-Control': 'private, no-store' } }
        );
      }
      const pathLocale = pathname.split('/')[1];
      const savedLocale = request.cookies.get('og_locale')?.value;
      const locale = LOCALES.includes(pathLocale) ? pathLocale : savedLocale === 'ar' ? 'ar' : 'en';
      const loginUrl = new URL(`/${locale}/admin/login`, request.url);
      loginUrl.searchParams.set('from', pathname);
      const response = NextResponse.redirect(loginUrl);
      response.headers.set('Cache-Control', 'private, no-store');
      return response;
    }
  }

  // 2. Locale normalisation -------------------------------------------
  // A bare "/" or a non-locale first segment gets sent to the default
  // locale, preserving the rest of the path.
  // API routes are NOT locale-prefixed, so they must be left untouched —
  // redirecting /api/v1/... to /en/api/v1/... would 307 every API call.
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) {
    const url = request.nextUrl.clone();
    url.pathname = '/en';
    return NextResponse.redirect(url, 308);
  }
  // A first segment that is not a real locale is not a locale-prefixed
  // path at all. It is a malformed URL — the audit found one in search
  // results at /%24/directory/al-mutalib-perfumes, which the old code
  // "normalised" into /en/%24/directory/al-mutalib-perfumes: a path with
  // a literal "$24" segment that can never match a route.
  //
  // The fix is not to rename the segment but to stop pretending it is a
  // locale. A path whose root is one of the site's own routes is a real
  // page reached without its prefix, and is redirected to the default
  // locale. Anything else is a genuine 404 and must stay a 404 — a
  // search engine is not sent to a URL that cannot exist.
  if (!LOCALES.includes(segments[0])) {
    if (!KNOWN_UNPREFIXED_ROOTS.has(segments[0])) {
      return NextResponse.next();
    }

    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname === '/' ? '' : pathname}`;
    return NextResponse.redirect(url, 308);
  }

  // Remember the visitor's locale so the admin login can bounce them back.
  const response = NextResponse.next();
  // Article URLs already encode their language. Keep read-only article responses cookie-free.
  const editorial = ['guides', 'glossary', 'products'].includes(segments[1]) && segments.length > 2;
  if (!editorial && request.cookies.get('og_locale')?.value !== segments[0]) {
    response.cookies.set('og_locale', segments[0], {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      sameSite: 'lax',
      secure: request.nextUrl.protocol === 'https:',
    });
  }
  return response;
}

export const config = {
  matcher: [
    /*
     * Match everything except:
     * - _next/static, _next/image (build output)
     * - favicon.ico, and public files with an extension
     * - the API surface, EXCEPT the admin APIs which must be gated
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico|css|js|txt|xml|json|woff2?)$).*)',
  ],
};

export { digest as __digestForTests, OPERATOR_COOKIE as __cookieNameForTests };
