import { siteSettings } from '@/lib/constants';

/** Do not invite visitors to submit data to an unconnected intake handler. */
export function UnavailableIntake({ isAr, subject, allowDraft = false }: { isAr: boolean; subject: string; allowDraft?: boolean }) {
  return (
    <div data-intake="email-only" className="privacy-shield" role="status" style={{ marginBottom: 20 }}>
      <div className="privacy-shield-body">
        <p><strong>{isAr ? 'الإرسال عبر النموذج غير متاح حالياً' : 'Online submission is temporarily unavailable'}</strong></p>
        <p>{allowDraft
          ? isAr
            ? 'يمكنك مراجعة متطلباتك في النموذج أدناه، لكن الإرسال غير متاح ولن تُحفظ المسودة عند مغادرة الصفحة. انسخ موجز الطلب قبل المغادرة ثم أرسله بالبريد الإلكتروني.'
            : 'You can review your requirements below, but submission is unavailable and the draft is not saved when you leave this page. Copy your brief before leaving, then email it to the desk.'
          : isAr
            ? 'يمكنك مراسلتنا بالبريد الإلكتروني مع رابط الصفحة أو مرجع الطلب ذي الصلة. لن يتم إرسال بيانات الحقول أدناه.'
            : 'You can email us with the relevant page link or inquiry reference. The fields below will not send any data.'}</p>
        <a href={`mailto:${siteSettings.contactEmail}?subject=${encodeURIComponent(subject)}`} className="btn btn-outline btn-sm" style={{ marginTop: 10 }}>
          {siteSettings.contactEmail}
        </a>
      </div>
    </div>
  );
}
