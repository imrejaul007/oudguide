import MarketArchive from '@/components/tools/market-archive';
import RetailExplorer from '@/components/tools/retail-explorer';
import type { Metadata } from 'next';
import Link from 'next/link';
import { retailObservations as rows } from '@/data/retail-observations';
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
    title: ar
      ? 'أسعار خشب العود في الإمارات بالغرام'
      : 'UAE oud wood prices per gram',
    description: ar
      ? 'قارن أسعار عبوات العود في الإمارات حسب البائع والوزن وحدد سعراً مستهدفاً للغرام.'
      : 'Compare UAE oud listings by seller, pack weight and AED per gram. Save price targets and download dated sources.',
  });
}
export default async function Report({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params,
    ar = locale === 'ar',
    t = (e: string, a: string) => (ar ? a : e);
  const title = t(
    'UAE oud wood prices per gram',
    'أسعار خشب العود في الإمارات بالغرام',
  );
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
        <Link href={'/' + locale + '/market'}>
          {t('Market records', 'سجلات السوق')}
        </Link>
        <h1>{title}</h1>
        <p>{note}</p>
        <div className="og-result">
          <h2>
            {t(
              'Pack size example · 5 December 2026',
              'مثال على حجم العبوة · ٥ ديسمبر ٢٠٢٦',
            )}
          </h2>
          <p>
            {t(
              'For Cambodian Oud 800 the 30 g pack works out to AED 7.17/g. The 125 g pack is AED 5.60/g, about 22% less per gram. Buying the larger pack still costs AED 485 more upfront. Ask whether both packs come from the same lot before comparing quality.',
              'في العود الكمبودي ٨٠٠ يبلغ سعر الغرام ٧٫١٧ درهم في عبوة ٣٠ غراماً و٥٫٦٠ درهم في عبوة ١٢٥ غراماً. ينخفض سعر الغرام بنحو ٢٢٪ مع زيادة المبلغ المدفوع بمقدار ٤٨٥ درهماً. اسأل إن كانت العبوتان من الدفعة نفسها قبل مقارنة الجودة.',
            )}
          </p>
        </div>
        <p>
          {t(
            'The larger pack can also cost more per gram. Gulf Aroma listed Hindi Salla at AED 300 for 22 g and AED 475 for 32 g. That works out to AED 13.64 and AED 14.84 per gram respectively. Confirm the lot and terms before assuming a volume discount.',
            'قد يرتفع سعر الغرام في العبوة الأكبر أيضاً. عرضت غلف أروما عود هندي سلة بسعر ٣٠٠ درهم مقابل ٢٢ غراماً و٤٧٥ درهماً مقابل ٣٢ غراماً. أي ١٣٫٦٤ و١٤٫٨٤ درهماً للغرام على الترتيب. تأكد من الدفعة والشروط قبل افتراض خصم الكمية.',
          )}
        </p>
        <RetailExplorer ar={ar} />
        <MarketArchive ar={ar} />
        <a href="/data/uae-retail-prices" download>
          {t(
            'Download machine-readable records',
            'تنزيل البيانات بصيغة قابلة للقراءة آلياً',
          )}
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
          href={
            'data:text/csv;charset=utf-8,' +
            encodeURIComponent('\uFEFF' + csv(rows))
          }
        >
          {t('Download prices and sources', 'تنزيل الأسعار والمصادر')}
        </a>
        <Link href={'/' + locale + '/tools'}>
          {t('Compare your own offers', 'قارن عروضك')}
        </Link>
      </article>
    </div>
  );
}
