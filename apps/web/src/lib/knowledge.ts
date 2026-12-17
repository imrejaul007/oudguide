import { articlePath, isIndexableInLocale, getArticle } from './articles.ts';
import { buildMetadata, SITE_URL } from './metadata.ts';
export const topics = [
  ['materials','Oud and attar','العود والعطر','comparisons/attar-oud-oil-fragrance-oil'],
  ['origin','Origins and species','المنشأ والأنواع','origins/india/assam'],
  ['grade','Chips and grades','الرقائق والدرجات','quality/grade-label-dataset'],
  ['storage','Distillation and storage','التقطير والحفظ','using-oud/oud-shelf-life-and-longevity'],
  ['testing','Authenticity','التحقق من الأصالة','quality/oud-authenticity-protocol'],
  ['trade','Trade documents','وثائق التجارة','trade/agarwood-documentation'],
  ['prices','Prices and weights','الأسعار والأوزان','quality/gulf-price-baseline'],
  ['incense','Bakhoor','البخور','using-oud/how-to-burn-oud-and-bakhoor'],
  ['fragrance','Fragrance sourcing','توريد العطور','products/perfume-oils'],
  ['supplier','Supplier checks','التحقق من الموردين','quality/fraud-identification'],
] as const;
export type Topic = typeof topics[number][0];
export function guideLink(slug:string, locale:string) {
  const article = getArticle(slug);
  const lang = isIndexableInLocale(article,locale) ? locale : 'en';
  return isIndexableInLocale(article,lang) ? {href:articlePath(lang,slug), lang} : null;
}
export function center(kind:'research'|'faq', locale:string) {
  const ar = locale === 'ar';
  const title = kind === 'faq'
    ? ar ? 'أسئلة شائعة عن شراء العود والعطور' : 'Oud and fragrance buying FAQs'
    : ar ? 'مركز أبحاث العود' : 'Oud Research Center';
  const description = kind === 'faq'
    ? ar ? 'ابحث عن إجابات حول المنشأ والأسعار والتخزين والموردين.' : 'Find answers about agarwood origin, grading, storage, documents and supplier checks, with links to the evidence.'
    : ar ? 'راجع أسعار العبوات ومصادر البيانات وطرق مقارنة درجات العود ومنشئه.' : 'Explore dated oud prices, grade terminology and origin records. Check how each observation was collected and what it can establish.';
  const path = '/'+locale+'/'+kind;
  const metadata = buildMetadata({path,locale,title,description,alternateLocalePath:'/'+(ar?'en':'ar')+'/'+kind});
  const url = SITE_URL+path;
  const schema = {'@context':'https://schema.org','@type':'CollectionPage',name:title,description,url,inLanguage:locale,
    breadcrumb:{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:ar?'دليل العود':'Oud Guide',item:SITE_URL+'/'+locale},{'@type':'ListItem',position:2,name:title,item:url}]}};
  return {metadata,schema,title,description,ar};
}
