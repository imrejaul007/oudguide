import Link from 'next/link';
import { buyerComparisons } from '@/data/buyer-comparisons';
import { articlePath, articleTitle, getArticle, isIndexableInLocale } from '@/lib/articles';
import { detailedRfqHref } from '@/lib/rfq-context';

export function ComparisonIndex({ locale }: { locale: string }) {
  const ar = locale === 'ar',
    i = ar ? 1 : 0;
  return (
    <section className="og-work">
      <h2>
        {ar ? 'مقارنات تساعدك على الاختيار' : 'Choose by origin, grade or use'}
      </h2>
      <Link className="og-action" href={'/' + locale + '/tools#finder'}>
        {ar ? 'اختيار العود وفهم الدرجات' : 'Find a material and check grades'}
      </Link>
      <div className="og-grid">
        {buyerComparisons.filter(c => isIndexableInLocale(getArticle(c.slug), locale)).map((c) => (
          <Link
            className="og-panel"
            key={c.slug}
            href={articlePath(locale, c.slug) + '#buyer-comparison'}
          >
            {c.title[i]}
          </Link>
        ))}
      </div>
    </section>
  );
}
export function ComparisonGuide({
  locale,
  slug,
}: {
  locale: string;
  slug: string;
}) {
  const ar = locale === 'ar',
    i = ar ? 1 : 0;
  const c = buyerComparisons.find((x) => x.slug === slug);
  if (!c)
    return slug === 'comparisons' ? <ComparisonIndex locale={locale} /> : null;
  return (
    <section
      id="buyer-comparison"
      className="og-work"
      style={{ scrollMarginTop: '7rem' }}
    >
      <h2>{c.title[i]}</h2>
      <div className="og-grid">
        {c.options.map(([label, detail]) => (
          <section className="og-panel" key={label[0]}>
            <h3>{label[i]}</h3>
            <p>{detail[i]}</p>
          </section>
        ))}
      </div>
      <div className="og-result">
        <strong>{ar ? 'كيف تختار العينة؟' : 'How to compare samples'}</strong>
        <p>{c.decision[i]}</p>
      </div>
      <p>{ar ? 'للمراجعة' : 'Further reading'}</p>
      <ul>
        {c.related.map((slug) => {
          const a = getArticle(slug);
          return (
            a && isIndexableInLocale(a, locale) && (
              <li key={slug}>
                <Link href={articlePath(locale, slug)}>
                  {articleTitle(a, locale)}
                </Link>
              </li>
            )
          );
        })}
      </ul>
      <Link
        className="og-action"
        href={detailedRfqHref(locale, { family: c.family, samples: 'yes' })}
      >
        {ar ? 'اطلب عينات للمقارنة' : 'Request comparison samples'}
      </Link>
      <div className="cluster">
        <Link
          href={`/${locale}/directory?samples=yes${c.family ? '&family=' + encodeURIComponent(c.family) : ''}`}
        >
          {ar ? 'موردون يذكرون توفر عينات' : 'Find suppliers listing samples'}
        </Link>
        <Link href={'/' + locale + '/collection'}>
          {ar ? 'سجّل تجربتك' : 'Record your impressions'}
        </Link>
        <Link href={'/' + locale + '/tools'}>
          {ar ? 'احسب فرق السعر' : 'Compare prices'}
        </Link>
        <Link href={'/' + locale + '/compare'}>
          {ar ? 'كل المقارنات' : 'All comparisons'}
        </Link>
      </div>
    </section>
  );
}
