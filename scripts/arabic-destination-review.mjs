// Run from repository root with Node 24. No remote data, submissions or writes.
import {localGuides} from '../apps/web/src/lib/local-buying.ts';
import {listReviewedArticles,articlePath,isIndexableInLocale} from '../apps/web/src/lib/articles.ts';
import {csv} from '../apps/web/src/lib/buyer-math.ts';
const url='https://www.oudguide.com';
const backlog=listReviewedArticles().filter(a=>isIndexableInLocale(a,'en')&&!isIndexableInLocale(a,'ar'));
const rows=process.argv.includes('--backlog')?backlog.map(a=>({
  url:url+articlePath('en',a.slug),title:a.title,arabicTitle:a.titleAr||'',
  triage:a.titleAr?'Check completeness and review':'Arabic title missing, check all fields',
  location:a.slug.startsWith('buying/in/')?'yes':'no',
})):localGuides.map(g=>({
  iso:g.iso,english:url+g.href,arabic:url+g.hrefAr,
  type:g.retail?'Buying guide':'Advisory only',subject:g.product,
  titleAr:g.titleAr,question:g.question,questionAr:g.questionAr,
  answer:g.answer,answerAr:g.answerAr,example:g.example||'',exampleAr:g.exampleAr||'',
  sources:g.sourcesAr.map(([label,u])=>label+' '+u).join(' | '),
  trade:g.rows.map(r=>r.url).join(' | '),digest:g.review.digest,
  status:g.review.approved?'approved':'pending',decision:'',corrections:'',reviewer:'',date:'',evidence:'',
}));
process.stdout.write('\uFEFF'+csv(rows).replaceAll('\r\n','\n')+'\n');
