import { LotCheck } from '@/components/tools/lot-check';
import { SITE_URL } from '@/lib/metadata';
import { serializeJsonLd } from '@/lib/jsonld';
import { MaterialFinder } from '@/components/tools/material-finder';
import { buyerComparisons } from '@/data/buyer-comparisons';
import { articlePath } from '@/lib/articles';
import { BuyerShell, buyerMeta } from '@/components/tools/buyer-shell';
import {
  Quotes,
  OudUnitConverter,
} from '@/components/tools/oud-unit-converter';
export const generateMetadata = buyerMeta('tools');
export default async function Tools({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params,
    ar = locale === 'ar';
  return (
    <BuyerShell locale={locale} section="tools">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd({
        '@context':'https://schema.org','@type':'WebApplication',
        name: ar ? 'حاسبة تكلفة العود وتحويل الأوزان' : 'Oud cost and weight calculator',
        url: SITE_URL+'/'+locale+'/tools',inLanguage:locale,
        applicationCategory:'UtilitiesApplication',operatingSystem:'Web',
        featureList: ar ? ['مقارنة تكلفة الغرام','تحويل الأوزان'] : ['Compare delivered cost per gram','Convert weights']
      })}} />
      <a className="og-action" href="#finder">
        {ar
          ? 'اختيار نوع العود والتحقق من الدرجة'
          : 'Find a material and check grade claims'}
      </a>
      <p>
        {ar
          ? 'أدخل تكاليف الدفعة كاملة وسعر الصرف اليدوي. لا تُجلب الأسعار والرسوم تلقائياً. تأكد من تطابق الجودة وشروط التسليم.'
          : 'Enter costs for the whole lot. Rates and import costs are manual estimates. Compare lots of similar quality on the same delivery terms.'}
      </p>
      <p><a href="#lot-check">{ar?'مطابقة عينة العود بعرض الجملة':'Check a sample against a wholesale quote'}</a></p>
      <p>
        <a className="og-action" href={`/${locale}/sourcing#brief`}>
          {ar ? 'جهّز طلب عينة حسب السوق' : 'Prepare a sample request by market'}
        </a>
      </p>
      <h2 className="h3">{ar ? 'مقارنة تكلفة الغرام بعد التوصيل' : 'Compare delivered cost per gram'}</h2>
      <Quotes ar={ar} />
      <LotCheck ar={ar} />
      <h2>{ar ? 'كيف نحسب السعر؟' : 'How is the price calculated?'}</h2>
      <p>
        {ar
          ? 'نجمع السعر والمصاريف ونضرب في سعر الصرف ثم نقسم على الوزن الصافي بالغرام. مثلاً، ١٢٠٠ درهم مع ٥٠ درهماً للشحن مقابل ١٠٠ غرام تعادل ١٢٫٥٠ درهماً للغرام.'
          : 'Add price and expenses, multiply by the exchange rate and divide by net grams. For example, AED 1,200 plus AED 50 shipping for 100 g works out to AED 12.50/g. A sample may cost more per gram than the bulk lot.'}
      </p>
      <section id="oud-ounce" style={{ scrollMarginTop: '7rem' }}>
        <h2>{ar ? 'أوقية العود كم جرام؟' : 'How many grams are in an ounce of oud?'}</h2>
        <p>{ar
          ? 'إذا كانت العبوة تحمل عبارة «أوقية العود» ووزنها الصافي ٣٠ غراماً، فنصفها ١٥ غراماً وربعها ٧٫٥ غرامات. أما الأونصة الوزنية (oz) فتساوي نحو ٢٨٫٣٥ غراماً. اختر الوحدة بحسب الوزن المكتوب على العبوة بعد استبعاد وزن القارورة.'
          : 'One standard weight ounce (oz) is about 28.35 g. If a seller labels a 30 g pack as an uqiyah, half that pack is 15 g and a quarter is 7.5 g. Choose the unit by net weight, excluding the container.'}</p>
        <p>{ar
          ? 'إذا كان سعر كل عبوة ٣٠٠ درهم، فتكلفة الغرام ١٠ دراهم في عبوة ٣٠ غراماً ونحو ١٠٫٥٨ درهم في عبوة الأونصة الواحدة.'
          : 'At AED 300 per pack, a 30 g pack costs AED 10 per gram. A one-ounce pack at the same price costs about AED 10.58 per gram.'}</p>
        <a href={'/'+locale+'/glossary/tola#buyer-check'}>{ar ? 'قارن وزن التولة والأوقية' : 'Compare tola and ounce weights'}</a>
      </section>
      <OudUnitConverter locale={locale} />
      <MaterialFinder
        locale={locale}
        paths={Object.fromEntries(
          buyerComparisons.map((c) => [c.slug, articlePath(locale, c.slug)]),
        )}
      />
    </BuyerShell>
  );
}
