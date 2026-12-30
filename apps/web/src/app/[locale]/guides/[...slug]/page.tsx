import { BuyerSteps } from '@/components/knowledge/BuyerSteps';
import { ArticleContents } from '@/components/knowledge/ArticleContents';
import { ReadingLinks } from '@/components/knowledge/ReadingLinks';
import {arabicReading} from '@/lib/arabic-reading';
import {OfferCost} from '@/components/offer-cost';
import {hasReaderEdition, reviseArabicCopy} from '@/data/articles/arabic-editions';
import {LocalBuyingAr} from '@/components/knowledge/local-buying-ar';
import {localGuide} from '@/lib/local-buying';
import {LocalBuying} from '@/components/knowledge/local-buying';
import { LocalGuide } from '@/components/knowledge/locations';
import { BuyerChecks } from '@/components/buyer-checks';
import { EditorialFigure } from '@/components/editorial-figure';
import { destinationLinks } from '@/lib/destination-links';
import { MaterialComparison } from '@/components/material-comparison';
import { AnswerContext } from '@/components/answer-context';
import { internationalFragranceSourcingArticles } from '@/data/articles/international-fragrance-sourcing';
import { gccFragranceSourcingArticles } from '@/data/articles/gcc-fragrance-sourcing';
import { uaeFragranceSourcingArticles } from '@/data/articles/uae-fragrance-sourcing';
import { detailedRfqHref } from '@/lib/rfq-context';
import { destinationFragranceSections } from '@/data/articles/destination-fragrance-sections';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getArticle,
  getBrief,
  articleBreadcrumbs,
  articleDirectAnswer,
  articleH1,
  articleLimitations,
  articlePath,
  articleReviewer,
  arabicDecision,
  articleReviewMethod,
  articleSections,
  articleSummary,
  articleTitle,
  hubChildren,
  isIndexable,
  isIndexableInLocale,
  manifestRouteFor,
  resolvedRelated,
} from '@/lib/articles';
import { buildMetadata } from '@/lib/metadata';
import { jsonLdScript } from '@/lib/jsonld';
import { SITE_URL } from '@/lib/metadata';
import { editorialCopy } from '@/lib/copy/policy';
import { pick } from '@/lib/copy/policy';
import { resolveSources } from '@/data/articles/sources';
import { oudBrands } from '@/data/oud-brands';
import { englishArticleEditions } from '@/data/articles/english-editions';
import { fragranceResearchEdition } from '@/data/articles/fragrance-research-edition';
import { fragranceShoppingEdition } from '@/data/articles/fragrance-shopping-edition';
import { fragranceTraditionsEdition } from '@/data/articles/fragrance-traditions-edition';
import { fragranceTradeEdition } from '@/data/articles/fragrance-trade-edition';
import { fragrancePurchaseVerificationEdition } from '@/data/articles/fragrance-purchase-verification-edition';
import { fragranceHouseGuides } from '@/data/articles/fragrance-house-guides';
import { fragranceBuyerEvidenceEdition } from '@/data/articles/fragrance-buyer-evidence-edition';
import { fragranceProcurementEdition } from '@/data/articles/fragrance-procurement-edition';
import { agarwoodOriginAtlasEdition } from '@/data/articles/agarwood-origin-atlas-edition';
import {
  lineageFor,
  newestCompiledOn,
  oldestCompiledOn,
} from '@/data/datasets/price-snapshot-lineage';
import { ShopWithPartner } from '@/components/retail/shop-with-partner';
import { ComparisonGuide } from '@/components/tools/comparison-guides';
import { OudUnitConverter } from '@/components/tools/oud-unit-converter';
import { ArrowRight, FileText, ShieldCheck, ExternalLink, BookOpenCheck, CheckCircle2, Clock } from 'lucide-react';

/**
 * The guide renderer.
 *
 * OG-A01 found that unrelated guides shared one fallback body: the same
 * sections on botanical resin formation, copper versus steam distillation,
 * laboratory testing and trade documentation, behind different titles.
 * The manifest's 772 route candidates were all being rendered by the
 * same template.
 *
 * The fix separates two different kinds of page:
 *
 *   - A reviewed article, which has its own body, its own sources, its
 *     own stated limitations and its own reviewer. It is indexable.
 *   - A research brief, which is a manifest candidate that has not been
 *     written yet. It states the question, the intended scope and the
 *     evidence still to be collected. It is labelled as a brief, it is
 *     `noindex`, and it is not in the sitemap.
 *
 * A brief never borrows another page's prose to fill the space, and a
 * review badge never appears on a page that has not been reviewed.
 */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const fullSlug = slug.join('/');

  const note = localGuide(fullSlug);
  if(note && locale==='ar') return buildMetadata({path:note.hrefAr,locale,type:'article',title:note.titleAr,
    description:note.questionAr,noindex:!note.indexableAr,alternateLocalePath:note.indexable && note.indexableAr?note.href:undefined});
  if(note) return buildMetadata({path:note.href,locale,type:'article',title:note.title,
    description:note.question,noindex:!note.indexable,alternateLocalePath:note.indexable && note.indexableAr?note.hrefAr:undefined});
  const article = getArticle(fullSlug);

  if (article) {
    const reading = locale === 'ar' && arabicReading(article);
    if (reading) return buildMetadata({path:'/ar/guides/'+fullSlug,locale,title:reading.title,description:reading.answer,noindex:true});
    const otherLocale = locale === 'ar' ? 'en' : 'ar';
    return buildMetadata({
      path: `/${locale}/guides/${fullSlug}`,
      title: articleTitle(article, locale),
      description: articleSummary(article, locale),
      locale,
      type: 'article',
      alternateLocalePath: isIndexableInLocale(article, otherLocale) ? `/${otherLocale}/guides/${fullSlug}` : undefined,
      noindex: !isIndexableInLocale(article, locale),
    });
  }

  const brief = getBrief(fullSlug);

  if (brief) {
    const record = brief.record;
    const title = String(record.h1_brief || record.title_brief || '').trim();

    // A brief is not indexable. It is reachable by direct URL so that an
    // editor and a reviewer can see it, and so that an inbound link does
    // not 404 — but it is not offered to a search engine as an answer.
    return buildMetadata({
      path: `/${locale}/guides/${fullSlug}`,
      title: `${title} — research brief`,
      description: `A research brief for ${title}: what this page will cover and the evidence still to be collected. Not yet a finished article.`,
      locale,
      type: 'article',
      noindex: true,
    });
  }

  return { title: 'Guide not found · OudGuide' };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  const isAr = locale === 'ar';
  const fullSlug = slug.join('/');
  const note = localGuide(fullSlug);
  if(note) return isAr?<LocalBuyingAr guide={note}/>:<LocalBuying guide={note}/>;

  const article = getArticle(fullSlug);

  if (article) {
    const reading = isAr && arabicReading(article);
    if (reading) {
      const service = sourcingServicePrefills.get(fullSlug.split('/').at(-1) ?? '');
      const destination = fragranceSourcingDestinations[fullSlug.split('/').slice(0,3).join('/')];
      return <article className="container container-narrow" dir="rtl" style={{paddingBlock:40,overflowWrap:'anywhere'}}>
        <Link href="/ar/guides">أدلة العود</Link>
        <p className="meta">ملخص عربي قيد المراجعة التحريرية · النص الكامل بالإنجليزية</p>
        <h1>{reading.title}</h1>
        <div id="answer" className="direct-answer-box"><p>{reading.answer}</p></div>
        {reading.example && <section><h2>مثال للمقارنة</h2><p>{reading.example}</p></section>}
        <h2>سجل المقارنة</h2>
        <p>دوّن رمز العينة والكمية الصافية والعملة وتاريخ العرض. حدّد ما يشمله السعر من تعبئة وشحن ورسوم، واحتفظ بنسخة من المستندات المطابقة للعينة.</p>
        <a download href="/inspection-ar.csv">تحميل سجل الفحص</a>
        <OfferCost ar />
        {service && destination && <Link className="btn btn-primary" href={detailedRfqHref('ar',{...service,destination})}>طلب عرض سعر للوجهة المحددة</Link>}
        <h2>المراجع ونطاقها</h2>
        <p>هذه خلاصة للأصل الإنجليزي. قد تتضمن المراجع كتالوجات تجارية. لا يثبت ورود المنتج توفره أو أصالته.</p>
        <ul>{resolveSources(article.sourceIds).map(source=><li key={source.id}><a href={source.url} rel={source.id.startsWith('AFFILIATED_')?'sponsored noopener':undefined} dir="auto" >{source.labelAr || source.label}</a>{source.scopeAr && <p>{source.scopeAr}</p>}</li>)}</ul>
        <Link href="/ar/about/ownership">العلاقات التجارية</Link> · <a href={'/en/guides/'+fullSlug} hrefLang="en">اقرأ النسخة الإنجليزية</a>
      </article>;
    }
    return <ReviewedArticle article={article} locale={locale} isAr={isAr} />;
  }

  const brief = getBrief(fullSlug);

  if (brief) {
    return <ResearchBrief brief={brief} locale={locale} isAr={isAr} />;
  }

  notFound();
}

/* ==========================================================================
   A reviewed article
   ========================================================================== */

const fragranceSourcingArticles = [...uaeFragranceSourcingArticles, ...gccFragranceSourcingArticles, ...internationalFragranceSourcingArticles];
const fragranceSourcingDestinations: Record<string, string> = {
  'buying/in/united-arab-emirates': 'United Arab Emirates',
  'buying/in/saudi-arabia': 'Saudi Arabia',
  'buying/in/oman': 'Oman',
  'buying/in/qatar': 'Qatar',
  'buying/in/kuwait': 'Kuwait',
  'buying/in/bahrain': 'Bahrain',
  'buying/in/united-states': 'United States',
  'buying/in/canada': 'Canada',
  'buying/in/united-kingdom': 'United Kingdom',
  'buying/in/australia': 'Australia',
  'buying/in/new-zealand': 'New Zealand',
  'buying/in/singapore': 'Singapore',
  'buying/in/japan': 'Japan',
  'buying/in/brazil': 'Brazil',
  'buying/in/france': 'France',
  'buying/in/germany': 'Germany',
  'buying/in/netherlands': 'Netherlands',
  'buying/in/italy': 'Italy',
  'buying/in/spain': 'Spain',
  'buying/in/ireland': 'Ireland',
  'buying/in/portugal': 'Portugal',
  'buying/in/india': 'India',
  'buying/in/switzerland': 'Switzerland',
  'buying/in/sweden': 'Sweden',
  'buying/in/denmark': 'Denmark',
  'buying/in/finland': 'Finland',
  'buying/in/poland': 'Poland',
  'buying/in/greece': 'Greece',
  'buying/in/malaysia': 'Malaysia',
  'buying/in/thailand': 'Thailand',
  'buying/in/indonesia': 'Indonesia',
  'buying/in/vietnam': 'Vietnam',
  'buying/in/mexico': 'Mexico',
  'buying/in/colombia': 'Colombia',
  'buying/in/chile': 'Chile',
  'buying/in/peru': 'Peru',
  'buying/in/ecuador': 'Ecuador',
  'buying/in/argentina': 'Argentina',
  'buying/in/bolivia': 'Bolivia',
  'buying/in/uruguay': 'Uruguay',
  'buying/in/paraguay': 'Paraguay',
  'buying/in/costa-rica': 'Costa Rica',
  'buying/in/panama': 'Panama',
  'buying/in/guatemala': 'Guatemala',
  'buying/in/nigeria': 'Nigeria',
};

const sourcingServicePrefills = new Map([
  ['fragrance-oils', { family: 'perfume oil' }],
  ['wholesale-perfumes', { family: 'finished perfume', purpose: 'wholesale/resale' }],
  ['white-label-perfume', { family: 'finished perfume', purpose: 'private label' }],
  ['perfume-manufacturing', { family: 'finished perfume', purpose: 'manufacturing' }],
]);

const fragranceGuideSlugs = new Set([
  ...Object.keys(destinationFragranceSections),
  ...Object.keys(fragranceProcurementEdition),
  ...Object.keys(fragranceBuyerEvidenceEdition),
  ...fragranceHouseGuides.map(({ slug }) => slug),
  ...Object.keys(fragranceResearchEdition),
  ...Object.keys(fragranceShoppingEdition),
  ...Object.keys(fragranceTraditionsEdition),
  ...Object.keys(fragranceTradeEdition),
  ...Object.keys(fragrancePurchaseVerificationEdition),
]);

/** The atlas edition supersedes the questions from the older English treatments. */
function articleFaq(article: NonNullable<ReturnType<typeof getArticle>>, isAr: boolean) {
  if (!isAr && (agarwoodOriginAtlasEdition[article.slug] || Object.hasOwn(fragranceTradeEdition, article.slug))) return undefined;
  return isAr ? article.faqAr : article.faq;
}

function ReviewedArticle({
  article,
  locale,
  isAr,
}: {
  article: NonNullable<ReturnType<typeof getArticle>>;
  locale: string;
  isAr: boolean;
}) {
  const routes = destinationLinks(article.slug, locale);
  const comparison = isAr && hasReaderEdition(article.slug) ? arabicReading({...article,titleAr:undefined}) : undefined;
  const decision = isAr ? arabicDecision(article) : undefined;
  const pendingArabic = isAr && !isIndexableInLocale(article, locale);
  const relatedBrands = oudBrands.filter((brand) => brand.guide === article.slug);
  const sources = resolveSources(article.sourceIds);
  const breadcrumbs = articleBreadcrumbs(article, locale);
  const related = resolvedRelated(article, locale);
  const sourcingGuide = fragranceSourcingArticles.find((guide) => guide.slug === article.slug);
  const sourcingService = sourcingGuide && sourcingServicePrefills.get(sourcingGuide.slug.split('/').at(-1) ?? '');
  const children = hubChildren(article, locale);
  const isHub = article.kind === 'hub';
  /* Origin pages list the region pages the register documents for the
     country. A hub lists every article beneath it, so the two share the
     card grid but the hub carries the section-wide label. */
  const showsChildren = (isHub || article.kind === 'origin') && children.length > 0;
  // The standing Q&As, in the page's own language. The same array the
  // ArticleJsonLd above mirrors as a FAQPage, so the visible block and the
  // schema cannot diverge.
  const faqItems = articleFaq(article, isAr) ?? [];

  return (
    <article data-review-digest={decision?.digest} data-translation={pendingArabic && hasReaderEdition(article.slug)?article.slug:undefined} className="container container-narrow" style={{ paddingTop: 40, paddingBottom: 60 }}>
      {/* STRUCTURED DATA — built from the same record the page renders from */}
      {!pendingArabic && <ArticleJsonLd article={article} locale={locale} />}

      {/* BREADCRUMB — parent hubs, then the article */}
      <nav
        className="meta"
        style={{ marginBottom: 32, textTransform: 'none', letterSpacing: '0.02em' }}
        aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}
      >
        {breadcrumbs.map((crumb, index) => (
          <span key={crumb.href}>
            {index > 0 && (
              <span style={{ margin: '0 10px', color: 'var(--line-strong)' }} aria-hidden="true">
                /
              </span>
            )}
            {index === breadcrumbs.length - 1 ? (
              <span style={{ color: 'var(--green-700)' }}>{crumb.label}</span>
            ) : (
              <Link href={crumb.href} style={{ color: 'var(--ink-soft)' }}>
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {pendingArabic && (
        <aside className="card" style={{padding:20,marginBottom:20}}>
          {article.directAnswerAr ? 'أُعدّت هذه الترجمة بمساعدة آلية، وهي بانتظار المراجعة التحريرية البشرية.' : 'هذا الدليل متاح حالياً بالإنجليزية. لم تكتمل الترجمة العربية بعد.'}{' '}
          <a href={`/en/guides/${article.slug}`} hrefLang="en">اقرأ النسخة الإنجليزية</a>
        </aside>
      )}
      <div className="editorial-hero-card">
        <div className="cluster" style={{ gap: 8, marginBottom: 16 }}>
          {isHub ? (
            <span className="badge badge-emerald">
              <BookOpenCheck size={11} />
              {isAr ? 'فهرس قسم رئيسي' : 'Curated Section Hub'}
            </span>
          ) : (
            <span className="badge badge-emerald">
              <CheckCircle2 size={11} />
              {pendingArabic ? 'خضعت النسخة الإنجليزية للمراجعة' : decision?.aiReleased ? 'ترجمة ومراجعة بمساعدة الذكاء الاصطناعي' : isAr ? 'مقال تحريري مُراجَع' : 'Reviewed Editorial Guide'}
            </span>
          )}
          <span className="badge badge-locked">
            <Clock size={11} />
            {pendingArabic ? `تاريخ مراجعة النص الإنجليزي ${article.reviewedOn}` : isAr ? `آخر تدقيق ${decision?.date ?? article.reviewedOn}` : `Reviewed ${article.reviewedOn}`}
          </span>
        </div>

        <h1 style={{ marginBottom: 14, color: 'var(--ink)' }}>{articleH1(article, locale)}</h1>
        {!articleDirectAnswer(article, locale).startsWith(articleSummary(article, locale)) && (
          <p className="lede" style={{ margin: 0 }}>{articleSummary(article, locale)}</p>
        )}
      </div>

      {/* THE DIRECT ANSWER — clear authoritative summary */}
      <div id="answer" className="direct-answer-box">
        <h2 style={{fontSize:"1.1rem", marginTop:0}}>
          <CheckCircle2 size={17} style={{ color: 'var(--green-700)' }} />
          <span>{isAr ? 'الجواب المختصر' : 'Short answer'}</span>
        </h2>
        <p>{articleDirectAnswer(article, locale)}</p>
      </div>

      {sources.length > 0 && <a href="#references">{isAr ? "عرض المصادر" : "See sources and what they cover"}</a>}
      <AnswerContext slug={article.slug} locale={locale}/>
      {!pendingArabic && <BuyerSteps locale={locale} slug={article.slug} />}
      <ArticleContents ar={isAr} sections={articleSections(article, locale)} faq={faqItems.length > 0} sources={sources.length>0} />
      {article.slug === 'comparisons/attar-oud-oil-fragrance-oil' && <MaterialComparison locale={locale} />}
      <ComparisonGuide locale={locale} slug={article.slug}/>

      {routes.length > 0 && (
        <nav className="og-panel" aria-label={isAr ? 'أدلة التوريد' : 'Destination sourcing guides'}>
          <h2>{isAr ? 'اختر نوع طلبك' : 'Choose the order you are planning'}</h2>
          <ul>{routes.map(route => (
            <li key={route.href}><Link href={route.href} hrefLang={route.lang}>{route.label}</Link></li>
          ))}</ul>
        </nav>
      )}

      {/* HUB CONTENTS — a hub lists the articles beneath it */}
      {isHub && children.length > 0 && (
        <section style={{ marginBottom: 44 }}>
          <span className="eyebrow" style={{ marginBottom: 14, display: 'block' }}>
            {isAr ? 'في هذا القسم' : 'In this section'}
          </span>
          <div className="grid-2">
            {children.map((child) => (
              <Link
                key={child.slug}
                href={child.href}
                className="card"
                style={{ padding: 22, textDecoration: 'none' }}
              >
                <h3 style={{ fontSize: '1.1rem', marginBottom: 8 }}>{child.label}</h3>
                <p className="text-body" style={{ margin: 0, fontSize: '0.94rem' }}>
                  {child.blurb}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* A country page lists the region pages documented for that country */}
      {!isHub && showsChildren && (
        <section style={{ marginBottom: 44 }}>
          <span className="eyebrow" style={{ marginBottom: 14, display: 'block' }}>
            {isAr ? 'المناطق الموثَّقة في هذه الدولة' : 'Documented regions in this country'}
          </span>
          <div className="grid-2">
            {children.map((child) => (
              <Link
                key={child.slug}
                href={child.href}
                className="card"
                style={{ padding: 22, textDecoration: 'none' }}
              >
                <h3 style={{ fontSize: '1.1rem', marginBottom: 8 }}>{child.label}</h3>
                <p className="text-body" style={{ margin: 0, fontSize: '0.94rem' }}>
                  {child.blurb}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {article.sourceIds.some(id => id.startsWith('AROMA_SOUQ') || id.startsWith('AL_MUTALIB')) && (
        <aside className="card-frame" style={{ padding: 16, marginBottom: 24 }}>
          {isAr
            ? 'تربط دليل العود علاقة تجارية بشركة Al Mutalib. توضح أمثلة أروما سوق ما يُعرض للبيع فقط، ولا تثبت منشأ الدفعة أو جودتها. '
            : 'OudGuide has a commercial relationship with Al Mutalib. Aroma Souq catalogue examples show what is offered for sale. They do not establish a lot’s origin or quality. '}
          <Link href={`/${locale}/about/ownership`}>{isAr ? 'تفاصيل العلاقة' : 'Read the disclosure'}</Link>
        </aside>
      )}
      {comparison && <section>
        {comparison.example && <><h2>مثال للمقارنة</h2><p>{comparison.example}</p></>}
        <h2>سجل المقارنة</h2>
        <p>دوّن رمز العينة والكمية الصافية والعملة وتاريخ العرض. حدّد ما يشمله السعر من تعبئة وشحن ورسوم، واحتفظ بنسخة من المستندات المطابقة للعينة.</p>
        <a download href="/inspection-ar.csv">تحميل سجل الفحص</a>
        <OfferCost ar />
      </section>}
      <LocalGuide locale={locale} slug={article.slug}/>
        <BuyerChecks slug={article.slug} ar={isAr} />
      {/* BODY */}
      <EditorialFigure slug={article.slug} ar={isAr} />
      {article.slug === 'buying/in/united-arab-emirates' && (
        <section className="card-frame" style={{ padding: 'clamp(16px, 4vw, 24px)', marginBottom: 28 }}>
          <h2>{isAr ? 'طلب مركّز عطري بحجم 100 مل داخل الإمارات' : 'Ordering 100 ml of fragrance concentrate in the UAE'}</h2>
          <p className="text-body">
            {isAr
              ? 'لشراء مركّز لصناعة العطور، اذكر الرائحة والاستخدام المقصود ومدينة التسليم. اطلب سعر عبوة 100 مل بالدرهم الإماراتي، وتأكيد توفر هذا الحجم، وتكلفة التوصيل وموعده، وما إذا كان الإجمالي يشمل الضريبة. إذا كنت تقيّم الزيت لطلب جملة، اطلب عينة مرقّمة من الدفعة نفسها وراجع وثائق التركيبة قبل الطلب.'
              : 'For a perfumery concentrate, give the seller your scent, intended use and delivery city. Ask for the 100 ml price in AED, stock for that size, the delivery charge and estimate, and whether the total includes tax. If you are evaluating the oil for a bulk order, request a labeled sample from the proposed batch and review the formulation documents before ordering.'}
          </p>
          <div className="cluster" style={{ gap: 12 }}>
            <Link className="btn btn-primary" href={detailedRfqHref(locale, {
              family: 'perfume oil', quantity: '100 ml', destination: 'United Arab Emirates',
            })}>{isAr ? 'اطلب تسعير 100 مل' : 'Request a 100 ml quote'}</Link>
            <Link className="btn-link" href={`/${locale}/products/perfume-oils`}>
              {isAr ? 'قارن أنواع الزيوت العطرية' : 'Compare fragrance oil formats'}
            </Link>
            <Link className="btn-link" href={`/${locale}/products/sample-sets`}>
              {isAr ? 'اطلب عينات للمقارنة' : 'Request and compare samples'}
            </Link>
          </div>
        </section>
      )}

      <div className="text-body" style={{ fontSize: '1rem' }}>
        {articleSections(article, locale).map((section, index) => (
          <section key={index} id={'section-'+(index+1)} style={{scrollMarginTop:'7rem'}}>
            <h2 style={{ marginTop: index === 0 ? 0 : 44, marginBottom: 14 }}>
              {isAr && section.headingAr ? section.headingAr : section.heading}
            </h2>

            {(isAr && section.bodyAr ? section.bodyAr : section.body ?? []).map((paragraph, pIndex) => (
              <p key={pIndex} style={{overflowWrap:'anywhere'}}>{linkedParagraph(paragraph)}</p>
            ))}

            {section.list?.length ? (
              <ul style={{ paddingInlineStart: '22px', margin: '16px 0' }}>
                {(isAr && section.listAr ? section.listAr : section.list).map((item, itemIndex) => (
                  <li key={itemIndex} style={{ marginBottom: '10px' }}>
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}

            {section.callout && (
              <div
                style={{
                  border: '1px solid var(--line)',
                  borderInlineStart: '2px solid var(--green-600)',
                  borderRadius: 6,
                  padding: '18px 22px',
                  margin: '24px 0',
                  background: 'var(--bg-eggshell)',
                }}
              >
                <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>
                  {isAr && section.callout.titleAr
                    ? section.callout.titleAr
                    : section.callout.title}
                </h3>
                <p style={{ margin: 0 }}>
                  {isAr && section.callout.bodyAr ? section.callout.bodyAr : section.callout.body}
                </p>
              </div>
            )}

            {section.image && (
              <figure style={{ margin: '28px 0', border: '1px solid var(--line)', borderRadius: 8, overflow: 'hidden', background: 'var(--bg)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img width={800} height={500} loading="lazy"
                  src={section.image.src}
                  alt={isAr && section.image.altAr ? section.image.altAr : section.image.alt}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                {(section.image.caption || (isAr && section.image.captionAr)) && (
                  <figcaption style={{ padding: '10px 14px', fontSize: '0.84rem', color: 'var(--ink-muted)', background: 'var(--bg-eggshell)', borderTop: '1px solid var(--line)' }}>
                    {isAr && section.image.captionAr ? section.image.captionAr : section.image.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </section>
        ))}
      </div>

      {/* Interactive unit converter for traditional measurements guide */}
      {article.slug === "using-oud/traditional-oud-measurements-and-units" && (
        <OudUnitConverter locale={locale} />
      )}

      {/* WORKED EXAMPLE — the manifest's required section for a guide */}
      {article.workedExample && (
        <section style={{ marginTop: 44 }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>
            {isAr ? 'مثال تطبيقي' : 'A worked example'}
          </span>
          <div
            style={{
              border: '1px solid var(--line)',
              borderRadius: 6,
              padding: '24px 28px',
              background: 'var(--bg-pearl)',
            }}
          >
            <p style={{ marginTop: 0, fontWeight: 600 }}>
              {isAr && article.workedExample.situationAr
                ? article.workedExample.situationAr
                : article.workedExample.situation}
            </p>
            <ol style={{ paddingInlineStart: '20px', margin: '16px 0', lineHeight: 1.7 }}>
              {(isAr && article.workedExample.stepsAr
                ? article.workedExample.stepsAr
                : article.workedExample.steps
              ).map((step, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>
                  {step}
                </li>
              ))}
            </ol>
            <p style={{ marginBottom: 0 }}>
              {isAr && article.workedExample.takeawayAr
                ? article.workedExample.takeawayAr
                : article.workedExample.takeaway}
            </p>
          </div>
        </section>
      )}

      {/* STANDING QUESTIONS — the guide's Q&As, visible and crawlable, and
          the same array the FAQPage schema above is built from. Rendered as
          plain headings and answers, not a client Accordion: a server page,
          and an answer engine needs the Q&A in crawlable HTML, not in
          collapsed content. A guide without standing Q&As carries none. */}
      {faqItems.length > 0 && (
        <section id="faq" aria-labelledby="faq-title" style={{ marginTop: 44, scrollMarginTop: '7rem' }}>
          <h2 id="faq-title" className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>
            {isAr ? 'أسئلة شائعة' : 'Frequently asked questions'}
          </h2>
          <div style={{ display: 'grid', gap: 24 }}>
            {faqItems.map((item, index) => (
              <div key={index} id={'faq-' + (index + 1)} style={{ scrollMarginTop: '7rem', borderBottom: '1px solid var(--line)', paddingBottom: 20 }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem',
                    fontWeight: 500,
                    margin: '0 0 8px',
                  }}
                >
                  <a href={'#faq-' + (index + 1)} style={{ color: 'inherit' }}>{item.question}</a>
                </h3>
                <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem', lineHeight: 1.65, margin: 0 }}>
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* LIMITATIONS — what this page does not establish */}
      <section
        style={{
          marginTop: 44,
          padding: '22px 26px',
          border: '1px solid var(--line)',
          borderRadius: 6,
          background: 'var(--bg-pearl)',
        }}
      >
        <span className="eyebrow" style={{ display: 'block', marginBottom: 8 }}>
          {isAr ? 'ما لا يثبته هذا المقال' : 'What this article does not establish'}
        </span>
        <p className="text-body" style={{ margin: 0 }}>
          {articleLimitations(article, locale)}
        </p>
      </section>

      {/* SOURCES — Citation Grid */}
      {sources.length > 0 && (
        <section id="references" style={{ marginTop: 44 }}>
          <div className="row-between" style={{ marginBottom: 14 }}>
            <div>
              <span className="eyebrow" style={{ display: 'block', marginBottom: 4 }}>
                {isAr ? 'المصادر والوثائق المرجعية' : 'Cited Scientific & Trade Sources'}
              </span>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontFamily: 'var(--font-display)' }}>
                {isAr ? 'المراجع' : 'References'}
              </h3>
            </div>
            <span className="badge badge-locked">
              {sources.length} {isAr ? 'مصادر' : 'Sources'}
            </span>
          </div>
          <div className="citation-grid">
            {sources.map((source) => (
              <div key={source.id} className="citation-card">
                <div>
                  <a href={source.url} target="_blank" rel={source.id.startsWith('AFFILIATED_') ? 'noopener noreferrer sponsored nofollow' : 'noopener noreferrer'}>
                    <span>{isAr && source.labelAr ? reviseArabicCopy(source.labelAr) : source.label}</span>
                    <ExternalLink size={12} style={{ flexShrink: 0 }} />
                  </a>
                  <span className="meta" style={{ display: 'block', margin: '6px 0', textTransform: 'none', fontSize: '0.78rem' }}>
                    {isAr && source.publisherAr ? reviseArabicCopy(source.publisherAr) : source.publisher} · {isAr ? 'اطلاع' : 'Retrieved'} {source.retrievedOn}
                  </span>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                    {isAr && source.scopeAr ? reviseArabicCopy(source.scopeAr) : source.scope}
                    {source.url.endsWith('/E-PC27-25.pdf') && (
                      <a style={{display:'block'}} href="https://cites.org/eng/pc/27/agenda-documents" rel="noopener noreferrer" target="_blank">
                        {isAr ? 'فهرس الاجتماع السابع والعشرين، الوثيقة ٢٥' : 'Meeting index · PC27 document 25'}
                      </a>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* REVIEW RECORD — who reviewed it, and how */}
      <section
        style={{
          marginTop: 40,
          paddingTop: 20,
          borderTop: '1px solid var(--line)',
        }}
      >
        <div className="cluster" style={{ gap: 10, alignItems: 'flex-start' }}>
          <ShieldCheck size={18} style={{ color: 'var(--green-600)', flexShrink: 0, marginTop: 2 }} />
          <div>
            <span className="eyebrow" style={{ display: 'block', marginBottom: 4 }}>
              {pendingArabic ? 'سجل مراجعة النسخة الإنجليزية' : isAr ? 'سجل المراجعة' : 'Review record'}
            </span>
            <p className="text-body" style={{ margin: 0, fontSize: '0.93rem' }}>
              <strong>{decision?.aiReleased ? 'مراجعة آلية للنسخة العربية' : decision?.reviewer ?? articleReviewer(article, pendingArabic ? 'en' : locale)}</strong> · {decision?.date ?? article.reviewedOn}
              <br />
              {decision?.aiReleased ? 'قورنت النسخة العربية بالأصل الإنجليزي آليًا للتحقق من العنوان والمحتوى والمراجع. لم يراجعها محرّر بشري مستقل.' : decision?.approved ? 'مراجعة تحريرية للنص العربي ومقارنته بالأصل الإنجليزي.' : articleReviewMethod(article, locale)}
              <br />
              <Link href={`/${locale}/editorial-policy`}>{isAr ? 'سياسة التحرير' : 'Editorial policy'}</Link>
              {' · '}
              <Link href={`/${locale}/corrections`}>{isAr ? 'طلب تصحيح' : 'Request a correction'}</Link>
              {' · '}
              <Link href={`/${locale}/about/ownership`}>{isAr ? 'الملكية والعلاقات التجارية' : 'Ownership and commercial relationships'}</Link>
            </p>
          </div>
        </div>
      </section>

      {/* NEXT STEPS */}
      {article.nextSteps?.length ? (
        <section style={{ marginTop: 32 }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>
            {isAr ? 'الخطوة التالية' : 'Next steps'}
          </span>
          <ul style={{ paddingInlineStart: '20px', margin: 0 }}>
            {(isAr && article.nextStepsAr ? article.nextStepsAr : article.nextSteps).map(
              (step, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>
                  {step}
                </li>
              )
            )}
          </ul>
        </section>
      ) : null}

      {relatedBrands.length > 0 && (
        <section style={{ marginTop: 32 }}>
          <h2 className="h3">{isAr ? 'العلامات المذكورة في الدليل' : 'Brands covered in this guide'}</h2>
          <ul>
            {relatedBrands.map((brand) => (
              <li key={brand.slug}>
                <Link href={`/${locale}/directory/brands#${brand.slug}`}><bdi>{brand.name}</bdi></Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!isAr && (englishArticleEditions[article.slug] || fragranceGuideSlugs.has(article.slug)) && (
        <p>
          {fragranceGuideSlugs.has(article.slug) ? (
            <Link href={`/${locale}/directory/brands#fragrance-oils`}>Browse the fragrance oil brands</Link>
          ) : (
            <Link href={`/${locale}/directory/brands`}>Browse the oud brand directory</Link>
          )}
        </p>
      )}

      {related.length > 0 && (
        <section style={{ marginTop: 48 }}>
          <div className="rule" style={{ marginBottom: 24 }} />
          <span className="eyebrow" style={{ marginBottom: 14, display: 'block' }}>
            {isAr ? 'اقرأ أيضاً' : 'Related reading'}
          </span>
          <div className="grid-2">
            {related.map((link) => (
              <Link
                key={link.slug}
                href={link.href}
                style={{ padding: '12px 0', borderBottom: '1px solid var(--line)', textDecoration: 'none' }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.05rem',
                    fontWeight: 500,
                    color: 'var(--ink)',
                    display: 'block',
                    marginBottom: 3,
                  }}
                >
                  {link.label}
                </span>
                <span className="meta" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
                  {link.summary}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* WHOLESALE CTA */}
      <section
        className="section-green grain"
        style={{
          marginTop: 56,
          marginInline: 'calc(var(--gutter) * -1)',
          padding: 'clamp(40px, 5vw, 64px) var(--gutter)',
          borderRadius: 0,
        }}
      >
        <div
          style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 640, margin: '0 auto' }}
        >
          <h2 style={{ color: '#ffffff', marginBottom: 14, fontSize: '1.8rem' }}>
            {isAr ? 'هل تحتاج كميات تجارية أو عينات معتمدة؟' : 'Need commercial volume or bulk samples?'}
          </h2>
          <p
            style={{
              color: 'rgba(233,243,239,0.72)',
              fontSize: '0.95rem',
              lineHeight: 1.68,
              margin: '0 auto 24px',
            }}
          >
            {isAr
              ? 'يقدّم دليل العود خدمة الربط التجاري المحايدة. يعرض الموجز المشفَّر على الموردين المؤهلين دون بيانات المشتري، ولا تُسلَّم بيانات الاتصال إلا للمورد الذي تعتمده بالاسم.'
              : 'OudGuide provides a neutral matching service. A redacted brief reaches qualified suppliers without your identity, and your contact details are released only to a supplier you approve by name.'}
          </p>
          <Link
            href={sourcingGuide?.parent
              ? detailedRfqHref(locale, {
                  destination: fragranceSourcingDestinations[sourcingGuide.parent],
                  ...sourcingService,
                })
              : `/${locale}/rfq`}
            className="btn btn-primary btn-lg"
          >
            {isAr ? 'تقديم متطلبات التوريد بالجملة' : 'Submit a wholesale requirement'}
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    <ReadingLinks locale={locale} slug={article.slug} />
    </article>
  );
}

/* ==========================================================================
   A research brief
   ========================================================================== */

function ResearchBrief({
  brief,
  locale,
  isAr,
}: {
  brief: NonNullable<ReturnType<typeof getBrief>>;
  locale: string;
  isAr: boolean;
}) {
  const record = brief.record;
  const title = String(record.h1_brief || record.title_brief || '').trim();
  const intent = String(record.primary_intent || '').trim();
  const requiredSections = String(record.required_sections || '')
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);
  const evidence = String(record.evidence_to_collect || '').trim();

  // A brief points at the published pages that do cover adjacent ground,
  // so a reader is not left at a dead end.
  const neighbours = neighboursFor(brief.slug, locale);

  return (
    <article className="container container-narrow" style={{ paddingTop: 40, paddingBottom: 60 }}>
      <nav
        className="meta"
        style={{ marginBottom: 32, textTransform: 'none', letterSpacing: '0.02em' }}
        aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}
      >
        <Link href={`/${locale}`} style={{ color: 'var(--ink-soft)' }}>
          {isAr ? 'الرئيسية' : 'Home'}
        </Link>
        <span style={{ margin: '0 10px', color: 'var(--line-strong)' }} aria-hidden="true">
          /
        </span>
        <Link href={`/${locale}/guides`} style={{ color: 'var(--ink-soft)' }}>
          {isAr ? 'الموسوعة' : 'Encyclopedia'}
        </Link>
        <span style={{ margin: '0 10px', color: 'var(--line-strong)' }} aria-hidden="true">
          /
        </span>
        <span style={{ color: 'var(--green-700)' }}>{title}</span>
      </nav>

      <header style={{ marginBottom: 32 }}>
        <div className="cluster" style={{ gap: 8, marginBottom: 18 }}>
          <span className="badge badge-locked">
            <FileText size={12} />
            {isAr ? 'موجز بحثي — غير مكتمل' : 'Research brief — not a finished article'}
          </span>
        </div>

        <h1 style={{ marginBottom: 18, maxWidth: '22ch' }}>{title}</h1>
        <p className="lede">{intent}</p>
      </header>

      <div
        style={{
          background: 'var(--bg-eggshell)',
          border: '1px solid var(--line)',
          borderInlineStart: '2px solid var(--green-600)',
          borderRadius: 6,
          padding: '24px 28px',
          marginBottom: 40,
        }}
      >
        <h3 style={{ marginBottom: 10 }}>{isAr ? 'حالة هذه الصفحة' : 'The status of this page'}</h3>
        <p className="text-body" style={{ margin: 0 }}>
          {pick(editorialCopy.draftNotPublished, locale)}
        </p>
      </div>

      <div className="text-body" style={{ fontSize: '1rem' }}>
        <h2 style={{ marginBottom: 14 }}>
          {isAr ? 'ما الذي ستغطيه هذه الصفحة' : 'What this page will cover'}
        </h2>
        {requiredSections.length > 0 ? (
          <ul style={{ paddingInlineStart: '22px', margin: '16px 0' }}>
            {requiredSections.map((section, index) => (
              <li key={index} style={{ marginBottom: '8px' }}>
                {section}
              </li>
            ))}
          </ul>
        ) : (
          <p>
            {isAr
              ? 'النطاق التفصيلي لم يُحدد بعد.'
              : 'The detailed scope has not been finalised.'}
          </p>
        )}

        <h2 style={{ marginTop: 40, marginBottom: 14 }}>
          {isAr ? 'الأدلة التي يجب جمعها' : 'The evidence still to be collected'}
        </h2>
        <p>{evidence || (isAr ? 'لم يُحدد بعد.' : 'Not yet determined.')}</p>
      </div>

      {neighbours.length > 0 && (
        <section style={{ marginTop: 44 }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>
            {isAr ? 'صفحات منشورة تغطي موضوعاً مجاوراً' : 'Published pages covering adjacent ground'}
          </span>
          <div className="grid-2">
            {neighbours.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{ padding: '12px 0', borderBottom: '1px solid var(--line)', textDecoration: 'none' }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.05rem',
                    fontWeight: 500,
                    color: 'var(--ink)',
                    display: 'block',
                    marginBottom: 3,
                  }}
                >
                  {link.label}
                </span>
                <span className="meta" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
                  {link.summary}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section style={{ marginTop: 44 }}>
        <div
          style={{
            padding: '20px 24px',
            border: '1px solid var(--line)',
            borderRadius: 6,
            background: 'var(--bg-pearl)',
          }}
        >
          <span className="eyebrow" style={{ display: 'block', marginBottom: 8 }}>
            {isAr ? 'هل لديك ما يسهم به؟' : 'Have something to contribute?'}
          </span>
          <p className="text-body" style={{ margin: '0 0 12px' }}>
            {isAr
              ? 'إذا كانت لديك مصادر أو تصحيح لهذه الصفحة، نرحّب به عبر سجل التصحيحات.'
              : 'If you have a source or a correction for this page, the corrections register takes it.'}
          </p>
          <Link href={`/${locale}/corrections`} className="btn btn-outline btn-sm">
            {isAr ? 'سجل التصحيحات' : 'Corrections register'}
          </Link>
        </div>
      </section>
    </article>
  );
}

/**
 * The published pages a brief should point a reader towards.
 *
 * A brief is a dead end unless it offers somewhere to go. These are
 * resolved against the content layer, so they are real pages.
 */
function neighboursFor(slug: string, locale: string): Array<{
  slug: string;
  label: string;
  href: string;
  summary: string;
}> {
  const article = getArticle(slug);
  if (article) return [];

  const record = manifestRouteFor(slug);
  if (!record) return [];

  // The parent hub is the natural place a reader should go.
  const parentPath = String(record.parent_route || '').replace(/^\/(en|ar)/, '');
  const parentSlug = parentPath.replace(/^\/guides\//, '').replace(/^\//, '').replace(/\/$/, '');

  const parent = parentSlug ? getArticle(parentSlug) : null;
  if (!parent) return [];

  const children = hubChildren(parent, locale).slice(0, 4);
  if (children.length === 0) return [];

  return children.map((child) => {
    const target = getArticle(child.slug);
    return {
      slug: child.slug,
      label: child.label,
      href: child.href,
      summary: target ? articleSummary(target, locale) : child.blurb,
    };
  });
}

/**
 * The JSON-LD script for a reviewed article.
 *
 * It is rendered inside the article so that the schema sits in the same
 * document as the content it describes, and so that it is built from
 * the same record the page renders from.
 */
function ArticleJsonLd({
  article,
  locale,
}: {
  article: NonNullable<ReturnType<typeof getArticle>>;
  locale: string;
}) {
  const path = `/${locale}/guides/${article.slug}`;
  const children = hubChildren(article, locale);
  const isAr = locale === 'ar';
  // The FAQPage is built from the same standing-Q&A array the visible block
  // renders, in the page's own language, so the schema can never carry a
  // question the page does not show — the rule that governs the Dataset and
  // HowTo schemas. A guide without standing Q&As carries neither.
  const visibleFaq = articleFaq(article, isAr) ?? null;
  const script = jsonLdScript(
    {
      path,
      locale,
      article,
      // A hub lists its children on the page; the ItemList claims that
      // list. A leaf has no children, so its list is empty and no
      // ItemList is emitted for it.
      itemList: children.length > 0 ? children : null,
      // An original-data record (the grade-label catalogue, the price
      // observation baseline) is also a dated dataset: the Dataset schema
      // is built from the record's own declaration, so it records only the
      // variables the page actually publishes.
      dataset: article.dataset
        ? (() => {
            // The dataset's dates follow its own dated readings, not the
            // article's review date: when the record is registered in the
            // price-snapshot lineage, datePublished is the oldest
            // compiledOn and dateModified the newest, so the schema moves
            // the moment a second snapshot lands in the lineage. Records
            // outside the lineage (the grade-label catalogue) keep the
            // article's review date as both.
            const lineageSlug = article.dataset.downloadPath
              ? article.dataset.downloadPath.split('/').pop() ?? null
              : null;
            const published =
              lineageSlug && lineageFor(lineageSlug)
                ? oldestCompiledOn(lineageSlug)
                : null;
            const modified =
              lineageSlug && lineageFor(lineageSlug)
                ? newestCompiledOn(lineageSlug)
                : null;
            return {
              name: articleTitle(article, locale),
              description: articleSummary(article, locale),
              variableMeasured: article.dataset.variableMeasured,
              datePublished: published ?? article.reviewedOn,
              dateModified: modified ?? article.reviewedOn,
              license: article.dataset.license,
              // When the record is also served as a stable file (the price
              // observation baseline is, at /data/gulf-price-baseline), the
              // distribution points a crawler at that file so it reads the
              // data without parsing the article. Absolute, from SITE_URL.
              downloadUrl: article.dataset.downloadPath
                ? `${SITE_URL}${article.dataset.downloadPath}`
                : undefined,
              downloadFormat: 'application/json',
            };
          })()
        : null,
      // A marked procedure (the authenticity protocol) is also a HowTo:
      // its steps are the guide's own rendered section headings, in order,
      // so the schema cannot name a step the page does not show.
      howTo: article.howTo
        ? {
            name: articleTitle(article, locale),
            description: articleSummary(article, locale),
            steps: articleSections(article, locale).map((section) =>
              locale === 'ar' && section.headingAr ? section.headingAr : section.heading
            ),
          }
        : null,
      title: articleTitle(article, locale),
      description: articleSummary(article, locale),
      // A guide with standing Q&As mirrors them as a FAQPage. The array is
      // the same one the visible block below renders, in the page's own
      // language, so the two agree by construction.
      faq: visibleFaq && visibleFaq.length > 0 ? visibleFaq : null,
      breadcrumbs: articleBreadcrumbs(article, locale).map((crumb) => ({
        label: crumb.label,
        href: crumb.href,
      })),
    },
    SITE_URL
  );

  if (!script) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}


// Public read-only articles. Render on first request and refresh hourly.
export const revalidate = 3600;
export function generateStaticParams() {
  return [];
}

/** Only turn explicit HTTPS references into links. React escapes both text and labels. */
function linkedParagraph(text:string) {
  const parts=text.split(/(\[[^\]\n]+\]\(https:\/\/[^\s()]+\))/g);
  return parts.map((part,i)=>{
    const item=/^\[([^\]\n]+)\]\((https:\/\/[^\s()]+)\)$/.exec(part);
    if (!item) return part;
    try {
      const url=new URL(item[2]);
      if (url.username || url.password) return part;
      const href=url.origin==='https://www.oudguide.com' ? url.pathname+url.search+url.hash : url.href;
      return <a key={i} style={{textDecoration:'underline'}} href={href}>{item[1]}</a>;
    } catch {return part}
  });
}
