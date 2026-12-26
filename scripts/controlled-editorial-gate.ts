import { createHash, verify, createPublicKey } from 'node:crypto';
import type { Article, ArticleSource } from '../apps/web/src/data/articles/types.ts';

type Receipt = { locale: 'en' | 'ar'; name: string; qualification: string; method: string; reviewedOn: string; attested: true };
type Candidate = { article: Article; receipts: Receipt[]; signature: string };
type Context = { blocked: (slug: string) => boolean; sources: (ids: string[]) => ArticleSource[]; words: (a: Article) => number; today: string };
const good = (x: unknown): x is string => typeof x === 'string' && x.trim().length > 0;
const ar = (x: unknown): x is string => good(x) && /[\u0600-\u06ff]/u.test(x);
function date(s: unknown, today: string) {
  return good(s) && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s && s <= today;
}
function sameList(a: unknown, b: unknown) {
  return Array.isArray(a) && a.length > 0 && Array.isArray(b) && b.length === a.length && a.every(good) && b.every(ar);
}
function stable(x: unknown): string {
  if (Array.isArray(x)) return '['+x.map(stable).join(',')+']';
  if (x && typeof x === 'object') return '{'+Object.entries(x).filter(([,v])=>v!==undefined).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>JSON.stringify(k)+':'+stable(v)).join(',')+'}';
  const encoded=JSON.stringify(x);
  if(encoded===undefined) throw new Error('Unserializable release value');
  return encoded;
}
export function payloadDigest(article: Article, receipts: Receipt[], sources: ArticleSource[]) {
  return createHash('sha256').update(stable({purpose:'oudguide-bilingual-release-v1',article,receipts,sources})).digest('hex');
}
export function projectApproved(input: unknown, key: string, ctx: Context): Article[] {
  if (!Array.isArray(input)) throw new Error('Expected release records array');
  if (input.length === 0) return [];
  const pub = createPublicKey(key);
  if (pub.asymmetricKeyType !== 'ed25519') throw new Error('Expected Ed25519 editorial release key');
  const seen = new Set<string>();
  const approved: Article[] = [];
  for (const record of input as Candidate[]) {
    const {article:a,receipts,signature} = record;
    const reject = () => { throw new Error('Unapproved controlled editorial record'); };
    if (!a || !/^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)+$/.test(a.slug) ||
      /^(glossary|products)\//.test(a.slug) || ctx.blocked(a.slug) || seen.has(a.slug) || a.kind !== 'guide' || a.state !== 'reviewed') reject();
    if (![a.title,a.h1,a.directAnswer,a.summary,a.limitations,a.reviewer,a.reviewMethod].every(good) ||
        ![a.titleAr,a.h1Ar,a.directAnswerAr,a.summaryAr,a.limitationsAr,a.reviewMethodAr].every(ar) || !good(a.reviewerAr) || !date(a.reviewedOn,ctx.today)) reject();
    if (!Array.isArray(a.sections) || a.sections.length < 2 || !a.sections.every(s=>good(s.heading)&&ar(s.headingAr)&&sameList(s.body,s.bodyAr)&&!s.englishOnly&&
      (!s.list&&!s.listAr||sameList(s.list,s.listAr)) && (!s.callout || (good(s.callout.title)&&ar(s.callout.titleAr)&&good(s.callout.body)&&ar(s.callout.bodyAr))) &&
      (!s.image || (good(s.image.alt)&&ar(s.image.altAr)&&(!s.image.caption||ar(s.image.captionAr)))))) reject();
    if (!sameList(a.nextSteps,a.nextStepsAr) || !Array.isArray(a.related) || !a.related.every(r=>good(r.slug)&&good(r.label)&&ar(r.labelAr)) ||
      !Array.isArray(a.faq) || !Array.isArray(a.faqAr) || !a.faq.length || a.faq.length!==a.faqAr.length || !a.faq.every(x=>good(x.question)&&good(x.answer)) || !a.faqAr.every(x=>ar(x.question)&&ar(x.answer))) reject();
    if (!a.workedExample || !good(a.workedExample.situation) || !ar(a.workedExample.situationAr) || !sameList(a.workedExample.steps,a.workedExample.stepsAr) || !good(a.workedExample.takeaway) || !ar(a.workedExample.takeawayAr)) reject();
    if (a.dataset || a.children || a.howTo || ctx.words(a)<600 || !Array.isArray(a.sourceIds) || a.sourceIds.length<2 || new Set(a.sourceIds).size!==a.sourceIds.length) reject();
    if (!Array.isArray(receipts) || receipts.length!==2) reject();
    const en=receipts.find(r=>r.locale==='en'), arabic=receipts.find(r=>r.locale==='ar');
    if (!en||!arabic||![en,arabic].every(r=>r.attested===true && [r.name,r.qualification,r.method].every(good) && date(r.reviewedOn,ctx.today)) ||
      en.name!==a.reviewer || arabic.name!==a.reviewerAr || en.method!==a.reviewMethod || arabic.method!==a.reviewMethodAr || a.reviewedOn!==[en.reviewedOn,arabic.reviewedOn].sort().at(-1)) reject();
    const sources=ctx.sources(a.sourceIds);
    if (sources.length!==a.sourceIds.length || !sources.every((s,i)=>s.id===a.sourceIds[i]&&good(s.scope)&&good(s.label)&&ar(s.scopeAr)&&ar(s.labelAr)&&good(s.publisher)&&date(s.retrievedOn,a.reviewedOn)&& /^https:\/\//.test(s.url))) reject();
    const digest=payloadDigest(a,receipts,sources);
    if (!good(signature)||!verify(null,Buffer.from(digest,'hex'),pub,Buffer.from(signature,'base64'))) reject();
    seen.add(a.slug);
    // Only the actual public-field projection is emitted. Never copy arbitrary metadata.
    const {slug,kind,state,title,titleAr,h1,h1Ar,directAnswer,directAnswerAr,summary,summaryAr,limitations,limitationsAr,reviewer,reviewerAr,reviewMethod,reviewMethodAr,reviewedOn,sourceIds,nextSteps,nextStepsAr,parent,parentLabel,parentLabelAr}=a;
    const sections=a.sections.map(s=>({heading:s.heading,headingAr:s.headingAr,body:s.body,bodyAr:s.bodyAr,...(s.list?{list:s.list,listAr:s.listAr}:{}),...(s.callout?{callout:{title:s.callout.title,titleAr:s.callout.titleAr,body:s.callout.body,bodyAr:s.callout.bodyAr}}:{})}));
    if(a.sections.some(s=>s.image)) reject(); // images have separate verified asset intake
    const related=a.related.map(r=>({slug:r.slug,label:r.label,labelAr:r.labelAr}));
    const faq=a.faq!.map(r=>({question:r.question,answer:r.answer}));
    const faqAr=a.faqAr!.map(r=>({question:r.question,answer:r.answer}));
    const w=a.workedExample!;
    const workedExample={situation:w.situation,situationAr:w.situationAr,steps:w.steps,stepsAr:w.stepsAr,takeaway:w.takeaway,takeawayAr:w.takeawayAr};
    const row: Article={slug,kind,state,title,titleAr,h1,h1Ar,directAnswer,directAnswerAr,summary,summaryAr,limitations,limitationsAr,reviewer,reviewerAr,reviewMethod,reviewMethodAr,reviewedOn,sourceIds,nextSteps,nextStepsAr,sections,related,faq,faqAr,workedExample,...(parent?{parent,parentLabel,parentLabelAr}:{})};
    if(stable(JSON.parse(JSON.stringify(row)))!==stable(JSON.parse(JSON.stringify(a)))) reject();
    approved.push(row);
  }
  return approved;
}
