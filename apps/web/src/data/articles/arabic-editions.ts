import type {Article,ArticleSection} from './types.ts';
import data from '../arabic-editions.json' with {type:'json'};

type Translation=Pick<Article,'titleAr'|'h1Ar'|'summaryAr'|'directAnswerAr'|'limitationsAr'|
  'reviewerAr'|'reviewMethodAr'|'nextStepsAr'|'faqAr'|'parentLabelAr'> & {
    sections:Pick<ArticleSection,'headingAr'|'bodyAr'|'listAr'>[];
    links:string[];
  };
const editions:Record<string,Translation>=data;
export function hasReaderEdition(slug:string){// The revised burner guide supplies aligned Arabic sections and FAQs inline.
  return slug !== 'using-oud/how-to-burn-oud-and-bakhoor' && Object.hasOwn(editions,slug)}

export function applyTranslation(article:Article):Article{
  if(!hasReaderEdition(article.slug))return article;
  const {sections,links,...fields}=editions[article.slug];
  return {...article,...fields,related:article.related.map((link,i)=>({...link,labelAr:links[i]||link.labelAr}))};
}

// Align with the edition served on the English page, including replacement sections.
export function translatedSections(slug:string,source:ArticleSection[]):ArticleSection[]{
  const rows=editions[slug].sections;
  if(rows.length!==source.length)throw Error('Arabic section count mismatch '+slug);
  return source.map((section,i)=>{
    const row=rows[i];
    if(!row.headingAr || row.bodyAr?.length!==section.body.length ||
      (row.listAr?.length??0)!==(section.list?.length??0))throw Error('Arabic paragraph count mismatch '+slug);
    return {...section,...row,englishOnly:undefined};
  });
}
