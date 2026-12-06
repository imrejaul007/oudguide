import type { Metadata } from 'next';
import Link from 'next/link';
import { saudiListings, saudiRows } from '@/data/saudi-wood';
import { buildMetadata, SITE_URL } from '@/lib/metadata';
import { serializeJsonLd } from '@/lib/jsonld';
import { csv } from '@/lib/buyer-math';

type Props = { params: Promise<{ locale: string }> };
const route = '/market/saudi-arabia';
const download = '/data/saudi-wood-2026-12-06';
const title = (ar: boolean) =>
  ar
    ? 'أسعار العود في السعودية بالتولة والغرام'
    : 'Saudi oud prices by tola and gram';
const description = (ar: boolean) =>
  ar
    ? 'قارن ٢٠ سعراً لأربع تسميات من خشب العود لدى بائع سعودي واحد. يعرض التقرير وزن العبوة وسعر الغرام بالريال وتاريخ مراجعة الأسعار.'
    : 'Compare 20 pack prices for four oud wood listings from one Saudi retailer. See the stated weight, price in riyals and cost per gram.';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ar = locale === 'ar';
  return buildMetadata({
    locale,
    title: title(ar),
    description: description(ar),
    path: `/${locale}/market/saudi-arabia`,
    alternateLocalePath: (ar ? '/en' : '/ar') + '/market/saudi-arabia',
  });
}

export default async function SaudiReport({ params }: Props) {
  const { locale } = await params;
  const ar = locale === 'ar';
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const fmt = new Intl.NumberFormat(ar ? 'ar-SA' : 'en', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return (
    <article className="container container-narrow og-work">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'Dataset',
            name: title(ar),
            description: description(ar),
            url: SITE_URL + '/' + locale + route,
            inLanguage: locale,
            creator: {
              '@type': 'Organization',
              name: 'OudGuide',
              url: SITE_URL,
            },
            citation: saudiListings.map((x) => x.source),
            variableMeasured: [
              'Pack weight (g)',
              'Listed price (SAR)',
              'SAR/g',
            ],
            distribution: {
              '@type': 'DataDownload',
              contentUrl: SITE_URL + download,
              encodingFormat: 'application/json',
            },
          }),
        }}
      />
      <Link href={`/${locale}/market`}>
        {t('Market records', 'سجلات السوق')}
      </Link>
      <h1>{title(ar)}</h1>
      <p>
        {t('Source review', 'تاريخ مراجعة المصادر')}{' '}
        <time dateTime="2026-12-06">2026-12-06</time>
      </p>
      <p>
        {t(
          'Al Hadi listed a 12 g tola at SAR 125 for Hindi chips and Salla, SAR 244 for Hindi Mori and SAR 269 for Merauke Asghoun. Across these four packs the asking price ranged from SAR 10.42 to SAR 22.42 per gram before delivery.',
          'عرض الحادي تولة وزنها ١٢ غراماً بسعر ١٢٥ ريالاً للهندي شيبس والهندي سلا، و٢٤٤ ريالاً للهندي موري، و٢٦٩ ريالاً للمروكي أصغون. تراوح سعر الغرام لهذه العبوات الأربع بين ١٠٫٤٢ و٢٢٫٤٢ ريالاً قبل التوصيل.',
        )}
      </p>
      <p>
        {t(
          'These are cached retail tables from one seller. Availability is unknown for every pack. The dates of the original offers may differ. Seller names for origin and grade are unverified. This sample cannot establish a national average, wholesale terms or completed sales.',
          'هذه أسعار تجزئة محفوظة لبائع واحد. لم نتحقق من المخزون لأي عبوة، وقد تختلف تواريخ العروض الأصلية. تسميات المنشأ والدرجة واردة عن البائع. لا تكفي العينة لتحديد متوسط السوق أو أسعار الجملة أو مبالغ البيع الفعلية.',
        )}
      </p>
      <h2>
        {t(
          'Does a larger pack always cost less per gram?',
          'هل ينخفض سعر الغرام دائماً عند شراء عبوة أكبر؟',
        )}
      </h2>
      <p>
        {t(
          'No. The 28 g Merauke pack works out to SAR 21.75/g, slightly below the 36 g pack at SAR 21.92/g. Divide each pack price by its stated grams. Compare within a listing and confirm the batch and delivered total before ordering.',
          'لا. في عرض المروكي تبلغ تكلفة الغرام في عبوة ٢٨ غراماً ٢١٫٧٥ ريالاً، وهي أقل قليلاً من تكلفة الغرام في عبوة ٣٦ غراماً البالغة ٢١٫٩٢ ريالاً. اقسم ثمن العبوة على وزنها المعلن وقارن العبوات من الصنف نفسه، ثم تحقّق من الدفعة وتكلفة التوصيل.',
        )}
      </p>
      {saudiListings.map((item) => (
        <section key={item.source} className="og-panel">
          <h2>{t(item.name, item.ar)}</h2>
          <table style={{ width: '100%', textAlign: 'start' }}>
            <caption>
              {t(
                'Al Hadi retail pack prices',
                'أسعار عبوات التجزئة لدى الحادي',
              )}
            </caption>
            <thead>
              <tr>
                {[
                  t('Grams', 'غرام'),
                  t('SAR per pack', 'ريال للعبوة'),
                  t('SAR per gram', 'ريال للغرام'),
                ].map((label) => (
                  <th key={label} scope="col" style={{ textAlign: 'start' }}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {saudiRows
                .filter((r) => r.source === item.source)
                .map((r) => (
                  <tr key={r.grams}>
                    <th scope="row" style={{ textAlign: 'start' }}>
                      {r.grams}
                    </th>
                    <td>{fmt.format(r.price)}</td>
                    <td>{fmt.format(r.price / r.grams)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      ))}
      <h2>{t('Check the calculations', 'مراجعة الحسابات')}</h2>
      <p>
        {t(
          'The downloads include the original source for each pack. The table rounds to two decimals. Use the original price and mass for calculations. Both identical price schedules are retained because the seller lists two different products.',
          'تتضمن ملفات البيانات مصدر كل عبوة. قرّبنا الأرقام في الجدول إلى منزلتين عشريتين. استخدم الوزن والسعر الأصليين للحساب. احتفظنا بجدولين متطابقين في السعر لأن البائع يعرض صنفين مختلفين.',
        )}
      </p>
      <div className="cluster">
        <a href={download} download>
          JSON
        </a>
        <a
          download="saudi-wood-2026-12-06.csv"
          href={
            'data:text/csv;charset=utf-8,' +
            encodeURIComponent('\uFEFF' + csv(saudiRows))
          }
        >
          CSV
        </a>
        <Link href={`/${locale}/corrections`}>
          {t('Report a correction', 'طلب تصحيح')}
        </Link>
      </div>
      <nav
        className="cluster"
        aria-label={t('Buying resources', 'أدلة الشراء')}
      >
        <Link href={`/${locale}/guides/buying/in/saudi-arabia`}>
          {t('Buying oud in Saudi Arabia', 'شراء العود في السعودية')}
        </Link>
        <Link href={`/${locale}/glossary/tola`}>
          {t('Tola weights', 'وزن التولة')}
        </Link>
        <Link href={`/${locale}/tools`}>
          {t('Compare delivered quotes', 'مقارنة عروض الأسعار')}
        </Link>
      </nav>
    </article>
  );
}
