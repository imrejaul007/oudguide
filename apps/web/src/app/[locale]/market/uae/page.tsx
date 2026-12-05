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
      ? 'مقارنة خمس عبوات من العربية للعود مع السعر والوزن ومصدر كل رقم.'
      : 'Compare five Arabian Oud UAE listings by pack weight and AED per gram, with sources and limitations.',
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
    'We reviewed five cached Arabian Oud UAE retail listings on 5 December 2026. The listings may be older and include unavailable packs. These figures describe one seller. They cannot establish current stock, wholesale rates, material origin or a UAE market average.',
    'راجعنا في ٥ ديسمبر ٢٠٢٦ نسخاً محفوظة لخمس عبوات في متجر العربية للعود الإماراتي. قد تكون الأسعار أقدم وبعض العبوات غير متوفر. تخص الأرقام بائعاً واحداً ولا تثبت توفر المخزون أو سعر الجملة أو المنشأ أو متوسط السوق الإماراتية.',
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
              citation: rows.map((r) => r.source),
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
              'How pack size changes the price',
              'كيف يؤثر حجم العبوة في السعر؟',
            )}
          </h2>
          <p>
            {t(
              'For Cambodian Oud 800 the 30 g pack works out to AED 7.17/g. The 125 g pack is AED 5.60/g, about 22% less per gram. Buying the larger pack still costs AED 485 more upfront. Ask whether both packs come from the same lot before comparing quality.',
              'في العود الكمبودي ٨٠٠ يبلغ سعر الغرام ٧٫١٧ درهم في عبوة ٣٠ غراماً و٥٫٦٠ درهم في عبوة ١٢٥ غراماً. ينخفض سعر الغرام بنحو ٢٢٪ مع زيادة المبلغ المدفوع بمقدار ٤٨٥ درهماً. اسأل إن كانت العبوتان من الدفعة نفسها قبل مقارنة الجودة.',
            )}
          </p>
        </div>
        <h2>{t('Listed prices by pack', 'الأسعار المعلنة حسب العبوة')}</h2>
        <div className="og-grid">
          {rows.map((r) => (
            <section key={r.sku + r.reviewed} className="og-panel">
              <small>
                {r.reviewed} · {r.sku}
              </small>
              <h3>{ar ? r.ar : r.name}</h3>
              <p>
                {r.grams} {t('g', 'غرام')} · {r.price} {t('AED', 'درهم')}
              </p>
              <strong>
                {r.perGram.toFixed(2)} {t('AED/g', 'درهم للغرام')}
              </strong>
              <p>
                {t('Source', 'المصدر')} ·{' '}
                <bdi>{new URL(r.source).hostname}</bdi>
              </p>
            </section>
          ))}
        </div>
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
