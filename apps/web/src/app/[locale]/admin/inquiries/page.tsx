import Link from 'next/link';
import { requireOperatorPage } from '@/lib/operator-auth';
import { operations } from '@/lib/operations';
import PartnerReview from '@/components/admin/partner-review';
export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Delivery and market review | Oud Guide',
  robots: { index: false, follow: false },
};
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  await requireOperatorPage(locale);
  const ar = locale === 'ar',
    t = (e: string, a: string) => (ar ? a : e),
    s = await operations();
  const states = [
    ['waiting', 'Waiting', 'بانتظار المعالجة'],
    ['scheduled', 'Scheduled or retrying', 'مجدولة أو تعاد محاولتها'],
    ['processing', 'Processing', 'قيد المعالجة'],
    ['interrupted', 'Interrupted', 'توقفت'],
    ['failed', 'Failed', 'فشلت'],
    ['completed', 'Receipt recorded', 'تم تسجيل إيصال'],
    ['cancelled', 'Cancelled', 'ملغاة'],
  ];
  return (
    <main className="container">
      <div className="og-work">
        <nav className="cluster">
          <Link href={'/' + locale + '/admin'}>
            {t('Dashboard', 'لوحة الإدارة')}
          </Link>
          <Link href={'/' + locale + '/admin/leads'}>
            {t('Wholesale leads', 'طلبات الجملة')}
          </Link>
          <Link href={'/' + locale + '/admin/reviews'}>
            {t('Private requests', 'الطلبات الخاصة')}
          </Link>
        </nav>
        <h1>{t('Delivery and market review', 'مراجعة الإرسال والسوق')}</h1>
        <h2>{t('Managed delivery jobs', 'مهام الإرسال المسجلة')}</h2>
        <p>
          {t(
            'Only database jobs managed by the durable worker appear here. A receipt records provider acceptance. Check final delivery separately. Automated supplier introductions are disabled.',
            'تظهر هنا مهام قاعدة البيانات التي يديرها عامل الإرسال فقط. يشير الإيصال إلى قبول مزود الخدمة. تحقق من التسليم النهائي بشكل منفصل. الربط التلقائي بالموردين معطّل.',
          )}
        </p>
        {s ? (
          <dl className="og-grid">
            {states.map(([key, en, arabic]) => (
              <div className="og-panel" key={key}>
                <dt>{t(en, arabic)}</dt>
                <dd>{s.queue?.[key] ?? 0}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p role="alert">
            {t(
              'Queue unavailable. Check database access.',
              'تعذّر تحميل الطابور. تحقق من اتصال قاعدة البيانات.',
            )}
          </p>
        )}
        <PartnerReview ar={ar} />
      </div>
    </main>
  );
}
