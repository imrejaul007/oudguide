import { ProductTypeCatalogue } from '@/components/product-type-catalogue';
import Link from 'next/link';
import { Package, ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  articleDirectAnswer,
  articleLimitations,
  articleSummary,
  articleTitle,
  getArticle,
  hubChildren,
  isIndexableInLocale,
  listReviewedArticles,
} from '@/lib/articles';
import { buildMetadata, SITE_URL } from '@/lib/metadata';
import { jsonLdScript } from '@/lib/jsonld';
import { resolveSources } from '@/data/articles/sources';

/**
 * The product index.
 *
 * The manifest declares a product index and it returned 404. The
 * twenty-four product families it lists are sections of their own — they
 * are formats, not guides — so they needed an index of their own rather
 * than a place in the encyclopedia.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const article = getArticle('products');

  if (!article) {
    return { title: 'Products not found · OudGuide' };
  }

  return buildMetadata({
    path: `/${locale}/products`,
    title: articleTitle(article, locale),
    description: articleSummary(article, locale),
    locale,
    type: 'website',
    alternateLocalePath: `/${locale === 'ar' ? 'en' : 'ar'}/products`,
    noindex: !isIndexableInLocale(article, locale),
  });
}

const familyImages: Record<string, string> = {
  'oud-wood': '/images/hero-oud-wood.svg',
  'raw-agarwood': '/images/hero-oud-wood.svg',
  'sinking-grade-agarwood': '/images/hero-oud-wood.svg',
  'agarwood-chips': '/images/hero-oud-chip.svg',
  'incense-grade-chips': '/images/hero-oud-chip.svg',
  'kynam-kyara': '/images/hero-oud-chip.svg',
  'dehn-al-oud': '/images/hero-dehn-al-oud.svg',
  'oud-oil': '/images/hero-dehn-al-oud.svg',
  'pure-distillate': '/images/hero-dehn-al-oud.svg',
  'vintage-aged-oud': '/images/hero-dehn-al-oud.svg',
  'traditional-attars': '/images/hero-attar-still.svg',
  'mukhallat': '/images/hero-attar-still.svg',
  'sandalwood-distillate': '/images/hero-attar-still.svg',
  'private-label': '/images/hero-private-label.svg',
  'wholesale-bulk-oil': '/images/hero-private-label.svg',
};

function getFamilyCover(slug: string): string {
  const clean = slug.replace(/^products\//, '');
  return familyImages[clean] || '/images/hero-oud-wood.svg';
}

export default async function ProductsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isAr = locale === 'ar';

  const article = getArticle('products');
  if (!article) {
    notFound();
  }

  const sources = resolveSources(article.sourceIds);
  const families = hubChildren(article, locale);
  const count = listReviewedArticles().filter((a) => a.kind === 'product').length;

  return (
    <div className="section">
      <div className="container">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              jsonLdScript(
                {
                  path: `/${locale}/products`,
                  locale,
                  article,
                  // The page lists the product families it renders; the
                  // ItemList claims that list, from the same array, so
                  // the schema cannot name a family the page does not
                  // link to.
                  itemList: families.length > 0 ? families : null,
                  title: articleTitle(article, locale),
                  description: articleSummary(article, locale),
                  breadcrumbs: [
                    { label: isAr ? 'الرئيسية' : 'Home', href: `/${locale}` },
                    { label: isAr ? 'الأصناف' : 'Products', href: `/${locale}/products` },
                  ],
                },
                SITE_URL
              ) ?? '',
          }}
        />

        <section className="masthead">
          <div className="masthead-inner">
            <span className="eyebrow" style={{ display: 'block', marginBottom: 10 }}>
              {isAr ? 'أصناف المنتجات' : 'Product families'}
            </span>
            <h1>
              {articleTitle(article, locale)}
              <span className="accent">
                {isAr
                  ? `${count} فئة منتج`
                  : `${count} product famil${count === 1 ? 'y' : 'ies'}`}
              </span>
            </h1>
            <p className="hero-lead">{articleDirectAnswer(article, locale)}</p>
          </div>
        </section>

        {/* HOW THESE PAGES ARE WRITTEN */}
        <div className="text-body" style={{ fontSize: '1rem', marginTop: 40 }}>
          {article.sections.map((section, index) => (
            <section key={index}>
              <h2 style={{ marginTop: index === 0 ? 0 : 32, marginBottom: 12 }}>
                {isAr && section.headingAr ? section.headingAr : section.heading}
              </h2>
              {(isAr && section.bodyAr ? section.bodyAr : section.body ?? []).map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        {/* THE FAMILIES */}
        {families.length > 0 && (
          <section style={{ marginTop: 44 }}>
            <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>
              {isAr ? 'العائلات' : 'The families'}
            </span>
            <div className="grid-3">
              {families.map((family) => (
                <Link
                  key={family.slug}
                  href={family.href}
                  className="card"
                  style={{ padding: 22, textDecoration: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                >
                  <div>
                    <div className="product-card-cover">
                      <img width={800} height={600} src={getFamilyCover(family.slug)} alt={family.label} />
                      <div className="product-card-cover-overlay" />
                    </div>
                    <div className="cluster" style={{ gap: 8, marginBottom: 10 }}>
                      <span className="badge badge-accent">
                        <Package size={11} />
                        {isAr ? 'صنف' : 'Family'}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.05rem', margin: '0 0 8px', color: 'var(--ink)' }}>{family.label}</h3>
                    <p
                      className="text-body"
                      style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)', lineHeight: 1.55 }}
                    >
                      {family.blurb}
                    </p>
                  </div>
                  <div className="cluster" style={{ marginTop: 16, color: 'var(--green-700)', fontSize: '0.82rem', fontWeight: 600, gap: 4 }}>
                    <span>{isAr ? 'استكشف المواصفات' : 'Explore specifications'}</span>
                    <ArrowRight size={13} className="icon-dir-flip" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <ProductTypeCatalogue locale={locale} />

        {/* LIMITATIONS */}
        <section
          style={{
            marginTop: 44,
            padding: '20px 24px',
            border: '1px solid var(--line)',
            borderRadius: 6,
            background: 'var(--bg-pearl)',
          }}
        >
          <span className="eyebrow" style={{ display: 'block', marginBottom: 8 }}>
            {isAr ? 'ما لا يثبته هذا القسم' : 'What this section does not establish'}
          </span>
          <p className="text-body" style={{ margin: 0 }}>
            {articleLimitations(article, locale)}
          </p>
        </section>

        {sources.length > 0 && (
          <section style={{ marginTop: 32 }}>
            <span className="eyebrow" style={{ display: 'block', marginBottom: 10 }}>
              {isAr ? 'المصادر' : 'Sources'}
            </span>
            <ul style={{ paddingInlineStart: '20px', margin: 0 }}>
              {sources.map((source) => (
                <li key={source.id} style={{ marginBottom: '12px' }}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontWeight: 600, color: 'var(--green-700)' }}
                  >
                    {isAr && source.labelAr ? source.labelAr : source.label}
                  </a>
                  <span
                    className="text-body"
                    style={{ display: 'block', marginTop: 2, fontSize: '0.9rem', color: 'var(--ink-soft)' }}
                  >
                    {isAr && source.scopeAr ? source.scopeAr : source.scope}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
