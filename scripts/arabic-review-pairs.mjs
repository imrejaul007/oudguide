// Offline comparison worksheet. Never imports decisions or changes publication.
import {createHash} from 'node:crypto';
import {articlePath,articleTitle,articleH1,articleSummary,articleDirectAnswer,articleSections,
  articleLimitations,articleReviewMethod,isIndexableInLocale,listReviewedArticles} from '../apps/web/src/lib/articles.ts';
import {resolveSources} from '../apps/web/src/data/articles/sources.ts';
import {localGuides,localReferences,localReferencesAr,researchLimit,researchLimitAr} from '../apps/web/src/lib/local-buying.ts';
import {SITE_URL} from '../apps/web/src/lib/metadata.ts';

function emit(values){
  const cells=values.map(value=>{
    const s=String(value??'');
    return '"'+(/^[\s]*[=+@-]/.test(s)?"'":'')+s.replaceAll('"','""')+'"';
  });
  process.stdout.write(cells.join(',')+'\r\n');
}
process.stdout.write('\uFEFF');
emit(['Type','English URL','Arabic URL','Field','English','Arabic','Source','Check','Record digest','Suggested correction','Reviewer reference']);
function worksheet(type,enPath,arPath,build){
  const rows=[];
  function pair(field,en,ar,source=''){
    if(!en&&!ar)return;
    const check=!en||!ar?'Missing counterpart':en.length>180&&ar.length<en.length*0.4?'Compare length':'';
    rows.push([field,en,ar,source,check]);
  }
  function list(field,en=[],ar=[]){
    for(let i=0;i<Math.max(en.length,ar.length);i++)pair(field+' '+(i+1),en[i],ar[i]);
  }
  build(pair,list);
  const digest=createHash('sha256').update(JSON.stringify([enPath,arPath,rows])).digest('hex');
  for(const row of rows)emit([type,SITE_URL+enPath,SITE_URL+arPath,...row,digest,'','']);
}
for(const a of listReviewedArticles()){
  if(isIndexableInLocale(a,'ar'))continue;
  worksheet('Article',articlePath('en',a.slug),articlePath('ar',a.slug),(pair,list)=>{
    for(const [key,fn] of Object.entries({title:articleTitle,heading:articleH1,summary:articleSummary,
      answer:articleDirectAnswer,limitations:articleLimitations,method:articleReviewMethod}))
      pair(key,fn(a,'en'),fn(a,'ar'));
    const ar=articleSections(a,'ar');
    for(const [i,s] of articleSections(a,'en').entries()){
      const prefix='Section '+(i+1)+' ';
      pair(prefix+'heading',s.heading,ar[i]?.headingAr);
      list(prefix+'paragraph',s.body,ar[i]?.bodyAr);
      list(prefix+'item',s.list,ar[i]?.listAr);
      pair(prefix+'callout',s.callout?.body,ar[i]?.callout?.bodyAr);
      pair(prefix+'image',s.image?.alt,ar[i]?.image?.altAr);
    }
    list('Next step',a.nextSteps,a.nextStepsAr);
    for(const [i,q] of (a.faq??[]).entries()){
      pair('FAQ '+(i+1)+' question',q.question,a.faqAr?.[i]?.question);
      pair('FAQ '+(i+1)+' answer',q.answer,a.faqAr?.[i]?.answer);
    }
    for(const source of resolveSources(a.sourceIds)){
      pair('Source '+source.id,source.label,source.labelAr,source.url);
      pair('Scope '+source.id,source.scope,source.scopeAr,source.url);
    }
  });
}
for(const g of localGuides){
  if(g.review.approved)continue;
  worksheet(g.retail?'Destination':'Advisory',g.href,g.hrefAr,pair=>{
    pair('Title',g.title,g.titleAr);
    pair('Question',g.question,g.questionAr);
    pair('Answer',g.answer,g.answerAr);
    pair('Example',g.example,g.exampleAr);
    pair('Limitations',researchLimit,researchLimitAr);
    const ar=localReferencesAr(g);
    for(const ref of localReferences(g)){
      const translated=ar.find(r=>r.url===ref.url);
      pair('Reference',ref.title,translated?.title,ref.url);
      pair('Scope',ref.scope,translated?.scope,ref.url);
    }
  });
}
