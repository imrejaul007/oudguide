/** Read alternate-language annotations from the server-rendered Next.js output. */
export function languageLinks(html) {
  return Object.fromEntries(
    Array.from(html.matchAll(/<link\b[^>]*\brel="alternate"[^>]*>/gi))
      .flatMap(([tag]) => {
        const language = tag.match(/\bhreflang="([^"]+)"/i)?.[1];
        const href = tag.match(/\bhref="([^"]+)"/i)?.[1];
        return language && href ? [[language, href]] : [];
      }),
  );
}

export function expectedLanguageLinks(url, sitemapUrls) {
  const page = new URL(url);
  const locale = page.pathname.split('/')[1];
  if (locale !== 'en' && locale !== 'ar') return null;
  const path = page.pathname.slice(3);
  const en = page.origin + '/en' + path;
  const ar = page.origin + '/ar' + path;
  if (!sitemapUrls.has(en) || !sitemapUrls.has(ar)) return null;
  return { en, ar, 'x-default': en };
}
