import { BuyerEvents } from '@/components/BuyerEvents';
import { notFound } from 'next/navigation';
import {hasReaderEdition} from '@/data/articles/arabic-editions';
import {localGuide, localGuides} from '@/lib/local-buying';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ToasterProvider } from '@/components/ui/use-toast';
import { isSupportedLocale, listReviewedArticles, isIndexableInLocale, articlePath } from '@/lib/articles';

/**
 * The locale layout.
 *
 * The `[locale]` segment is a dynamic parameter, so it matches ANY first
 * path segment. That is how the audit's malformed URL
 * `/%24/directory/al-mutalib-perfumes` rendered a directory page: the
 * segment was read as the locale "%24" and the rest matched the
 * directory route.
 *
 * The middleware used to "normalise" such a path into
 * `/en/%24/directory/al-mutalib-perfumes`, which can never match a route.
 * Neither behaviour is right. A first segment that is not one of the
 * two published locales is not a locale at all, and the page for it does
 * not exist — so it is a 404, here, once, for every page under
 * `[locale]`, rather than a rule that has to be repeated in each of
 * them.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const isAr = locale === 'ar';

  return (
    <html lang={locale} dir={isAr ? 'rtl' : 'ltr'}>
      <body>
        <ToasterProvider>
          <BuyerEvents />
          <Header locale={locale} arabicGuides={isAr ? [] : listReviewedArticles()
            // The destination renderer takes precedence over overlapping article records.
            // Reader editions must not bypass its destination-specific review gate.
            .filter(a => !localGuide(a.slug) &&
              (isIndexableInLocale(a, 'ar') ||
                (!/^buying\/in\/[^/]+$/.test(a.slug) && hasReaderEdition(a.slug))))
            .map(a => articlePath('ar', a.slug))
            .filter(path => path.startsWith('/ar/guides/')).concat(localGuides.filter(g => g.indexableAr).map(g => g.hrefAr))} />
          <main style={{ minHeight: '80vh' }}>{children}</main>
          <div style={{textAlign:'center',padding:'1rem'}}>
            <a href={'/'+locale+'/site-index'}>{isAr ? 'فهرس الموقع حسب الموضوع' : 'Browse all pages by topic'}</a>
          </div>
          <Footer locale={locale} />
        </ToasterProvider>
      </body>
    </html>
  );
}
