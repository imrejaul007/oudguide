import candidates from '@/data/supplier-candidates.json';
import Link from 'next/link';
import { requireOperatorPage } from '@/lib/operator-auth';
import { operations } from '@/lib/operations';
import { directoryCounts } from '@/lib/data';
export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Operator workspace | Oud Guide',
  robots: { index: false, follow: false },
};
export default async function Admin({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  await requireOperatorPage(locale);
  const t = (e: string, a: string) => (locale === 'ar' ? a : e),
    s = await operations();
  const cards = [
    ['leads', t('Open wholesale leads', 'طلبات الجملة المفتوحة'), s?.leads],
    [
      'reviews',
      t('Private requests awaiting review', 'الطلبات الخاصة بانتظار المراجعة'),
      s?.reviews,
    ],
    [
      'suppliers',
      t('Pending supplier accounts', 'حسابات الموردين المعلّقة'),
      s?.accounts,
    ],
    [
      'suppliers',
      t('Pending product listings', 'المنتجات بانتظار المراجعة'),
      s?.listings,
    ],
    [
      'suppliers/research',
      t('Supplier reviews due', 'مراجعات الموردين المستحقة'),
      s?.overdue,
    ],
    [
      'suppliers/research',
      t('Ready for editorial decision', 'جاهز للقرار التحريري'),
      s?.ready,
    ],
    [
      'reviews',
      t(
        'Community publications within retention',
        'مشاركات منشورة ضمن مدة الاحتفاظ',
      ),
      s?.published,
    ],
    [
      'inquiries',
      t('Failed or interrupted jobs', 'مهام فشلت أو توقفت'),
      s ? (s.queue?.failed ?? 0) + (s.queue?.interrupted ?? 0) : null,
    ],
  ] as const;
  return (
    <main className="container">
      <div className="og-work">
        <h1>{t('Operator workspace', 'مساحة المشغّل')}</h1>
        <p>
          {t('Directory profiles', 'ملفات الدليل')} {directoryCounts.published}{' '}
          · {t('Research candidates', 'مرشحون للبحث')} {candidates.length}
        </p>
        {!s && (
          <p role="alert">
            {t(
              'Database totals unavailable. Check connectivity and migrations through 008.',
              'تعذّر عرض الأعداد. تحقق من الاتصال وتحديث قاعدة البيانات حتى الإصدار ٠٠٨.',
            )}
          </p>
        )}
        {s?.expired > 0 && (
          <p role="alert">
            {t(
              'Expired intake records awaiting retention cleanup',
              'سجلات منتهية بانتظار الحذف وفق سياسة الاحتفاظ',
            )}{' '}
            {s.expired}
          </p>
        )}
        <div className="og-grid">
          {cards.map(([href, title, count]) => (
            <Link
              className="og-panel"
              key={title}
              href={'/' + locale + '/admin/' + href}
            >
              <strong style={{ fontSize: '2rem' }}>{count ?? '—'}</strong>
              <h2>{title}</h2>
            </Link>
          ))}
        </div>
        <p>
          {t(
            'Counts refresh when you reload. Review ownership evidence before changing a public listing. Research decisions do not publish profiles or release contacts.',
            'تتحدث الأعداد عند إعادة تحميل الصفحة. راجع إثبات الملكية قبل تعديل الملف العام. قرارات البحث لا تنشر الملفات ولا تكشف بيانات التواصل.',
          )}
        </p>
        <Link className="og-action" href={'/' + locale + '/admin/inquiries'}>
          {t(
            'Delivery queue and partner prices',
            'طابور الإرسال وأسعار الشريك',
          )}
        </Link>
      </div>
    </main>
  );
}
