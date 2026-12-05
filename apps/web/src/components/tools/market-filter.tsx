'use client';
import { useState } from 'react';
import { MARKET_RECORDS } from '@/data/market';
import { csv } from '@/lib/buyer-math';
export function MarketFilter({ ar }: { ar: boolean }) {
  const [market, setMarket] = useState('');
  const [q, query] = useState(''),
    [currency, setCurrency] = useState(''),
    [kind, setKind] = useState(''),
    [form, setForm] = useState('');
  const rows = MARKET_RECORDS.filter(
    (r) =>
      (!market || r.market === market) &&
      (!currency || r.currency === currency) &&
      (!kind || r.kind === kind) &&
      (!form || r.form === form) &&
      [r.material, r.materialAr, r.market, r.marketAr, r.recordedOn]
        .join(' ')
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const t = (e: string, a: string) => (ar ? a : e);
  const kinds = {
    band: t('Listed range', 'نطاق مرصود'),
    claim: t('Individual claim', 'إفادة منفردة'),
    anchor: t('Historical study', 'دراسة تاريخية'),
  };
  function filter(
    title: string,
    value: string,
    set: (v: string) => void,
    choices: Record<string, string>,
  ) {
    return (
      <label>
        {title}
        <select value={value} onChange={(e) => set(e.target.value)}>
          <option value="">{t('All', 'الكل')}</option>
          {Object.entries(choices).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <section className="og-work">
      <h2>{t('Find a price observation', 'البحث في الأسعار المرصودة')}</h2>
      <div className="og-grid">
        <label>
          {t('Material, market or date', 'المادة أو السوق أو التاريخ')}
          <input
            type="search"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        {filter(
          t('Currency', 'العملة'),
          currency,
          setCurrency,
          Object.fromEntries(
            MARKET_RECORDS.filter((r) => r.currency).map((r) => [
              r.currency,
              r.currency,
            ]),
          ),
        )}
        {filter(
          t('Market or source area', 'السوق أو نطاق المصدر'),
          market,
          setMarket,
          Object.fromEntries(
            MARKET_RECORDS.map((r) => [r.market, ar ? r.marketAr : r.market]),
          ),
        )}
        {filter(t('Record type', 'نوع السجل'), kind, setKind, kinds)}
        {filter(t('Material', 'المادة'), form, setForm, {
          oil: t('Oil', 'دهن'),
          wood: t('Wood', 'خشب'),
        })}
      </div>
      <button
        onClick={() => {
          query('');
          setCurrency('');
          setKind('');
          setForm('');
          setMarket('');
        }}
      >
        {t('Clear market filters', 'مسح خيارات السوق')}
      </button>
      <span role="status">
        {rows.length} {t('matching records', 'سجل مطابق')}
      </span>
      {!!rows.length && (
        <a
          className="og-action"
          download="oudguide-observations.csv"
          href={
            'data:text/csv;charset=utf-8,' +
            encodeURIComponent(
              '\uFEFF' +
                csv(
                  rows.map((r) => ({
                    ...r,
                    min: r.min,
                    max: r.max,
                    openHigh: !!r.openHigh,
                    openLow: !!r.openLow,
                    approx: !!r.approx,
                  })),
                ),
            )
          }
        >
          {t('Download selection (CSV)', 'تنزيل النتائج')}
        </a>
      )}
      <div className="og-grid">
        {rows.map((r) => (
          <article key={r.id} className="og-panel">
            <small>
              {kinds[r.kind]} · {ar ? r.marketAr : r.market} · {r.recordedOn}
            </small>
            <h3>{ar ? r.materialAr : r.material}</h3>
            {r.kind !== 'anchor' && (
              <strong dir="ltr">
                {r.approx ? '≈ ' : ''}
                {r.openHigh ? '≥ ' : r.openLow ? '≤ ' : ''}
                {r.min ?? r.max}
                {r.max != null && r.min != null && r.max !== r.min
                  ? ' – ' + r.max
                  : ''}{' '}
                {r.currency} / {r.unit}
              </strong>
            )}
            <p>{ar ? r.notEstablishAr : r.notEstablish}</p>
            <small>{r.sourceId}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
