import {localGuides} from '@/lib/local-buying';
import type { Metadata } from 'next';
import {buildMetadata} from '@/lib/metadata';
import { KnowledgeCenter } from '@/components/knowledge/center';
import { LibraryFilter, type Entry } from '@/components/knowledge/filter';
import { center } from '@/lib/knowledge';
import { buyerQuestions } from '@/lib/buyer-questions';
import { articleTitle,getArticle } from '@/lib/articles';
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:{params:Promise<{locale:string}>}): Promise<Metadata> {
  const {locale}=await params;
  const {title,description}=center('faq',locale);
  return buildMetadata({
    path: `/${locale}/faq`, locale, title, description,
    alternateLocalePath: `/${locale==="ar"?'en':'ar'}/faq`,
  });
}
export default async function FAQ({params}:Props) {
 const {locale}=await params, ar=locale==='ar';
 const entries:Entry[]=buyerQuestions(locale).map(row=>{
  const {id,group,market,question,answer,link}=row;
  const title=articleTitle(getArticle(row.slug)!,link.lang);
  return {id,group,market,text:[question,answer,title,row.iso,id].join(' '),content:
  <details id={id} name="buyer-question">
    <summary>{question}</summary>
    <p>{answer}</p>
    <small>{group} {market&&' · '+market} · {ar?'تاريخ مراجعة الدليل':'Guide reviewed'} {row.guideDate}</small>
    <p><a href={link.href} hrefLang={link.lang}>{title}</a></p>
    <div className="cluster">
      <a href={'#'+id}>{ar?'رابط السؤال':'Link to question'}</a>
      {id==='dubai'&&<a href={'/'+locale+'/research#packs'}>{ar?'عرض الحساب':'Show the calculation'}</a>}
      {row.key==='prices'&&<a href={'/'+locale+'/tools'}>{ar?'أدوات المقارنة':'Compare quotes'}</a>}
      {row.key==='supplier'&&<a href={'/'+locale+'/verification'}>{ar?'سياسة التحقق':'Profile checks'}</a>}
      <a href={'/'+locale+'/corrections'}>{ar?'اقترح تصحيحاً':'Suggest a correction'}</a>
    </div>
  </details>};
 });
 for(const note of localGuides.filter(g=>g.indexable)) {
   const id='destination-'+note.iso.toLowerCase();
   entries.push({id,group:ar?'الشراء حسب الوجهة':'Destination buying',market:ar?note.nameAr:note.name,text:[note.iso,note.nameAr,note.questionAr,note.answerAr,note.title,note.question,note.answer].join(' '),
     content:<details id={id} name="buyer-question">
       <summary>{ar?note.questionAr:note.question}</summary><p>{ar?note.answerAr:note.answer}</p>
       <div className="cluster"><a href={ar?note.hrefAr:note.href} hrefLang={locale}>{ar?note.titleAr:note.title}</a><a href={'/'+locale+'/research#market-'+note.iso.toLowerCase()}>{ar?'البيانات والمصادر':'Evidence'}</a><a href={'#'+id}>{ar?'رابط السؤال':'Link to question'}</a></div>
     </details>});
 }
 return <KnowledgeCenter kind="faq" locale={locale}>
   <LibraryFilter ar={ar} entries={entries}/>
 </KnowledgeCenter>
}
