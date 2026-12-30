import { SearchPage } from '@/components/search-page';
import { destinationGuideArticles } from '@/data/articles/destination-guides';
import { destinationFragranceSections } from '@/data/articles/destination-fragrance-sections';
import Link from 'next/link';
import type { Metadata } from 'next';
import { aromaOudCollection, oudBrands } from '@/data/oud-brands';
import { fragranceResearchEdition } from '@/data/articles/fragrance-research-edition';
import { fragranceShoppingEdition } from '@/data/articles/fragrance-shopping-edition';
import { fragranceTraditionsEdition } from '@/data/articles/fragrance-traditions-edition';
import { fragranceTradeEdition } from '@/data/articles/fragrance-trade-edition';
import { fragrancePurchaseVerificationEdition } from '@/data/articles/fragrance-purchase-verification-edition';
import { fragranceHouseGuides } from '@/data/articles/fragrance-house-guides';
import { fragranceBuyerEvidenceEdition } from '@/data/articles/fragrance-buyer-evidence-edition';
import { fragranceOilBrands, fragranceOilCollection } from '@/data/fragrance-oil-brands';
import { buildMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildMetadata({
    path: `/${locale}/directory/brands`,
    title: isAr ? 'دليل علامات العود والزيوت العطرية' : 'Oud and Fragrance Oil Brand Directory',
    description: isAr
      ? 'دليل علامات العود والزيوت العطرية وروابط الكتالوج وأدلة الشراء.'
      : 'Browse oud, agarwood and fragrance oil brands, with catalog links and buyer guides.',
    locale,
    alternateLocalePath: `/${isAr ? 'en' : 'ar'}/directory/brands`,
  });
}

export default async function OudBrandsPage({ params }: Props) {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return (
    <div className="section">
      <SearchPage locale={locale} metadata={await generateMetadata({params})} kind="CollectionPage" />
      <div className="container">
        <Link href={`/${locale}/directory`}>{isAr ? 'دليل الموردين' : 'Supplier directory'}</Link>
        <h1 className="h2">{isAr ? 'دليل علامات العود والزيوت العطرية' : 'Oud and fragrance oil brands'}</h1>
        <p className="lede">
          {isAr
            ? 'يعرض هذا الدليل تركيز العلامات بحسب الكتالوج. تعود هذه العلامات إلى مجموعتنا التجارية أو تظهر في أروما سوق. أوصاف المناشئ تخص الكتالوج، والتحقق من مصدر الخشب ووثائق الشحنة يتم لكل دفعة.'
            : 'This directory covers our oud brands and the houses presented by Aroma Souq. Regional descriptions reflect catalog positioning. Check material origin, species and shipment evidence for each lot.'}
        </p>
        <p><Link href={`/${locale}/about/ownership`}>{isAr ? 'الإفصاح عن الملكية' : 'Ownership disclosure'}</Link></p>
        <nav className="cluster" aria-label={isAr ? 'أقسام العلامات' : 'Brand categories'}>
          <a href="#oud-brands">{isAr ? 'علامات العود' : 'Oud brands'}</a>
          <a href="#fragrance-oils">{isAr ? 'علامات الزيوت العطرية' : 'Fragrance oil brands'}</a>
        </nav>
        <h2 className="h2" id="oud-brands">{isAr ? 'علامات العود' : 'Oud brands'}</h2>
        <p><a href={aromaOudCollection}>{isAr ? 'كتالوج العود في أروما سوق' : 'Aroma Souq oud catalog'}</a></p>
        <ul className="grid-3" style={{ listStyle: 'none', padding: 0 }}>
          {oudBrands.map((brand) => (
            <li key={brand.slug} className="card-frame" id={brand.slug}>
              <h3 className="h3"><bdi>{brand.name}</bdi></h3>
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
        <section aria-labelledby="fragrance-oils">
          <h2 className="h2" id="fragrance-oils">{isAr ? 'علامات الزيوت العطرية' : 'Fragrance oil brands'}</h2>
          <p>{isAr
            ? 'تحقّق من نوع الزيت وطريقة استعماله قبل مقارنة العينات أو عروض الأسعار.'
            : 'Al Mutalib Oils is our primary fragrance oil house. Check the format and intended use of the exact catalog item before comparing samples or quotes.'}</p>
          <p><a href={fragranceOilCollection}>{isAr ? 'كتالوج الزيوت العطرية في أروما سوق' : 'Aroma Souq fragrance oil catalog'}</a></p>
          <ul className="grid-3" style={{ listStyle: 'none', padding: 0 }}>
            {fragranceOilBrands.map((brand) => (
              <li key={brand.slug} className="card-frame" id={brand.slug}>
                <h3 className="h3"><bdi>{brand.name}</bdi></h3>
                {brand.primary && <p>{isAr ? 'العلامة الرئيسية' : 'Primary fragrance oil house'}</p>}
                <div className="cluster">
                  <a href={`https://aromasouq.shop/brands/${brand.slug}`}>
                    {isAr ? 'صفحة العلامة في أروما سوق' : 'Aroma Souq brand page'}
                  </a>
                  <Link href={`/en/guides/${brand.guide}`} lang="en">
                    {isAr ? 'دليل الشراء بالإنجليزية' : 'Read the buyer guide'}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          {!isAr && <>
          <h3 className="h3">{isAr ? 'أدلة شراء الزيوت العطرية بالإنجليزية' : 'Fragrance oil buyer guides'}</h3>
          <ul>
            {fragranceHouseGuides.filter(({ slug }) => !fragranceOilBrands.some((brand) => brand.guide === slug)).map(({ slug, title }) => (
              <li key={slug}><Link href={`/en/guides/${slug}`} lang="en">{title}</Link></li>
            ))}
            {Object.entries({ ...fragranceBuyerEvidenceEdition, ...fragranceResearchEdition, ...fragranceShoppingEdition, ...fragranceTraditionsEdition, ...fragranceTradeEdition, ...fragrancePurchaseVerificationEdition }).map(([slug, guide]) => (
              <li key={slug}><Link href={`/en/guides/${slug}`} lang="en">{guide.title}</Link></li>
            ))}
          </ul>
          </>}
          {!isAr && (
            <>
              <h3 className="h3">Fragrance oil buying by country</h3>
              <ul>
                {destinationGuideArticles.filter(({ slug }) => destinationFragranceSections[slug]).map(({ slug, title }) => (
                  <li key={slug}><Link href={`/en/guides/${slug}`}>{title}</Link></li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
