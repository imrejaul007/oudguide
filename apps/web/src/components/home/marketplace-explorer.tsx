'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Package, Building2, BookOpen, ArrowRight, MapPin } from 'lucide-react';
import { detailedRfqHref } from '@/lib/rfq-context';
import type { ArticlePreview } from '@/lib/article-preview';

interface MarketplaceExplorerProps {
  locale: string;
  isAr: boolean;
  reviewedArticles: ArticlePreview[];
  producers: Array<{
    id: string;
    slug: string;
    name: string;
    city?: string | null;
    country_name?: string | null;
    category?: string | null;
    product_families?: string[];
    established_year?: number | null;
  }>;
}

const marketplaceProducts = [
  {
    slug: "oud-wood",
    family: "oud wood",
    nameEn: "Agarwood wood and chips",
    nameAr: "خشب العود ورقائقه",
    descEn: "Compare forms, proposed grades, burn samples and lot traceability.",
    descAr: "قارن الأشكال والدرجات المعروضة وعينات الحرق وإمكانية تتبع الدفعة.",
    cover: "/images/hero-oud-wood.svg",
  },
  {
    slug: "oud-oil",
    family: "oud oil",
    nameEn: "Dehn Al Oud and distillates",
    nameAr: "دهن العود والزيوت المقطّرة",
    descEn: "Ask for the origin, distillation method, batch, sample size and supporting records.",
    descAr: "اطلب بيان المنشأ وطريقة التقطير والدفعة وحجم العينة والوثائق الداعمة.",
    cover: "/images/hero-dehn-al-oud.svg",
  },
  {
    slug: "perfume-oils",
    family: "perfume oil",
    nameEn: "Fragrance oils",
    nameAr: "الزيوت العطرية",
    descEn: "Compare perfumery concentrates and ready-to-wear oils by application, concentration and pack size.",
    descAr: "قارن مركّزات صناعة العطور والزيوت الجاهزة للاستخدام بحسب التطبيق والتركيز وحجم العبوة.",
    cover: "/images/hero-private-label.svg",
  },
  {
    slug: "attars",
    family: "Traditional attars",
    nameEn: "Traditional attars",
    nameAr: "العطور الزيتية التقليدية",
    descEn: "Ask for the aromatic materials, carrier, intended use and batch details.",
    descAr: "اطلب بيان المواد العطرية والزيت الحامل والاستخدام المقصود وتفاصيل الدفعة.",
    cover: "/images/hero-attar-still.svg",
  },
  {
    slug: "private-label-perfumes",
    family: "Private-label perfumery",
    nameEn: "Private-label perfumery",
    nameAr: "تصنيع العطور بعلامة خاصة",
    descEn: "Ask about formulation, pilot runs, packaging and production lead time.",
    descAr: "استفسر عن تطوير التركيبة والتشغيل التجريبي والتعبئة ومدة الإنتاج.",
    cover: "/images/hero-private-label.svg",
  },
];

export function MarketplaceExplorer({
  locale,
  isAr,
  reviewedArticles,
  producers,
}: MarketplaceExplorerProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'suppliers' | 'guides'>('products');

  return (
    <div className="b2b-marketplace-explorer">
      {/* Explorer Header & Controls */}
      <div className="b2b-explorer-header">
        <div>
          <span className="eyebrow" style={{ display: 'block', marginBottom: 4 }}>
            {isAr ? 'مراجع التوريد' : 'Sourcing resources'}
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 2.4vw, 1.9rem)', margin: 0, color: 'var(--ink)' }}>
            {isAr ? 'الأصناف وسجل الموردين وأدلة الشراء' : 'Material families, supplier records and buying guides'}
          </h2>
        </div>

        {/* Tab Switcher (Apollo/Qogita Pattern) */}
        <div className="b2b-tab-bar" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'products'}
            onClick={() => setActiveTab('products')}
            className={`b2b-tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          >
            <Package size={15} />
            <span>{isAr ? 'أصناف المواد' : 'Material families'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'suppliers'}
            onClick={() => setActiveTab('suppliers')}
            className={`b2b-tab-btn ${activeTab === 'suppliers' ? 'active' : ''}`}
          >
            <Building2 size={15} />
            <span>{isAr ? 'سجل الموردين' : 'Supplier records'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'guides'}
            onClick={() => setActiveTab('guides')}
            className={`b2b-tab-btn ${activeTab === 'guides' ? 'active' : ''}`}
          >
            <BookOpen size={15} />
            <span>{isAr ? 'أدلة الشراء' : 'Buying guides'}</span>
          </button>
        </div>
      </div>

      <nav className="cluster" style={{ gap: 16, marginBottom: 16 }} aria-label={isAr ? 'روابط التوريد' : 'Sourcing links'}>
        <Link href={`/${locale}/directory`}>{isAr ? 'دليل الموردين' : 'Supplier directory'}</Link>
        <Link href={`/${locale}/guides`}>{isAr ? 'جميع الأدلة' : 'All guides'}</Link>
        <Link href={`/${locale}/products/sample-sets`}>{isAr ? 'دليل العينات' : 'Sampling guide'}</Link>
      </nav>

      {/* TAB 1: WHOLESALE PRODUCTS WITH "ASK FOR PRICE / RFQ" (Qogita & Tradeling Pattern) */}
      {activeTab === 'products' && (
        <div className="b2b-catalog-grid">
          {marketplaceProducts.map((p) => (
            <div key={p.slug} className="b2b-catalog-card">
              <div className="b2b-catalog-cover">
                <img width={800} height={600} src={p.cover} alt="" loading="lazy" />
                <div className="b2b-catalog-cover-overlay" />

              </div>

              <div className="b2b-catalog-body">
                <h3 className="b2b-catalog-title">
                  <Link href={`/${locale}/products/${p.slug}`}>
                    {isAr ? p.nameAr : p.nameEn}
                  </Link>
                </h3>
                <p className="b2b-catalog-desc">
                  {isAr ? p.descAr : p.descEn}
                </p>

                <div className="b2b-catalog-actions">
                  <Link
                    href={detailedRfqHref(locale, { family: p.family })}
                    className="btn btn-primary btn-sm b2b-btn-rfq"
                  >
                    <span>{isAr ? 'اطلب تسعير الجملة' : 'Ask for Wholesale Price'}</span>
                    <ArrowRight size={13} className="icon-dir-flip" />
                  </Link>
                  <Link
                    href={`/${locale}/products/${p.slug}`}
                    className="btn btn-outline btn-sm"
                  >
                    {isAr ? 'دليل الصنف' : 'Material guide'}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: VERIFIED DISTILLERS & SUPPLIERS (Apollo / Kompass Pattern) */}
      {activeTab === 'suppliers' && (
        <div className="b2b-catalog-grid">
          {producers.map((b) => (
            <div key={b.id} className="b2b-catalog-card">
              <div className="b2b-catalog-cover">
                <img width={800} height={600} src="/images/hero-attar-still.svg" alt="" loading="lazy" />
                <div className="b2b-catalog-cover-overlay" />
                <span className="badge badge-glass" style={{ position: 'absolute', top: 12, insetInlineEnd: 12 }}>
                  <MapPin size={11} />
                  {b.city ? `${b.city}, ` : ''}{b.country_name}
                </span>
              </div>

              <div className="b2b-catalog-body">
                <h3 className="b2b-catalog-title">
                  <Link href={`/${locale}/directory/${b.slug}`}>{b.name}</Link>
                </h3>
                <p className="b2b-catalog-desc">
                  {b.category || (isAr ? 'سجل مورد' : 'Supplier record')}
                  {b.established_year ? ` · ${isAr ? 'تأسس' : 'Est.'} ${b.established_year}` : ''}
                </p>

                <div className="b2b-catalog-actions">
                  <Link
                    href={`/${locale}/rfq?supplier=${b.slug}`}
                    className="btn btn-primary btn-sm b2b-btn-rfq"
                  >
                    <span>{isAr ? 'طلب ربط وتسعير' : 'Request Introduction'}</span>
                    <ArrowRight size={13} className="icon-dir-flip" />
                  </Link>
                  <Link
                    href={`/${locale}/directory/${b.slug}`}
                    className="btn btn-outline btn-sm"
                  >
                    {isAr ? 'الملف الكامل' : 'View Profile'}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: KNOWLEDGE BASE & LAB GUIDES */}
      {activeTab === 'guides' && (
        <div className="b2b-catalog-grid">
          {reviewedArticles.slice(0, 6).map((a) => (
            <div key={a.slug} className="b2b-catalog-card">
              <div className="b2b-catalog-body" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <div>
                  <div className="cluster" style={{ gap: 8, marginBottom: 12 }}>
                    <span className="badge badge-accent">
                      <BookOpen size={11} />
                      {isAr ? 'دليل' : 'Guide'}
                    </span>
                    {a.reviewedOn && <span className="meta">{a.reviewedOn}</span>}
                  </div>
                  <h3 className="b2b-catalog-title" style={{ fontSize: '1.05rem', marginBottom: 8 }}>
                    <Link href={a.href}>
                      {a.title}
                    </Link>
                  </h3>
                  <p className="b2b-catalog-desc" style={{ marginBottom: 16 }}>
                    {a.summary}
                  </p>
                </div>

                <Link
                  href={a.href}
                  className="btn-link"
                  style={{ fontSize: '0.84rem', fontWeight: 600, display: 'inline-flex', gap: 5, color: 'var(--green-700)' }}
                >
                  <span>{isAr ? 'اقرأ الدليل' : 'Read the guide'}</span>
                  <ArrowRight size={13} className="icon-dir-flip" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
