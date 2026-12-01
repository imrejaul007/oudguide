import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { businessSummaryBySlug } from '@/lib/data';
import { quickLeadCopy, portalCopy, pick } from '@/lib/copy/b2b-portal';
import { QuickLeadForm } from '@/components/b2b/quick-lead-form';
import { detailedRfqHref, queryText } from '@/lib/rfq-context';
import { UnavailableIntake } from '@/components/policy/unavailable-intake';
import { getSessionSecret } from '../../../../../../../packages/permissions/src/session-token.ts';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildMetadata({
    path: `/${locale}/b2b/quote`,
    title: isAr ? 'اطلب عرض سعر بالجملة' : 'Request a Wholesale Quote',
    description: isAr
      ? 'نموذج قصير: المادة، الكمية، الوجهة، وبيانات اتصالك. يستجيب موردون معتمدون بعروض الأسعار.'
      : 'A short form: material, quantity, destination and your contact details. Verified suppliers respond with pricing.',
    locale,
    alternateLocalePath: `/${locale === 'ar' ? 'en' : 'ar'}/b2b/quote`,
  });
}

export default async function B2bQuotePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    family?: string;
    supplier?: string;
    destination?: string;
    volume?: string;
    // Aliases the hero widget and storefront CTAs use.
    country?: string;
    profile?: string;
  }>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  const isAr = locale === 'ar';

  // Pre-fill from the query string so every CTA on the site lands here
  // with its context: a product page sends its family, the hero widget
  // sends family/destination/volume, a storefront sends the supplier.
  const initialFamily = queryText(sp.family, 60) || undefined;
  const initialDestination = queryText(sp.destination || sp.country) || undefined;
  const initialQuantity = queryText(sp.volume) || undefined;
  const supplierSlug = queryText(sp.supplier || sp.profile) || undefined;
  const selectedSupplier = supplierSlug
    ? businessSummaryBySlug[supplierSlug]
    : undefined;

  const publishedSupplier = selectedSupplier?.publishable ? selectedSupplier : undefined;
  let submissionAvailable = process.env.NODE_ENV !== 'production' || Boolean(process.env.DATABASE_URL);
  try { getSessionSecret(); } catch { submissionAvailable = false; }

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 720 }}>
        <section className="masthead">
          <div className="masthead-inner">
            <div className="hero-tag">
              <span>{isAr ? 'طلب جملة سريع' : 'Quick wholesale request'}</span>
            </div>
            <h1>
              {pick(locale, quickLeadCopy.title)}
              <span className="accent">{isAr ? 'في دقيقة.' : 'in a minute.'}</span>
            </h1>
            <p className="hero-lead">{pick(locale, quickLeadCopy.subtitle)}</p>
          </div>
        </section>

        {publishedSupplier && (
          <div className="card-frame" style={{ marginBottom: 20, padding: 16 }}>
            <strong>{isAr ? 'هذا الطلب موجّه إلى' : 'This request is addressed to'}</strong>{' '}
            {publishedSupplier.displayTitle} · {publishedSupplier.locationLabel}
          </div>
        )}
        {supplierSlug && !publishedSupplier && (
          <p className="privacy-shield" style={{ marginBottom: 20 }}>
            {isAr
              ? 'المورد المحدد غير منشور حالياً. سيُعامل هذا الطلب كمتطلب توريد عام؛ وستحتاج إلى اعتماد أي مورد بالاسم قبل مشاركة بياناتك.'
              : 'The selected supplier is not currently published. This will be a general sourcing request; you will need to approve any supplier by name before your contact details are shared.'}
          </p>
        )}

        <div className="card-frame" style={{ padding: 24 }}>
          {!submissionAvailable && <UnavailableIntake isAr={isAr} subject="OudGuide wholesale request" allowDraft />}
          <QuickLeadForm
            key={[initialFamily, initialDestination, initialQuantity, publishedSupplier?.slug].join('|')}
            locale={locale}
            isAr={isAr}
            initialFamily={initialFamily}
            initialDestination={initialDestination}
            initialQuantity={initialQuantity}
            submissionAvailable={submissionAvailable}
            initialSupplierSlug={publishedSupplier?.slug}
            source="quick-lead-form"
          />
        </div>

        <p className="discipline-note" style={{ marginTop: 20 }}>
          {isAr
            ? 'للمواصفات الكاملة (67 حقلاً شرطياً) استخدم '
            : 'For the full conditional specification (67 fields) use the '}
          <a href={detailedRfqHref(locale, { family: initialFamily, destination: initialDestination, quantity: initialQuantity, supplier: publishedSupplier?.slug })}>
            {isAr ? 'نموذج التوريد المفصّل' : 'detailed RFQ wizard'}
          </a>
          {isAr ? '.' : '.'}
        </p>
      </div>
    </div>
  );
}

void portalCopy;
