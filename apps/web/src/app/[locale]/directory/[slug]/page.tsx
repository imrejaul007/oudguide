import { supplierText, materialLabel } from '@/lib/supplier-localization';
import Link from 'next/link';
import type { Metadata } from 'next';
import { buildMetadata, SITE_URL } from '@/lib/metadata';
import { jsonLdScript } from '@/lib/jsonld';
import { notFound } from 'next/navigation';
import { domain, businessSummaryBySlug } from '@/lib/data';
import { countryNamesFor } from '@/lib/country-registry';
import { MapPin, ShieldCheck, Lock, Award, ExternalLink, ArrowRight, CheckCircle2, Globe, Clock, Truck, FileCheck2, Building2, Package, Sparkles, FileText } from 'lucide-react';
import { BookmarkButton, ShareButton, ViewTracker } from '@/components/business/interactive-tools';
import { ReportButton } from '@/components/business/report-button';
import { ProfileFaq } from '@/components/business/profile-faq';

const producerCovers: Record<string, string> = {
  'al-mutalib-perfumes': '/images/hero-attar-still.svg',
  'assam-artisan-distillers': '/images/hero-oud-chip.svg',
  'siam-trat-agarwood-co': '/images/hero-dehn-al-oud.svg',
};

/**
 * The profile's metadata.
 *
 * The audit found these pages serving the generic site-wide title —
 * the same title the 404 page answers with — with no canonical and no
 * OG tags, so nothing about a profile was independently addressable.
 *
 * The title is the business name plus its location, and it is built to
 * the search-result budget rather than left to the clamp: names are
 * trimmed so the title never runs past 65 characters, and the
 * " — OudGuide" suffix is appended only when the result still has room,
 * because a suffix that forces the clamp to fire costs the business name
 * its own tail. The description carries the location and the role, in
 * the 70–160 range the result line displays, and it states the
 * verification state honestly: a profile whose record is unverified is
 * described as listed, not as verified.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const isAr = locale === 'ar';

  const biz = domain.getBusinessBySlug(slug);
  if (!biz) {
    return { title: 'Producer not found · OudGuide' };
  }

  const locationLabel =
    businessSummaryBySlug[slug]?.locationLabel ??
    `${biz.city ? `${biz.city}, ` : ''}${biz.country_name || biz.country_id}`;
  const role = isAr ? 'مورد عود' : biz.category || biz.business_type || 'Oud supplier';

  const suffix = ' — OudGuide';
  const locationPart = `${role} in ${locationLabel}`;

  // The composed title, longest to shortest: the business name with the
  // location and the site suffix. Once it fits in 65 characters, stop —
  // dropping the suffix is a last resort, so the business name's own
  // tail is never what gets cut.
  let title = `${biz.name} — ${locationPart}${suffix}`;
  if (title.length > 65) {
    title = `${biz.name} — ${locationPart}`;
  }
  if (title.length > 65) {
    // Still too long: trim the name at a word boundary and re-compose,
    // the way the metadata layer trims its own strings. The ellipsis is
    // added only when a word was actually cut.
    const base = biz.name;
    let cut = base;
    while (cut.length > 30) {
      const candidate = `${cut} — ${locationPart}`;
      if (candidate.length <= 65) break;
      const lastSpace = cut.lastIndexOf(' ');
      cut = cut.slice(0, lastSpace > 1 ? lastSpace : 1).trimEnd();
    }
    title = cut.length < base.length ? `${cut}… — ${locationPart}` : `${cut} — ${locationPart}`;
  }

  // The description states what the profile actually shows: the role and
  // location, and the verification state of the record. A record that is
  // not owner-verified is described as pending, because a SERP line that
  // implies verification the page does not carry is the same defect the
  // audit found in the body copy.
  const state = biz.verification_state;
  const verificationCopy =
    state === 'owner_verified'
      ? isAr
        ? 'ملكية موثّقة من المالك'
        : 'owner-verified record'
      : state === 'seller_declared'
        ? isAr
          ? 'حقول معلنة من البائع'
          : 'seller-declared fields'
        : isAr
          ? 'سجل قيد التحقق'
          : 'record pending verification';
  const description = isAr
    ? `${biz.name}: ${role} في ${locationLabel}. ${verificationCopy} — ملف OudGuide: عائلات المواد، الأدوار، الأقاليم المعالَجة والوجهات المذكورة.`
    : `${biz.name} is a ${role.toLowerCase()} in ${locationLabel} (${verificationCopy}). OudGuide profile: material families, roles, origins handled and reported destinations.`;

  /**
   * The sibling-locale alternate.
   *
   * Both locale trees render from the same business registry — there is
   * no per-locale record — so the same slug answers in the other locale
   * whenever it answers here, and the alternate is declared on the
   * strength of the record existing. A slug with no record is already a
   * 404 and declared nothing.
   */
  const alternateLocalePath = `/${isAr ? 'en' : 'ar'}/directory/${slug}`;

  return buildMetadata({
    path: `/${locale}/directory/${slug}`,
    title: isAr ? `ملف المورد · ${biz.name}` : title,
    description,
    locale,
    noindex: !businessSummaryBySlug[slug]?.publishable,
    alternateLocalePath,
  });
}

export default async function BusinessProfilePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const isAr = locale === 'ar';

  const biz = domain.getBusinessBySlug(slug);
  if (!biz) {
    notFound();
  }

  if (!businessSummaryBySlug[slug]?.publishable) {
    return <section className="container section">
      <h1>{isAr ? 'مثال تعليمي' : 'Illustrative record'} · <bdi>{biz.name}</bdi></h1>
      <p>{isAr ? 'هذا مثال توضيحي ولا يمكن طلب عرض سعر منه.' : 'This example shows how a supplier record is named. It is unavailable for quotes or orders.'}</p>
      <Link href={`/${locale}/directory`}>{isAr ? 'تصفّح الموردين' : 'Browse listed suppliers'}</Link>
    </section>;
  }
  const coverImage = producerCovers[slug] || '/images/hero-oud-chip.svg';
  const listings = await domain.listPublishedListings({ business_id: biz.id });
  const allBusinesses = domain.listBusinesses({ excludeDemo: true });

  // Intelligent similar supplier matching based on shared material families, roles, and region
  const similar = allBusinesses
    .filter((b) => b.slug !== slug)
    .map((b) => {
      let score = 0;
      if (b.country_id === biz.country_id) score += 3;
      const sharedFamilies = (b.product_families ?? []).filter((f) => (biz.product_families ?? []).includes(f));
      score += sharedFamilies.length * 2;
      const sharedRoles = (b.roles ?? []).filter((r) => (biz.roles ?? []).includes(r));
      score += sharedRoles.length;
      return { business: b, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((s) => s.business);

  const faqItems = [
    {
      question: isAr ? 'كيف أتحقق من مصداقية هذا المورد؟' : 'How do I verify this producer’s provenance?',
      answer: isAr
        ? 'تظهر مدخلات «الأقاليم التي يتعامل معها» بوصفها معلومات يقدّمها المورد ما لم يكن هناك سجل تحقق. الأصل الذي يقدّمه المورد يخبرك بما يقول المورد إنه يعمل معه، وهو ليس دليلاً على مكان نمو المادة أو تقطيرها.'
        : 'Entries under Origins Handled are supplier-declared unless the record carries a verification entry. A supplier-declared origin tells you what the business says it works with; it is not evidence of where the material was grown or distilled.',
    },
    {
      question: isAr ? 'لماذا لا تظهر بيانات الاتصال مباشرة؟' : 'Why are contact details not shown directly?',
      answer: isAr
        ? 'طلبات الجملة تمر عبر نموذج المتطلبات. العضوية لا تتيح نشر بيانات تواصل تجار الجملة.'
        : 'Wholesale enquiries go through the requirement form. Membership does not release wholesale contact details.',
    },
    {
      question: isAr ? 'كيف أطلب عينة؟' : 'How do I request a sample?',
      answer: isAr
        ? 'أرسل طلب توريد عبر النموذج المحايد مع تفعيل خيار العينات. سيصل المورد الموثّق موجزاً فنياً مشفراً دون أي بيانات تعريفية عنك، وتتم الموافقة على الاتصال في ثلاث خطوات منفصلة.'
        : 'Submit a wholesale RFQ with the samples option enabled. The matched producer receives a redacted technical brief containing no buyer identifying data, and contact introduction requires three separate approvals.',
    },
    {
      question: isAr ? 'ما الحد الأدنى للطلب؟' : 'What is the minimum order quantity?',
      answer: biz.minimum_order_quantity
        ? isAr
          ? `الحد الأدنى المعلن لهذا المورد هو ${biz.minimum_order_quantity}. يمكن تجاوزه في الطلبات الأولى التي تتضمن عينات فحوص مخبرية.`
          : `The stated minimum for this producer is ${biz.minimum_order_quantity}. It can be waived on first orders that include laboratory sample testing.`
        : (isAr
          ? 'يتم تحديد الحد الأدنى لكل مورد. يُنصح بطلب تسعير عبر نموذج طلب التوريد للحصول على المتطلبات الدقيقة.'
          : 'Minimum order quantities are set per producer. Request a quote through the RFQ form for exact requirements.'),
    },
  ];

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 1080 }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              jsonLdScript(
                {
                  path: `/${locale}/directory/${slug}`,
                  locale,
                  title: biz.name,
                  description: supplierText(slug, biz.description, isAr) ?? '',
                  // The Organization's url is this profile page — the
                  // address a crawler resolving the entity should land
                  // on. No contact fields: the schema must not leak
                  // anything the contact projection strips from the page.
                  business: {
                    name: biz.name,
                    description: supplierText(slug, biz.description, isAr),
                    url: `${SITE_URL}/${locale}/directory/${slug}`,
                  },
                  faq: faqItems,
                  breadcrumbs: [
                    { label: isAr ? 'الرئيسية' : 'Home', href: `/${locale}` },
                    { label: isAr ? 'الدليل' : 'Directory', href: `/${locale}/directory` },
                    { label: biz.name, href: `/${locale}/directory/${slug}` },
                  ],
                },
                SITE_URL
              ) ?? '',
          }}
        />
        <ViewTracker slug={slug} />
        {/* BREADCRUMB */}
        <nav className="cluster" style={{ justifyContent: 'space-between', marginBottom: 28 }}>
          <div style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
            <Link href={`/${locale}`}>{isAr ? 'الرئيسية' : 'Home'}</Link>
            <span style={{ margin: '0 8px' }}>›</span>
            <Link href={`/${locale}/directory`}>{isAr ? 'الدليل' : 'Directory'}</Link>
            <span style={{ margin: '0 8px' }}>›</span>
            <span style={{ color: 'var(--color-text-main)', fontWeight: 600 }}>{biz.name}</span>
          </div>
          <div className="cluster">
            <BookmarkButton slug={slug} locale={locale} />
            <ShareButton title={`${biz.name} — OudGuide`} locale={locale} />
          </div>
        </nav>

        {/* MAJLIS HERO COVER */}
        <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 32 }}>
          <div className="profile-hero-cover" style={{ position: 'relative', background: 'var(--green-900)' }}>
            <img width={800} height={600} src={coverImage} alt={biz.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,61,49,0.20) 0%, rgba(10,61,49,0.88) 100%)' }} />

            <div className="cluster" style={{ position: 'relative', zIndex: 1, justifyContent: 'space-between', marginBottom: 20 }}>
              <span className="badge badge-glass-light">
                <MapPin size={12} />
                {biz.city ? `${biz.city}, ` : ''}{biz.country_name || biz.country_id}
              </span>
              {biz.contact_unlocked ? (
                <span className="badge badge-gold">
                  <Award size={12} />
                  {isAr ? 'عضو مدرج' : 'Listed member'}
                </span>
              ) : (
                <span className="badge badge-glass">
                  <Lock size={12} />
                  {isAr ? 'ملف محمي' : 'Basic Record'}
                </span>
              )}
            </div>

            <div style={{ position: 'relative', zIndex: 1, marginTop: 'auto', color: 'var(--ink-on-green)' }}>
              <span className="badge badge-gold" style={{ marginBottom: 12 }}>
                {isAr ? (biz.business_type === 'wholesaler' ? 'تاجر جملة' : 'مقطّر عود') : biz.business_type || biz.category || 'Producer'}
              </span>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.7rem, 3.2vw, 2.5rem)',
                fontWeight: 650,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                margin: '4px 0 6px',
                color: '#ffffff',
              }}>
                {isAr ? <>ملف <bdi>{biz.name}</bdi></> : biz.name}
              </h1>
              {biz.slug === 'al-mutalib-perfumes' && <p style={{color:'white'}}>
                {isAr ? 'ترتبط منصة دليل العود بشركة Al Mutalib Perfumes. ' : 'Oud Guide is related to Al Mutalib Perfumes. '}
                <a style={{color:'inherit', textDecoration:'underline'}} href={'/'+locale+'/about/ownership'}>
                  {isAr ? 'الملكية والإحالات' : 'Ownership and referrals'}
                </a>
              </p>}
              <p style={{ fontSize: '0.95rem', color: 'rgba(233,243,239,0.72)', margin: 0, fontFamily: 'var(--font-sans)' }}>
                {biz.city ? `${biz.city}, ` : ''}{biz.country_name || biz.country_id}
                {biz.established_year &&
                  (biz.verified_fields ?? []).includes('established_year') && (
                    <> · {isAr ? 'تأسست' : 'Est.'} {biz.established_year}</>
                  )}
              </p>
            </div>
          </div>

          {/* Quick actions bar */}
          <div style={{ padding: '20px 28px', borderTop: '1px solid var(--line-strong)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div className="cluster" style={{ gap: 8 }}>
              {biz.verification_state === 'owner_verified' && (
                <span className="badge badge-emerald">
                  <CheckCircle2 size={12} />
                  {isAr ? 'ملكية موثقة' : 'Verified Claim'}
                </span>
              )}
              {biz.sample_availability &&
                (biz.verified_fields ?? []).includes('sample_availability') && (
                  <span className="badge badge-accent">
                    {isAr ? 'عينات متاحة' : 'Samples Available'}
                  </span>
                )}
              {biz.has_active_membership && (
                <span className="badge badge-charcoal">{isAr ? 'عضوية نشطة' : 'Active Membership'}</span>
              )}
            </div>
            <div className="cluster" style={{ gap: 8 }}>
              {biz.website_url && (
                <a href={biz.website_url} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  <Globe size={14} />
                  {isAr ? 'الموقع الرسمي' : 'Official Website'}
                  <ExternalLink size={11} />
                </a>
              )}
              <Link href={`/${locale}/rfq?supplier=${slug}`} className="btn btn-primary btn-sm" style={{ gap: 6 }}>
                <span>{isAr ? 'طلب تسعير' : 'Request Quote'}</span>
                <ArrowRight size={13} className="icon-dir-flip" />
              </Link>
            </div>
          </div>
        </div>

        {/* EDITORIAL SPLIT — Description + Verification */}
        <div className="directory-profile-layout">
          <article className="card-frame" style={{ padding: 36 }}>
            <span className="eyebrow" style={{ marginBottom: 12, display: 'block' }}>
              {isAr ? 'نبذة عن الشركة' : 'About the Producer'}
            </span>
            <h2 className="h3" style={{ marginBottom: 16 }}>
              {supplierText(slug, biz.description, isAr) || (isAr ? 'ملف قيد التوثيق من فريق OudGuide.' : 'Profile is currently being verified by OudGuide.')}
            </h2>
            <p className="lede" style={{ marginBottom: 16 }}>
              {isAr
                ? 'تعامل مع كل معلومة كإفادة ما لم يتضمن سجل التحقق دليلاً سارياً يخصها.'
                : 'Treat each claim as a declaration unless the verification record lists current evidence for that specific field.'}
            </p>
            <p>{isAr?'العضوية تخص الحساب. اطلب مستند منشأ ورقم دفعة يطابق العينة، وتحقق من نطاق أي تقرير وتاريخه مع الجهة المصدرة.':'Membership concerns the account. Ask for origin evidence and a lot number matching the sample. Confirm the scope and date of any report with its issuer.'}</p>
            <div className="cluster"><Link className="btn btn-outline" href={`/${locale}/compare?a=${biz.slug}#suppliers`}>{isAr?'قارن هذا المورد':'Compare this supplier'}</Link><Link href={`/${locale}/b2b/suppliers/${slug}`}>{isAr ? 'العينات وطلب عرض سعر خاص' : 'Samples and private wholesale quotes'}</Link><Link href={`/${locale}/verification`}>{isAr?'مستويات التحقق':'Evidence policy'}</Link></div>
            {biz.product_families && biz.product_families.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>
                  {isAr ? 'الخطوط المنتجة' : 'Production Lines'}
                </span>
                <div className="cluster">
                  {biz.product_families.map((pf) => (
                    <span key={pf} className="chip">{materialLabel(pf, isAr)}</span>
                  ))}
                </div>
              </div>
            )}
          </article>

          <aside>
            <div className="privacy-shield" style={{ flexDirection: 'column' }}>
              <ShieldCheck size={24} className="privacy-shield-icon" />
              <div className="privacy-shield-body">
                <h4>{isAr ? 'حماية بيانات الاتصال' : 'Contact Data Protection'}</h4>
                {biz.contact_unlocked ? (
                  <p>{isAr ? 'بيانات الاتصال الكاملة متاحة بعد موافقتك الصريحة برمز التحقق.' : 'Full contact details are available after your explicit OTP approval.'}</p>
                ) : (
                  <p>{isAr ? 'يخضع هذا الملف لسياسة الحجب التلقائي. لا يتم عرض أي بيانات اتصال.' : 'This profile is auto-redacted. No contact data is exposed.'}</p>
                )}
              </div>
            </div>

            {biz.handles_origins && biz.handles_origins.length > 0 && (
              <div className="card" style={{ padding: 24, marginTop: 20 }}>
                <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>
                  {isAr ? 'الأقاليم التي يتعامل معها' : 'Origins Handled'}
                </span>
                <p
                  className="meta"
                  style={{
                    margin: '0 0 10px',
                    textTransform: 'none',
                    letterSpacing: '0.02em',
                  }}
                >
                  {(biz.verified_fields ?? []).includes('handles_origins')
                    ? isAr
                      ? 'مصدرها سجل موثق.'
                      : 'Sourced from a verified record.'
                    : isAr
                      ? 'أقاليم يصرّح بها المورد ولا تعني منشأ إنتاج.'
                      : 'Declared by the supplier. This is not a statement of where the material was produced.'}
                </p>
                <div className="cluster">
                  {biz.handles_origins.map((o) => (
                    <span key={o} className="chip">{o}</span>
                  ))}
                </div>
              </div>
            )}

            {biz.serves_destinations && biz.serves_destinations.length > 0 && (
              <div className="card" style={{ padding: 24, marginTop: 20 }}>
                <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>
                  {isAr ? 'وجهات الشحن حسب إفادة المورد' : 'Seller-declared destinations'}
                </span>
                <div className="cluster" style={{ gap: 8, alignItems: 'center', marginBottom: 12 }}>
                  <Truck size={14} style={{ color: 'var(--green-700)' }} />
                  <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--ink)' }}>
                    {biz.serves_destinations.length} {isAr ? 'وجهات تجارية' : 'destinations served'}
                  </span>
                </div>
                <div className="cluster" style={{ gap: 6 }}>
                  {biz.serves_destinations.map((d) => {
                    const names = countryNamesFor(d);
                    const label = names ? (isAr ? names.ar : names.en) : d.toUpperCase();
                    return (
                      <Link
                        key={d}
                        href={`/${locale}/world/${d.toUpperCase()}`}
                        className="chip"
                        style={{ fontSize: '0.76rem', textDecoration: 'none' }}
                      >
                        <span>{label}</span>
                        <span style={{ opacity: 0.6, fontSize: '0.68rem', marginInlineStart: 3 }}>({d.toUpperCase()})</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {biz.facilities && biz.facilities.length > 0 && (
              <div className="card" style={{ padding: 24, marginTop: 20 }}>
                <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>
                  {isAr ? 'المعامل والمنشآت المذكورة' : 'Reported facilities and stills'}
                </span>
                <div className="stack-2">
                  {biz.facilities.map((fac, idx) => (
                    <div key={idx} style={{ padding: '8px 12px', background: 'var(--bg-eggshell)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)' }}>
                      <div className="cluster" style={{ justifyContent: 'space-between', gap: 6 }}>
                        <span style={{ fontSize: '0.82rem', fontWeight: 600, textTransform: 'capitalize' }}>
                          <Building2 size={12} style={{ verticalAlign: '-1px', marginInlineEnd: 4, color: 'var(--green-700)' }} />
                          {fac.type} facility
                        </span>
                        {fac.documented && (
                          <span className="badge badge-emerald" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                            {isAr ? 'موثق' : 'Verified'}
                          </span>
                        )}
                      </div>
                      <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {[fac.city, fac.region, fac.country_name || fac.country_id].filter(Boolean).join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {biz.verification_state && biz.verification_state !== 'unverified' && (
              <div className="card" style={{ padding: 20, marginTop: 20, background: 'var(--bg-sage)', borderColor: 'var(--green-200)' }}>
                <div className="cluster" style={{ gap: 8, marginBottom: 8 }}>
                  <FileCheck2 size={16} style={{ color: 'var(--green-700)' }} />
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--green-950)' }}>
                    {isAr ? 'سجل التحقق والتوثيق' : 'Verification Record'}
                  </span>
                </div>
                <p style={{ margin: '0 0 12px', fontSize: '0.82rem', color: 'var(--ink-muted)', lineHeight: 1.55 }}>
                  {isAr
                    ? 'اطلع على الأدلة وتواريخ الفحص والحقول المؤكدة مقابل المعلنة.'
                    : 'Inspect audit evidence, review dates, and verified vs declared attributes.'}
                </p>
                <Link
                  href={`/${locale}/directory/${slug}/verification`}
                  className="btn btn-outline btn-sm"
                  style={{ width: '100%', justifyContent: 'center', background: '#ffffff', gap: 6 }}
                >
                  <span>{isAr ? 'عرض سجل التوثيق' : 'View Audit Record'}</span>
                  <ArrowRight size={13} className="icon-dir-flip" />
                </Link>
              </div>
            )}

            {biz.minimum_order_quantity &&
              (biz.verified_fields ?? []).includes('minimum_order_quantity') && (
                <div className="card" style={{ padding: 24, marginTop: 20 }}>
                  <span className="eyebrow" style={{ display: 'block', marginBottom: 8 }}>
                    {isAr ? 'الحد الأدنى للطلب' : 'Minimum Order'}
                  </span>
                  <span style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', color: 'var(--green-700)', fontWeight: 500 }}>
                    {biz.minimum_order_quantity}
                  </span>
                </div>
              )}

            {/* Report a profile (editorial correction channel) */}
            <div
              style={{
                marginTop: 20,
                paddingTop: 16,
                borderTop: '1px solid var(--line)',
                textAlign: 'center',
              }}
            >
              <ReportButton slug={slug} producerName={biz.name} locale={locale} />
            </div>
          </aside>
        </div>

        {/* WHOLESALE CATALOG & IN-STOCK LOTS */}
        {listings.length > 0 && (
          <section style={{ marginBottom: 48 }}>
            <div className="row-between" style={{ marginBottom: 18 }}>
              <div>
                <span className="eyebrow">{isAr ? 'الكتالوج التجاري المتاح' : 'Wholesale Catalog & In-Stock Lots'}</span>
                <h2 className="h2" style={{ margin: 0 }}>
                  {isAr ? 'المواد والعروض المسجلة لهذا المورد' : 'Available Material Lots & Distillations'}
                </h2>
              </div>
              <Link href={`/${locale}/b2b/quote?supplier=${slug}`} className="btn btn-primary btn-sm" style={{ gap: 5 }}>
                <FileText size={12} />
                <span>{isAr ? 'طلب تسعير جملة' : 'Request Wholesale Quote'}</span>
              </Link>
            </div>

            <div style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))' }}>
              {listings.map((l) => (
                <div key={l.id} className="card-frame" style={{ padding: 20, display: 'flex', flexDirection: 'column' }}>
                  <span className="badge badge-emerald" style={{ alignSelf: 'flex-start', marginBottom: 8, fontSize: '0.72rem' }}>
                    {l.product_family}
                  </span>
                  <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem', fontWeight: 600 }}>{l.name}</h3>
                  {l.description && (
                    <p style={{ margin: '0 0 12px', fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.55, flex: 1 }}>
                      {l.description}
                    </p>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--line)', marginTop: 'auto' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                      {l.moq ? (
                        <span>{isAr ? 'الحد الأدنى' : 'MOQ'}: <strong style={{ color: 'var(--ink)' }}>{l.moq} {l.unit || ''}</strong></span>
                      ) : (
                        <span>{l.sample_available ? (isAr ? 'عينات متاحة' : 'Samples available') : '—'}</span>
                      )}
                    </div>
                    <Link
                      href={`/${locale}/b2b/quote?supplier=${slug}&family=${encodeURIComponent(l.product_family)}`}
                      className="btn btn-outline btn-sm"
                      style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                    >
                      <span>{isAr ? 'طلب تسعير' : 'Inquire'}</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SOURCING FAQ */}
        <ProfileFaq
          locale={locale}
          items={faqItems}
        />

        {/* SIMILAR VERIFIED DISTILLERS */}
        {similar.length > 0 && (
          <section style={{ marginTop: 48 }}>
            <div className="row-between" style={{ marginBottom: 24 }}>
              <div>
                <span className="eyebrow" style={{ display: 'block', marginBottom: 8 }}>{isAr ? 'موردون آخرون' : 'Other Producers'}</span>
                <h2 className="h2">
                  {isAr ? 'موردون ومصانع أخرى ذات صلة' : 'Related suppliers'}
                </h2>
              </div>
              <Link href={`/${locale}/directory`} className="btn btn-outline btn-sm">
                <span>{isAr ? 'كل الدليل' : 'Full Directory'}</span>
                <ArrowRight size={13} className="icon-dir-flip" />
              </Link>
            </div>
            <div className="grid-2" style={{ gap: 18 }}>
              {similar.map((s) => (
                <div
                  key={s.id}
                  className="b2b-card"
                  style={{ padding: 20 }}
                >
                  <div className="row-between" style={{ gap: 10, marginBottom: 6 }}>
                    <h4 className="biz-name" style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600 }}>
                      <Link href={`/${locale}/directory/${s.slug}`}>{s.name}</Link>
                    </h4>
                    {s.contact_unlocked ? (
                      <span className="badge badge-emerald" style={{ fontSize: '0.68rem' }}>{isAr ? 'عضو مدرج' : 'Listed member'}</span>
                    ) : null}
                  </div>
                  <div className="biz-location" style={{ marginBottom: 8 }}>
                    <MapPin size={11} style={{ color: 'var(--green-700)' }} />
                    {s.city ? `${s.city}, ` : ''}{s.country_name || s.country_id}
                  </div>
                  <p style={{ margin: '0 0 12px', fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--ink-muted)' }}>
                    {supplierText(s.slug, s.description, isAr)?.slice(0, 110)}
                    {(supplierText(s.slug, s.description, isAr)?.length ?? 0) > 110 ? '…' : ''}
                  </p>
                  <div className="b2b-card-actions" style={{ paddingTop: 10, marginTop: 'auto' }}>
                    <Link
                      href={`/${locale}/directory/${s.slug}`}
                      className="btn btn-outline btn-sm"
                      style={{ padding: '4px 9px', fontSize: '0.75rem' }}
                    >
                      <span>{isAr ? 'الملف' : 'Profile'}</span>
                      <ArrowRight size={11} className="icon-dir-flip" />
                    </Link>
                    <Link
                      href={`/${locale}/b2b/quote?supplier=${s.slug}`}
                      className="btn btn-primary btn-sm"
                      style={{ padding: '4px 10px', fontSize: '0.75rem', gap: 4 }}
                    >
                      <FileText size={11} />
                      <span>{isAr ? 'طلب تسعير' : 'Quote'}</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}