'use client';

import { useCallback, useEffect, useState } from 'react';

type RequestState = 'received' | 'in_review' | 'resolved' | 'rejected';
type Row = {
  id: string;
  kind: 'privacy' | 'correction' | 'partner' | 'rfq' | 'claim' | 'community';
  locale: string;
  state: RequestState;
  created_at: string;
};
type Detailed = Row & { fields: Record<string, string> };

export function AdminIntakeClient({ isAr }: { isAr: boolean }) {
  const [lookup, find] = useState('');
  const [rows, setRows] = useState<Row[]>([]);
  const [selected, setSelected] = useState<Detailed | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const response = await fetch('/api/v1/admin/intake', {
        cache: 'no-store',
      });
      if (!response.ok) throw new Error('Review queue unavailable');
      const data = await response.json();
      setRows(Array.isArray(data.requests) ? data.requests : []);
      setError(null);
    } catch {
      setError(
        isAr ? 'تعذّر تحميل قائمة المراجعة' : 'Could not load the review queue',
      );
    }
  }, [isAr]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function open(id: string) {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(
        '/api/v1/admin/intake?id=' + encodeURIComponent(id),
        { cache: 'no-store' },
      );
      if (!response.ok) throw new Error('Review access denied');
      const data = await response.json();
      setSelected(data.request);
    } catch {
      setError(isAr ? 'تعذّر فتح الطلب' : 'Could not open this request');
    } finally {
      setBusy(false);
    }
  }

  async function setStatus(state: RequestState) {
    if (!selected) return;
    setBusy(true);
    setError(null);
    try {
      const response = await fetch('/api/v1/admin/intake', {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id: selected.id, state }),
      });
      if (!response.ok) throw new Error('Failed to update review state');
      setSelected({ ...selected, state });
      await refresh();
    } catch {
      setError(isAr ? 'تعذّر تحديث الحالة' : 'Could not update review state');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack-4" style={{ marginTop: 28 }}>
      {error && (
        <div className="privacy-shield" role="alert">
          {error}{' '}
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => void refresh()}
          >
            {isAr ? 'إعادة المحاولة' : 'Retry'}
          </button>
        </div>
      )}
      <div
        className="cluster"
        style={{ justifyContent: 'space-between', alignItems: 'center' }}
      >
        <h2 className="h3">
          {isAr ? 'قائمة الطلبات' : 'Requests for review'} ({rows.length})
        </h2>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => void refresh()}
        >
          {isAr ? 'تحديث' : 'Refresh'}
        </button>
      </div>
      {rows.length === 0 && (
        <p className="text-body">
          {isAr ? 'لا توجد طلبات حالياً' : 'There are no requests in the queue.'}
        </p>
      )}
      <form
        className="og-work"
        onSubmit={(e) => {
          e.preventDefault();
          void open(lookup.trim());
        }}
      >
        <label>
          {isAr
            ? 'فتح طلب سابق برقم المرجع'
            : 'Open an older request by reference'}
          <input
            required
            value={lookup}
            onChange={(e) => find(e.target.value)}
          />
        </label>
        <button disabled={busy}>{isAr ? 'فتح' : 'Open request'}</button>
      </form>
      {rows.map((row) => (
        <div className="admin-row" key={row.id}>
          <div style={{ flex: 1 }}>
            <div className="cluster" style={{ gap: 8, marginBottom: 8 }}>
              <span className="badge badge-charcoal">{row.kind}</span>
              <span className="badge badge-locked">{row.state}</span>
            </div>
            <h3 className="admin-row-title">{row.id}</h3>
            <p className="admin-row-meta">
              {new Date(row.created_at).toLocaleString(isAr ? 'ar' : 'en')} ·{' '}
              {row.locale}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => void open(row.id)}
            disabled={busy}
          >
            {isAr ? 'مراجعة' : 'Review'}
          </button>
        </div>
      ))}
      {selected && (
        <section className="card-frame" style={{ padding: 28 }}>
          <div
            className="cluster"
            style={{ justifyContent: 'space-between', alignItems: 'center' }}
          >
            <h3 className="h3">
              {selected.kind} · {selected.id}
            </h3>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setSelected(null)}
            >
              {isAr ? 'إغلاق' : 'Close'}
            </button>
          </div>
          <dl style={{ marginTop: 18 }}>
            {Object.entries(selected.fields).map(([label, value]) => (
              <div
                key={label}
                style={{
                  padding: '12px 0',
                  borderBottom: '1px solid var(--line)',
                  overflowWrap: 'anywhere',
                }}
              >
                <dt style={{ fontWeight: 700 }}>{label.replace(/_/g, ' ')}</dt>
                <dd style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{value}</dd>
              </div>
            ))}
          </dl>
          {selected.kind === 'community' && (
            <div className="og-work">
              <p>
                {isAr
                  ? 'إعادة الطلب للمراجعة أو رفضه تسحب النسخة المنشورة.'
                  : 'Return to review or reject to withdraw any published copy.'}
              </p>
              {['received', 'in_review'].includes(selected.state) && (
                <form
                  key={selected.id}
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const publication = Object.fromEntries(
                      new FormData(e.currentTarget),
                    );
                    setBusy(true);
                    setError(null);
                    try {
                      const res = await fetch('/api/v1/admin/intake', {
                        method: 'PATCH',
                        headers: { 'content-type': 'application/json' },
                        body: JSON.stringify({ id: selected.id, publication }),
                      });
                      if (!res.ok) throw Error();
                      setSelected(null);
                      await refresh();
                    } catch {
                      setError(
                        isAr
                          ? 'تعذر النشر. راجع النص والبيانات الشخصية.'
                          : 'Publication failed. Check lengths, contact details and review status.',
                      );
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  <p>
                    {isAr
                      ? 'اكتب نسخة عامة بلا أسماء أو وسائل اتصال. أجب عن السؤال واحتفظ بالإفصاح.'
                      : 'Write a separate anonymous public version. Remove identifying details, answer questions and retain conflicts or gifted samples.'}
                  </p>
                  <label>
                    {isAr ? 'العنوان العام' : 'Public headline'}
                    <input
                      required
                      name="headline"
                      minLength={5}
                      maxLength={160}
                    />
                  </label>
                  <label>
                    {isAr ? 'النص العام' : 'Public answer or review'}
                    <textarea
                      required
                      name="body"
                      minLength={20}
                      maxLength={4000}
                    />
                  </label>
                  <label>
                    {isAr ? 'الإفصاح العام' : 'Public disclosure'}
                    <input
                      required
                      name="disclosure"
                      minLength={2}
                      maxLength={250}
                    />
                  </label>
                  <button disabled={busy}>
                    {isAr
                      ? 'اعتماد النسخة ونشرها'
                      : 'Approve and publish this text'}
                  </button>
                </form>
              )}
            </div>
          )}
          <div className="cluster" style={{ marginTop: 18, gap: 8 }}>
            {(['in_review', 'resolved', 'rejected'] as const).map((state) => (
              <button
                key={state}
                type="button"
                className="btn btn-outline btn-sm"
                disabled={busy || selected.state === state}
                onClick={() => void setStatus(state)}
              >
                {state.replace('_', ' ')}
              </button>
            ))}
          </div>
          <p className="text-body" style={{ marginTop: 12 }}>
            {isAr
              ? 'تُسجّل عمليات الاطلاع وتغيير الحالة.'
              : 'Detail reads and decisions are recorded in the audit trail.'}
          </p>
        </section>
      )}
    </div>
  );
}
