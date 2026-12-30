import { SearchPage } from '@/components/search-page';
import Link from 'next/link';
import { BuyerShell, buyerMeta } from '@/components/tools/buyer-shell';
import { publishedCommunity } from '@/lib/community';
import { hasIntakeReceipt } from '@/lib/intake-receipt';
export const dynamic = 'force-dynamic';
export const generateMetadata = buyerMeta('community');
export default async function Community({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ submitted?: string }>;
}) {
  const { locale } = await params,
    t = (e: string, a: string) => (locale === 'ar' ? a : e);
  const rows = await publishedCommunity(locale);
  const sent = await hasIntakeReceipt(
    'community',
    (await searchParams).submitted,
  );
  return (
    <BuyerShell locale={locale} section="community">
      <SearchPage locale={locale} metadata={await generateMetadata({params})} kind="CollectionPage" />
      <p>
        {t(
          'For a useful review, identify the batch, how you obtained it and how the aroma changed. For a question, explain what you are comparing. Leave out names and contact details. Opinions describe individual experiences.',
          'اذكر الدفعة وكيف حصلت على العينة وتطور رائحتها. وللسؤال وضّح ما تقارن بينه. تجنّب الأسماء وبيانات الاتصال. تعكس الآراء تجارب فردية.',
        )}
      </p>
      {sent && (
        <p role="status">
          {t(
            'Received for private review.',
            'استلمنا مشاركتك للمراجعة الخاصة.',
          )}
        </p>
      )}
      {rows === null ? (
        <p>
          {t(
            'The review service is temporarily unavailable.',
            'خدمة المراجعة غير متاحة حالياً.',
          )}
        </p>
      ) : (
        <>
          {rows.length === 0 && (
            <p>
              {t(
                'No contributions have been published in this language yet.',
                'لا توجد مشاركات منشورة بهذه اللغة حتى الآن.',
              )}
            </p>
          )}
          {rows.map((r, i) => (
            <article key={i} className="og-panel">
              <small>
                {r.category === 'review'
                  ? t('Sample review', 'تقييم عينة')
                  : t('Question and answer', 'سؤال وجواب')}{' '}
                · {r.published_at.toISOString().slice(0, 10)}
              </small>
              <h2>{r.headline}</h2>
              <p style={{ whiteSpace: 'pre-wrap' }}>{r.body}</p>
              <p>
                {t('Disclosure', 'الإفصاح')} · {r.disclosure}
              </p>
            </article>
          ))}
          <form className="og-panel" method="post" action="/api/v1/community">
            <input type="hidden" name="locale" value={locale} />
            <label>
              {t('Contribution', 'نوع المشاركة')}
              <select name="category">
                <option value="question">
                  {t('Ask a question', 'اطرح سؤالاً')}
                </option>
                <option value="review">
                  {t('Review a sample', 'قيّم عينة')}
                </option>
              </select>
            </label>
            <label>
              {t(
                'Email for editorial follow-up (private)',
                'البريد للمتابعة التحريرية فقط',
              )}
              <input required name="email" type="email" maxLength={254} />
            </label>
            <label>
              {t('Question or review', 'السؤال أو التقييم')}
              <textarea required name="text" minLength={20} maxLength={4000} />
            </label>
            <label>
              {t(
                'Gift, payment or business relationship? Write none if applicable.',
                'هل تلقيت هدية أو مقابلاً أو تربطك علاقة تجارية؟ اكتب لا يوجد إن لم ينطبق.',
              )}
              <input name="disclosure" required maxLength={250} />
            </label>
            <label>
              <input
                style={{ minHeight: 24 }}
                required
                type="checkbox"
                name="consent"
                value="true"
              />
              {t(
                'I wrote this and agree to anonymous publication of an edited version with my disclosure after moderation.',
                'كتبت هذه المشاركة وأوافق على نشر نسخة محررة دون اسمي مع الإفصاح بعد المراجعة.',
              )}
            </label>
            <button>{t('Submit for review', 'إرسال للمراجعة')}</button>
          </form>
        </>
      )}
      <Link href={'/' + locale + '/privacy'}>
        {t('Privacy and removal requests', 'الخصوصية وطلبات الحذف')}
      </Link>
    </BuyerShell>
  );
}
