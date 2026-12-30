'use client';
import { useState } from 'react';
import { gramsPerUnit, weight, quote, type Unit } from '@/lib/buyer-math';

const blank = {
  amount: '1',
  unit: 'tola' as Unit,
  density: '',
  tolaGrams: String(gramsPerUnit.tola),
  price: '',
  extras: '0',
  rate: '',
  currency: 'AED',
};
const fmt = (v: number) =>
  v.toLocaleString('en', { maximumSignificantDigits: 8 });
function Offer({
  ar,
  pricing,
  label,
  target,
}: {
  ar: boolean;
  pricing: boolean;
  label: string;
  target: string;
}) {
  const [v, set] = useState({ ...blank, rateTarget: target });
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const field = (
    key: Exclude<keyof typeof v, 'unit' | 'currency'>,
    name: string,
  ) => (
    <label>
      {name}
      <input
        type="number"
        step="any"
        min="0"
        inputMode="decimal"
        value={key === 'rate' && v.rateTarget !== target ? '' : v[key]}
        onChange={(e) =>
          set({
            ...v,
            [key]: e.target.value,
            rateTarget: key === 'rate' ? target : v.rateTarget,
          })
        }
      />
    </label>
  );
  const g = weight(+v.amount, v.unit, +v.density, +v.tolaGrams);
  const result = quote(
    +v.amount,
    v.unit,
    +v.density,
    +v.price,
    v.extras.trim() ? +v.extras : NaN,
    v.currency === target ? 1 : v.rateTarget === target ? +v.rate : NaN,
    +v.tolaGrams,
  );
  return (
    <section className="og-panel">
      <h3>{label}</h3>
      <div className="og-grid">
        {field('amount', t('Net quantity', 'الكمية الصافية'))}
        <label>
          {t('Unit', 'الوحدة')}
          <select
            value={v.unit}
            onChange={(e) => set({ ...v, unit: e.target.value as Unit })}
          >
            {[...Object.keys(gramsPerUnit), 'ml'].map((u) => (
              <option key={u} value={u}>
                {u === 'tola' ? t('Tola', 'تولة')
                  : u === 'oz' ? t('Ounce (28.35 g)', 'أونصة وزنية (٢٨٫٣٥ غ)')
                  : u === '30g' ? t('30 g pack', 'عبوة ٣٠ غراماً')
                  : u === 'g' ? t('Gram (g)', 'غرام')
                  : u === 'kg' ? t('Kilogram (kg)', 'كيلوغرام')
                  : t('Millilitre (ml)', 'ملليلتر')}
              </option>
            ))}
          </select>
        </label>
        {v.unit === 'tola' && field('tolaGrams', t('Seller net grams per tola', 'الوزن الصافي للتولة بالغرام لدى البائع'))}
        {field(
          'density',
          t(
            'Oil density in g/ml · required for ml',
            'كثافة الزيت بالغرام لكل مل · مطلوبة للتحويل الحجمي',
          ),
        )}
        {pricing && (
          <>
            <label>
              {t('Quote currency', 'عملة العرض')}
              <input
                value={v.currency}
                maxLength={3}
                onChange={(e) =>
                  set({
                    ...v,
                    currency: e.target.value.toUpperCase(),
                    rate: '',
                  })
                }
              />
            </label>
            {field('price', t('Full lot price', 'سعر الدفعة كاملة'))}
            {field(
              'extras',
              t(
                'Shipping, duty and fees in quote currency',
                'الشحن والرسوم بعملة العرض',
              ),
            )}
            {v.currency !== target &&
              field(
                'rate',
                t('Exchange rate', 'سعر الصرف') +
                  ' · ' +
                  target +
                  ' / ' +
                  v.currency,
              )}
          </>
        )}
      </div>
      <div aria-live="polite" className="og-result">
        {g ? (
          <>
            <bdi>
              {fmt(g)} g · {fmt(g / 1000)} kg · {fmt(g / gramsPerUnit.tola)}{' '}
              {t('standard tola', 'تولة قياسية')} · {fmt(g / gramsPerUnit.oz)} oz ·{' '}
              {fmt(g / 30)} × 30 g
            </bdi>
            {+v.density > 0 && Number.isFinite(g / +v.density) && (
              <p>{fmt(g / +v.density)} ml</p>
            )}
          </>
        ) : (
          t(
            'Enter a positive quantity and density for volume conversions.',
            'أدخل كمية موجبة والكثافة عند التحويل من الحجم.',
          )
        )}
        {pricing &&
          (result &&
          /^[A-Z]{3}$/.test(v.currency) &&
          /^[A-Z]{3}$/.test(target) ? (
            <>
              <h3>
                <bdi>
                  {target} {fmt(result.perGram)} / g
                </bdi>
              </h3>
              <p>
                {t(
                  'Total including entered costs',
                  'الإجمالي شامل التكاليف المدخلة',
                )}{' '}
                <bdi>
                  {target} {fmt(result.total)}
                </bdi>
              </p>
              <bdi>
                {target} {fmt(result.perGram * 1000)} / kg ·{' '}
                {fmt(result.perGram * gramsPerUnit.tola)} / {t('standard tola', 'تولة قياسية')}
              </bdi>
            </>
          ) : (
            <p>
              {t(
                'Enter the price, costs, three-letter currencies and any required exchange rate.',
                'أدخل السعر والتكاليف ورموز العملات من ثلاثة أحرف وسعر الصرف عند الحاجة.',
              )}
            </p>
          ))}
      </div>
      <button
        type="button"
        onClick={() => set({ ...blank, rateTarget: target })}
      >
        {t('Reset', 'إعادة ضبط')}
      </button>
    </section>
  );
}
export function OudUnitConverter({ locale }: { locale: string }) {
  const ar = locale === 'ar';
  return (
    <div className="og-work">
      <Offer
        ar={ar}
        pricing={false}
        label={ar ? 'تحويل وزن العود وحجمه' : 'Oud weight and volume'}
        target="AED"
      />
      <p>
        {ar
          ? 'نعرض النتائج بالتولة القياسية البالغة ١١٫٦٦٣٨ غراماً. إذا كانت تولة البائع ١٢ غراماً فأدخل ١٢، ويكون وزن التولتين ٢٤ غراماً.'
          : 'Results use a standard tola of 11.6638 g. For example, enter 12 if the seller fills 12 g per tola. Two such units weigh 24 g. Use the lot’s measured density for millilitres.'}
      </p>
    </div>
  );
}
export function Quotes({ ar }: { ar: boolean }) {
  const [target, set] = useState('AED');
  return (
    <>
      <label>
        {ar ? 'عملة المقارنة' : 'Comparison currency'}
        <input
          maxLength={3}
          value={target}
          onChange={(e) => set(e.target.value.toUpperCase())}
        />
      </label>
      <div className="og-grid">
        {['A', 'B'].map((id) => (
          <Offer
            key={id}
            ar={ar}
            pricing
            label={(ar ? 'العرض ' : 'Offer ') + id}
            target={target}
          />
        ))}
      </div>
    </>
  );
}
