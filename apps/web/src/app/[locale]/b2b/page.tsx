import { SearchPage } from '@/components/search-page';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Building2,
  ClipboardList,
  Quote,
  User,
  ArrowRight,
  ShieldCheck,
  FileText,
  PackageOpen,
  Zap,
} from 'lucide-react';
import { buildMetadata } from '@/lib/metadata';
import { portalCopy, pick } from '@/lib/copy/b2b-portal';
import { domain } from '@/lib/data';
import { listReviewedArticles } from '@/lib/articles';
import { homeArticlePreviews } from '@/lib/article-preview';
import { HeroQuickRfq } from '@/components/home/hero-quick-rfq';
import { MarketplaceExplorer } from '@/components/home/marketplace-explorer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildMetadata({
    path: `/${locale}/b2b`,
    title: isAr
      ? 'توريد العود والزيوت العطرية بالجملة'
      : 'Wholesale Oud and Fragrance Oil Sourcing',
    description: isAr
      ? 'تصفّح أصناف العود والزيوت العطرية وسجلات الموردين، واطلب عروض أسعار وقارن العينات والحد الأدنى وشروط التوصيل.'
      : 'Browse material and supplier records for agarwood, attars and fragrance oils. Request supplier quotes and compare samples, minimum orders and delivery terms.',
    locale,
    alternateLocalePath: `/${locale === 'ar' ? 'en' : 'ar'}/b2b`,
  });
}

export default async function B2bPortalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isAr = locale === 'ar';

  const reviewedArticles = listReviewedArticles();
  const suppliers = domain.listBusinesses({ excludeDemo: true });

  const tiles = [
    {
      href: `/${locale}/b2b/quote`,
      icon: ClipboardList,
      title: pick(locale, portalCopy.quoteRequestCta),
      body: isAr
        ? 'أرسل الصنف والكمية والوجهة للمراجعة.'
        : 'Submit your material, quantity and destination for review.',
    },
    {
      href: `/${locale}/b2b/suppliers`,
      icon: Building2,
      title: pick(locale, portalCopy.browseSuppliersCta),
      body: isAr
        ? 'قارن الأصناف وشروط الطلب التي يذكرها كل مورّد.'
        : 'Compare materials and order terms listed by each supplier.',
    },
    {
      href: `/${locale}/inquiries`,
      icon: Quote,
      title: pick(locale, portalCopy.myRequirementsCta),
      body: isAr
        ? 'تابع طلباتك من هذا المتصفح.'
        : 'Track your requests from this browser.',
    },
    {
      href: `/${locale}/b2b/supplier/login`,
      icon: User,
      title: pick(locale, portalCopy.supplierLogin),
      body: isAr
        ? 'للموردين المسجلين: الطلبات المسندة، العروض، والإدراجات.'
        : 'For registered suppliers: assigned leads, quotes and listings.',
    },
  ];

  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <SearchPage locale={locale} metadata={await generateMetadata({params})} kind="CollectionPage" />
      <div className="container" style={{ maxWidth: 1080 }}>
        {/* COMMAND MASTHEAD & QUICK RFQ ENGINE */}
        <div className="hero-split-layout" style={{ marginBottom: 44 }}>
          <div>
            <div className="hero-tag" style={{ marginBottom: 16 }}>
              <Zap size={12} style={{ color: 'var(--green-700)' }} />
              <span>{isAr ? 'بوابة تجارة الجملة والربط المباشر' : 'Wholesale sourcing'}</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)', lineHeight: 1.1, marginBottom: 16 }}>
              {pick(locale, portalCopy.landingTitle)}
              <span className="accent" style={{ display: 'block', color: 'var(--green-700)', fontSize: '0.62em', marginTop: 6 }}>
                {isAr ? 'العود والزيوت العطرية ومواد صناعة العطور' : 'Oud, fragrance oils and perfumery materials'}
              </span>
            </h1>
            <p className="hero-lead" style={{ maxWidth: '52ch', marginBottom: 24 }}>
              {pick(locale, portalCopy.landingSubtitle)}
            </p>


          </div>

          <div>
            <HeroQuickRfq locale={locale} isAr={isAr} />
          </div>
        </div>

        {/* 4 PROCUREMENT TILES */}
        <div className="portal-grid" style={{ marginBottom: 48 }}>
          {tiles.map((tile, i) => (
            <Link
              key={i}
              href={tile.href}
              className="portal-tile"
              style={{ textDecoration: 'none' }}
            >
              <div className="portal-tile-icon">
                <tile.icon size={18} />
              </div>
              <div className="portal-tile-title">
                {tile.title}
                <ArrowRight size={13} className="icon-dir-flip" />
              </div>
              <p className="portal-tile-body">{tile.body}</p>
            </Link>
          ))}
        </div>

        <section style={{ marginBottom: 48 }}>
          <MarketplaceExplorer
            locale={locale}
            isAr={isAr}
            reviewedArticles={homeArticlePreviews(reviewedArticles, locale)}
            producers={suppliers as any[]}
          />
        </section>

        {/* VERIFIED SUPPLIER STOREFRONTS SHOWCASE */}
        <section style={{ marginBottom: 48 }}>
          <div className="row-between" style={{ marginBottom: 20 }}>
            <div>
              <span className="eyebrow">{isAr ? 'الموردون' : 'Suppliers'}</span>
              <h2 className="h2" style={{ margin: 0 }}>
                {isAr ? 'ملفات الموردين في الدليل' : 'Supplier profiles'}
              </h2>
            </div>
            <Link href={`/${locale}/b2b/suppliers`} className="btn btn-outline btn-sm">
              <span>{isAr ? `عرض كل الموردين (${suppliers.length})` : `All Suppliers (${suppliers.length})`}</span>
              <ArrowRight size={12} className="icon-dir-flip" />
            </Link>
          </div>

          <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))' }}>
            {suppliers.slice(0, 4).map((s) => (
              <div key={s.id} className="b2b-card" style={{ padding: 22 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
                  <div style={{ minWidth: 0 }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: '0 0 4px' }}>
                      <Link href={`/${locale}/b2b/suppliers/${s.slug}`}>{s.name}</Link>
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-soft)' }}>
                      {[s.city, s.country_name].filter(Boolean).join(', ')}
                      {s.established_year ? ` · Est. ${s.established_year}` : ''}
                    </p>
                  </div>
                </div>

                <div className="b2b-card-actions" style={{ paddingTop: 10 }}>
                  <Link href={`/${locale}/b2b/suppliers/${s.slug}`} className="btn btn-outline btn-sm" style={{ padding: '5px 10px', fontSize: '0.78rem' }}>
                    <span>{isAr ? 'المتجر' : 'Storefront'}</span>
                  </Link>
                  <Link href={`/${locale}/b2b/quote?supplier=${s.slug}`} className="btn btn-primary btn-sm" style={{ padding: '5px 12px', fontSize: '0.78rem', gap: 4 }}>
                    <FileText size={11} />
                    <span>{isAr ? 'طلب تسعير' : 'Get Quote'}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* B2B SOURCING GUARANTEE & CONFIDENTIALITY SHIELD */}
        <div className="privacy-shield" style={{ marginTop: 24 }}>
          <ShieldCheck size={24} className="privacy-shield-icon" />
          <div className="privacy-shield-body">
            <h4>{isAr ? 'بروتوكول حماية المشترين والمطابقة المباشرة' : 'Buyer Confidentiality & Direct Matching Protocol'}</h4>
            <p style={{ margin: 0 }}>
              {isAr
                ? 'تبقى بيانات اتصال المشتري محجوبة حتى يعتمد المورد بالاسم لهذا الطلب. اطلب من المورد تسعير الدفعة والكمية والوجهة بالعملة المتفق عليها.'
                : 'Buyer contact details stay private until the buyer approves a named supplier for the request. Ask the supplier to quote the requested batch, quantity, delivery destination and currency.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
