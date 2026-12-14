import Link from 'next/link';
import { productTypeGroups, productTypeCount } from '@/data/product-type-taxonomy';
import { getArticle, isIndexableInLocale } from '@/lib/articles';

export function ProductTypeCatalogue({ locale }: { locale: string }) {
  const ar = locale === 'ar';
  return <section id="product-type-catalogue" style={{ marginTop: 44 }}>
    <h2>{ar ? 'دليل أنواع المنتجات' : 'Product type and collection directory'}</h2>
    <p>{ar ? 'تصنيف مرجعي مستقل للمواد والأشكال والاستخدامات ومجموعات الشراء. لا يمثل مخزونا أو عروضا للبيع، ولا يؤكد منشأ أو درجة أو صلاحية استخدام.' : 'An independent classification of materials, formats, applications and procurement collections. Entries are not inventory or offers, and do not establish origin, grade or suitability.'}</p>
    <p>{productTypeGroups.length} {ar ? 'مجموعة تصنيف' : 'classification groups'} · {productTypeCount} {ar ? 'مدخلا' : 'entries'}</p>
    <nav className="cluster" aria-label={ar ? 'مجموعات التصنيف' : 'Classification groups'} style={{ gap: 8 }}>
      {productTypeGroups.map(group => <a className="chip" key={group.id} href={'#type-group-' + group.id}>{ar ? group.ar : group.en}</a>)}
    </nav>
    {productTypeGroups.map(group => {
      const article = getArticle('products/' + group.parent);
      return <section key={group.id} id={'type-group-' + group.id} style={{ marginTop: 32, scrollMarginTop: 100 }}>
        <h3>{ar ? group.ar : group.en}</h3>
        <ul className="grid-3" style={{ paddingInlineStart: 20, gap: 8 }}>
          {group.types.map(type => <li key={type.id} id={'type-' + type.id}>{ar ? type.ar : type.en}</li>)}
        </ul>
        {article && isIndexableInLocale(article, locale) && <Link href={'/' + locale + '/products/' + group.parent}>{ar ? 'اقرأ دليل الفئة ذي الصلة' : 'Read the related family guide'}</Link>}
      </section>;
    })}
  </section>;
}
