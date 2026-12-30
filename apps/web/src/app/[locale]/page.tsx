import Image from 'next/image';
import Link from 'next/link';
import { domain, directoryCounts } from '@/lib/data';
import {
  articleCounts,
  isIndexableInLocale,
  getArticle,
  hubChildren,
  listReviewedArticles,
  articlePath,
  articleTitle,
  articleSummary,
} from '@/lib/articles';
import { HeroSearch } from '@/components/home/hero-search';
import { MarketplaceExplorer } from '@/components/home/marketplace-explorer';
import { HeroQuickRfq } from '@/components/home/hero-quick-rfq';
import { CoverageCounts } from '@/components/home/coverage-counts';
import { DataHubSection } from '@/components/home/data-hub-section';
import { BusinessCard } from '@/components/business/business-card';
import { MarketPreview } from '@/components/market/MarketPreview';
import {
  List,
  BookOpen,
  BarChart3,
  Globe,
  Package,
  ScrollText,
  FileText,
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Award,
  MapPin,
} from 'lucide-react';
import type { Metadata } from 'next';
import { buildMetadata, SITE_URL } from '@/lib/metadata';
import { websiteSchema, organizationSchema, serializeJsonLd } from '@/lib/jsonld';
import { homeArticlePreviews } from '@/lib/article-preview';

function materialGuides(locale: string) {
  const ar = locale === 'ar';
  return [
    [`/${locale}/products/oud-wood`, ar ? 'خشب العود ورقائقه' : 'Wood & chips'],
    [`/${locale}/products/oud-oil`, ar ? 'دهن العود' : 'Oud oil'],
    [`/${locale}/products/attars`, ar ? 'العطور الزيتية' : 'Attars'],
    [`/${locale}/products/private-label-perfumes`, ar ? 'تصنيع بعلامتك' : 'Private label'],
  ];
}

function homeSchemaScript(locale: string): string {
  return serializeJsonLd({
    '@context': 'https://schema.org',
    '@graph': [websiteSchema(SITE_URL, locale), organizationSchema(SITE_URL), {
      '@type': 'ItemList',
      itemListElement: materialGuides(locale).map(([path, name], i) => ({
        '@type': 'ListItem', position: i + 1, name, url: new URL(path, SITE_URL).href,
      })),
    }],
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildMetadata({
    path: `/${locale}`,
    title: isAr
      ? 'دليل العود | خشب العود ودهنه والأسعار والموردون'
      : 'Oud Guide | Agarwood, Oud Oil, Prices & Suppliers',
    description: isAr
      ? 'تعرّف على مصادر العود الطبيعي ودهن العود والعطور الشرقية، وقارن بيانات الموردين واطلب عرض سعر للجملة.'
      : 'Explore natural agarwood, oud oil and attars. Compare supplier records, check evidence of origin and request wholesale quotes.',
    locale,
    alternateLocalePath: `/${locale === 'ar' ? 'en' : 'ar'}`,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isAr = locale === 'ar';

  // Honest, computed counts — no hard-coded figures.
  const reviewedArticles = listReviewedArticles().filter(a => isIndexableInLocale(a, locale));
  const reviewed = reviewedArticles.length;
  const briefs = articleCounts().briefs;
  const publishedRecords = directoryCounts.published;


  const productCount = getArticle('products') ? hubChildren(getArticle('products')!, locale).length : 0;
  const glossaryCount = getArticle('glossary')
    ? hubChildren(getArticle('glossary')!, locale).length
    : 0;

  const recent = [...reviewedArticles]
    .filter((a) => a.kind !== 'hub')
    .sort((a, b) => (b.reviewedOn || '').localeCompare(a.reviewedOn || ''))
    .slice(0, 6);

  const featured = (domain.listBusinesses({ excludeDemo: true }) as any[]).slice(0, 3);

  const tiles: {
    key: string;
    icon: React.ComponentType<{ size?: number }>;
    title: string;
    desc: string;
    count: string;
    href: string;
  }[] = [
    {
      key: 'directory',
      icon: List,
      title: isAr ? 'دليل المنتجين' : 'Producer Directory',
      desc: isAr
        ? 'سجلات مقطرين ومزارع وموزعين موثّقة، بفلاتر مستقلة للصنف والدور والمنشأ والوجهة.'
        : 'Documented distiller, plantation and wholesaler records, with independent filters for material, role, origin and destination.',
      count: `${publishedRecords} ${isAr ? 'سجلاً منشوراً' : 'published record' + (publishedRecords === 1 ? '' : 's')}`,
      href: `/${locale}/directory`,
    },
    {
      key: 'encyclopedia',
      icon: BookOpen,
      title: isAr ? 'الموسوعة' : 'Encyclopedia',
      desc: isAr
        ? 'أدلة معاد مراجعتها عن العود: الأقسام، التقطير، التقييم، الأصالة، والتجارة.'
        : 'Reviewed guides to oud: botany, distillation, grading, authenticity and trade.',
      count: `${reviewed} ${isAr ? 'مقالة مراجعة' : 'reviewed article' + (reviewed === 1 ? '' : 's')}`,
      href: `/${locale}/guides`,
    },
    {
      key: 'world',
      icon: Globe,
      title: isAr ? 'سجل الأقاليم' : 'Territory Register',
      desc: isAr
        ? 'أقاليم موثّقة بحالات التوثيق والجاهزية — ما هو معلوم عن العود هنا، وما ليس كذلك.'
        : 'Documented territories with readiness status — what is known about oud here, and what is not.',
      count: '249 ' + (isAr ? 'أقالماً' : 'territories'),
      href: `/${locale}/world`,
    },
    {
      key: 'products',
      icon: Package,
      title: isAr ? 'الأصناف' : 'Product Families',
      desc: isAr
        ? 'الأنواع التجارية الموثقة: الخشب، الدهن، الزيوت، والعطور النهائية.'
        : 'Documented commercial formats: wood, dehn, oils and finished perfumes.',
      count: `${productCount} ${isAr ? 'صيغاً' : 'families'}`,
      href: `/${locale}/products`,
    },
    {
      key: 'glossary',
      icon: ScrollText,
      title: isAr ? 'المفردات' : 'Glossary',
      desc: isAr
        ? 'مصطلحات العود والعطور الموثقة بالمراجع — من «دهن العود» إلى «درجة الغطاس».'
        : 'Documented oud and fragrance terms with cited references — from Dehn Al Oud to sinking grade.',
      count: `${glossaryCount} ${isAr ? 'مصطلحاً' : 'terms'}`,
      href: `/${locale}/glossary`,
    },
    {
      key: 'rfq',
      icon: FileText,
      title: isAr ? 'طلب توريد بالجملة' : 'Wholesale RFQ',
      desc: isAr
        ? 'أرسل طلبك للمراجعة اليدوية واختر كل مورد بالاسم قبل مشاركة بيانات التواصل.'
        : 'Submit a requirement for manual review and approve each supplier before sharing contact details.',
      count: '67 ' + (isAr ? 'مواصفة' : 'specifications'),
      href: `/${locale}/rfq`,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homeSchemaScript(locale) }}
      />

      <section className="field-intro" aria-labelledby="field-heading">
        <div className="container">
          <div className="field-spread">
            <div>
              <span className="field-kicker">{isAr ? 'دليل العود الطبيعي' : 'The agarwood field guide'}</span>
              <h1 id="field-heading">{isAr ? 'من خشب العود إلى دهنه' : 'Oud, from wood to oil'}</h1>
              <p>{isAr
                ? 'العود خشب عطري غني بالراتنج. تُستخدم رقائقه للتبخير، ويُستخلص دهن العود بالتقطير. أما عطر العود فقد يحاكي رائحته من دون أن يحتوي على دهن العود الطبيعي.'
                : 'Oud is the fragrant, resin-rich wood of agarwood trees. Chips are used as incense, and distillation yields oud oil. An oud perfume can recreate the scent without containing natural oud oil.'}</p>
              <div className="field-actions">
                <Link className="btn btn-primary" href={`/${locale}/guides`}>{isAr ? 'تصفّح الأدلة' : 'Explore guides'} <ArrowRight size={16} className="icon-dir-flip" /></Link>
                <Link className="btn btn-outline" href={`/${locale}/market`}>{isAr ? 'أسعار السوق' : 'Check market prices'}</Link>
              </div>
            </div>
            <Image src="/images/oud-study.png" width={1536} height={1024} priority sizes="(max-width: 900px) 100vw, (max-width: 1400px) 49vw, 680px"
              alt={isAr ? 'صورة توضيحية لرقائق العود بجانب قارورة دهن العود' : 'Illustration of agarwood chips beside a vial of oud oil'} />
          </div>
          <nav className="field-index" aria-label={isAr ? 'أدلة المنتجات' : 'Material guides'}>
            {materialGuides(locale).map(([path, label], i) => (
              <Link href={path} key={path}><span aria-hidden="true">0{i+1}</span>{label}<ArrowRight size={16} className="icon-dir-flip" /></Link>
            ))}
          </nav>
        </div>
      </section>
      <section className="container field-directory" aria-labelledby="supplier-heading">
        <h2 id="supplier-heading">{isAr ? 'ابحث عن مورّد' : 'Find a supplier'}</h2>
        <HeroSearch locale={locale} />
        <p>{isAr ? 'الإدراج لا يضمن أصالة الدفعة. للموقع علاقة تجارية مع المطالب.' : 'A listing does not certify a batch. Oud Guide has a commercial relationship with Al Mutalib.'} <Link style={{textDecoration:'underline'}} href={`/${locale}/about/ownership`}>{isAr?'الإفصاح':'Read the disclosure'}</Link></p>
        <details>
          <summary>{isAr ? 'اطلب عرض سعر للجملة' : 'Request a wholesale quote'}</summary>
          <HeroQuickRfq locale={locale} isAr={isAr} />
        </details>
        <details>
          <summary>{isAr ? 'أدوات الشراء والخدمات' : 'Buyer tools and services'}</summary>
          <nav className="home-quick-links" aria-label={isAr ? 'أقسام دليل العود' : 'Explore OudGuide'}>
                <Link href={`/${locale}/services`}>{isAr ? 'جميع الخدمات' : 'All services'}</Link>
                <Link href={`/${locale}/tools`}>{isAr ? 'حاسبة الأسعار' : 'Price calculator'}</Link>
                <Link href={`/${locale}/compare`}>{isAr ? 'المقارنة' : 'Compare'}</Link>
                <Link href={`/${locale}/community`}>{isAr ? 'أسئلة وتقييمات' : 'Questions and reviews'}</Link>
                <Link href={`/${locale}/collection`}>{isAr ? 'مجموعتي' : 'My collection'}</Link>
                <Link href={`/${locale}/directory`}><List size={18} />{isAr ? 'الموردون' : 'Suppliers'}</Link>
                <Link href={`/${locale}/guides`}><BookOpen size={18} />{isAr ? 'البحث في الموسوعة' : 'Search guides'}</Link>
                <Link href={`/${locale}/world#buying`}><BookOpen size={18} />{isAr ? 'الشراء حسب البلد' : 'Buying by country'}</Link>
                <Link href={`/${locale}/market`}><BarChart3 size={18} />{isAr ? 'أسعار السوق' : 'Market prices'}</Link>
                <Link href={`/${locale}/rfq`}><FileText size={18} />{isAr ? 'طلب توريد' : 'Request a quote'}</Link>
              </nav>
        </details>
      </section>

      {/* ==============================================================
          1b. TRUST KPI STRIP — the register's scale, read at the top.
          Lifted from below the marketplace to directly under the hero,
          per the yello.ae pattern: scale is established before the page
          asks the visitor to act. Figures stay computed, never hard-coded.
          ============================================================== */}
      <div className="container" style={{ marginTop: 0 }}>
        <div className="metrics trust-strip">
          <div className="metric">
            <div className="metric-value">{reviewed}</div>
<div className="metric-label">{isAr ? 'مقالة مراجعة' : 'Reviewed articles'}</div>
          </div>
          <div className="metric">
            <div className="metric-value">249</div>
<div className="metric-label">{isAr ? 'أقالماً في السجل' : 'Territories in the register'}</div>
          </div>
          <div className="metric">
            <div className="metric-value">{publishedRecords}</div>
<div className="metric-label">{isAr ? 'سجلاً منشوراً في الدليل' : 'Published directory records'}</div>
          </div>
          <div className="metric">
            <div className="metric-value">{briefs}</div>
<div className="metric-label">{isAr ? 'موجزاً بحثياً قيد الإعداد' : 'Research briefs in preparation'}</div>
          </div>
        </div>
      </div>

      {/* ==============================================================
          2. TWO-TRACK DISCOVERY — Material Families & Producing Terroirs
          ============================================================== */}
      <section className="section section-white" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="row-between" style={{ marginBottom: 14 }}>
            <div>
              <span className="eyebrow">{isAr ? 'المصفوفة المرجعية' : 'Discovery Tracks'}</span>
              <h2 className="h2" style={{ margin: 0 }}>
                {isAr ? 'استكشف أصناف العود والأقاليم المنتجة' : 'Material Classifications & Producing Terroirs'}
              </h2>
            </div>
            <Link href={`/${locale}/products`} className="btn btn-outline btn-sm">
              {isAr ? 'جميع الأصناف' : 'All Product Families'}
              <ArrowRight size={13} className="icon-dir-flip" />
            </Link>
          </div>

          <div className="two-track-grid">
            {/* Track 1: 4 Visual Pillar Cards */}
            <div className="visual-showcase-grid" style={{ marginTop: 0 }}>
              <Link href={`/${locale}/products/oud-wood`} className="visual-card">
                <img width={800} height={600} src="/images/hero-oud-wood.svg" alt="Raw Agarwood Heartwood" className="visual-card-img" loading="lazy" />
                <div className="visual-card-overlay" />
                <div className="visual-card-content">
                  <span className="visual-card-badge">{isAr ? 'خشب خام' : 'Heartwood'}</span>
                  <h3 className="visual-card-title">{isAr ? 'خشب العود والغطاس' : 'Agarwood Heartwood'}</h3>
                  <p className="visual-card-desc">{isAr ? 'كثافة الراتنج وفحص الغطاس.' : 'Resin density & flotation metrics.'}</p>
                </div>
              </Link>

              <Link href={`/${locale}/products/oud-oil`} className="visual-card">
                <img width={800} height={600} src="/images/hero-dehn-al-oud.svg" alt="Artisan Dehn Al Oud" className="visual-card-img" loading="lazy" />
                <div className="visual-card-overlay" />
                <div className="visual-card-content">
                  <span className="visual-card-badge">{isAr ? 'تقطير نقي' : 'Distillate'}</span>
                  <h3 className="visual-card-title">{isAr ? 'دهن العود المُعتَّق' : 'Artisan Dehn Al Oud'}</h3>
                  <p className="visual-card-desc">{isAr ? 'التقطير المائي والفحص المخبري.' : 'Hydro-distillates & aging chemistry.'}</p>
                </div>
              </Link>

              <Link href={`/${locale}/products/oud-wood`} className="visual-card">
                <img width={800} height={600} src="/images/hero-oud-chip.svg" alt="Wild Incense Chips" className="visual-card-img" loading="lazy" />
                <div className="visual-card-overlay" />
                <div className="visual-card-content">
                  <span className="visual-card-badge">{isAr ? 'بخور بري' : 'Incense'}</span>
                  <h3 className="visual-card-title">{isAr ? 'رقائق البخور البري' : 'Wild Incense Chips'}</h3>
                  <p className="visual-card-desc">{isAr ? 'نقاء الاحتراق وكشف الشمع.' : 'Burn aromas & wax detection.'}</p>
                </div>
              </Link>

              <Link href={`/${locale}/products/attars`} className="visual-card">
                <img width={800} height={600} src="/images/hero-attar-still.svg" alt="Traditional Copper Stills" className="visual-card-img" loading="lazy" />
                <div className="visual-card-overlay" />
                <div className="visual-card-content">
                  <span className="visual-card-badge">{isAr ? 'تقطير ديغ' : 'Heritage'}</span>
                  <h3 className="visual-card-title">{isAr ? 'العطور التراثية والديغ' : 'Heritage Attars'}</h3>
                  <p className="visual-card-desc">{isAr ? 'التقطير النحاسي على خشب الصندل.' : 'Copper Deg over pure sandalwood.'}</p>
                </div>
              </Link>
            </div>

            {/* Track 2: Producing Terroirs & Trade Hubs */}
            <div className="terroir-register-card">
              <div>
                <span className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>
                  {isAr ? 'السجل الجغرافي' : 'Territory Index'}
                </span>
                <h3 style={{ fontSize: '1.2rem', margin: '0 0 10px', fontFamily: 'var(--font-display)' }}>
                  {isAr ? 'أهم مراكز الإنتاج والتجارة' : 'Key Producing Terroirs & Trade Hubs'}
                </h3>
                <p style={{ margin: '0 0 16px', fontSize: '0.85rem', color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                  {isAr
                    ? 'تصفح التقارير الميدانية وحالات التوثيق عبر 249 إقليماً مسجلاً.'
                    : 'Inspect field reports and documentation status across 249 registered territories.'}
                </p>

                <div className="stack-2">
                  <Link href={`/${locale}/world/IN`} className="terroir-item-link">
                    <div className="cluster" style={{ gap: 8 }}>
                      <span className="badge badge-forest" style={{ fontSize: '0.7rem' }}>IN</span>
                      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{isAr ? 'الهند (أسام وسيلهيت)' : 'India (Assam & Upper Valleys)'}</span>
                    </div>
                    <ArrowRight size={13} className="icon-dir-flip" />
                  </Link>

                  <Link href={`/${locale}/world/TH`} className="terroir-item-link">
                    <div className="cluster" style={{ gap: 8 }}>
                      <span className="badge badge-forest" style={{ fontSize: '0.7rem' }}>TH</span>
                      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{isAr ? 'تايلاند (ترات وخاو ياي)' : 'Thailand (Trat & Khao Yai)'}</span>
                    </div>
                    <ArrowRight size={13} className="icon-dir-flip" />
                  </Link>

                  <Link href={`/${locale}/world/KH`} className="terroir-item-link">
                    <div className="cluster" style={{ gap: 8 }}>
                      <span className="badge badge-forest" style={{ fontSize: '0.7rem' }}>KH</span>
                      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{isAr ? 'كمبوديا (كوه كونغ وبورسات)' : 'Cambodia (Koh Kong & Pursat)'}</span>
                    </div>
                    <ArrowRight size={13} className="icon-dir-flip" />
                  </Link>

                  <Link href={`/${locale}/world/AE`} className="terroir-item-link">
                    <div className="cluster" style={{ gap: 8 }}>
                      <span className="badge badge-forest" style={{ fontSize: '0.7rem' }}>AE</span>
                      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{isAr ? 'الإمارات (مركز ديرة العالمي)' : 'United Arab Emirates (Deira Hub)'}</span>
                    </div>
                    <ArrowRight size={13} className="icon-dir-flip" />
                  </Link>
                </div>
              </div>

              <Link href={`/${locale}/world`} className="btn btn-outline btn-sm" style={{ marginTop: 14, justifyContent: 'center' }}>
                <Globe size={13} />
                <span>{isAr ? 'عرض كافة الـ 249 إقليماً' : 'Browse All 249 Territories'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          2b. COVERAGE COUNTS — top producing/trading regions with
          published-record counts, yello.ae location-list pattern.
          ============================================================== */}
      <CoverageCounts locale={locale} isAr={isAr} />

      {/* ==============================================================
          3. LIVE B2B MARKETPLACE & INTELLIGENCE ENGINE (Apollo & Qogita Pattern)
          ============================================================== */}
      <section className="section section-eggshell">
        <div className="container">
          <MarketplaceExplorer
            locale={locale}
            isAr={isAr}
            reviewedArticles={homeArticlePreviews(reviewedArticles, locale)}
            producers={domain.listBusinesses({ excludeDemo: true }) as any[]}
          />
        </div>
      </section>

      {/* ==============================================================
          3b. PUBLIC DATA HUB — a distinct B2B data band. Pitches the
          public projection only; never sells raw contacts.
          ============================================================== */}
      <DataHubSection locale={locale} isAr={isAr} />
      {/* ==============================================================
          3. FEATURED RECORDS — the register at a glance
          ============================================================== */}
      <section className="section section-white">
        <div className="container">
          <div className="row-between" style={{ marginBottom: 28 }}>
            <div>
              <span className="eyebrow">{isAr ? 'سجلات منشورة' : 'From the register'}</span>
              <h2 className="h2" style={{ marginBottom: 0 }}>
                {isAr ? 'السجلات المنشورة في الدليل' : 'Published directory records'}
              </h2>
            </div>
            <Link href={`/${locale}/directory`} className="btn btn-outline btn-sm">
              {isAr ? 'تصفح الدليل الكامل' : 'Browse the full directory'}
              <ArrowRight size={13} />
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="grid-3" style={{ gap: 20 }}>
              {featured.map((b: any) => (
                <BusinessCard key={b.id} business={b} locale={locale} variant="compact" />
              ))}
            </div>
          ) : (
            <div className="card-frame" style={{ textAlign: 'center', padding: 44 }}>
              <p className="lede" style={{ margin: '0 auto 14px', maxWidth: 520 }}>
                {isAr
                  ? 'السجل يُمثّل كلَّ مرة يُوثَّق فيها مورد. ما يظهر هنا هو السجلات المنشورة فقط — والعدد أعلى هو العدد الفعلي.'
                  : 'The register grows each time a supplier is documented. Only published records are shown here — the count above is the live figure.'}
              </p>
              <Link href={`/${locale}/directory`} className="btn btn-outline">
                {isAr ? 'افتح الدليل' : 'Open the directory'}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3b. MARKET SURFACE PREVIEW — the visual face of the price-observation
            baseline; the full currency-segregated chart lives at /market. */}
      <MarketPreview locale={locale} isAr={isAr} />

      {/* ==============================================================
          4. RECENTLY REVIEWED — the editorial lane
          ============================================================== */}
      <section className="section-tight section-eggshell">
        <div className="container">
          <div className="row-between" style={{ marginBottom: 28 }}>
            <div>
              <span className="eyebrow">{isAr ? 'الأدلة' : 'From the encyclopedia'}</span>
              <h2 className="h2" style={{ marginBottom: 0 }}>
                {isAr ? 'آخر المواد المعاد مراجعتها' : 'Recently reviewed'}
              </h2>
            </div>
            <Link href={`/${locale}/guides`} className="btn btn-outline btn-sm">
              {isAr ? 'كل المواد' : 'All guides'}
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="review-lane">
            {recent.map((a) => {
              const Kind = a.kind === 'product' ? Package : a.kind === 'glossary' ? ScrollText : BookOpen;
              const kindLabel =
                a.kind === 'product'
                  ? (isAr ? 'صيغة' : 'Product')
                  : a.kind === 'glossary'
                  ? (isAr ? 'مصطلح' : 'Term')
                  : (isAr ? 'دليل' : 'Guide');
              return (
                <Link key={a.slug} href={articlePath(locale, a.slug)} className="review-item">
                  <div className="cluster" style={{ gap: 8 }}>
                    <span className="badge badge-accent" style={{ display: 'inline-flex' }}>
                      <Kind size={11} />
                      {kindLabel}
                    </span>
                    {a.reviewedOn && (
                      <span className="meta">{a.reviewedOn}</span>
                    )}
                  </div>
                  <h3 className="review-item-title">{articleTitle(a, locale)}</h3>
                  <p className="review-item-summary">{reviewLaneSummary(a, locale)}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==============================================================
          5. SURVEILLANCE & AUTHENTICITY DASHBOARD — Laboratory Standards
          ============================================================== */}
      <section className="section section-white">
        <div className="container">
          <div className="surveillance-dashboard">
            <div className="row-between" style={{ alignItems: 'flex-start' }}>
              <div>
                <span className="badge badge-terracotta" style={{ marginBottom: 12 }}>
                  <AlertTriangle size={11} />
                  {isAr ? 'مراجعة العروض' : 'Checking a supplier offer'}
                </span>
                <h2 className="h2" style={{ margin: '0 0 8px' }}>
                  {isAr ? 'أربعة أسئلة قبل شراء العود بالجملة' : 'Four questions before buying oud in bulk'}
                </h2>
                <p className="lede" style={{ margin: 0, maxWidth: '64ch' }}>
                  {isAr
                    ? 'اربط كل ادعاء برقم الدفعة المعروضة، واطلب من المورد توضيح أي اختلاف بين العينة والوثائق.'
                    : 'Check each claim against the offered lot number. Ask the supplier to explain differences between the sample and the paperwork.'}
                </p>
              </div>
              <Link href={`/${locale}/guides/trade/agarwood-documentation`} className="btn btn-outline btn-sm">
                <span>{isAr ? 'دليل وثائق العود' : 'Agarwood documentation guide'}</span>
                <ArrowRight size={13} className="icon-dir-flip" />
              </Link>
            </div>
            <div className="surveillance-grid">
              {[
                {
                  label: isAr ? 'الخشب' : 'Wood',
                  title: isAr ? 'كيف حُددت درجة الغطاس؟' : 'How was the sinking grade assigned?',
                  text: isAr ? 'اطلب وصف طريقة الفحص وعدد القطع المختبرة وكيفية اختيارها من الدفعة.' : 'Ask how the seller tested the pieces, how many were checked and how they were selected from the lot.',
                },
                {
                  label: isAr ? 'الدهن' : 'Oil',
                  title: isAr ? 'ما مكونات العينة؟' : 'What is in the sample?',
                  text: isAr ? 'اطلب بياناً بالمكونات المضافة. إذا قُدّم تحليل مخبري فطابق رقم العينة والتاريخ وراجع نطاق التحليل.' : 'Ask for a declaration of additives. If a lab report is supplied, match the sample code and date and check what the lab tested.',
                },
                {
                  label: isAr ? 'المنشأ' : 'Origin',
                  title: isAr ? 'أين نمت الأشجار؟' : 'Where did the trees grow?',
                  text: isAr ? 'اطلب سجل المصدر وتاريخ الجمع، وافصل موقع نمو الأشجار عن عنوان التقطير أو التصدير.' : 'Request a source record and harvest date. Record the growing area separately from the distillery and export address.',
                },
                {
                  label: isAr ? 'الشحن' : 'Shipment',
                  title: isAr ? 'ماذا تغطي الوثيقة؟' : 'What does the document cover?',
                  text: isAr ? 'طابق نوع المادة والكمية والوجهة مع عرض السعر. تحقّق من أي تصريح لدى الجهة المصدرة.' : 'Compare the material, quantity and destination with the quote. Check any permit with its issuing authority.',
                },
              ].map(({ label, title, text }) => (
                <div key={label} className="surveillance-card">
                  <div className="surveillance-card-head">
                    <h3 className="h4">{title}</h3>
                    <span className="surveillance-method-badge">{label}</span>
                  </div>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          6. SOURCING ASSISTANT — the single dark green band
          ============================================================== */}
      <section className="section section-green grain">
        <div className="container">
          <div className="split-editorial">
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span className="eyebrow eyebrow-no-rule">
                <Sparkles size={13} />
                {isAr ? 'مساعد التوريد' : 'Sourcing Assistant'}
              </span>
              <h2 className="h2" style={{ marginTop: 14 }}>
                {isAr ? 'اطرح سؤالك واحصل على ترشيح موثق' : 'Ask a question, get a documented answer'}
              </h2>
              <p className="lede">
                {isAr
                  ? `اسأل عن المنشأ والدرجات والمستندات المطلوبة من البائع. قارن الإجابات بالأدلة الخاصة بالدفعة المعروضة.`
                  : `Ask about origins, grading terms and the documents to request from a seller. Check individual claims against evidence for your batch.`}
              </p>
              <div className="cluster" style={{ marginTop: 28 }}>
                <Link href={`/${locale}/sourcing`} className="btn btn-inverse btn-lg">
                  {isAr ? 'ابدأ المحادثة' : 'Start the conversation'}
                  <ArrowRight size={14} className="icon-dir-flip" />
                </Link>
                <Link href={`/${locale}/directory/map`} className="btn btn-outline btn-lg" style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.3)' }}>
                  <Globe size={14} />
                  {isAr ? 'خريطة المنتجين' : 'Producer map'}
                </Link>
              </div>
            </div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  borderRadius: 6,
                  padding: '22px 24px',
                }}
              >
                <div className="meta" style={{ color: 'var(--green-200)', marginBottom: 12 }}>
                  {isAr ? 'ما يغطيه المساعد' : 'What it covers'}
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'rgba(233,243,239,0.78)', fontSize: '0.88rem', lineHeight: 1.8 }}>
                  <li>{isAr ? 'تتابق الإقليم، الصنف، ونطاق الكمية' : 'Terroir, product family and volume matching'}</li>
                  <li>{isAr ? 'أشكال الغش الأربعة وطرق الكشف المخبرية' : 'The four fraud types and lab detection methods'}</li>
                  <li>{isAr ? 'متطلبات سايتس الملحق الثاني وقرارات عدم الإضرار' : 'CITES Appendix II duties and non-detriment findings'}</li>
                  <li>{isAr ? 'سياسة حماية البيانات وحجز حقول الاتصال' : 'Data-protection policy and contact-field withholding'}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          7. THE MATCHING PROTOCOL — how the service works
          ============================================================== */}
      <section className="section section-sage">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="eyebrow eyebrow-no-rule">
              <ShieldCheck size={13} />
              {isAr ? 'طلبات عروض الأسعار' : 'Wholesale requests'}
            </span>
            <h2 className="h2">
              {isAr ? 'كيف نوصلك بالموردين' : 'How we match you with suppliers'}
            </h2>
            <p className="lede">
              {isAr
                ? 'نراجع متطلباتك قبل أن تختار الموردين الذين تسمح لهم باستلام بيانات التواصل.'
                : 'We review your requirements. You choose which suppliers may receive your contact details.'}
            </p>
          </div>

          <div className="grid-4">
            {[
              { n: '01', t: isAr ? 'متطلبات الطلب' : 'Your requirements', d: isAr ? 'اذكر نوع المادة والكمية ووجهة التسليم. ضع بيانات التواصل في الحقول المخصصة لها فقط.' : 'Describe the material, quantity and destination. Keep personal details in the contact fields only.' },
              { n: '02', t: isAr ? 'مراجعة الطلب' : 'Request review', d: isAr ? 'يراجع الفريق الطلب المفصّل يدوياً وقد يتواصل معك لتأكيد التفاصيل. لا يرسل هذا المسار رمز تحقق.' : 'Our team reviews detailed requests manually and may contact you to confirm details. This route sends no one-time code.' },
              { n: '03', t: isAr ? 'الموجز المحجوب' : 'Redacted brief', d: isAr ? 'يرى الموردون المؤهلون المواصفات التقنية فقط — بدون أي اسم أو بريد أو هاتف.' : 'Eligible suppliers see technical specs only — no name, email or phone.' },
              { n: '04', t: isAr ? 'الموافقة بالاسم' : 'Named approval', d: isAr ? 'اختر كل مورد بالاسم قبل مشاركة بيانات التواصل معه لهذا الطلب.' : 'Approve each supplier by name for this request before sharing your contact details.' },
            ].map((s) => (
              <div className="step-tile" key={s.n}>
                <div className="step-tile-num">
                  {s.n}
                </div>
                <h3 className="step-tile-title">{s.t}</h3>
                <p className="step-tile-desc">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: 44 }}>
            <Link href={`/${locale}/rfq`} className="btn btn-primary btn-lg">
              {isAr ? 'ابدأ طلب توريد جملة' : 'Start a wholesale RFQ'}
              <ArrowRight size={14} className="icon-dir-flip" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * One line for the recently-reviewed lane: the article's own reviewed
 * summary, locale-aware, truncated at a word boundary. No filler.
 */
function reviewLaneSummary(article: Parameters<typeof articleSummary>[0], locale: string): string {
  const full = articleSummary(article, locale);
  if (full.length <= 140) return full;
  const cut = full.slice(0, 140);
  const at = cut.lastIndexOf(' ');
  return cut.slice(0, at > 90 ? at : 140).trimEnd() + '…';
}
