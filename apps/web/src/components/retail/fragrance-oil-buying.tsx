import Link from 'next/link';
import { fragranceOilCollection, fragranceOilSampleStore } from '@/data/fragrance-oil-brands';
import { detailedRfqHref } from '@/lib/rfq-context';

export function FragranceOilBuying({ locale, samples }: { locale: string; samples: boolean }) {
  const isAr = locale === 'ar';
  const quote = detailedRfqHref(locale, { family: 'perfume oil', samples: samples ? 'yes' : undefined });

  return (
    <section className="card-frame" style={{ padding: 'clamp(16px, 4vw, 24px)', marginBottom: 28 }}>
      <h2>{samples
        ? (isAr ? 'طلب عينات الزيوت العطرية' : 'Request fragrance oil samples')
        : (isAr ? 'شراء الزيوت العطرية أو طلب عرض سعر' : 'Buy fragrance oils or request a quote')}</h2>
      <p className="text-body">
        {samples
          ? (isAr
            ? 'حدّد الروائح المطلوبة، وعدد القوارير، وحجم كل قارورة، ومدينة التوصيل. اطلب من المورد تأكيد السعر الإجمالي، وطريقة اختيار الروائح، وما إذا كان ثمن العينات يُخصم من طلب الجملة. اطلب رقم الدفعة إذا كنت تقيّم عينة لطلب أكبر.'
            : 'Specify the scents, vial count, volume per vial and delivery city. Ask the supplier for the total price, how you can select scents and whether the sample cost is credited against bulk orders. Request a batch ID if you are evaluating a sample for a larger order.')
          : (isAr
            ? 'حدّد ما إذا كنت تحتاج إلى مركّز لصناعة العطور أو زيت جاهز للاستخدام على البشرة. اذكر عائلة الرائحة، والاستخدام المقصود، والحجم المطلوب، ووجهة الشحن. اطلب تأكيد التركيز والحامل والقيود، وشهادة مطابقة إيفرا للاستخدام المحدد ونشرة بيانات السلامة وشهادة تحليل الدفعة عند توفرها.'
            : 'Specify whether you need a perfumery concentrate or a skin-ready oil. Give the scent family, intended use, pack size and shipping destination. Ask the seller to confirm the concentration, carrier and restrictions, and request the applicable IFRA conformity certificate, safety data sheet and batch certificate of analysis where available.')}
      </p>
      <p className="text-body">
        {isAr
          ? 'يؤكد البائع الأسعار والمخزون وبلد التصنيع وموقع الشحن. قبل الدفع، اطلب الحد الأدنى لكل تركيبة، والحد الأدنى لقيمة الطلب، وشرائح الأسعار، وموعد التجهيز والتوصيل، وتكلفة الشحن، ومن يتحمل الرسوم والضرائب.'
          : 'The seller confirms pricing, stock, production origin and dispatch location. Before paying, confirm the minimum per formulation, minimum order value, price tiers, dispatch and transit estimates, freight, and who pays taxes and duties.'}
      </p>
      <div className="cluster" style={{ gap: 12 }}>
        <Link href={quote} className="btn btn-primary">
          {samples ? (isAr ? 'اطلب عينات' : 'Request samples') : (isAr ? 'اطلب عرض سعر للجملة' : 'Request a wholesale quote')}
        </Link>
        <Link href={`/${locale}/products/${samples ? 'perfume-oils' : 'sample-sets'}`} className="btn btn-outline">
          {samples ? (isAr ? 'دليل الزيوت العطرية' : 'Fragrance oil guide') : (isAr ? 'كيف تطلب العينات' : 'How to request samples')}
        </Link>
        <Link
          href={`/${locale}/guides/${samples ? 'sourcing/wholesale-sample-plan' : 'buying/in/united-arab-emirates'}`}
          className="btn-link"
        >
          {samples
            ? (isAr ? 'خطّة تقييم عينات الجملة' : 'Wholesale sample evaluation plan')
            : (isAr ? 'شراء الزيوت العطرية في الإمارات' : 'Buying fragrance oils in the UAE')}
        </Link>
        <a href={samples ? fragranceOilSampleStore : fragranceOilCollection} rel="sponsored" className="btn-link">
          {samples
            ? (isAr ? 'تسوّق العينات من أروما سوق (متجر تابع للمجموعة)' : 'Shop samples at Aroma Souq (affiliated retailer)')
            : (isAr ? 'تصفّح كتالوج أروما سوق (متجر تابع للمجموعة)' : 'Browse Aroma Souq (affiliated retailer)')}
        </a>
      </div>
    </section>
  );
}
