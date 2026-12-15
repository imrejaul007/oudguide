import Link from 'next/link';
import { buildMetadata } from '@/lib/metadata';
const pages = {
  community: [
    'Oud questions and sample reviews',
    'أسئلة العود وتقييم العينات',
    'Ask a buying question or share a first-hand sample review for editorial review.',
    'اطرح سؤالاً عن الشراء أو شارك تجربتك مع عينة للمراجعة التحريرية.',
  ],
  tools: [
    'Oud price and weight calculator',
    'حاسبة سعر العود ووزنه',
    'Compare two quotes per gram, tola or kilogram. Include shipping and use your own exchange rate.',
    'قارن عرضين بالغرام أو التولة أو الكيلوغرام مع الشحن وسعر الصرف الذي تدخله.',
  ],
  compare: [
    'Compare oud and suppliers',
    'مقارنة العود والموردين',
    'Read two guides side by side or compare supplier locations, origins, samples and minimum orders.',
    'اقرأ دليلين جنباً إلى جنب أو قارن مواقع الموردين ومناشئ العود والعينات والحد الأدنى للطلب.',
  ],
  collection: [
    'My oud collection',
    'مجموعتي من العود',
    'Keep a private sample journal on this device and export your notes.',
    'دوّن ملاحظاتك عن العينات على هذا الجهاز وصدّرها في ملف.',
  ],
};
type Key = keyof typeof pages;
export function buyerMeta(key: Key) {
  return async ({ params }: { params: Promise<{ locale: string }> }) => {
    const { locale } = await params;
    const i = locale === 'ar' ? 1 : 0;
    return buildMetadata({
      noindex: key === 'collection',
      locale,
      path: '/' + locale + '/' + key,
      title: pages[key][i],
      description: pages[key][i + 2],
      alternateLocalePath: '/' + (i ? 'en' : 'ar') + '/' + key,
    });
  };
}
export function BuyerShell({
  locale,
  section,
  children,
}: {
  locale: string;
  section: Key;
  children: React.ReactNode;
}) {
  const i = locale === 'ar' ? 1 : 0;
  return (
    <div className="container">
      <div className="og-work">
        <nav className="cluster">
          {Object.entries(pages)
            .filter(([k]) => k !== section)
            .map(([k, v]) => (
              <Link key={k} href={'/' + locale + '/' + k}>
                {v[i]}
              </Link>
            ))}
          <Link href={'/' + locale + '/market'}>
            {i ? 'أسعار السوق' : 'Market prices'}
          </Link>
          <Link href={'/' + locale + '/rfq'}>
            {i ? 'طلب عرض سعر' : 'Request quotes'}
          </Link>
        </nav>
        <h1>{pages[section][i]}</h1>
        <p>{pages[section][i + 2]}</p>
        {children}
      </div>
    </div>
  );
}
