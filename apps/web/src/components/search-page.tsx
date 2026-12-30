import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/metadata';
import { serializeJsonLd } from '@/lib/jsonld';

// Only use the public canonical metadata. Never expose form state or query strings.
export function SearchPage({metadata,locale,kind='WebPage'}:{
  metadata:Metadata; locale:string; kind?:'WebPage'|'AboutPage'|'CollectionPage'|'ContactPage';
}){
  const url=metadata.alternates?.canonical;
  const name=metadata.title;
  if(typeof url!=='string'||typeof name!=='string'||!url.startsWith(SITE_URL+'/'+locale+'/'))return null;
  const root=SITE_URL+'/'+locale;
  const graph=[
    {'@type':kind,'@id':url+'#page',url,name,description:metadata.description,
      inLanguage:locale,isPartOf:{'@type':'WebSite',url:root,name:'Oud Guide'},breadcrumb:{'@id':url+'#breadcrumb'}},
    {'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[
      {'@type':'ListItem',position:1,name:locale==='ar'?'الرئيسية':'Home',item:root},
      {'@type':'ListItem',position:2,name,item:url}
    ]}
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd({'@context':'https://schema.org','@graph':graph})}}/>;
}
