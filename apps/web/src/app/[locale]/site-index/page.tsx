import sitemap from '../../sitemap';
import { buildMetadata, SITE_URL } from '@/lib/metadata';
import { guideIndex } from '@/lib/guide-search';
import { localGuides } from '@/lib/local-buying';
import labels from './labels.json';

type Props = {params: Promise<{locale:string}>};
function copy(ar:boolean) {
  return ar ? {
    title:'فهرس دليل العود حسب الموضوع',
    description:'تصفّح أدلة شراء العود والعطور حسب البلد، واستكشف المنشأ والجودة والمصطلحات وملفات المورّدين.'
  } : {
    title:'Oud Guide site index by topic',
    description:'Browse buying guides by destination, explore oud origins and quality, or look up fragrance terms and supplier profiles.'
  };
}
export async function generateMetadata({params}:Props) {
  const {locale} = await params;
  return buildMetadata({locale,path:'/'+locale+'/site-index',...copy(locale==='ar'),
    alternateLocalePath:locale==='ar'?'/en/site-index':'/ar/site-index'});
}

export default async function SiteIndex({params}:Props) {
  const {locale} = await params;
  const ar = locale==='ar';
  const {title,description} = copy(ar);
  const prefix = '/'+locale;
  const names = new Map(Object.entries(labels));
  const topics = new Map<string,string>();
  for (const group of guideIndex(locale).groups) {
    for (const row of group.items) {
      names.set(row.href,row.title);
      topics.set(row.href,group.label);
    }
  }
  for (const g of localGuides) names.set(ar?g.hrefAr:g.href,ar?g.titleAr:g.title);
  const categories: Record<string,string> = {
    glossary:ar?'معجم المصطلحات':'Glossary',
    products:ar?'أنواع المنتجات':'Product families',
    directory:ar?'دليل المورّدين والتوثيق':'Directory and verification',
    b2b:ar?'مورّدو الجملة':'Wholesale suppliers',
    'fragrance-oils':ar?'زيوت العطور حسب الوجهة':'Fragrance oils by destination',
    'wholesale-perfumes':ar?'العطور بالجملة حسب الوجهة':'Wholesale perfumes by destination',
    'white-label-perfume':ar?'العطور بعلامة خاصة حسب الوجهة':'Private label by destination',
    'perfume-manufacturing':ar?'تصنيع العطور حسب الوجهة':'Manufacturing by destination'
  };
  const sections = new Map<string,{path:string;name:string}[]>();
  for (const {url} of sitemap()) {
    const path = new URL(url).pathname;
    if ((path!==prefix && !path.startsWith(prefix+'/')) || path===prefix+'/site-index') continue;
    const parts = path.split('/');
    const label = path.startsWith(prefix+'/guides/buying/in/')
      ? categories[parts[6]] || (ar?'الشراء حسب الوجهة':'Buying by destination')
      : categories[parts[2]] || topics.get(path) || (ar?'صفحات الموقع وخدماته':'Site information and services');
    if (!sections.has(label)) sections.set(label,[]);
    sections.get(label)!.push({path,name:names.get(path) || parts.at(-1)!.replace(/-/g,' ')});
  }
  return <div style={{maxWidth:1040,margin:'auto',padding:'2rem 5%',overflowWrap:'anywhere'}}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      '@context':'https://schema.org','@type':'CollectionPage',url:SITE_URL+prefix+'/site-index',
      name:title,description,inLanguage:locale,isPartOf:{'@type':'WebSite',url:SITE_URL},
      breadcrumb:{'@type':'BreadcrumbList',itemListElement:[
        {'@type':'ListItem',position:1,name:ar?'الرئيسية':'Home',item:SITE_URL+prefix},
        {'@type':'ListItem',position:2,name:title,item:SITE_URL+prefix+'/site-index'}
      ]}
    }).replace(/</g,'\\u003c')}}/>
    <a href={prefix}>{ar?'الرئيسية':'Home'}</a>
    <h1>{title}</h1><p>{description}</p>
    <p><a href={prefix+'/guides'}>{ar?'ابحث في الأدلة':'Search the guides'}</a></p>
    {[...sections].map(([label,items])=>
      <details key={label} style={{borderBlockStart:'1px solid #b4a184',paddingBlock:'1rem'}}>
        <summary style={{cursor:'pointer',fontSize:'1.15rem'}}>{label} ({items.length})</summary>
        <ul style={{columns:'21rem',columnGap:'2rem',paddingInlineStart:'1.3rem'}}>
          {items.sort((a,b)=>a.name.localeCompare(b.name,locale)).map(({path,name})=>
            <li key={path} style={{breakInside:'avoid'}}><a style={{display:'block',paddingBlock:8}} href={path}>{name}</a></li>)}
        </ul>
      </details>)}
  </div>;
}
