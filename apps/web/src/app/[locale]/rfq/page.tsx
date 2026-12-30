import { SearchPage } from '@/components/search-page';
import { isRfqIntakeConfigured } from '@/lib/rfq-availability';
import Link from 'next/link';
import { ShieldCheck, Sparkles, Clock, CheckCircle2, Target } from 'lucide-react';
import { RfqWizard } from '@/components/rfq/rfq-wizard';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { UnavailableSupplier } from '@/components/rfq/unavailable-supplier';
import { supplierReference } from '@/lib/quote-selection';
import { initialBusinesses, businessSummaryBySlug } from '@/lib/data';
import { buyerApprovalCopy, pick } from '@/lib/copy/policy';
import { queryText } from '@/lib/rfq-context';
import { UnavailableIntake } from '@/components/policy/unavailable-intake';

/**
 * The wholesale intake.
 *
 * OG-A11 found this page showing a supplier slug and describing automatic
 * fallback matching, which did not demonstrate that an additional supplier
 * would need a separate buyer approval. The page now names the supplier
 * in full where one was selected, and states the approval rule that the
 * release policy actually enforces.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';

  return buildMetadata({
    path: `/${locale}/rfq`,
    title: isAr ? 'تقديم طلب توريد عود بالجملة' : 'Request Wholesale Oud and Fragrance Samples or Quotes',
    description: isAr
      ? 'أرسل متطلباتك للعود أو الزيوت العطرية بالجملة أو اطلب عينات. يراجع دليل العود الطلب قبل مشاركته مع الموردين الذين توافق عليهم.'
      : 'Request agarwood, oud oil or fragrance oil samples and wholesale quotes. OudGuide reviews your requirements before sharing them with suppliers you approve.',
    locale,
    alternateLocalePath: `/${locale === 'ar' ? 'en' : 'ar'}/rfq`,
  });
}

export default async function RfqPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ market?: string; profile?: string; supplier?: string; country?: string; destination?: string; family?: string; quantity?: string; volume?: string; samples?: string; purpose?: string; bottles?: string }>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  const market = queryText(sp.market, 8);
  const country = queryText(sp.destination || sp.country);
  const family = queryText(sp.family, 60);
  const quantity = queryText(sp.quantity || sp.volume);
  const purpose = queryText(sp.purpose, 60);
  const bottles = queryText(sp.bottles,80);
  const samples = sp.samples === 'yes' || sp.samples === 'no' ? sp.samples : undefined;
  const isAr = locale === 'ar';

  const supplierSlug = supplierReference(initialBusinesses, sp.supplier, sp.profile);
  if (supplierSlug === null) return <UnavailableSupplier locale={locale} />;

  // The readable business name, never the slug. A page that shows
  // "siam-trat-agarwood-co" to a buyer is showing a database key.
  const selectedSummary = supplierSlug ? businessSummaryBySlug[supplierSlug] : undefined;
  const selectedName = selectedSummary?.displayTitle;
  const selectedIsPublishable = Boolean(selectedSummary?.publishable);
  // The current detailed intake has no production verification delivery.
  // Match the API's availability and never invite an unsendable submission.
  const submissionAvailable = isRfqIntakeConfigured();

  return (
    <div className="section">
      <SearchPage locale={locale} metadata={await generateMetadata({params})} kind="WebPage" />
      <div className="container" style={{ maxWidth: 980 }}>
        <section className="masthead">
          <div className="masthead-inner">
            <div className="hero-tag">
              <Sparkles size={12} />
              <span>{isAr ? 'خدمة التوريد المحايدة' : 'Neutral wholesale sourcing'}</span>
            </div>
            <h1>
              {isAr ? 'متطلبات توريد العود بالجملة' : 'Wholesale oud and fragrance requirements'}
              <span className="accent">
                {isAr ? 'ما ينطبق على طلبك فقط.' : 'Only what applies to your request.'}
              </span>
            </h1>
            <p className="hero-lead">
              {isAr
                ? 'تصل متطلباتك إلى دليل العود أولاً. يحوّلها الفريق إلى موجز فني خالٍ من اسمك وبيانات اتصالك. لا يصل الطلب إلى مورد إلا بعد أن تعتمده بالاسم لهذا الطلب.'
                : 'Your requirement comes to OudGuide first. It becomes a technical brief with no name and no contact details. Nothing reaches a supplier until you approve them by name for that request.'}
            </p>

            <div className="masthead-actions">
              <span className="badge badge-emerald">
                <ShieldCheck size={12} />
                {isAr ? 'بياناتك تبقى محجوبة حتى موافقتك' : 'Details withheld until you approve'}
              </span>
              <span className="badge badge-locked">
                <Clock size={12} />
                {isAr ? 'محفوظ للمراجعة اليدوية' : 'Stored for manual review'}
              </span>
            </div>
          </div>
        </section>
        <details style={{marginBlock:16,lineHeight:1.7}}>
          <summary style={{cursor:'pointer',fontWeight:600}}>{locale==='ar'?'كيف أقارن ردود المورّدين؟':'How can I compare supplier responses?'}</summary>
          <p>{locale==='ar'?'اطلب من كل مورّد تسعير الكمية الصافية نفسها للوجهة وشروط التسليم نفسها. افصل ثمن العيّنة عن التعبئة والشحن. عند مقارنة دهن العود لا تحوّل بين الغرام والملليلتر من دون معرفة الكثافة المقاسة للدفعة.':'Ask each supplier to quote the same net quantity, destination and delivery terms. Separate the sample price, packing and freight. For oud oil, keep grams and millilitres separate unless you have a measured density for that batch.'}</p>
          <a href={'/'+locale+'/compare'}>{locale==='ar'?'قارن العروض':'Compare offers'}</a>
        </details>

        {/* A REQUEST ADDRESSED TO A NAMED SUPPLIER */}
        {supplierSlug ? (
          <div className="privacy-shield" style={{ marginTop: 32 }}>
            <Target size={20} style={{ color: 'var(--green-600)', flexShrink: 0, marginTop: 2 }} />
            <div className="privacy-shield-body">
              <h4>
                {selectedName
                  ? isAr
                    ? `طلب تسعير موجّه إلى ${selectedName}`
                    : `Pricing request addressed to ${selectedName}`
                  : isAr
                    ? 'طلب تسعير موجّه إلى منشأة محددة'
                    : 'Pricing request addressed to a named supplier'}
              </h4>
              <p>{pick(buyerApprovalCopy.namedRecipient, locale)}</p>
              <p style={{ marginTop: 10, marginBottom: 0 }}>
                {pick(buyerApprovalCopy.additionalRecipientRequiresApproval, locale)}
              </p>
            </div>
          </div>
        ) : null}

        {/* THE FORM */}
        <div style={{ marginTop: 36 }}>
          {!submissionAvailable && <UnavailableIntake isAr={isAr} subject="OudGuide detailed sourcing request" allowDraft />}
          <RfqWizard
            key={[supplierSlug, family, country, quantity, samples, purpose, market, bottles].join('|')}
            locale={locale}
            isAr={isAr}
            selectedSupplier={selectedIsPublishable ? supplierSlug : undefined}
            selectedName={selectedIsPublishable ? selectedName : undefined}
            initialMarket={market}
            initialFamily={family}
            initialDestination={country}
            initialQuantity={quantity}
            initialSamples={samples}
            initialPurpose={purpose}
            initialBottles={bottles}
            submissionAvailable={submissionAvailable}
          />
        </div>

        {/* WHAT HAPPENS NEXT */}
        <section style={{ marginTop: 44 }}>
          <div
            style={{
              padding: '26px 30px',
              border: '1px solid var(--line)',
              borderRadius: 6,
              background: 'var(--bg-pearl)',
            }}
          >
            <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>
              {isAr ? 'ما يحدث بعد الإرسال' : 'What happens after you submit'}
            </span>
            <ol style={{ paddingInlineStart: '20px', margin: 0, lineHeight: 1.75 }}>
              <li style={{ marginBottom: '8px' }}>
                {isAr
                  ? 'نحفظ طلبك كاملاً بأمان ونضعه في قائمة المراجعة اليدوية. لا يُرسل رمز تحقق آلي عبر هذا المسار.'
                  : 'We store your full request securely and mark it unverified until an operator can review it. No OTP is sent by this manual-review route.'}
              </li>
              <li style={{ marginBottom: '8px' }}>
                {isAr
                  ? 'يبقى الطلب في قائمة المشغّل الخاصة ولا يُرسل تلقائياً إلى أي مورد.'
                  : 'The request stays in the private operator queue. It is not automatically delivered to suppliers.'}
              </li>
              <li style={{ marginBottom: '8px' }}>
                {isAr
                  ? 'يمكن للمشغّل مراجعة المتطلبات والتواصل معك يدوياً للتحقق من التفاصيل.'
                  : 'An operator can review the requirement and contact you manually to verify its details.'}
              </li>
              <li style={{ marginBottom: '8px' }}>
                {isAr
                  ? 'أي تعريف لاحق بمورد يتطلب تحققاً وموافقة منفصلة منك على المورد المحدد بالاسم.'
                  : 'A later supplier introduction requires separate verified consent and approval of the named recipient.'}
              </li>
              <li>
                {isAr
                  ? 'حتى يكتمل هذا الإجراء وتصبح الخدمة متاحة، تظل بيانات التواصل خاصة بقائمة مراجعة المشغّل.'
                  : 'Until that workflow is available and completed, your buyer contact remains restricted to the operator review queue.'}
              </li>
            </ol>

            <div
              style={{
                marginTop: 20,
                paddingTop: 16,
                borderTop: '1px solid var(--line)',
              }}
            >
              <div className="cluster" style={{ gap: 10, alignItems: 'flex-start' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--green-600)', flexShrink: 0, marginTop: 3 }} />
                <p className="text-body" style={{ margin: 0, fontSize: '0.93rem' }}>
                  {pick(buyerApprovalCopy.withdrawal, locale)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {country ? (
          <p className="meta" style={{ marginTop: 20, textTransform: 'none' }}>
            {isAr ? 'وجهة الطلب' : 'Request destination'}: {country}
          </p>
        ) : null}

        <p style={{ marginTop: 32 }}>
          <Link href={`/${locale}/policies`} className="btn-link" style={{ fontSize: '0.9rem' }}>
            {isAr ? 'سياسات التشغيل ←' : 'Operating policies →'}
          </Link>
        </p>
      </div>
    </div>
  );
}
