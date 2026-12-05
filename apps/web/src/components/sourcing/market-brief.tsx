'use client';
import { marketOptions, marketQuestions } from '@/lib/market-questions';
import { useState } from 'react';
import { detailedRfqHref } from '@/lib/rfq-context';

export function MarketBrief({
  ar,
  market = '',
  destinationName = '',
}: {
  ar: boolean;
  market?: string;
  destinationName?: string;
}) {
  const t = (en: string, arabic: string) => (ar ? arabic : en),
    locale = ar ? 'ar' : 'en';
  const { markets, products } = marketOptions(ar);
  const [code, setCode] = useState(
      markets.some((m) => m[0] === market) ? market : destinationName ? '' : 'AE',
    ),
    [family, setFamily] = useState('oud wood'),
    [quantity, setQuantity] = useState(''),
    [destination, setDestination] = useState(destinationName);
  const product = products.find((m) => m[0] === family)!;
  const brief = [
    t('Sample request', 'طلب عينة') + ' — ' + product[1],

    quantity.trim() && t('Bulk quantity', 'كمية الجملة') + ' — ' + quantity.trim(),
    destination.trim() && t('Deliver to', 'وجهة التسليم') + ' — ' + destination.trim(),
    '',
    marketQuestions(ar, code, family),
  ].join('\n');
  return (
    <section id="brief" style={{ scrollMarginTop: 100 }}>
      <h2>{t('Request a sample from the same lot', 'اطلب عينة من نفس الدفعة')}</h2>
      <p>
        {t(
          'Choose the seller’s market to tailor your questions. Record harvest, processing and dispatch separately. A market name alone cannot establish origin.',
          'اختر سوق البائع لتحديد الأسئلة المناسبة. سجّل مكان الحصاد والمعالجة والشحن كلّاً على حدة، فاسم السوق وحده لا يثبت المنشأ.',
        )}
      </p>
      <div className="og-panel">
        <div className="og-grid">
          <label>
            {t('Seller market', 'سوق البائع')}
            <select value={code} onChange={(e) => setCode(e.target.value)}>
              <option value="" disabled>
                {t('Choose seller market', 'اختر سوق البائع')}
              </option>
              {markets.map(([k, n]) => (
                <option key={k} value={k}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Material', 'المادة')}
            <select value={family} onChange={(e) => setFamily(e.target.value)}>
              {products.map(([k, n]) => (
                <option key={k} value={k}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Bulk quantity with unit', 'كمية الجملة مع الوحدة')}
            <input
              maxLength={80}
              placeholder={t('500 g', '٥٠٠ غرام')}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </label>
          <label>
            {t('Delivery country', 'بلد التسليم')}
            <input
              maxLength={80}
              placeholder={t('Country only', 'اسم البلد فقط')}
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </label>
        </div>
        {!code ? (
          <p role="status">
            {t(
              'Select the seller market above to prepare your checklist. The delivery destination can be different.',
              'اختر سوق البائع لإعداد قائمة الأسئلة. قد تختلف وجهة التسليم.',
            )}
          </p>
        ) : (
          <>
            {' '}
            <div className="og-result" style={{ whiteSpace: 'pre-line' }}>
              {brief}
            </div>
            <a
              className="og-action"
              download={'oud-' + code + '.txt'}
              href={'data:text/plain;charset=utf-8,' + encodeURIComponent(brief.toWellFormed())}
            >
              {t('Download checklist', 'تنزيل قائمة الأسئلة')}
            </a>
            <p>
              {t(
                'The link includes your market, material, quantity and delivery country. Keep personal details out. Edit or remove the questions in the Samples step and review the request before sending.',
                'يتضمن الرابط السوق والمادة والكمية وبلد التسليم. تجنب البيانات الشخصية. يمكنك تعديل الأسئلة أو حذفها في خطوة العينات ومراجعة الطلب قبل إرساله.',
              )}
            </p>
            <a
              className="og-action"
              href={detailedRfqHref(locale, {
                family,
                quantity: quantity.trim(),
                destination: destination.trim(),
                samples: 'yes',
                market: code,
              })}
            >
              {t('Review request form', 'مراجعة نموذج الطلب')}
            </a>
          </>
        )}{' '}
      </div>
      <h3>{t('What to check in each market', 'ما الذي تسأل عنه في كل سوق؟')}</h3>
      {markets.map(([k, n, q]) => (
        <details className="og-panel" key={k}>
          <summary style={{ cursor: 'pointer' }}>{n}</summary>
          <p>{q}</p>
          <button
            type="button"
            onClick={() => {
              setCode(k);
              document.querySelector<HTMLSelectElement>('#brief select')?.focus();
              document.getElementById('brief')?.scrollIntoView();
            }}
          >
            {t('Use these questions', 'استخدم هذه الأسئلة')}
          </button>
        </details>
      ))}
      <p>
        {t(
          'Keep a labelled reference sample. Compare the next delivery under the same conditions and record differences before accepting a replacement lot.',
          'احتفظ بعينة مرجعية تحمل رقم الدفعة. قارن الشحنة التالية في الظروف نفسها وسجّل الفروق قبل قبول دفعة بديلة.',
        )}
      </p>
      <div className="cluster">
        <a href={`/${locale}/collection`}>{t('Sample journal', 'سجل العينات')}</a>
        <a href={`/${locale}/tools`}>{t('Compare costs', 'مقارنة التكلفة')}</a>
        <a href={`/${locale}/tools#finder`}>{t('Check grade terms', 'فهم درجات العود')}</a>
      </div>
    </section>
  );
}
