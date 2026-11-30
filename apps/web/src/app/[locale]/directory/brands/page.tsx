import Link from 'next/link';
import type { Metadata } from 'next';
import { aromaOudCollection, oudBrands } from '@/data/oud-brands';
import { buildMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildMetadata({
    path: `/${locale}/directory/brands`,
    title: isAr ? 'دليل علامات العود' : 'Oud and Agarwood Brand Directory',
    description: isAr
      ? 'دليل علامات العود ومختاراتها وروابط الكتالوج وأدلة الشراء.'
      : 'Browse oud and agarwood brands by their catalog focus, with original catalog links and buyer guides.',
    locale,
    alternateLocalePath: `/${isAr ? 'en' : 'ar'}/directory/brands`,
  });
}

export default async function OudBrandsPage({ params }: Props) {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return (
    <main className="section">
      <div className="container">
        <Link href={`/${locale}/directory`}>{isAr ? 'دليل الموردين' : 'Supplier directory'}</Link>
        <h1 className="h2">{isAr ? 'دليل علامات العود' : 'Oud and agarwood brands'}</h1>
        <p className="lede">
          {isAr
            ? 'يعرض هذا الدليل تركيز العلامات بحسب الكتالوج. تعود هذه العلامات إلى مجموعتنا التجارية أو تظهر في أروما سوق. أوصاف المناشئ تخص الكتالوج، والتحقق من مصدر الخشب ووثائق الشحنة يتم لكل دفعة.'
            : 'This directory covers our oud brands and the houses presented by Aroma Souq. Regional descriptions reflect catalog positioning. Check material origin, species and shipment evidence for each lot.'}
        </p>
        <p><Link href={`/${locale}/about/ownership`}>{isAr ? 'الإفصاح عن الملكية' : 'Ownership disclosure'}</Link></p>
        <p><a href={aromaOudCollection}>{isAr ? 'كتالوج العود في أروما سوق' : 'Aroma Souq oud catalog'}</a></p>
        <ul className="grid-3" style={{ listStyle: 'none', padding: 0 }}>
          {oudBrands.map((brand) => (
            <li key={brand.slug} className="card-frame" id={brand.slug}>
              <h2 className="h3"><bdi>{brand.name}</bdi></h2>
              {'spelling' in brand && <p><bdi>{brand.spelling}</bdi></p>}
              <p>{isAr ? brand.focusAr : brand.focus}</p>
              <div className="cluster">
                {'catalog' in brand ? (
                  <span>{isAr ? 'أضيفت بناءً على معلومات المالك' : 'Owner-supplied brand listing'}</span>
                ) : (
                  <a href={`https://aromasouq.shop/brands/${brand.slug}`}>
                    {isAr ? 'صفحة العلامة في أروما سوق' : 'Aroma Souq brand page'}
                  </a>
                )}
                <Link href={`/en/guides/${brand.guide}`} lang="en">
                  {isAr ? 'دليل الشراء بالإنجليزية' : 'Read the buyer guide'}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
