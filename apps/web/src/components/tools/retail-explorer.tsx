'use client';
import { useEffect, useState } from 'react';
import {
  histories,
  retailObservations,
  seriesId,
} from '@/data/retail-observations';
import { csv } from '@/lib/buyer-math';
const series = histories(retailObservations);
const latest = series.map((s) => s[s.length - 1]);
const key = 'oudguide.retail.targets.v1';
export default function RetailExplorer({ ar }: { ar: boolean }) {
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const [seller, setSeller] = useState(''),
    [term, setTerm] = useState(''),
    [cap, setCap] = useState(''),
    [watch, onlyWatch] = useState(false);
  const [targets, setTargets] = useState<Record<string, number>>({}),
    [ready, setReady] = useState(false),
    [error, setError] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? '{}');
      if (
        !saved ||
        typeof saved !== 'object' ||
        Array.isArray(saved) ||
        Object.values(saved).some(
          (v) => typeof v !== 'number' || !Number.isFinite(v) || v <= 0,
        )
      )
        throw Error();
      setTargets(saved);
      setReady(true);
    } catch {
      setError(true);
    }
  }, []);
  function update(id: string, price?: number) {
    const next = { ...targets };
    if (price === undefined) delete next[id];
    else if (price > 0 && Number.isFinite(price)) next[id] = price;
    else return;
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setTargets(next);
      setError(false);
    } catch {
      setError(true);
    }
  }
  const filtered = series
    .filter((s) => {
      const r = s[s.length - 1];
      return (
        (!seller || r.seller === seller) &&
        (!cap || r.perGram <= Number(cap)) &&
        (!watch || targets[seriesId(r)]) &&
        [r.name, r.ar, r.sku]
          .join(' ')
          .toLowerCase()
          .includes(term.trim().toLowerCase())
      );
    })
    .sort((a, b) => a.at(-1)!.perGram - b.at(-1)!.perGram);
  const matches = latest.filter(
    (r) => r.perGram <= targets[seriesId(r)],
  ).length;
  return (
    <section>
      <h2>
        {t(
          'Explore packs and track a target price',
          'استعرض العبوات وتابع السعر الذي يناسبك',
        )}
      </h2>
      <p>
        {t(
          'Targets stay in this browser. Reopen this page to compare them with the latest published observations. No email is sent. Each history follows one seller, listing and pack size. A single date cannot show a trend.',
          'تُحفظ الأسعار المستهدفة في هذا المتصفح. افتح الصفحة مجدداً لمقارنتها بأحدث الأرقام المنشورة. لا نرسل بريداً إلكترونياً. يتتبع كل سجل البائع والصنف وحجم العبوة نفسه. لا يكفي تاريخ واحد لتحديد اتجاه السعر.',
        )}
      </p>
      {error && (
        <p role="alert">
          {t(
            'Cannot read or save targets in this browser.',
            'تعذّرت قراءة الأسعار المستهدفة أو حفظها في المتصفح.',
          )}
        </p>
      )}
      <div className="og-grid">
        <label>
          {t('Product or listing ID', 'المنتج أو رقم الصنف')}
          <input
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </label>
        <label>
          {t('Seller', 'البائع')}
          <select value={seller} onChange={(e) => setSeller(e.target.value)}>
            <option value="">{t('All sellers', 'جميع البائعين')}</option>
            {[...new Set(latest.map((r) => r.seller))].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          {t('Maximum AED per gram', 'أعلى سعر للغرام بالدرهم')}
          <input
            type="number"
            min="0"
            step="any"
            value={cap}
            onChange={(e) => setCap(e.target.value)}
          />
        </label>
      </div>
      <button
        type="button"
        aria-pressed={watch}
        onClick={() => onlyWatch(!watch)}
      >
        {watch
          ? t('Show all packs', 'عرض كل العبوات')
          : t('Saved targets only', 'الأسعار المحفوظة فقط')}
      </button>
      <button
        type="button"
        onClick={() => {
          setTerm('');
          setCap('');
          setSeller('');
          onlyWatch(false);
        }}
      >
        {t('Clear filters', 'مسح عوامل التصفية')}
      </button>
      <p role="status">
        {filtered.length} {t('packs shown', 'عبوة معروضة')} · {matches}{' '}
        {t(
          'of your targets met across all packs',
          'من أسعارك المستهدفة تحققت بين جميع العبوات',
        )}
      </p>
      {!!filtered.length && (
        <a
          className="og-action"
          download="uae-selected-history.csv"
          href={
            'data:text/csv;charset=utf-8,' +
            encodeURIComponent('\uFEFF' + csv(filtered.flat()))
          }
        >
          {t('Export selected histories', 'تنزيل السجلات المحددة')}
        </a>
      )}
      <div className="og-grid">
        {filtered.map((s) => {
          const r = s[s.length - 1],
            id = seriesId(r),
            target = targets[id],
            previous = s.at(-2),
            max = Math.max(...s.map((x) => x.perGram));
          return (
            <article className="og-panel" key={id}>
              <small>
                <bdi>{r.seller}</bdi> · {r.reviewed}
              </small>
              <h3>{ar ? r.ar : r.name}</h3>
              <p>
                {r.grams} {t('g', 'غرام')} · {r.price} {t('AED', 'درهم')}
              </p>
              <strong>
                {r.perGram.toFixed(2)} {t('AED/g', 'درهم للغرام')}
              </strong>
              {previous && (
                <p>
                  {((r.perGram / previous.perGram - 1) * 100).toFixed(1)}%{' '}
                  {t('since', 'منذ')} {previous.reviewed}
                </p>
              )}
              <details>
                <summary>
                  {t('History and source', 'السجل والمصدر')} ({s.length})
                </summary>
                {s.map((x) => (
                  <div key={x.reviewed}>
                    <p>
                      {x.reviewed} · {x.perGram.toFixed(2)}{' '}
                      {t('AED/g', 'درهم للغرام')}
                    </p>
                    <div
                      aria-hidden="true"
                      style={{
                        background: '#216453',
                        height: 8,
                        width: (100 * x.perGram) / max + '%',
                      }}
                    />
                    <small>
                      <bdi>{x.source}</bdi>
                    </small>
                  </div>
                ))}
              </details>
              {target && (
                <p className="og-result">
                  {t('Target', 'الهدف')} {target} ·{' '}
                  {r.perGram <= target
                    ? t('At or below target', 'عند الهدف أو أقل')
                    : t('Above target', 'أعلى من الهدف')}
                </p>
              )}
              <form
                key={target ?? 'blank'}
                onSubmit={(e) => {
                  e.preventDefault();
                  update(
                    id,
                    Number(new FormData(e.currentTarget).get('price')),
                  );
                }}
              >
                <label>
                  {t('Target AED/g', 'السعر المستهدف للغرام بالدرهم')}
                  <input
                    type="number"
                    name="price"
                    min="0.0001"
                    step="any"
                    required
                    defaultValue={target}
                  />
                </label>
                <button disabled={!ready}>
                  {t('Save target', 'حفظ الهدف')}
                </button>
                {target && (
                  <button type="button" onClick={() => update(id)}>
                    {t('Remove', 'إزالة')}
                  </button>
                )}
              </form>
            </article>
          );
        })}
      </div>
    </section>
  );
}
