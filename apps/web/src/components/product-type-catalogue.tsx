import { ProductTypeFilter } from './product-type-filter';
import { productTypeGroups, productTypeCount } from '@/data/product-type-taxonomy';
import { productTypeGuideLinks } from '@/data/product-type-guide-links';
import { articlePath, getArticle, isIndexableInLocale } from '@/lib/articles';

export function ProductTypeCatalogue({ locale }: { locale: string }) {
  const ar = locale === 'ar';
  return <section id="product-type-catalogue" style={{ marginTop: 44 }}>
    <h2>{ar ? 'دليل أنواع المنتجات' : 'Product type and collection directory'}</h2>
    <p>{ar ? 'تصنيف مرجعي مستقل للمواد والأشكال والاستخدامات ومجموعات الشراء. لا يمثل مخزونا أو عروضا للبيع، ولا يؤكد منشأ أو درجة أو صلاحية استخدام.' : 'An independent classification of materials, formats, applications and procurement collections. Entries are not inventory or offers, and do not establish origin, grade or suitability.'}</p>
    <p>{productTypeGroups.length} {ar ? 'مجموعة تصنيف' : 'classification groups'} · {productTypeCount} {ar ? 'مدخلا' : 'entries'}</p>
    <ProductTypeFilter locale={locale} links={Object.fromEntries(productTypeGroups.flatMap(group => {
      const article = getArticle('products/' + group.parent);
      return article && isIndexableInLocale(article, locale) ? [[group.id, '/' + locale + '/products/' + group.parent]] : [];
    }))} typeLinks={Object.fromEntries(Object.entries(productTypeGuideLinks).flatMap(([id, slug]) => {
      const article = getArticle(slug);
      return article && isIndexableInLocale(article, locale) ? [[id, articlePath(locale, slug)]] : [];
    }))} />
    <p><a href="/api/product-types">{ar ? 'بيانات التصنيف بصيغة JSON' : 'Machine-readable classification (JSON)'}</a></p>
  </section>;
}
