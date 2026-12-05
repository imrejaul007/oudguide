'use client';
import { useState } from 'react';
import snapshot from '@/data/partner-review.json';
import { parseReview } from '@/lib/partner-review';
import { csv } from '@/lib/buyer-math';
export default function PartnerReview({ ar }: { ar: boolean }) {
  const t = (e: string, a: string) => (ar ? a : e);
  const [data, set] = useState(() => parseReview(snapshot)),
    [q, search] = useState(''),
    [issue, filter] = useState(''),
    [error, fail] = useState(false);
  const labels: Record<string, string> = {
    confirm_pack_and_channel: t(
      'Confirm pack size and sales channel',
      'تحقق من حجم العبوة وقناة البيع',
    ),
    conflicting_size: t('Size conflict', 'تعارض الحجم'),
    conflicting_stock: t('Stock conflict', 'تعارض التوفر'),
  };
  const stocks: Record<string, string> = {
    InStock: t('Listed in stock', 'مذكور كمتوفر'),
    OutOfStock: t('Listed unavailable', 'مذكور كغير متوفر'),
    PreOrder: t('Preorder', 'طلب مسبق'),
    BackOrder: t('Back order', 'طلب مؤجل'),
    Unknown: t('Unknown', 'غير معروف'),
  };
  const rows = data.offers.filter(
    (r) =>
      (!issue || r.issues.includes(issue)) &&
      [r.name, r.sku, r.variant]
        .join(' ')
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <section>
      <h2>{t('Aroma Souq listing review', 'مراجعة عروض أروما سوق')}</h2>
      <p>
        {t(
          'Affiliated source. These are public listing observations awaiting review. Confirm the pack, sales channel and stock before using a price. No private demand or inventory counts are available.',
          'مصدر مرتبط بنا. هذه عروض عامة بانتظار المراجعة. تحقق من العبوة وقناة البيع والتوفر قبل استخدام السعر. لا تتوفر بيانات الطلب الخاص أو كميات المخزون.',
        )}
      </p>
      <label>
        {t(
          'Open a weekly partner review file on this device',
          'افتح ملف المراجعة الأسبوعي على هذا الجهاز',
        )}
        <input
          type="file"
          accept=".json"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (!file) return;
            try {
              if (file.size > 2000000) throw Error();
              set(parseReview(JSON.parse(await file.text())));
              fail(false);
              filter('');
              search('');
            } catch {
              fail(true);
            }
          }}
        />
      </label>
      {error && (
        <p role="alert">
          {t(
            'Invalid review file. The previous report remains open.',
            'ملف غير صالح. بقي التقرير السابق مفتوحاً.',
          )}
        </p>
      )}
      <p>
        {t(
          'Opening a file does not change published data. Reload to restore the bundled snapshot.',
          'فتح الملف لا يغيّر البيانات المنشورة. أعد تحميل الصفحة لاسترجاع النسخة الأصلية.',
        )}
      </p>
      <div className="og-grid">
        <label>
          {t('Product, SKU or variant', 'المنتج أو الرمز أو الخيار')}
          <input
            type="search"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <label>
          {t('Review flag', 'سبب المراجعة')}
          <select value={issue} onChange={(e) => filter(e.target.value)}>
            <option value="">{t('All offers', 'كل العروض')}</option>
            {Object.keys(labels)
              .slice(1)
              .map((k) => (
                <option key={k} value={k}>
                  {labels[k]} (
                  {data.offers.filter((r) => r.issues.includes(k)).length})
                </option>
              ))}
          </select>
        </label>
      </div>
      <p role="status">
        {data.reviewed} · {rows.length} / {data.offers.length}
      </p>
      {!!data.failed.length && (
        <details>
          <summary>
            {t('Sources requiring manual checks', 'مصادر تحتاج مراجعة يدوية')} (
            {data.failed.length})
          </summary>
          {data.failed.map((u) => (
            <p key={u}>{u}</p>
          ))}
        </details>
      )}
      {!!rows.length && (
        <a
          className="og-action"
          download={'partner-review-' + data.reviewed + '.csv'}
          href={
            'data:text/csv;charset=utf-8,' +
            encodeURIComponent(
              '\uFEFF' +
                csv(
                  rows.map((r) => ({
                    reviewed: data.reviewed,
                    affiliated: true,
                    status: 'hold',
                    ...r,
                    issues: r.issues.join(' | '),
                  })),
                ),
            )
          }
        >
          {t('Download review rows', 'تنزيل سجلات المراجعة')}
        </a>
      )}
      <div className="og-grid">
        {rows.map((r) => (
          <article className="og-panel" key={r.source + r.variant}>
            <h3 dir="auto">{r.name}</h3>
            <p>
              <bdi>
                {r.sku} · {r.variant}
              </bdi>
            </p>
            <strong>
              {r.listedPrice} {t('AED', 'درهم')} · {stocks[r.availability]}
            </strong>
            <ul>
              {r.issues.map((k) => (
                <li key={k}>{labels[k]}</li>
              ))}
            </ul>
            <a href={r.source} rel="noreferrer">
              {t('Inspect original listing', 'مراجعة العرض الأصلي')}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
