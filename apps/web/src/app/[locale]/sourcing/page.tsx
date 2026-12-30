import { SearchPage } from '@/components/search-page';
import {localGuide} from '@/lib/local-buying';
import countries from '@/data/country_registry.json';
import { MarketBrief } from '@/components/sourcing/market-brief';
import { Sparkles, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { SourcingAssistant } from '@/components/sourcing/assistant-client';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { pick } from '@/lib/copy/policy';
import { securityClaimCopy } from '@/lib/copy/policy';

/**
 * The sourcing assistant.
 *
 * OG-A12 found this page promising that the assistant "never exposes a
 * supplier\'s contact details" — an absolute assurance. What is actually
 * true is narrower and checkable: the assistant reads the public
 * projection, which withholds contact fields on the server before the
 * assistant ever sees them. The page now says that instead.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';

  return buildMetadata({
    path: `/${locale}/sourcing`,
    title: isAr ? 'مساعد التوريد — اسأل عن إمداد العود' : 'Sourcing Assistant — Ask About Oud Supply',
    description: isAr
      ? 'اسأل عن مواد العود والأقاليم والتقطير ومتطلبات التوريد بالجملة. يقرأ المساعد السجل العلني، ولا يعرض بيانات اتصال أي مورد.'
      : "Ask about agarwood materials, origins, distillation and wholesale requirements. The assistant reads the public register and does not display a producer's contact details.",
    locale,
    alternateLocalePath: `/${locale === 'ar' ? 'en' : 'ar'}/sourcing`,
  });
}

export default async function SourcingPage({
  params,
  searchParams,
}: {
  searchParams: Promise<{ market?: string; to?: string }>;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  const to = countries.find((c) => c.iso2 === String(query.to??'').trim().toUpperCase());
  const market = typeof query.market === 'string' ? query.market : '';
  const isAr = locale === 'ar';
  const local=to && localGuide('buying/in/'+to.proposed_slug);
  if(local && !local.indexable) return <section id="brief" className="container og-work">
    <h1>{isAr?local.nameAr:local.name}</h1>
    <p>{isAr?'لم يتم تأكيد مسار التسليم. راجع شروط الوصول أولا.':'Delivery is unconfirmed. Review access conditions before arranging a shipment.'}</p>
    <a href={isAr?local.hrefAr:local.href} hrefLang={locale}>{isAr?local.questionAr:local.question}</a>
  </section>;

  return (
    <div className="section">
      <SearchPage locale={locale} metadata={await generateMetadata({params})} kind="WebPage" />
      <div className="container container-narrow">
        <section className="masthead">
          <div className="masthead-inner">
            <div className="hero-tag">
              <Sparkles size={13} />
              <span>{isAr ? 'مساعد التوريد' : 'Sourcing assistant'}</span>
            </div>
            <h1>
              {isAr ? 'اسأل عن العود والتوريد' : 'Ask about oud sourcing'}
              <span className="accent">{isAr ? 'من السجل العلني' : 'From the public register'}</span>
            </h1>
            <p className="hero-lead">
              {isAr
                ? 'اسأل عن الفرق بين خشب العود ودهن العود والخلطات العطرية، أو عن معنى الدرجة التي يذكرها البائع. يعتمد المساعد على السجل العلني ولا يعرض بيانات اتصال الموردين.'
                : 'Ask how chips, distilled oil and fragrance blends differ, or what a seller means by a grade. The assistant uses public records and leaves out supplier contact details.'}
            </p>
          </div>
        </section>

        <a className="btn btn-outline" href="#brief">
          {isAr ? 'جهّز طلب عينة' : 'Prepare a sample request'}
        </a>
        <div style={{ marginTop: 40 }}>
          <SourcingAssistant locale={locale} />
        </div>
        <div className="og-work">
          <MarketBrief
            key={market + '-' + to?.iso2}
            ar={isAr}
            market={market}
            destinationName={to ? (isAr ? to.arabic_seed : to.english_seed) : ''}
          />
        </div>

        <div className="privacy-shield" style={{ marginTop: 32 }}>
          <ShieldCheck size={24} className="privacy-shield-icon" />
          <div className="privacy-shield-body">
            <h4>{isAr ? 'ماذا يضمنه هذا فعلاً' : 'What this actually guarantees'}</h4>
            <p>{pick(securityClaimCopy.actualControls, locale)}</p>
            <p style={{ marginTop: 10, marginBottom: 0 }}>{pick(securityClaimCopy.notClaimed, locale)}</p>
          </div>
        </div>

        {/* COMPLIANCE — surface the trade & conservation documents this flow depends on */}
        <div
          style={{
            marginTop: 32,
            paddingTop: 28,
            borderTop: '1px solid var(--line)',
          }}
        >
          <h4
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              fontWeight: 500,
              margin: '0 0 8px',
              color: 'var(--ink)',
            }}
          >
            {isAr ? 'مراجعة المستندات قبل الشراء' : 'Compliance before you buy'}
          </h4>
          <p
            style={{
              color: 'var(--ink-soft)',
              fontSize: '0.9rem',
              margin: '0 0 16px',
              maxWidth: 680,
              lineHeight: 1.7,
            }}
          >
            {isAr
              ? 'راجع أدلة التجارة أدناه، وتأكد من الجهات المختصة في بلد الإرسال وبلد الاستلام من المستندات المطلوبة للشحنة والعينة.'
              : 'Use these guides to prepare questions. Confirm the current requirements for your sample and bulk shipment with the authorities at both ends of the route.'}
          </p>
          <div className="cluster" style={{ marginTop: 0, gap: 10, flexWrap: 'wrap' }}>
            <Link href={`/${locale}/guides/trade/agarwood-documentation`} className="btn btn-outline btn-sm">
              {isAr ? 'وثائق الحماية والتجارة' : 'Conservation & trade documentation'}
            </Link>
            <Link href={`/${locale}/guides/trade/cites-import-by-market`} className="btn btn-outline btn-sm">
              {isAr ? 'استيراد سايتس حسب السوق' : 'CITES import by market'}
            </Link>
            <Link href={`/${locale}/guides/trade/document-review-limits`} className="btn btn-outline btn-sm">
              {isAr ? 'ما تثبته مراجعة وثيقة' : 'What reviewing a document establishes'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
