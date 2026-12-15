import { editorialImage } from './editorial-image.ts';
import type { Metadata } from 'next';

import { ARABIC_HUMAN_REVIEW_COMPLETE } from './articles.ts';

/**
 * Shared metadata builders.
 *
 * Every page previously shared one site-wide title and description, so
 * nothing on the site was independently addressable. These helpers give
 * each page its own title, description, canonical, hreflang pair and
 * Open Graph / Twitter card, from one place, so they cannot drift.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.oudguide.com'
).replace(/\/$/, '');

export const SITE_NAME = 'OudGuide';

export interface PageMetaInput {
  /** Path without the host, e.g. `/en/directory`. No trailing slash. */
  path: string;
  title: string;
  description: string;
  locale?: string;
  type?: 'website' | 'article';
  /** Set when the page has a genuine counterpart in the other locale. */
  alternateLocalePath?: string;
  noindex?: boolean;
}

export function buildMetadata({
  path,
  title,
  description,
  locale = 'en',
  type = 'website',
  alternateLocalePath,
  noindex = false,
}: PageMetaInput): Metadata {
  const localeNotIndexable = locale === 'ar' && !ARABIC_HUMAN_REVIEW_COMPLETE;
  const cleanPath = path.replace(/\/$/, '');
  const art = editorialImage(cleanPath.replace(/^\/(en|ar)\/(guides\/)?/, ''), locale === 'ar');
  const preview = SITE_URL + (art?.preview ?? '/og-image.png');
  const canonical = `${SITE_URL}${cleanPath}`;
  const indexable = !noindex && !localeNotIndexable;

  const alternate = alternateLocalePath?.replace(/\/$/, '');
  const otherLocale = locale === 'ar' ? 'en' : 'ar';
  const hasAlternate = indexable && alternate &&
    (otherLocale !== 'ar' || ARABIC_HUMAN_REVIEW_COMPLETE) &&
    (alternate === `/${otherLocale}` || alternate.startsWith(`/${otherLocale}/`));
  const languages = hasAlternate ? {
    [locale]: canonical,
    [otherLocale]: `${SITE_URL}${alternate}`,
    'x-default': locale === 'en' ? canonical : `${SITE_URL}${alternate}`,
  } : undefined;

  return {
    title,
    description,
    alternates: {
      canonical,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type,
      locale: locale === 'ar' ? 'ar_AE' : 'en_US',
      images: [
        {
          url: preview,
          width: 1200,
          height: 630,
          alt: art?.alt ?? title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [preview],
    },
    ...(!indexable
      ? { robots: { index: false, follow: false } }
      : { robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } }),
  };
}
