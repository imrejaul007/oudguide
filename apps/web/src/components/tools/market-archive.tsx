import editions from '@/data/market-editions.json';
import { csv } from '@/lib/buyer-math';
export default function MarketArchive({ ar }: { ar: boolean }) {
  const t = (e: string, a: string) => (ar ? a : e);
  return (
    <section id="editions">
      <h2>
        {t('Monthly editions and corrections', 'الإصدارات الشهرية والتصحيحات')}
      </h2>
      <p>
        {t(
          'Each download preserves the listings reviewed that month. The highest revision for a month supersedes earlier copies. Missing months have no published edition.',
          'يحفظ كل ملف الأسعار التي راجعناها خلال الشهر. اعتمد أحدث نسخة لكل شهر. الأشهر الغائبة لا يوجد لها إصدار منشور.',
        )}
      </p>
      {[...editions]
        .sort(
          (a, b) => b.month.localeCompare(a.month) || b.revision - a.revision,
        )
        .map((e) => (
          <details key={e.sha256 + e.revision}>
            <summary>
              <bdi>{e.month}</bdi> · {t('Revision', 'نسخة')} {e.revision} ·{' '}
              {e.rows.length} {t('observations', 'رصد')}
            </summary>
            <p>
              {e.issued} · {ar ? e.reasonAr : e.reason}
            </p>
            <div className="cluster">
              {['json', 'csv'].map((ext) => (
                <a
                  key={ext}
                  download={
                    'oudguide-uae-' + e.month + '-v' + e.revision + '.' + ext
                  }
                  href={
                    'data:' +
                    (ext === 'json' ? 'application/json' : 'text/csv') +
                    ';charset=utf-8,' +
                    encodeURIComponent(
                      ext === 'json'
                        ? JSON.stringify(e.rows)
                        : '\uFEFF' + csv(e.rows),
                    )
                  }
                >
                  {t('Download', 'تنزيل')} {ext.toUpperCase()}
                </a>
              ))}
            </div>
            <small style={{ overflowWrap: 'anywhere' }}>
              JSON SHA-256 <bdi>{e.sha256}</bdi>
            </small>
          </details>
        ))}
      <a href={'/' + (ar ? 'ar' : 'en') + '/corrections'}>
        {t('Report a price correction', 'الإبلاغ عن تصحيح سعر')}
      </a>
    </section>
  );
}
