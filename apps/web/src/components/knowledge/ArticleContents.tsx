type Props = {
  ar: boolean;
  sections: ReadonlyArray<{heading: string; headingAr?: string}>;
  sources: boolean;
  faq?: boolean;
};

export function ArticleContents({ar,sections,sources,faq}: Props) {
  if (!sections.length) return null;
  const label=ar?'في هذه الصفحة':'On this page';
  return <nav data-contents="article" aria-label={label}
    style={{marginBlock:'1.5rem',paddingBlock:'1rem',borderBlock:'1px solid var(--line)',overflowWrap:'anywhere'}}>
    <details open={sections.length<=5}>
      <summary style={{cursor:'pointer',fontWeight:650,paddingBlock:6}}>{label}</summary>
      <ol style={{paddingInlineStart:'1.5rem',marginBlock:'0.5rem',columns:'18rem'}}>
        {sections.map((section,index)=>
          <li key={index} style={{breakInside:'avoid'}}>
            <a style={{display:'block',paddingBlock:6}} href={'#section-'+(index+1)}>
              {ar && section.headingAr ? section.headingAr : section.heading}
            </a>
          </li>)}
      </ol>
      <div className="cluster">
        <a href="#answer">{ar?'الإجابة المختصرة':'Short answer'}</a>
        {faq && <a href="#faq">{ar?'أسئلة شائعة':'FAQs'}</a>}
        {sources && <a href="#references">{ar?'المصادر':'Sources'}</a>}
      </div>
    </details>
  </nav>;
}
