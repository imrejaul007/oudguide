'use client';
import { useState } from 'react';
import { histories, retailObservations } from '@/data/retail-observations';
import { packGroups, packPlans } from '@/lib/pack-plans';
import { csv } from '@/lib/buyer-math';
import { detailedRfqHref } from '@/lib/rfq-context';
const groups = packGroups(histories(retailObservations).map((s) => s[s.length - 1])).sort(
  (a, b) =>
    Number(b.some((r) => r.availability === 'InStock')) - Number(a.some((r) => r.availability === 'InStock')),
);
export function PackPlanner({ ar }: { ar: boolean }) {
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const [index, choose] = useState(0),
    [input, change] = useState('50'),
    [all, include] = useState(false);
  const group = groups[index];
  if (!group) return null;
  const normalized = input.trim().replace(/[٠-٩]/g, (c) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
  const grams = /^\d+$/.test(normalized) ? Number(normalized) : 0;
  const plans = packPlans(group, grams, all);
  const money = (v: number) =>
    new Intl.NumberFormat(ar ? 'ar-AE' : 'en-AE', { style: 'currency', currency: 'AED' }).format(v);
  const label = (r: (typeof group)[number]) => (ar ? r.ar : r.name);
  const report = plans.flatMap((p, i) =>
    p.lines.map(({ row, count }) => ({
      plan: i + 1,
      requestedGrams: grams,
      totalGrams: p.weight,
      extraGrams: p.extra,
      totalAED: p.price,
      count,
      ...row,
    })),
  );
  return (
    <section id="packs" className="og-panel" style={{ scrollMarginTop: 90 }}>
      <h2>
        {t('Which pack sizes cost less for the weight you need?', 'أي العبوات أقل تكلفة للوزن المطلوب؟')}
      </h2>
      <p>
        {t(
          'Compare whole packs with the same seller, product name and review date. Confirm the batch and number of packs available. Totals exclude delivery and assume each pack costs the recorded price.',
          'قارن عبوات كاملة من البائع نفسه وبالاسم وتاريخ الرصد نفسيهما. تأكد من الدفعة وعدد العبوات المتاحة. المجموع يستثني التوصيل ويفترض ثبات سعر العبوة المرصود.',
        )}
      </p>
      <div className="og-grid">
        <label>
          {t('Listing to compare', 'العرض للمقارنة')}
          <select value={index} onChange={(e) => choose(Number(e.target.value))}>
            {groups.map(([r], i) => (
              <option key={i} value={i}>
                {label(r)} · {r.seller} · {r.reviewed}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Weight needed in grams', 'الوزن المطلوب بالغرام')}
          <input inputMode="numeric" maxLength={5} value={input} onChange={(e) => change(e.target.value)} />
        </label>
      </div>
      <ul>
        {group.map((r) => (
          <li key={r.sku + r.grams}>
            {r.grams} {t('g', 'غ')} · {money(r.price)} · {money(r.perGram)} / {t('g', 'غ')} ·{' '}
            {r.availability === 'InStock'
              ? t('Listed in stock', 'ظهر كمتوفر')
              : r.availability === 'OutOfStock'
                ? t('Listed unavailable', 'ظهر كغير متوفر')
                : t('Unknown availability', 'التوفر غير معروف')}
          </li>
        ))}
      </ul>
      <label style={{ display: 'flex', flexDirection: 'row', justifyContent: 'start', alignItems: 'center' }}>
        <input type="checkbox" checked={all} onChange={(e) => include(e.target.checked)} />
        {t(
          'Include unavailable or unknown packs for historical comparison',
          'أدرج العبوات غير المتوفرة أو المجهولة للمقارنة التاريخية',
        )}
      </label>
      <div aria-live="polite">
        {!grams || grams > 5000 ? (
          <p>{t('Enter a whole number from 1 to 5,000.', 'أدخل عدداً صحيحاً من ١ إلى ٥٠٠٠.')}</p>
        ) : !plans.length ? (
          <p>
            {t(
              'No qualifying packs were listed in stock. Enable historical comparison to see the arithmetic.',
              'لم تظهر عبوات متوفرة. فعّل المقارنة التاريخية لعرض الحساب.',
            )}
          </p>
        ) : (
          plans.map((p, i) => (
            <div key={i} className="og-result">
              <strong>
                {i === 0 ? t('Lowest recorded total', 'أقل مجموع مرصود') : t('Alternative', 'خيار آخر')} ·{' '}
                {money(p.price)}
              </strong>
              <p>
                <bdi>
                  {p.lines.map(({ row, count }) => count + ' × ' + row.grams + ' ' + t('g', 'غ')).join(' + ')}
                </bdi>
              </p>
              <p>
                {t('Total weight', 'الوزن الإجمالي')} {p.weight} · {t('Extra grams', 'الغرامات الزائدة')}{' '}
                {p.extra} · {money(p.price / p.weight)} / {t('g', 'غ')}
              </p>
              {p.lines.some((l) => l.row.availability !== 'InStock') && (
                <strong>
                  {t(
                    'Historical only. Includes unavailable or unconfirmed packs.',
                    'للمقارنة التاريخية فقط. يشمل عبوات غير متوفرة أو غير مؤكدة.',
                  )}
                </strong>
              )}
            </div>
          ))
        )}
      </div>
      {!!report.length && (
        <a
          download="oud-pack-plans.csv"
          href={'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFF' + csv(report))}
        >
          {t('Download calculations and sources', 'تنزيل الحسابات والمصادر')}
        </a>
      )}
      {grams > 0 && grams <= 5000 && (
        <p>
          <a
            href={detailedRfqHref(ar ? 'ar' : 'en', {
              family: 'oud wood',
              quantity: grams + ' g',
              samples: 'yes',
            })}
          >
            {t('Request a fresh wood quote for this weight', 'اطلب عرضاً جديداً لهذا الوزن من الخشب')}
          </a>
        </p>
      )}
    </section>
  );
}
