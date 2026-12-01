import Link from 'next/link';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { readPersistedInquiries } from '@/lib/inquiry-store';
import { listOwnedLeadReceipts } from '@/lib/lead-receipt-session';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    path: `/${locale}/inquiries`,
    title: locale === 'ar' ? 'طلبات التوريد الخاصة بك' : 'Your sourcing inquiries',
    description: locale === 'ar' ? 'تابع الطلبات التي أرسلتها من هذا المتصفح.' : 'Follow the inquiries submitted from this browser.',
    locale,
    noindex: true,
  });
}

export default async function InquiriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isAr = locale === 'ar';
  // Both readers verify the browser's encrypted, unexpired receipt cookies.
  // A request ID in a URL is never enough to enumerate another buyer's data.
  const [inquiries, leadIds] = await Promise.all([readPersistedInquiries(), listOwnedLeadReceipts()]);
  const sorted = [...inquiries].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  const empty = sorted.length === 0 && leadIds.length === 0;

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 860 }}>
        <section className="masthead">
          <div className="masthead-inner">
            <h1>{isAr ? 'طلبات التوريد الخاصة بك' : 'Your sourcing inquiries'}</h1>
            <p className="hero-lead">{isAr
              ? 'تظهر هنا الطلبات المرتبطة بهذا المتصفح. افتح الطلب لمراجعة حالته والموردين الذين اعتمدتهم.'
              : 'These requests belong to this browser. Open an inquiry to review its status and the suppliers you have approved.'}</p>
          </div>
        </section>

        {empty ? (
          <div className="card-frame" style={{ padding: 28, marginTop: 24 }}>
            <h2 className="h3">{isAr ? 'لا توجد طلبات محفوظة في هذا المتصفح' : 'No inquiries saved in this browser'}</h2>
            <p className="text-body">{isAr
              ? 'إذا أرسلت طلباً من جهاز أو متصفح آخر، افتح رابط الإيصال هناك. قد تنتهي صلاحية الإيصالات أو تُحذف عند مسح ملفات تعريف الارتباط.'
              : 'If you submitted from another device or browser, open your receipt there. Receipts can expire or be removed when browser cookies are cleared.'}</p>
          </div>
        ) : (
          <div className="stack-4" style={{ marginTop: 24 }}>
            {sorted.map((inquiry) => (
              <article className="card-frame" style={{ padding: 24 }} key={inquiry.id}>
                <h2 className="h3">{inquiry.product_family}</h2>
                <p className="text-body">{inquiry.destination_country}</p>
                <p className="meta" style={{ overflowWrap: 'anywhere' }}>{inquiry.id}</p>
                <Link className="btn btn-outline btn-sm" href={`/${locale}/inquiries/${encodeURIComponent(inquiry.id)}`}>
                  {isAr ? 'عرض حالة الطلب' : 'View inquiry status'}
                </Link>
              </article>
            ))}
            {leadIds.map((id) => (
              <article className="card-frame" style={{ padding: 24 }} key={id}>
                <h2 className="h3">{isAr ? 'طلب عرض سعر سريع' : 'Quick quote request'}</h2>
                <p className="meta" style={{ overflowWrap: 'anywhere' }}>{id}</p>
                <Link className="btn btn-outline btn-sm" href={`/${locale}/b2b/quote/${encodeURIComponent(id)}`}>
                  {isAr ? 'فتح إيصال الطلب' : 'Open request receipt'}
                </Link>
              </article>
            ))}
          </div>
        )}

        <div className="masthead-actions" style={{ marginTop: 24 }}>
          <Link className="btn btn-primary" href={`/${locale}/b2b/quote`}>{isAr ? 'طلب عرض سعر' : 'Request a quote'}</Link>
          <Link className="btn btn-outline" href={`/${locale}/directory`}>{isAr ? 'تصفح الدليل' : 'Browse suppliers'}</Link>
        </div>
      </div>
    </div>
  );
}
