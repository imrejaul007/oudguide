'use client';
import { useState, useEffect } from 'react';
import { csv } from '@/lib/buyer-math';
const key = 'oudguide.journal.v1';
import {
  blank,
  mergeJournal,
  readJournal,
  type Entry,
} from '@/lib/journal-backup';
import { normalizeTerm } from '@/data/material-finder';
export default function Journal({ ar }: { ar: boolean }) {
  const t = (e: string, a: string) => (ar ? a : e);
  const [q, search] = useState(''),
    [selected, compare] = useState<string[]>([]),
    [message, report] = useState('');
  const [rows, set] = useState<Entry[]>([]),
    [draft, edit] = useState({ ...blank, id: '' }),
    [ready, start] = useState(false),
    [error, fail] = useState(false);
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key) ?? '[]');
      set(readJournal(data));
      start(true);
    } catch {
      fail(true);
    }
  }, []);
  function save(next: Entry[]) {
    try {
      const current = readJournal(
        JSON.parse(localStorage.getItem(key) ?? '[]'),
      );
      if (JSON.stringify(current) !== JSON.stringify(rows) || !ready)
        throw Error();
      localStorage.setItem(key, JSON.stringify(readJournal(next)));
      compare(selected.filter((id) => next.some((r) => r.id === id)));
      set(next);
      fail(false);
      edit({ ...blank, id: '' });
      return true;
    } catch {
      fail(true);
    }
  }
  const labels = {
    material: t('Sample name', 'اسم العينة'),
    batch: t('Batch or supplier', 'الدفعة أو المورد'),
    origin: t('Declared origin', 'المنشأ المذكور'),
    date: t('Date sampled', 'تاريخ التجربة'),
    rating: t('Personal rating (1–5)', 'تقييمك من ١ إلى ٥'),
    notes: t(
      'Aroma, changes over time and sample source',
      'الرائحة وتطورها ومصدر العينة',
    ),
  };
  return (
    <>
      <p>
        {t(
          'Anyone using this browser profile can read these notes. Clearing site data removes them. Download a copy before changing devices.',
          'يمكن لمن يستخدم ملف المتصفح نفسه قراءة الملاحظات. حذف بيانات الموقع يمسحها، فاحفظ نسخة قبل تغيير الجهاز.',
        )}
      </p>
      {error && (
        <p role="alert">
          {t(
            'Changes were not saved. Check storage or reload if another tab changed the journal.',
            'لم تُحفظ التغييرات. تحقّق من التخزين أو أعد تحميل الصفحة إذا تغيّر السجل في نافذة أخرى.',
          )}
        </p>
      )}
      <form
        id="journal-editor"
        tabIndex={-1}
        className="og-panel"
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.material.trim()) return;
          save([
            { ...draft, id: draft.id || crypto.randomUUID() },
            ...rows.filter((r) => r.id !== draft.id),
          ]);
        }}
      >
        <div className="og-grid">
          {(Object.keys(blank) as (keyof typeof blank)[]).map((k) => (
            <label key={k}>
              {labels[k]}
              {k === 'notes' ? (
                <textarea
                  maxLength={3000}
                  value={draft.notes}
                  onChange={(e) => edit({ ...draft, notes: e.target.value })}
                />
              ) : (
                <input
                  required={k === 'material'}
                  maxLength={160}
                  type={
                    k === 'date' ? 'date' : k === 'rating' ? 'number' : 'text'
                  }
                  min={k === 'rating' ? 1 : undefined}
                  max={k === 'rating' ? 5 : undefined}
                  value={draft[k]}
                  onChange={(e) => edit({ ...draft, [k]: e.target.value })}
                />
              )}
            </label>
          ))}
        </div>
        <button disabled={!ready || !draft.material.trim()}>
          {t('Save sample', 'حفظ العينة')}
        </button>
        {draft.id && (
          <button type="button" onClick={() => edit({ ...blank, id: '' })}>
            {t('Cancel', 'إلغاء')}
          </button>
        )}
      </form>
      {!!rows.length && (
        <a
          className="og-action"
          download="oud-journal.csv"
          href={
            'data:text/csv;charset=utf-8,' +
            encodeURIComponent('\uFEFF' + csv(rows))
          }
        >
          {t('Export CSV', 'تنزيل الملاحظات')}
        </a>
      )}
      {!!rows.length && (
        <a
          className="og-action"
          download="oud-journal.json"
          href={
            'data:application/json;charset=utf-8,' +
            encodeURIComponent(JSON.stringify(rows))
          }
        >
          {t('Save private backup', 'حفظ نسخة خاصة')}
        </a>
      )}
      <details>
        <summary>
          {t('Restore a journal backup', 'استرجاع نسخة من السجل')}
        </summary>
        <p>
          {t(
            'Choose a private JSON backup. Identical entries are skipped. If a sample conflicts, the entire import stops. Save any open edits first.',
            'اختر نسخة JSON خاصة. نتجاوز السجلات المتطابقة ونوقف الاستيراد بالكامل عند وجود تعارض. احفظ تعديلاتك أولاً.',
          )}
        </p>
        <label>
          {t('Backup file', 'ملف النسخة الاحتياطية')}
          <input
            type="file"
            accept=".json"
            disabled={!ready}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (!file) return;
              try {
                if (file.size > 16 * 1024 * 1024) throw Error();
                const next = mergeJournal(rows, JSON.parse(await file.text()));
                if (save(next))
                  report(
                    t('Samples added', 'العينات المضافة') +
                      ' ' +
                      (next.length - rows.length),
                  );
                else report(t('Restore failed', 'تعذّر الاسترجاع'));
              } catch {
                report(
                  t(
                    'Invalid, oversized or conflicting backup. No entries changed.',
                    'النسخة غير صالحة أو كبيرة أو متعارضة. لم تتغيّر السجلات.',
                  ),
                );
              }
            }}
          />
        </label>
        <p role="status">{message}</p>
      </details>
      {!!rows.length && (
        <label>
          {t('Search samples and notes', 'ابحث في العينات والملاحظات')}
          <input
            type="search"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      )}
      {selected.length === 2 && (
        <section className="og-result">
          <h2>{t('Sample comparison', 'مقارنة العينات')}</h2>
          <div className="og-grid">
            {rows
              .filter((r) => selected.includes(r.id))
              .map((r) => (
                <dl key={r.id}>
                  {(Object.keys(labels) as (keyof typeof labels)[]).map((k) => (
                    <div key={k}>
                      <dt>{labels[k]}</dt>
                      <dd>{r[k] || '—'}</dd>
                    </div>
                  ))}
                </dl>
              ))}
          </div>
          <button onClick={() => compare([])}>
            {t('Clear comparison', 'مسح المقارنة')}
          </button>
        </section>
      )}
      <div className="og-grid">
        {rows
          .filter((r) =>
            normalizeTerm(
              [r.material, r.batch, r.origin, r.notes, r.date].join(' '),
            ).includes(normalizeTerm(q)),
          )
          .map((r) => (
            <article key={r.id} className="og-panel">
              <h2>{r.material}</h2>
              <p>
                {[r.batch, r.origin, r.date, r.rating && r.rating + '/5']
                  .filter(Boolean)
                  .join(' · ')}
              </p>
              <p style={{ whiteSpace: 'pre-wrap' }}>{r.notes}</p>
              <button
                aria-pressed={selected.includes(r.id)}
                disabled={!selected.includes(r.id) && selected.length === 2}
                onClick={() =>
                  compare(
                    selected.includes(r.id)
                      ? selected.filter((id) => id !== r.id)
                      : [...selected, r.id],
                  )
                }
              >
                {selected.includes(r.id)
                  ? t('Remove from comparison', 'إزالة من المقارنة')
                  : t('Compare sample', 'قارن العينة')}
              </button>
              <button
                onClick={() => {
                  edit(r);
                  document.getElementById('journal-editor')?.focus();
                }}
              >
                {t('Edit', 'تعديل')}
              </button>
              <button
                onClick={() => {
                  if (confirm(t('Delete this sample?', 'حذف هذه العينة؟')))
                    save(rows.filter((x) => x.id !== r.id));
                }}
              >
                {t('Delete', 'حذف')}
              </button>
            </article>
          ))}
      </div>
    </>
  );
}
