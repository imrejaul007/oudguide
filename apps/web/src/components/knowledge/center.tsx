import { center } from '@/lib/knowledge';
import { serializeJsonLd } from '@/lib/jsonld';
import styles from './center.module.css';
export function KnowledgeCenter({kind,locale,children}:{kind:'research'|'faq';locale:string;children:React.ReactNode}) {
  const {schema,title,description,ar} = center(kind,locale);
  return <div className={'container og-work '+styles.center}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}} />
    <header className={styles.hero}>
      <nav aria-label={ar?'أقسام المعرفة':'Explore the library'}>
        {['research','faq','world','guides'].map((path,i)=><a key={path} href={'/'+locale+'/'+path} aria-current={path===kind?'page':undefined}>
          {(ar?['الأبحاث','الأسئلة الشائعة','البلدان','الأدلة']:['Research','FAQs','Locations','Guides'])[i]}</a>)}
      </nav>
      <h1>{title}</h1><p>{description}</p>
    </header>
    {children}
    <footer><a href={'/'+locale+'/editorial-policy'}>{ar?'سياسة التحرير':'Editorial policy'}</a>
      <a href={'/'+locale+'/about/ownership'}>{ar?'الملكية والمصالح التجارية':'Ownership and commercial interests'}</a>
      <a href={'/'+locale+'/corrections'}>{ar?'اقتراح تصحيح':'Report a correction'}</a></footer>
  </div>
}
