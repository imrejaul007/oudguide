'use client';
import { useState, useEffect } from 'react';
import { csv } from '@/lib/buyer-math';
const key = 'oudguide.journal.v1';
const blank = {
  material: '',
  batch: '',
  origin: '',
  date: '',
  rating: '',
  notes: '',
};
type Entry = typeof blank & { id: string };
export default function Journal({ ar }: { ar: boolean }) {
  const t = (e: string, a: string) => (ar ? a : e);
  const [rows, set] = useState<Entry[]>([]),
    [draft, edit] = useState({ ...blank, id: '' }),
    [ready, start] = useState(false),
    [error, fail] = useState(false);
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key) ?? '[]');
      if (
        !Array.isArray(data) ||
        !data.every(
          (r) =>
            r &&
            Object.keys({ ...blank, id: '' }).every(
              (k) => typeof r[k] === 'string',
            ),
        )
      )
        throw Error();
      set(data);
      start(true);
    } catch {
      fail(true);
    }
  }, []);
  function save(next: Entry[]) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      set(next);
      fail(false);
      edit({ ...blank, id: '' });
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
            'Browser storage unavailable. Changes were not saved.',
            'تعذّر التخزين في المتصفح ولم تُحفظ التغييرات.',
          )}
        </p>
      )}
      <form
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
      <div className="og-grid">
        {rows.map((r) => (
          <article key={r.id} className="og-panel">
            <h2>{r.material}</h2>
            <p>
              {[r.batch, r.origin, r.date, r.rating && r.rating + '/5']
                .filter(Boolean)
                .join(' · ')}
            </p>
            <p style={{ whiteSpace: 'pre-wrap' }}>{r.notes}</p>
            <button onClick={() => edit(r)}>{t('Edit', 'تعديل')}</button>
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
