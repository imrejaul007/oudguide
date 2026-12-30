import { SearchPage } from '@/components/search-page';
import {OfferCost} from '@/components/offer-cost';
import { ComparisonIndex } from '@/components/tools/comparison-guides';
import Link from 'next/link';
import { BuyerShell, buyerMeta } from '@/components/tools/buyer-shell';
import { initialBusinesses } from '@/lib/data';
import {
  listReviewedArticles,
  articleTitle,
  articleSummary,
  articlePath,
  isIndexableInLocale,
} from '@/lib/articles';
export const generateMetadata = buyerMeta('compare');
export default async function Compare({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string>>;
}) {
  const { locale } = await params,
    q = await searchParams,
    ar = locale === 'ar';
  const t = (e: string, a: string) => (ar ? a : e);
  const suppliers = initialBusinesses.filter((b) => !b.demo && !b.is_suspended);
  const guides = listReviewedArticles()
    .filter((a) => a.kind !== 'hub' && isIndexableInLocale(a, locale))
    .sort((a, b) =>
      articleTitle(a, locale).localeCompare(articleTitle(b, locale), locale),
    );
  const term =
    typeof q.search === 'string' ? q.search.trim().slice(0, 100) : '';
  const matches = guides.filter((a) =>
    [articleTitle(a, locale), a.slug, articleSummary(a, locale)]
      .join(' ')
      .toLowerCase()
      .includes(term.toLowerCase()),
  );
  // Keep both selections on reload. Search still covers the whole catalogue.
  const selected = matches.filter(a => a.slug === q.left || a.slug === q.right);
  const options = [...new Set([...selected, ...matches.slice(0, 40)])];
  const keep = (keys: string[]) =>
    keys.map((k) =>
      typeof q[k] === 'string' ? (
        <input key={k} type="hidden" name={k} value={q[k].slice(0, 180)} />
      ) : null,
    );
  const unknown = t('Confirm with supplier', 'اسأل المورد');
  return (
    <BuyerShell locale={locale} section="compare">
      <SearchPage locale={locale} metadata={await generateMetadata({params})} kind="WebPage" />
      <nav className="cluster">
        <a href="#suppliers">{t('Compare suppliers', 'قارن الموردين')}</a>
        <a href="#guides">{t('Search all guides', 'ابحث في الأدلة')}</a>
      </nav>
      <ComparisonIndex locale={locale} />
      <h2 id="suppliers" style={{ scrollMarginTop: '7rem' }}>
        {t('Supplier records', 'سجلات الموردين')}
      </h2>
      <p>
        {t(
          'A business address, a material origin and a shipping destination answer three different questions. Confirm terms and request evidence for the specific lot.',
          'مقر المورد ومنشأ المادة ووجهة الشحن معلومات مختلفة. تأكد من الشروط واطلب مستندات الدفعة نفسها.',
        )}{' '}
        <Link href={'/' + locale + '/about/ownership'}>
          {t('Commercial relationships', 'العلاقات التجارية')}
        </Link>
      </p>
      <form action="#suppliers">
        {keep(['search', 'left', 'right'])}
        <div className="og-grid">
          {['a', 'b'].map((k, i) => {
            const b =
              suppliers.find((x) => x.slug === q[k]) ??
              (i
                ? suppliers.find((x) => x.slug !== (q.a || suppliers[0]?.slug))
                : suppliers[0]);
            if (!b) return null;
            const fields = [
              [
                t('Business location', 'مقر النشاط'),
                [b.city, b.country_name].filter(Boolean).join(', '),
              ],
              [t('Materials', 'المواد'), b.product_families?.join(', ')],
              [
                t('Reported origins', 'المناشئ المذكورة'),
                b.handles_origins?.join(', '),
              ],
              [
                t('Destinations on record', 'الوجهات المسجلة'),
                b.serves_destinations?.join(', '),
              ],
              [t('Minimum order', 'الحد الأدنى'), b.minimum_order_quantity],
              [
                t('Samples', 'العينات'),
                b.sample_availability
                  ? t('Listed, confirm stock', 'مذكورة، تحقق من التوفر')
                  : unknown,
              ],
              [
                t('Record status', 'حالة السجل'),
                b.verification?.state === 'owner_verified'
                  ? t('Owner claimed', 'طالب به المالك')
                  : b.verification?.state === 'seller_declared'
                    ? t('Seller declaration', 'إفادة البائع')
                    : t('See evidence on profile', 'راجع الملف'),
              ],
              [
                t('Record check', 'تاريخ مراجعة السجل'),
                b.verification?.checked_on,
              ],
            ];
            return (
              <section key={k} className="og-panel">
                <label style={{display:"block",width:"100%",minWidth:0}}>
                  {t('Supplier', 'المورد')} {i + 1}
                  <select style={{minWidth:0,width:'100%',maxWidth:'100%',boxSizing:'border-box',textOverflow:'ellipsis'}} name={k} defaultValue={b.slug}>
                    {suppliers.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <h3>
                  <Link href={'/' + locale + '/directory/' + b.slug}>
                    {b.name}
                  </Link>
                </h3>
                <dl>
                  {fields.map(([key, value]) => (
                    <div key={key}>
                      <dt>{key}</dt>
                      <dd>{value || unknown}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          })}
        </div>
        <button>
          {t('Update supplier comparison', 'تحديث مقارنة الموردين')}
        </button>
      </form>
      <OfferCost ar={ar} />
      <section id="guides">
        <h2>{t('Compare reference guides', 'مقارنة الأدلة')}</h2>
        <form action="#guides">
          {keep(['a', 'b'])}
          <label style={{display:"block",width:"100%",minWidth:0}}>
            {t(
              'Narrow both lists by topic or origin',
              'تصفية القائمتين حسب الموضوع أو المنشأ',
            )}
            <input
              name="search"
              type="search"
              defaultValue={term}
              maxLength={100}
            />
          </label>
          <button>{t('Filter guides', 'تصفية الأدلة')}</button>
        </form>
        <p>
          {matches.length} {t('matching guides', 'دليل مطابق')}
          {matches.length > options.length && t(
            ` · Showing ${options.length}. Narrow the search to see other results.`,
            ` · يظهر ${options.length} دليلاً. حدّد بحثك لعرض نتائج أخرى.`,
          )}
        </p>
        {options.length > 0 && (
          <form action="#guides">
            {keep(['a', 'b'])}
            <input type="hidden" name="search" value={term} />
            <div className="og-grid">
              {['left', 'right'].map((k, i) => {
                const a = options.find((x) => x.slug === q[k]) ?? options[i];
                if (!a) return null;
                return (
                  <article key={k} className="og-panel">
                    <label style={{display:"block",width:"100%",minWidth:0}}>
                      {t('Guide', 'الدليل')} {i + 1}
                      <select style={{minWidth:0,width:'100%',maxWidth:'100%',boxSizing:'border-box',textOverflow:'ellipsis'}} name={k} defaultValue={a.slug}>
                        {options.map((x) => (
                          <option key={x.slug} value={x.slug}>
                            {articleTitle(x, locale)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <h3>
                      <Link href={articlePath(locale, a.slug)}>
                        {articleTitle(a, locale)}
                      </Link>
                    </h3>
                    <p>{articleSummary(a, locale)}</p>
                    <small>{a.reviewedOn}</small>
                  </article>
                );
              })}
            </div>
            <button>
              {t('Update guide comparison', 'تحديث مقارنة الأدلة')}
            </button>
          </form>
        )}
      </section>
    </BuyerShell>
  );
}
