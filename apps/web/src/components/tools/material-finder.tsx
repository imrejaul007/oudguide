'use client';
import { useState } from 'react';
import { findMaterials } from '@/data/material-finder';
import { detailedRfqHref } from '@/lib/rfq-context';
export function MaterialFinder({
  locale,
  paths,
}: {
  locale: string;
  paths: Record<string, string>;
}) {
  const ar = locale === 'ar',
    i = ar ? 1 : 0,
    t = (e: string, a: string) => (ar ? a : e);
  const [use, setUse] = useState(''),
    [q, setQ] = useState('');
  const rows = findMaterials(use, q);
  return (
    <section id="finder" style={{ scrollMarginTop: '7rem' }}>
      <h2>{t('Which kind of oud should I sample?', 'أي نوع عود أجرّب؟')}</h2>
      <div className="og-grid">
        <label>
          {t('How will you use it?', 'كيف بتستخدمه؟')}
          <select value={use} onChange={(e) => setUse(e.target.value)}>
            <option value="">{t('All uses', 'كل الاستخدامات')}</option>
            <option value="burn">
              {t('Home or majlis incense', 'تبخير البيت أو المجلس')}
            </option>
            <option value="wear">
              {t('Personal fragrance or a gift', 'للتعطّر أو الإهداء')}
            </option>
            <option value="blend">
              {t('Perfume compounding base', 'قاعدة لتركيب العطور')}
            </option>
          </select>
        </label>
        <label>
          {t(
            'Search names in English or Arabic',
            'ابحث بالاسم بالعربية أو الإنجليزية',
          )}
          <input
            type="search"
            value={q}
            placeholder={t('Boya, attar, bakhoor', 'بويا، دهن، دخون')}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
      </div>
      <p role="status">
        {rows.length} {t('matching materials', 'نتائج مطابقة')}
      </p>
      {(use || q) && (
        <button
          onClick={() => {
            setUse('');
            setQ('');
          }}
        >
          {t('Reset material search', 'مسح البحث')}
        </button>
      )}
      <div className="og-grid">
        {rows.map((m) => (
          <article className="og-panel" key={m.name[0]}>
            <h3>{m.name[i]}</h3>
            <p>{m.detail[i]}</p>
            <strong>{t('Ask the seller', 'اسأل البائع')}</strong>
            <p>{m.ask[i]}</p>
            <div className="cluster">
              <a href={paths[m.guide] + '#buyer-comparison'}>
                {t('Read the comparison', 'اقرأ المقارنة')}
              </a>
              <a
                className="og-action"
                href={detailedRfqHref(locale, {
                  family: m.family,
                  samples: 'yes',
                })}
              >
                {t('Request a sample', 'اطلب عينة')}
              </a>
            </div>
          </article>
        ))}
      </div>
      <h2>{t('Check a grade claim', 'تحقّق من وصف الدرجة')}</h2>
      {[
        [
          'quality/seller-defined-super-grades',
          'Super, double or triple super',
          'سوبر ودبل وتربل سوبر',
          'Ask for the sorting rule, size limits and allowed defects. Compare two grades from the same seller against a retained reference piece.',
          'اطلب معيار الفرز وحدود الحجم والعيوب المقبولة. قارن درجتين من البائع نفسه بقطعة مرجعية محفوظة.',
        ],
        [
          'quality/sinking-claims',
          'Sinking or semi-sinking',
          'غطاس أو نصف غطاس',
          'Ask how many pieces were checked and what share of the lot they represent. A density observation alone cannot establish origin or aroma.',
          'اسأل عن عدد القطع المفحوصة ونسبتها من الدفعة. الكثافة وحدها لا تثبت المنشأ أو الرائحة.',
        ],
        [
          'quality/treatment-disclosures',
          'Natural, enhanced or perfumed',
          'طبيعي أو محسّن أو معطّر',
          'Record additions, cleaning and weighting separately. Leave unanswered fields unknown.',
          'سجّل الإضافات والتنظيف وزيادة الوزن كلّاً على حدة واترك المعلومات الناقصة غير مؤكدة.',
        ],
        [
          'sourcing/wild-and-cultivated-oud',
          'Wild or cultivated',
          'بري أو مزروع',
          'Follow the lot number from the sample to the supplier record. Keep the harvest claim separate from scent preference.',
          'تتبّع رقم الدفعة من العينة إلى سجل المورد وافصل مصدر الحصاد عن تفضيل الرائحة.',
        ],
      ].map(([slug, en, arabic, detail, translation]) => (
        <details key={slug}>
          <summary>{t(en, arabic)}</summary>
          <p>{t(detail, translation)}</p>
          <a href={paths[slug] + '#buyer-comparison'}>
            {t('Review the evidence questions', 'راجع أسئلة التحقق')}
          </a>
        </details>
      ))}
      <p>
        <a href={'/' + locale + '/collection'}>
          {t('Keep a batch journal', 'دوّن ملاحظات الدفعة')}
        </a>{' '}
        ·{' '}
        <a href={'/' + locale + '/directory?samples=yes'}>
          {t('Browse sample suppliers', 'تصفح موردي العينات')}
        </a>
      </p>
    </section>
  );
}
