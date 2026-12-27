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
        {locale==="en"?<><style>{`
 .ed-46 { box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);align-items:center;gap:22px 4%;position:relative;isolation:isolate;width:100%;margin:0 auto 28px;background:#f1efd8;color:#163a30;padding:clamp(24px,4.4vw,84px) clamp(20px,6vw,112px);text-align:start;font:normal 17px/1.55 Arial,sans-serif;overflow-wrap:anywhere}
 .ed-46 *{box-sizing:border-box;min-width:0}
 .ed-46 .ed-cap{font:700 13px/1.45 "Courier New",monospace;color:#4b7164;letter-spacing:.11em;text-transform:uppercase}
 .ed-46 .ed-title{font:470 clamp(38px,5.2vw,90px)/1.03 Georgia,serif;color:#163a30;letter-spacing:-.042em;text-wrap:balance;margin:17px 0;max-width:21ch;text-transform:none}
 .ed-46 .ed-text{font:normal clamp(16px,1.35vw,22px)/1.5 Arial,sans-serif;color:#163a30;max-width:50ch;margin:0}
 .ed-46 .ed-plate{width:100%;max-width:470px;height:auto;display:block;color:#4b7164;justify-self:center;align-self:center}
 .ed-46 .ed-links{display:grid;grid-column:1/-1;grid-template-columns:repeat(auto-fit,minmax(min(100%,192px),1fr));gap:12px;align-items:stretch}
 .ed-46 .ed-links :is(a,label){display:flex;align-items:center;gap:13px;padding:15px 6px;color:#163a30;background:transparent;border:0;border-top:1px solid #4b7164;text-decoration:none;min-height:52px;margin:0;cursor:pointer;text-align:start}
 .ed-46 .ed-links span{color:#4b7164;font:700 14px/1.4 "Courier New",monospace}
 .ed-46 small{font:14px/1.5 Arial,sans-serif;grid-column:1/-1;color:#163a30}
 .ed-46 input[type=checkbox]{width:21px;height:21px;accent-color:#163a30;cursor:pointer}
 .ed-46 .ed-links strong{font:600 17px/1.36 Arial,sans-serif;letter-spacing:normal;color:#163a30}
 .ed-46 .ed-links a:after{content:"";width:8px;height:8px;margin-inline-start:auto;margin-inline-end:6px;border:solid #4b7164;border-width:2px 2px 0 0;transform:rotate(45deg);flex:none}
 .ed-46 .ed-links :is(a,label):hover strong{text-decoration:underline;text-underline-offset:4px}
 .ed-46 .ed-links :is(a:focus-visible,label:focus-within){outline:3px solid #4b7164;outline-offset:3px}
 .ed-46 .ed-links label:has(:checked) strong{text-decoration:line-through}
 .ed-46 {grid-template-columns:1fr 1.4fr}.ed-46 .ed-plate{order:-1;grid-row:span 2}.ed-46 .ed-links{grid-column:2;grid-template-columns:1fr;gap:0}@media(max-width:800px){.ed-46{display:flex;flex-direction:column;align-items:stretch;gap:16px;padding:24px 20px}.ed-46 .ed-plate{order:0;max-height:135px;height:auto}.ed-46 .ed-links{display:grid;grid-template-columns:1fr;gap:3px;margin:0}.ed-46 .ed-links :is(a,label){flex-direction:row;align-items:center;padding:10px;min-height:50px;border-width:1px}.ed-46 .ed-links span{font-size:14px}.ed-46 .ed-links strong{font-size:17px}.ed-46 .ed-title{letter-spacing:-.04em;margin:12px 0;font-size:clamp(32px,9vw,54px)}}`}</style><section className="ed-46"><div><div className="ed-cap">Oud Guide</div><h1 className="ed-title">Explore agarwood</h1><p className="ed-text">Choose a buying question, a storage decision or the paperwork behind a shipment.</p></div><svg className="ed-plate" viewBox="0 0 360 260" aria-hidden="true" stroke="currentColor" strokeWidth="1.55" fill="none"><ellipse cx="166.0" cy="132" rx="15" ry="7.0" transform="rotate(46.0 180 130)"/><ellipse cx="166.5" cy="132" rx="19" ry="10.6" transform="rotate(47.5 180 130)"/><ellipse cx="167.0" cy="132" rx="23" ry="14.2" transform="rotate(49.0 180 130)"/><ellipse cx="167.5" cy="132" rx="27" ry="17.8" transform="rotate(50.5 180 130)"/><ellipse cx="168.0" cy="132" rx="31" ry="21.4" transform="rotate(52.0 180 130)"/><ellipse cx="168.5" cy="132" rx="35" ry="25.0" transform="rotate(53.5 180 130)"/><ellipse cx="169.0" cy="132" rx="39" ry="28.6" transform="rotate(55.0 180 130)"/><ellipse cx="169.5" cy="132" rx="43" ry="32.2" transform="rotate(56.5 180 130)"/><ellipse cx="170.0" cy="132" rx="47" ry="35.8" transform="rotate(58.0 180 130)"/><ellipse cx="170.5" cy="132" rx="51" ry="39.4" transform="rotate(59.5 180 130)"/><ellipse cx="171.0" cy="132" rx="55" ry="43.0" transform="rotate(61.0 180 130)"/><ellipse cx="171.5" cy="132" rx="59" ry="46.6" transform="rotate(62.5 180 130)"/><ellipse cx="172.0" cy="132" rx="63" ry="50.2" transform="rotate(64.0 180 130)"/><ellipse cx="172.5" cy="132" rx="67" ry="53.800000000000004" transform="rotate(65.5 180 130)"/><ellipse cx="173.0" cy="132" rx="71" ry="57.4" transform="rotate(67.0 180 130)"/><ellipse cx="173.5" cy="132" rx="75" ry="61.0" transform="rotate(68.5 180 130)"/><ellipse cx="174.0" cy="132" rx="79" ry="64.6" transform="rotate(70.0 180 130)"/><ellipse cx="174.5" cy="132" rx="83" ry="68.2" transform="rotate(71.5 180 130)"/><ellipse cx="175.0" cy="132" rx="87" ry="71.8" transform="rotate(73.0 180 130)"/><ellipse cx="175.5" cy="132" rx="91" ry="75.4" transform="rotate(74.5 180 130)"/><ellipse cx="176.0" cy="132" rx="95" ry="79.0" transform="rotate(76.0 180 130)"/><ellipse cx="176.5" cy="132" rx="99" ry="82.60000000000001" transform="rotate(77.5 180 130)"/><ellipse cx="177.0" cy="132" rx="103" ry="86.2" transform="rotate(79.0 180 130)"/><ellipse cx="177.5" cy="132" rx="107" ry="89.8" transform="rotate(80.5 180 130)"/><ellipse cx="178.0" cy="132" rx="111" ry="93.4" transform="rotate(82.0 180 130)"/><ellipse cx="178.5" cy="132" rx="115" ry="97.0" transform="rotate(83.5 180 130)"/><ellipse cx="179.0" cy="132" rx="119" ry="100.60000000000001" transform="rotate(85.0 180 130)"/><ellipse cx="179.5" cy="132" rx="123" ry="104.2" transform="rotate(86.5 180 130)"/><ellipse cx="180.0" cy="132" rx="127" ry="107.8" transform="rotate(88.0 180 130)"/><ellipse cx="180.5" cy="132" rx="131" ry="111.4" transform="rotate(89.5 180 130)"/><ellipse cx="181.0" cy="132" rx="135" ry="115.0" transform="rotate(91.0 180 130)"/><ellipse cx="181.5" cy="132" rx="139" ry="118.60000000000001" transform="rotate(92.5 180 130)"/><ellipse cx="182.0" cy="132" rx="143" ry="122.2" transform="rotate(94.0 180 130)"/></svg><div className="ed-links"><a href="/en/world#buying"><span>01</span><strong>Buying by country</strong></a><a href="/en/guides/using-oud/oud-shelf-life-and-longevity"><span>02</span><strong>Storage</strong></a><a href="/en/guides/trade/agarwood-documentation"><span>03</span><strong>Trade records</strong></a></div><div className="cluster"><a href="/en/research">Research</a><a href="/en/faq">Questions</a></div></section></>:<><span className="eyebrow">{ar ? 'دليل العود' : 'Oud Guide'}</span>
        <h1>{title}</h1>
        <nav className="cluster" aria-label={ar?'أدوات البحث':'Guide resources'}>
          <a href={'/'+locale+'/research'}>{ar?'مركز الأبحاث':'Research Center'}</a>
          <a href={'/'+locale+'/faq'}>{ar?'الأسئلة الشائعة':'Frequently asked questions'}</a>
          <a href={'/'+locale+'/world#buying'}>{ar?'الشراء حسب البلد':'Buying by country'}</a>
        </nav>
        <p>{description}</p>
        </>}<form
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
                  {r.group==='destinations'?(ar?'بحث مكتبي':'Desk research'):ar ? 'تاريخ المراجعة' : 'Reviewed'} {r.reviewed}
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
            <h2>{ar ? 'أحدث المراجعات' : 'Recently reviewed'}</h2>
            <div className={styles.cards}>
              {[...rows]
                .filter((r) => r.slug !== r.group && r.group!=='destinations')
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
