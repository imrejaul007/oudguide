import { SearchPage } from '@/components/search-page';
import { isRfqIntakeConfigured } from '@/lib/rfq-availability';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { UnavailableSupplier } from '@/components/rfq/unavailable-supplier';
import { supplierReference } from '@/lib/quote-selection';
import { initialBusinesses, businessSummaryBySlug } from '@/lib/data';
import { quickLeadCopy, pick } from '@/lib/copy/b2b-portal';
import { QuickLeadForm } from '@/components/b2b/quick-lead-form';
import { queryText } from '@/lib/rfq-context';
import { UnavailableIntake } from '@/components/policy/unavailable-intake';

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
      ? 'نموذج قصير: المادة، الكمية، الوجهة، وبيانات اتصالك. يراجع دليل العود المتطلبات لمطابقتها مع الموردين.'
      : 'A short form: material, quantity, destination and your contact details. OudGuide reviews your requirements for supplier matching.',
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
    quantity?: string;
    samples?: string;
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
  const initialQuantity = queryText(sp.quantity || sp.volume) || undefined;
  const supplierSlug = supplierReference(initialBusinesses, sp.supplier, sp.profile);
  if (supplierSlug === null) return <UnavailableSupplier locale={locale} />;
  const selectedSupplier = supplierSlug
    ? businessSummaryBySlug[supplierSlug]
    : undefined;

  const publishedSupplier = selectedSupplier?.publishable ? selectedSupplier : undefined;
  const submissionAvailable = isRfqIntakeConfigured();

  return (
    <div className="section">
      <SearchPage locale={locale} metadata={await generateMetadata({params})} kind="WebPage" />
      <div className="container" style={{ maxWidth: 720 }}>
        <section className="masthead">
          <div className="masthead-inner">
            <div className="hero-tag">
              <span>{isAr ? 'طلب جملة سريع' : 'Quick wholesale request'}</span>
            </div>
            <h1>
              {pick(locale, quickLeadCopy.title)}
            </h1>
            <p className="hero-lead">{pick(locale, quickLeadCopy.subtitle)}</p>
          </div>
        </section>
        <details style={{marginBlock:16,lineHeight:1.7}}>
          <summary style={{cursor:'pointer',fontWeight:600}}>{locale==='ar'?'ماذا أذكر في طلب عرض السعر السريع؟':'What should I include in a quick quote?'}</summary>
          <p>{locale==='ar'?'اذكر المادة والكمية ووحدة القياس ومدينة التسليم. يمكنك مثلًا طلب ٣٠ غرامًا من رقائق العود مع التوصيل إلى دبي وتحديد ما إذا كان السعر يشمل عيّنة. استخدم النموذج المفصّل لمواصفات أو دفعة بعينها.':'Name the material, quantity, unit and delivery city. For example, ask for 30 g of oud chips delivered to Dubai and specify whether the price should include a sample. Use the detailed form for a particular lot or specification.'}</p>
          <a href={'/'+locale+'/rfq'}>{locale==='ar'?'طلب توريد مفصّل':'Detailed sourcing request'}</a>
        </details>

        {publishedSupplier && (
          <div className="card-frame" style={{ marginBottom: 20, padding: 16 }}>
            <strong>{isAr ? 'هذا الطلب موجّه إلى' : 'This request is addressed to'}</strong>{' '}
            {publishedSupplier.displayTitle} · {publishedSupplier.locationLabel}
          </div>
        )}

        <div className="card-frame" style={{ padding: 24 }}>
          {!submissionAvailable && <UnavailableIntake isAr={isAr} subject="OudGuide wholesale request" allowDraft />}
          <QuickLeadForm
            key={[initialFamily, initialDestination, initialQuantity, sp.samples, publishedSupplier?.slug].join('|')}
            locale={locale}
            isAr={isAr}
            initialFamily={initialFamily}
            initialDestination={initialDestination}
            initialQuantity={initialQuantity}
            initialSamples={sp.samples === "yes"}
            submissionAvailable={submissionAvailable}
            initialSupplierSlug={publishedSupplier?.slug}
            source="quick-lead-form"
          />
        </div>

      </div>
    </div>
  );
}
