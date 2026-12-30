import { BuyerSteps } from '@/components/knowledge/BuyerSteps';
import { buildMetadata, SITE_URL } from '@/lib/metadata';
import { jsonLdScript } from '@/lib/jsonld';
import type { Props } from '@/lib/guide-search';
import { guideIndex, findGuides } from '@/lib/guide-search';
import {listReviewedArticles,articleTitle,articlePath,isIndexableInLocale} from '@/lib/articles';
import {hasReaderEdition} from '@/data/articles/arabic-editions';
import { articleCounts } from '@/lib/articles';
import styles from './library.module.css';

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? '';
async function state(props: Props) {
  const { locale } = await props.params,
    params = await props.searchParams;
  const { rows, groups } = guideIndex(locale),
    ar = locale === 'ar',
    path = '/' + locale + '/guides';
  const q = first(params.q).trim().slice(0, 160),
    topic = first(params.topic);
  const filtered = !!(q || topic || first(params.page));
  const title = ar ? 'موسوعة العود والعطور' : 'Oud and fragrance encyclopedia';
  const description = ar
    ? `ابحث في ${rows.length} مادة عربية عن أنواع العود ومناشئه وأسعاره وطرق تقييمه، مع المصادر وحدود كل إجابة.`
    : `Search ${rows.length} English guides on oud origins, grades, oils, prices and buying. Read the evidence and limitations behind each answer.`;
  return {
    locale,
    ar,
    path,
    rows,
    groups,
    q,
    topic,
    filtered,
    title,
    description,
    page: first(params.page),
  };
}
export async function generateMetadata(context: Props) {
  const data = await state(context);
  const locale = data.locale;
  return buildMetadata({
    path: `/${locale}/guides`,
    locale,
    title: data.filtered
      ? data.ar
        ? 'نتائج البحث في الموسوعة'
        : 'Encyclopedia search results'
      : data.title,
    description: data.description,
    noindex: data.filtered,
    alternateLocalePath: data.ar ? '/en/guides' : '/ar/guides',
  });
}
export default async function Guides(props: Props) {
  const {
    locale,
    ar,
    path,
    rows,
    groups,
    q,
    topic,
    page,
    filtered,
    title,
    description,
  } = await state(props);
  const results = filtered ? findGuides(locale, q, topic, page) : null;
  const other = ar ? 'en' : 'ar';
  const href = (n: number, lang = locale) =>
    '/' +
    lang +
    '/guides?' +
    new URLSearchParams({
      q,
      topic: results?.topic ?? '',
      page: String(n),
    }).toString() +
    '#results';
  const featured = [
    'glossary/tola',
    'using-oud/oud-shelf-life-and-longevity',
    'trade/agarwood-documentation',
    'buying/in/thailand',
  ]
    .map((slug) => rows.find((r) => r.slug === slug))
    .filter((r) => !!r);
  const list = groups.map((g) => ({
    label: g.label,
    href: g.hub?.href ?? path + '#topic-' + g.id,
  }));
  return (
    <div className={'container ' + styles.library}>
      {!filtered && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              jsonLdScript(
                {
                  path,
                  locale,
                  title,
                  description,
                  itemList: list,
                  breadcrumbs: [
                    { label: ar ? 'الرئيسية' : 'Home', href: '/' + locale },
                    { label: title, href: path },
                  ],
                },
                SITE_URL,
              ) ?? '',
          }}
        />
      )}
      <header className={styles.intro}>
        <span className="eyebrow">{ar ? 'دليل العود' : 'Oud Guide'}</span>
        <h1>{title}</h1>
        <nav className="cluster" aria-label={ar?'أدوات البحث':'Guide resources'}>
          <a href={'/'+locale+'/research'}>{ar?'مركز الأبحاث':'Research Center'}</a>
          <a href={'/'+locale+'/faq'}>{ar?'الأسئلة الشائعة':'Frequently asked questions'}</a>
          <a href={'/'+locale+'/world#buying'}>{ar?'الشراء حسب البلد':'Buying by country'}</a>
        </nav>
        <p>{description}</p>
        <form
          action={path + '#results'}
          method="get"
          role="search"
          className={styles.form}
        >
          <label>
            {ar ? 'كلمة أو سؤال' : 'Word or question'}
            <input
              type="search"
              name="q"
              dir="auto"
              maxLength={160}
              defaultValue={q}
              placeholder={
                ar
                  ? 'مثلاً تولة أو دهن العود'
                  : 'Try tola, oud shelf life or Kinam'
              }
            />
          </label>
          <label>
            {ar ? 'الموضوع' : 'Topic'}
            <select name="topic" defaultValue={results?.topic ?? ''}>
              <option value="">{ar ? 'كل المواضيع' : 'All topics'}</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label} ({g.items.length})
                </option>
              ))}
            </select>
          </label>
          <button className="btn btn-primary" type="submit">
            {ar ? 'بحث' : 'Search guides'}
          </button>
        </form>
      </header>
      <div id="results" className={styles.results} tabIndex={-1}>
        {results ? (
          <>
            <div className={styles.links}>
              <a href={path}>{ar ? 'عرض جميع الأدلة' : 'Browse all guides'}</a>
              <a href={href(1, other)} hrefLang={other}>
                {ar ? 'البحث نفسه بالإنجليزية' : 'Search the Arabic collection'}
              </a>
              {q && (
                <a
                  href={
                    '/' + locale + '/directory?search=' + encodeURIComponent(q)
                  }
                >
                  {ar ? 'البحث عن موردين' : 'Search suppliers instead'}
                </a>
              )}
            </div>
            <h2>
              {ar ? 'عدد النتائج' : 'Matching guides'} ({results.total})
            </h2>
            {!results.total && (
              <p>
                {ar
                  ? 'جرّب كلمة أقصر أو اختر كل المواضيع. تتوفر بعض الأدلة بالإنجليزية ريثما تكتمل المراجعة العربية.'
                  : 'Try fewer words or select all topics. You can also search the other language.'}
              </p>
            )}
            {results.items.map((r) => (
              <article key={r.slug} className={styles.result}>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p>{r.answer}</p>
                <small>
                  {r.group==='advisories'?'ملاحظات الوصول · لا تتضمن عرض شحن أو بيع':r.group==='destinations'?(ar?'بحث مكتبي':'Desk research'):ar ? 'تاريخ المراجعة' : 'Reviewed'} {r.reviewed}
                </small>
              </article>
            ))}
            {results.pages > 1 && (
              <nav
                className={styles.links}
                aria-label={ar ? 'صفحات النتائج' : 'Result pages'}
              >
                {results.current > 1 && (
                  <a rel="prev" href={href(results.current - 1)}>
                    {ar ? 'السابق' : 'Previous'}
                  </a>
                )}
                <span>
                  {results.current} / {results.pages}
                </span>
                {results.current < results.pages && (
                  <a rel="next" href={href(results.current + 1)}>
                    {ar ? 'التالي' : 'Next'}
                  </a>
                )}
              </nav>
            )}
          </>
        ) : (
          <>
            <h2>
              {ar ? 'أسئلة شائعة عند شراء العود' : 'Common buying questions'}
            </h2>
            <div className={styles.cards}>
              {featured.map((r, i) => (
                <a key={r.slug} href={r.href}>
                  <strong>
                    {i === 0
                      ? ar
                        ? 'كم غراماً في التولة؟'
                        : 'How many grams are in a tola?'
                      : r.title}
                  </strong>
                  <span>{r.summary}</span>
                </a>
              ))}
            </div>
            {ar && <details id="translations">
              <summary>ترجمات عربية بانتظار المراجعة البشرية</summary>
              <p>أُعدّت هذه الترجمات بمساعدة آلية. يتوفر رابط الأصل الإنجليزي في كل مقال.</p>
              <ul>{listReviewedArticles().filter(a=>hasReaderEdition(a.slug)&&!isIndexableInLocale(a,'ar'))
                .sort((a,b)=>articleTitle(a,'ar').localeCompare(articleTitle(b,'ar'),'ar'))
                .map(a=><li key={a.slug}><a href={articlePath('ar',a.slug)}>{articleTitle(a,'ar')}</a></li>)}</ul>
            </details>}
            <BuyerSteps locale={locale} />
            <h2>{ar ? 'أحدث المراجعات' : 'Recently reviewed'}</h2>
            <div className={styles.cards}>
              {[...rows]
                .filter((r) => r.slug !== r.group && r.group!=='destinations' && r.group!=='advisories')
                .sort((a, b) => b.reviewed.localeCompare(a.reviewed))
                .slice(0, 4)
                .map((r) => (
                  <a key={r.slug} href={r.href}>
                    <small>{r.reviewed}</small>
                    <strong>{r.title}</strong>
                  </a>
                ))}
            </div>
            <h2>{ar ? 'تصفّح حسب الموضوع' : 'Browse by topic'}</h2>
            {groups.map((g) => (
              <details key={g.id} id={'topic-' + g.id}>
                <summary>
                  {g.label} <small>({g.items.length})</small>
                </summary>
                {g.id==='advisories' && <p>توضح هذه الملاحظات قيود الوصول إلى الوجهة. ولا تعني إمكانية الشراء أو الشحن إليها.</p>}
                {g.hub && (
                  <p>
                    <a href={g.hub.href}>
                      {ar ? 'مدخل إلى القسم' : 'Read the introduction'}
                    </a>{' '}
                    · {g.hub.summary}
                  </p>
                )}
                <ul>
                  {g.items
                    .filter((r) => r !== g.hub)
                    .map((r) => (
                      <li key={r.slug}>
                        <a href={r.href}>{r.title}</a>
                      </li>
                    ))}
                </ul>
              </details>
            ))}
            <div className={styles.links}>
              <a
                href={'/data/answers-' + locale + '.json'}
                type="application/json"
              >
                {ar
                  ? 'تحميل الإجابات والمصادر بصيغة JSON'
                  : 'Download answers and references (JSON)'}
              </a>
              <a href={'/' + locale + '/world'}>
                {ar ? 'دليل البلدان' : 'Country register'}
              </a>
              <a href={'/' + locale + '/corrections'}>
                {ar ? 'اقترح تصحيحاً' : 'Suggest a correction'}
              </a>
            </div>
            <small>
              {ar
                ? 'عدد الموجزات البحثية قيد الإعداد خارج هذه القائمة'
                : 'Research briefs in preparation and excluded from these results'}{' '}
              ({articleCounts().briefs})
            </small>
          </>
        )}
      </div>
    </div>
  );
}
