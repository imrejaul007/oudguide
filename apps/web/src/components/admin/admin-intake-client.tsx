'use client';

import { useCallback, useEffect, useState, useRef } from 'react';

import { states, kinds } from '@/lib/intake-labels';
import { publicLabel, publicOptionLabel } from '../../../../../packages/contracts/src/rfq-public-schema.ts';
type RequestState = 'received' | 'in_review' | 'resolved' | 'rejected';
type Row = {
  id: string;
  kind: 'privacy' | 'correction' | 'partner' | 'rfq' | 'claim' | 'community';
  locale: string;
  state: RequestState;
  created_at: string;
};
type Detailed = Row & { revision: string; fields: Record<string, string> };

export function AdminIntakeClient({ isAr }: { isAr: boolean }) {
  const [lookup, find] = useState('');
  const [rows, setRows] = useState<Row[]>([]);
  const [selected, setSelected] = useState<Detailed | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const detailRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (selected) detailRef.current?.focus();
  }, [selected?.id]);
  const i = isAr ? 1 : 0;
  const [filters, setFilters] = useState({ state: '', kind: '', locale: '' });
  const [pages, setPages] = useState(['']),
    [next, setNext] = useState<string | null>(null),
    [loading, load] = useState(true);
  const sequence = useRef(0);
  const refresh = useCallback(async () => {
    const seq = ++sequence.current;
    load(true);
    setNext(null);
    setRows([]);
    try {
      const query = new URLSearchParams({ ...filters, after: pages[pages.length - 1] });
      const response = await fetch('/api/v1/admin/intake?' + query, {
        cache: 'no-store',
      });
      if (!response.ok) throw new Error('Review queue unavailable');
      const data = await response.json();
      if (seq !== sequence.current) return;
      setNext(data.next);
      setRows(Array.isArray(data.requests) ? data.requests : []);
      setError(null);
    } catch {
      if (seq !== sequence.current) return;
      setError(isAr ? 'تعذّر تحميل قائمة المراجعة' : 'Could not load the review queue');
    } finally {
      if (seq === sequence.current) load(false);
    }
  }, [isAr, filters, pages]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function open(id: string) {
    setSelected(null);
    setBusy(true);
    setError(null);
    try {
      const response = await fetch('/api/v1/admin/intake?id=' + encodeURIComponent(id), {
        cache: 'no-store',
      });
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
        body: JSON.stringify({ id: selected.id, state, revision: selected.revision }),
      });
      if (response.status === 409) {
        setSelected(null);
        await refresh();
        setError(
          isAr
            ? 'تغيّر الطلب. افتحه مجدداً قبل اتخاذ قرار.'
            : 'This request changed. Reopen it before deciding.',
        );
        return;
      }
      if (!response.ok) throw new Error('Failed to update review state');
      await refresh();
      await open(selected.id);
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
          <button type="button" className="btn btn-outline btn-sm" onClick={() => void refresh()}>
            {isAr ? 'إعادة المحاولة' : 'Retry'}
          </button>
        </div>
      )}
      <div className="cluster" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="h3">
          {isAr ? 'طلبات هذه الصفحة' : 'Requests on this page'} ({rows.length})
        </h2>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => void refresh()}>
          {isAr ? 'تحديث' : 'Refresh'}
        </button>
      </div>
      <div className="og-work">
        <div className="og-grid">
          {(
            [
              ['state', isAr ? 'الحالة' : 'Status', states],
              ['kind', isAr ? 'نوع الطلب' : 'Request type', kinds],
              [
                'locale',
                isAr ? 'اللغة' : 'Language',
                { en: ['English', 'الإنجليزية'], ar: ['Arabic', 'العربية'] },
              ],
            ] as const
          ).map(([key, title, choices]) => (
            <label key={key}>
              {title}
              <select
                disabled={busy}
                value={filters[key]}
                onChange={(e) => {
                  setSelected(null);
                  setPages(['']);
                  setFilters({ ...filters, [key]: e.target.value });
                }}
              >
                <option value="">{isAr ? 'الكل' : 'All'}</option>
                {Object.entries(choices).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label[i]}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <nav aria-label={isAr ? 'صفحات الطلبات' : 'Request pages'}>
          <button
            disabled={busy || loading || pages.length === 1}
            onClick={() => {
              setSelected(null);
              setPages(pages.slice(0, -1));
            }}
          >
            {isAr ? 'السابق' : 'Previous'}
          </button>{' '}
          <span role="status">
            {loading ? (isAr ? 'جار التحميل' : 'Loading') : (isAr ? 'صفحة ' : 'Page ') + pages.length}
          </span>{' '}
          <button
            disabled={busy || loading || !next}
            onClick={() => {
              setSelected(null);
              setPages([...pages, next]);
            }}
          >
            {isAr ? 'التالي' : 'Next'}
          </button>
        </nav>
      </div>
      {!loading && !error && rows.length === 0 && (
        <p className="text-body">{isAr ? 'لا توجد طلبات مطابقة' : 'No requests match these filters.'}</p>
      )}
      <form
        className="og-work"
        onSubmit={(e) => {
          e.preventDefault();
          void open(lookup.trim());
        }}
      >
        <label>
          {isAr ? 'فتح طلب سابق برقم المرجع' : 'Open an older request by reference'}
          <input required value={lookup} onChange={(e) => find(e.target.value)} />
        </label>
        <button disabled={busy}>{isAr ? 'فتح' : 'Open request'}</button>
      </form>
      {rows.map((row) => (
        <div style={{ flexWrap: 'wrap' }} className="admin-row" key={row.id}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="cluster" style={{ gap: 8, marginBottom: 8 }}>
              <span className="badge badge-charcoal">{kinds[row.kind][i]}</span>
              <span className="badge badge-locked">{states[row.state][i]}</span>
            </div>
            <h3 className="admin-row-title" style={{ overflowWrap: 'anywhere' }}>
              {row.id}
            </h3>
            <p className="admin-row-meta">
              {new Date(row.created_at).toLocaleString(isAr ? 'ar' : 'en')} · {row.locale}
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
        <section
          className="card-frame"
          style={{ padding: 20, overflowWrap: 'anywhere' }}
          tabIndex={-1}
          ref={detailRef}
        >
          <div className="cluster" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="h3">
              {kinds[selected.kind][i]} · {states[selected.state][i]} · {selected.id}
            </h3>
            <button className="btn btn-ghost btn-sm" onClick={() => setSelected(null)}>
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
                <dt style={{ fontWeight: 700 }}>
                  {selected.kind === 'rfq'
                    ? publicLabel(label, isAr) === label
                      ? label.replace(/_/g, ' ')
                      : publicLabel(label, isAr)
                    : label.replace(/_/g, ' ')}
                </dt>
                <dd style={{ whiteSpace: 'pre-wrap', margin: 0 }}>
                  {selected.kind === 'rfq' ? publicOptionLabel(label, value, isAr) : value}
                </dd>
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
                    const publication = Object.fromEntries(new FormData(e.currentTarget));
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
                    <input required name="headline" minLength={5} maxLength={160} />
                  </label>
                  <label>
                    {isAr ? 'النص العام' : 'Public answer or review'}
                    <textarea required name="body" minLength={20} maxLength={4000} />
                  </label>
                  <label>
                    {isAr ? 'الإفصاح العام' : 'Public disclosure'}
                    <input required name="disclosure" minLength={2} maxLength={250} />
                  </label>
                  <button disabled={busy}>
                    {isAr ? 'اعتماد النسخة ونشرها' : 'Approve and publish this text'}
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
                {states[state][i]}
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
