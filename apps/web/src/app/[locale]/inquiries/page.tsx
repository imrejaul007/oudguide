import { ownedReceipts } from '@/lib/intake-receipt';
import { receiptStatuses } from '@/lib/private-intake';
import { states } from '@/lib/intake-labels';
import Link from 'next/link';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { readPersistedInquiries } from '@/lib/inquiry-store';
import { listOwnedLeadReceipts } from '@/lib/lead-receipt-session';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    path: `/${locale}/inquiries`,
    title: locale === 'ar' ? 'طلبات التوريد الخاصة بك' : 'Your sourcing inquiries',
    description:
      locale === 'ar'
        ? 'تابع الطلبات التي أرسلتها من هذا المتصفح.'
        : 'Follow the inquiries submitted from this browser.',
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
  const recent = await ownedReceipts('rfq');
  const statuses = await receiptStatuses(recent.map((r) => r.id)).catch(() => []);
  const empty = recent.length === 0 && sorted.length === 0 && leadIds.length === 0;

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 860 }}>
        <section className="masthead">
          <div className="masthead-inner">
            <h1>{isAr ? 'طلبات التوريد الخاصة بك' : 'Your sourcing inquiries'}</h1>
            <p className="hero-lead">
              {isAr
                ? 'افتح الطلب المحفوظ في هذا المتصفح لمتابعة حالته. لا يعني تحديث المراجعة تأكيد الطلبية أو التعريف بمورد.'
                : 'Open a request saved in this browser to check its status. A review update does not confirm an order or a supplier introduction.'}
            </p>
          </div>
        </section>

        {empty ? (
          <div className="card-frame" style={{ padding: 28, marginTop: 24 }}>
            <h2 className="h3">
              {isAr ? 'لا توجد طلبات محفوظة في هذا المتصفح' : 'No inquiries saved in this browser'}
            </h2>
            <p className="text-body">
              {isAr
                ? 'إذا أرسلت طلباً من جهاز أو متصفح آخر، افتح رابط الإيصال هناك. قد تنتهي صلاحية الإيصالات أو تُحذف عند مسح ملفات تعريف الارتباط.'
                : 'If you submitted from another device or browser, open your receipt there. Receipts can expire or be removed when browser cookies are cleared.'}
            </p>
          </div>
        ) : (
          <div className="stack-4" style={{ marginTop: 24 }}>
            {!!recent.length && (
              <section className="og-work">
                <h2>{isAr ? 'طلبات التسعير الأخيرة' : 'Recent detailed quote requests'}</h2>
                <p>
                  {isAr
                    ? 'يحتفظ هذا المتصفح بآخر عشرة إيصالات لمدة ساعتين لكل إيصال. احفظ الرقم للمتابعة لاحقاً. انتهاء صلاحية الإيصال لا يلغي الطلب.'
                    : 'This browser keeps up to ten receipts for two hours each. Save your reference for later follow-up. Expiry does not cancel the request.'}
                </p>
                {recent.map((row) => {
                  const status = statuses.find((x) => x.id === row.id);
                  return (
                    <article className="og-panel" key={row.id}>
                      <h3>
                        {status
                          ? states[status.state][isAr ? 1 : 0]
                          : isAr
                            ? 'الحالة غير متاحة'
                            : 'Status unavailable'}
                      </h3>
                      <p>
                        <bdi>{row.id}</bdi>
                      </p>
                      <p>
                        {isAr ? 'ينتهي عرض الإيصال' : 'Receipt access ends'}{' '}
                        {new Date(row.expires_at).toLocaleString(isAr ? 'ar' : 'en', {
                          timeZone: 'UTC',
                          timeZoneName: 'short',
                        })}
                      </p>
                      <Link className="og-action" href={`/${locale}/inquiries/received?submitted=${row.id}`}>
                        {isAr ? 'فتح الإيصال' : 'Open receipt'}
                      </Link>
                    </article>
                  );
                })}
              </section>
            )}
            {sorted.map((inquiry) => (
              <article className="card-frame" style={{ padding: 24 }} key={inquiry.id}>
                <h2 className="h3">{inquiry.product_family}</h2>
                <p className="text-body">{inquiry.destination_country}</p>
                <p className="meta" style={{ overflowWrap: 'anywhere' }}>
                  {inquiry.id}
                </p>
                <Link
                  className="btn btn-outline btn-sm"
                  href={`/${locale}/inquiries/${encodeURIComponent(inquiry.id)}`}
                >
                  {isAr ? 'عرض حالة الطلب' : 'View inquiry status'}
                </Link>
              </article>
            ))}
            {leadIds.map((id) => (
              <article className="card-frame" style={{ padding: 24 }} key={id}>
                <h2 className="h3">{isAr ? 'طلب عرض سعر سريع' : 'Quick quote request'}</h2>
                <p className="meta" style={{ overflowWrap: 'anywhere' }}>
                  {id}
                </p>
                <Link
                  className="btn btn-outline btn-sm"
                  href={`/${locale}/b2b/quote/${encodeURIComponent(id)}`}
                >
                  {isAr ? 'فتح إيصال الطلب' : 'Open request receipt'}
                </Link>
              </article>
            ))}
          </div>
        )}

        <div className="masthead-actions" style={{ marginTop: 24 }}>
          <Link className="btn btn-primary" href={`/${locale}/b2b/quote`}>
            {isAr ? 'طلب عرض سعر' : 'Request a quote'}
          </Link>
          <Link className="btn btn-outline" href={`/${locale}/directory`}>
            {isAr ? 'تصفح الدليل' : 'Browse suppliers'}
          </Link>
        </div>
      </div>
    </div>
  );
}
