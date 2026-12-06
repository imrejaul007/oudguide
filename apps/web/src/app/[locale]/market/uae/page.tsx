import { PackPlanner } from '@/components/tools/pack-planner';
import MarketArchive from '@/components/tools/market-archive';
import RetailExplorer from '@/components/tools/retail-explorer';
import type { Metadata } from 'next';
import Link from 'next/link';
import { latestRetailSnapshot, retailObservations as rows } from '@/data/retail-observations';
import { csv } from '@/lib/buyer-math';
import { buildMetadata, SITE_URL } from '@/lib/metadata';
import { serializeJsonLd } from '@/lib/jsonld';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const ar = locale === 'ar';
  return buildMetadata({
    locale,
    path: `/${locale}/market/uae`,
    alternateLocalePath: '/' + (ar ? 'en' : 'ar') + '/market/uae',
    title: ar ? 'أسعار خشب العود في الإمارات بالغرام' : 'UAE oud wood prices per gram',
    description: ar
      ? 'قارن أسعار عبوات العود في الإمارات حسب البائع والوزن وحدد سعراً مستهدفاً للغرام.'
      : 'Compare UAE oud listings by seller, pack weight and AED per gram. Save price targets and download dated sources.',
  });
}
export default async function Report({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params,
    ar = locale === 'ar',
    t = (e: string, a: string) => (ar ? a : e);
  const title = t('UAE oud wood prices per gram', 'أسعار خشب العود في الإمارات بالغرام');
  const snapshot = latestRetailSnapshot(rows);
  const money = new Intl.NumberFormat(ar ? 'ar-AE' : 'en', { maximumFractionDigits: 2 });
  const note = t(
    'These cached UAE retail listings include unavailable packs. The date records when we reviewed the source. The seller may have changed the price since the captured listing. The sample cannot establish current stock, wholesale rates, origin or a national average.',
    'تشمل هذه الأسعار الإماراتية المحفوظة عبوات غير متوفرة. يشير التاريخ إلى يوم مراجعة المصدر وقد يكون البائع غيّر السعر. لا تثبت العينة توفر المخزون أو سعر الجملة أو المنشأ أو متوسط السوق.',
  );
  return (
    <div className="container">
      <article className="og-work">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              '@context': 'https://schema.org',
              '@type': 'Dataset',
              name: title,
              description: note,
              url: SITE_URL + '/' + locale + '/market/uae',
              inLanguage: locale,
              distribution: {
                '@type': 'DataDownload',
                contentUrl: SITE_URL + '/data/uae-retail-prices',
                encodingFormat: 'application/json',
              },
              citation: [...new Set(rows.map((r) => r.source))],
              temporalCoverage: [
                rows.map((r) => r.reviewed).sort()[0],
                rows
                  .map((r) => r.reviewed)
                  .sort()
                  .at(-1),
              ].join('/'),
              spatialCoverage: {
                '@type': 'Country',
                name: 'United Arab Emirates',
              },
              creator: {
                '@type': 'Organization',
                name: 'Oud Guide',
                url: SITE_URL,
              },
              variableMeasured: ['AED', 'g', 'AED/g'],
            }),
          }}
        />
        <Link href={'/' + locale + '/market'}>{t('Market records', 'سجلات السوق')}</Link>
        <h1>{title}</h1>
        <p>{note}</p>
        {snapshot && (
          <section className="og-panel">
            <h2>{t('Retail asking prices at review', 'أسعار التجزئة المعروضة عند المراجعة')}</h2>
            <time dateTime={snapshot.reviewed}>{snapshot.reviewed}</time>
            <p>{t(
              `${snapshot.included} listings marked in stock across ${snapshot.sellers} sellers. We excluded ${snapshot.excluded} unavailable or unconfirmed listings from this summary. Each pack counts once, regardless of size or grade. Full records remain below.`,
              `شمل الملخص ${snapshot.included} عبوات متوفرة عند المراجعة لدى ${snapshot.sellers} من البائعين. استبعدنا ${snapshot.excluded} من العروض غير المتوفرة أو غير المؤكدة. تُحسب كل عبوة مرة واحدة مهما اختلف وزنها أو درجتها. جميع السجلات متاحة أدناه.`,
            )}</p>
            {snapshot.range && (
              <table style={{ width: '100%', textAlign: 'start' }}>
                <caption>{t('AED per gram, excluding delivery', 'درهم لكل غرام دون التوصيل')}</caption>
                <thead><tr>{[t('Lowest','الأدنى'),t('Median','الوسيط'),t('Highest','الأعلى')].map(label =>
                  <th key={label} scope="col" style={{textAlign:'start'}}>{label}</th>
                )}</tr></thead>
                <tbody><tr>{[snapshot.range.low, snapshot.range.median, snapshot.range.high].map((value,i) =>
                  <td key={i}>{money.format(value)}</td>
                )}</tr></tbody>
              </table>
            )}
            <Link href={`/${locale}/tools`}>{t('Compare a delivered quote', 'قارن السعر بعد التوصيل')}</Link>
          </section>
        )}
        <PackPlanner ar={ar} />
        <RetailExplorer ar={ar} />
        <MarketArchive ar={ar} />
        <a href="/data/uae-retail-prices" download>
          {t('Download machine-readable records', 'تنزيل البيانات بصيغة قابلة للقراءة آلياً')}
        </a>
        <p>
          {t(
            'Divide the displayed pack price by the stated grams. Delivery is excluded. Numbers in product names are seller labels. The export includes the original listing URLs for reproducibility.',
            'نقسم سعر العبوة المعروض على وزنها المعلن دون إضافة التوصيل. الأرقام في أسماء الأصناف تسميات لدى البائع. يتضمن الملف عناوين صفحات المصدر للمراجعة.',
          )}
        </p>
        <a
          className="og-action"
          download="uae-oud-prices.csv"
          href={'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFF' + csv(rows))}
        >
          {t('Download prices and sources', 'تنزيل الأسعار والمصادر')}
        </a>
        <Link href={'/' + locale + '/tools'}>{t('Compare your own offers', 'قارن عروضك')}</Link>
      </article>
    </div>
  );
}
