import { SearchPage } from '@/components/search-page';
import { supplierText, materialLabel, minimumLabel } from '@/lib/supplier-localization';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Building2,
  ArrowRight,
  PackageOpen,
  Quote,
  MapPin,
  FileText,
} from 'lucide-react';
import { supplierDescription, supplierStatus } from '@/lib/supplier-search';
import { buildMetadata } from '@/lib/metadata';
import { domain, businessSummaryBySlug } from '@/lib/data';
import { countryNamesFor } from '@/lib/country-registry';
import { portalCopy, pick } from '@/lib/copy/b2b-portal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const isAr = locale === 'ar';
  const summary = businessSummaryBySlug[slug];
  return buildMetadata({
    path: `/${locale}/b2b/suppliers/${slug}`,
    title: summary
      ? isAr
        ? `${summary.displayTitle} — متجر جملة`
        : `${summary.displayTitle} — Wholesale Storefront`
      : isAr
        ? 'متجر جملة'
        : 'Wholesale Storefront',
    description: supplierDescription(summary, isAr),
    locale,
    alternateLocalePath: `/${locale === 'ar' ? 'en' : 'ar'}/b2b/suppliers/${slug}`,
    noindex: !summary?.publishable,
  });
}

export default async function B2bSupplierStorefrontPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const isAr = locale === 'ar';

  // A quarantined fixture must 404 rather than render: the directory
  // resolver's rule, applied to the storefront.
  const summary = businessSummaryBySlug[slug];
  if (!summary || !summary.publishable) {
    notFound();
  }

  // The raw record is what carries the storefront's facts.
  const raw = domain.getRawBusinessBySlug(slug);
  if (!raw) {
    notFound();
  }

  const listings = await domain.listPublishedListings({ business_id: raw.id });
  const location = [raw.city, raw.country_name].filter(Boolean).join(', ');

  return (
    <div className="section">
      <SearchPage locale={locale} metadata={await generateMetadata({params})} kind="WebPage" />
      <div className="container" style={{ maxWidth: 980 }}>
        <Link
          href={`/${locale}/b2b/suppliers`}
          className="supplier-back-link"
          style={{ display: 'inline-flex', gap: 6, alignItems: 'center', color: 'var(--ink-muted)', marginBottom: 16, fontSize: '0.9rem' }}
        >
          <ArrowRight size={12} style={{ transform: 'scaleX(-1)' }} />
          {isAr ? 'كل الموردين' : 'All suppliers'}
        </Link>

        <section className="masthead">
          <div className="masthead-inner">
            <div className="hero-tag">
              <Building2 size={12} />
              <span>{isAr ? 'متجر جملة' : 'Wholesale storefront'}</span>
            </div>
            <h1>
              {isAr ? <>المورّد <bdi>{summary.displayTitle}</bdi></> : summary.displayTitle}
            </h1>
            <p className="badge">{supplierStatus(summary.verificationState, isAr)}</p>
            <p>
              {isAr ? 'حالة الملف لا تثبت جودة دفعة بعينها أو منشأها. اطلب مستندات الدفعة والعينة.'
                : 'Profile status covers the business record. Ask for separate evidence of origin and quality for the lot you are sampling.'}
            </p>
            <nav className="cluster" aria-label={isAr ? 'بيانات المورد' : 'Supplier evidence'}>
              <Link href={`/${locale}/directory/${slug}`}>{isAr ? 'ملف المورد' : 'Read the directory profile'}</Link>
              {raw.verification && raw.verification.state !== 'unverified' && (
                <Link href={`/${locale}/directory/${slug}/verification`}>{isAr ? 'نطاق التحقق' : 'See what has been checked'}</Link>
              )}
            </nav>
            <p className="hero-lead">
              {supplierText(slug, raw.description, isAr) ||
                (isAr
                  ? 'مورد في دليل العود.'
                  : 'A supplier in the OudGuide directory.')}
            </p>

            <div className="masthead-actions">
              {location ? (
                <span className="badge">
                  <MapPin size={12} />
                  {location}
                </span>
              ) : null}
              {raw.established_year ? (
                <span className="badge">{isAr ? `تأسس ${raw.established_year}` : `Est. ${raw.established_year}`}</span>
              ) : null}
              {raw.minimum_order_quantity ? (
                <span className="badge">{isAr ? 'حد أدنى' : 'MOQ'}: {minimumLabel(raw.minimum_order_quantity, isAr)}</span>
              ) : null}
              {raw.sample_availability ? (
                <span className="badge badge-emerald">
                  <PackageOpen size={12} />
                  {isAr ? 'استفسر عن توفر العينات' : 'Confirm sample availability'}
                </span>
              ) : null}
            </div>
          </div>
        </section>

        {/* Facts, gated on the verification record the way the directory does. */}
        <div className="card-frame supplier-facts" style={{ padding: 20, marginTop: 24 }}>
          <h2 style={{ margin: '0 0 12px' }}>{isAr ? 'المواد والأسواق' : 'Materials & markets'}</h2>
          <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div>
              <p className="discipline-note">{isAr ? 'المواد' : 'Families'}</p>
              {(raw.product_families ?? []).map((f) => (
                <span key={f} className="filter-chip" style={{ cursor: 'default', display: 'inline-block', marginRight: 6 }}>
                  {materialLabel(f, isAr)}
                </span>
              ))}
            </div>
            {(raw.serves_destinations?.length ?? 0) > 0 ? (
              <div>
                <p className="discipline-note">{isAr ? 'الوجهات التي يذكرها المورد' : 'Reported destinations'}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {raw.serves_destinations!.map((code) => {
                    const names = countryNamesFor(code);
                    const label = names ? (isAr ? names.ar : names.en) : code.toUpperCase();
                    return (
                      <Link
                        key={code}
                        href={`/${locale}/world/${code.toUpperCase()}`}
                        className="filter-chip"
                        style={{ textDecoration: 'none' }}
                      >
                        <span>{label}</span>
                        <span style={{ opacity: 0.6, fontSize: '0.72rem', marginInlineStart: 4 }}>({code.toUpperCase()})</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <section id="sample-check" style={{ marginTop: 24 }}>
          <h2 className="h3">{isAr ? 'ماذا أطلب قبل شراء عينة؟' : 'What should I ask before paying for a sample?'}</h2>
          <p>{isAr
            ? 'اطلب من المورد كتابة رقم الدفعة على العينة وعرض السعر، وتحديد الوزن الصافي وتكلفة التوصيل ومدة حجز الكمية. إذا تغيّرت الدفعة، اطلب عينة جديدة قبل اعتماد الطلب.'
            : 'Ask the supplier to put the same lot number on the sample and the quote. Confirm net weight, delivery cost and how long the bulk quantity can be held. If the lot changes, request a fresh sample before approving the order.'}</p>
          <Link href={`/${locale}/guides/sourcing/sample-to-bulk-matching`}>{isAr ? 'مطابقة العينة مع دفعة التوريد' : 'Match a sample to a bulk order'}</Link>
        </section>
        <div className="card-frame supplier-contact" style={{ padding: 20, marginTop: 16 }}>
          <p>{isAr ? 'أرسل متطلباتك عبر النموذج. يخضع توجيه الطلب للمراجعة ولا نضمن الرد.' : 'Use the requirement form for supplier enquiries. Routing is reviewed and a reply is not guaranteed.'}</p>
          <Link className="btn btn-outline" href={`/${locale}/rfq?supplier=${encodeURIComponent(slug)}`}>{isAr ? 'إرسال المتطلبات' : 'Submit requirements'}</Link>
        </div>

        {/* The supplier's own published listings. */}
        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: '1.3rem', margin: '0 0 14px' }}>
            {isAr ? 'الإدراجات المنشورة' : 'Published listings'}{' '}
            <span className="accent">{listings.length}</span>
          </h2>

          {listings.length === 0 ? (
            <div className="card-frame" style={{ padding: 24, textAlign: 'center' }}>
              <p className="discipline-body" style={{ margin: 0 }}>
                {isAr
                  ? 'لا توجد منتجات منشورة حالياً. اسأل عن الدفعة وحجم العينة وسعر التسليم. يعتمد التوفر والرد على المورد.'
                  : 'No listings have been published. Ask about the current batch, sample size and delivered price. Availability and response depend on the supplier.'}
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))' }}>
              {listings.map((listing) => (
                <div key={listing.id} className="card-frame" style={{ padding: 18 }}>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--ink-500)' }}>{listing.product_family}</p>
                  <h2 style={{ margin: '4px 0 8px', fontSize: '1.05rem' }}>{listing.name}</h2>
                  {listing.description ? (
                    <p className="discipline-body" style={{ margin: '0 0 10px' }}>{listing.description}</p>
                  ) : null}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--line)' }}>
                    <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                      {listing.moq ? (
                        <span>
                          {isAr ? 'حد أدنى' : 'MOQ'}: <strong style={{ color: 'var(--ink)' }}>{listing.moq} {listing.unit || ''}</strong>
                        </span>
                      ) : null}
                      {listing.sample_available ? (
                        <span style={{ color: 'var(--green-700)' }}>{isAr ? 'استفسر عن توفر العينات' : 'Confirm sample availability'}</span>
                      ) : null}
                    </div>

                    <Link
                      href={`/${locale}/b2b/quote?supplier=${encodeURIComponent(slug)}&family=${encodeURIComponent(listing.product_family)}`}
                      className="btn btn-outline btn-sm"
                      style={{ padding: '4px 10px', fontSize: '0.75rem', gap: 4 }}
                    >
                      <FileText size={11} />
                      <span>{isAr ? 'طلب تسعير' : 'Quote'}</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* The CTA: request this supplier's quote through the quick form,
            pre-filled with the supplier and its first family. */}
        <div className="card-frame" style={{ padding: 24, marginTop: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', margin: 0 }}>
              <Quote size={15} style={{ verticalAlign: '-2px' }} /> {isAr ? 'اطلب عرض سعر لهذا المورد' : 'Request a quote from this supplier'}
            </h2>
            <p className="discipline-note" style={{ margin: '6px 0 0' }}>
              {isAr
                ? 'أقل من دقيقة. يبقى تواصل المشتري محجوباً حتى عتماده.'
                : 'State your quantity, destination and preferred delivery date.'}
            </p>
          </div>
          <Link
            className="btn btn-primary"
            href={`/${locale}/b2b/quote?supplier=${encodeURIComponent(slug)}${raw.product_families?.[0] ? `&family=${encodeURIComponent(raw.product_families[0])}` : ''}`}
          >
            {pick(locale, portalCopy.requestQuoteFor)}
            <ArrowRight size={14} className="icon-dir-flip" />
          </Link>
        </div>
      </div>
    </div>
  );
}
