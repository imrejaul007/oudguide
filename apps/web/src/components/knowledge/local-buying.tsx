import { ReadingLinks } from '@/components/knowledge/ReadingLinks';
import { fieldCheck } from '@/lib/field-checks';
import { AnswerContext } from '@/components/answer-context';
import {compiledOn, type LocalGuideRecord} from '@/lib/local-buying';
import references from '@/data/delivery-reference.json';
import {SITE_URL} from '@/lib/metadata';
import {serializeJsonLd} from '@/lib/jsonld';
import {QuoteCheck} from './quote-check';

const checks={
  chips:['Check a representative bag','Ask for the species, harvest source, treatment and lot number. Agree whether chips are selected or taken at random. A 12 g lot with 2 g of unwanted fines leaves 10 g for your purpose. Divide the delivered total by that usable weight.','trade/agarwood-documentation','Agarwood documentation'],
  oil:['Distinguish the oil from the bottle','Ask whether the vial holds distilled oud, a blend or a fragrance concentrate. Compare fills in the same unit and record the dilution. Four 2 ml vials contain 8 ml even if each container can hold 3 ml. Keep one coded sample for the reorder.','comparisons/attar-oud-oil-fragrance-oil','Compare oils and attars'],
  perfume:['Compare the exact edition','Match the name, concentration, fill and condition on each box. Two 30 ml sprays provide 60 ml, but may incur two handling charges. Check the carrier’s acceptance of the formulation in both directions before relying on a return.','quality/fraud-identification','Supplier checks'],
  incense:['Price the refill separately','Ask whether the material is plain wood, perfumed chips or a pressed preparation. A 100 g presentation jar weighing 40 g empty gives 60 g of contents. Compare net grams for loose material and count intact pieces for tablets.','using-oud/how-to-burn-oud-and-bakhoor','Oud and bakhoor guide'],
} as const;

function Trade({guide:g}:{guide:LocalGuideRecord}){
  if(!g.rows.length)return null;
  return <section id="trade">
    <h2>What the 2024 trade records show</h2>
    <p>Selected partner values for {g.name} in thousands of US dollars. Each link opens the underlying World Bank WITS table.</p>
    <div className="og-grid">{g.rows.map(row=><div className="og-panel" key={row.hs}>
      <small>HS {row.hs} · 2024</small>
      <h3>{row.hs==='330300'?'Perfumes and toilet waters':'Incense and other preparations for burning'}</h3>
      <p>{row.flow==='imports'?'Imports reported by '+g.name+' from':'Exports reported to '+g.name+' by'}</p>
      <ul>{row.partners.map(([name,v])=><li key={name}>{name} · <strong>{v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</strong></li>)}</ul>
      <a href={row.url}>WITS · HS {row.hs} {row.flow}</a>
    </div>)}</div>
    <p>These broad categories cannot isolate oud, establish where a tree grew or price a bottle. An exporter can also be a reseller. Check the supplier’s lot documents separately.</p>
    <details><summary>How we selected the figures</summary>
      <p>We used 2024 destination imports where listed and otherwise checked partner-reported exports. We kept up to two high-value named partners per table, excluding world and EU totals. The two reporting directions can differ. We never add them together or treat missing rows as zero.</p>
    </details>
  </section>
}

export function LocalBuying({guide:g}:{guide:LocalGuideRecord}){
  const ref=references[g.iso as keyof typeof references];
  const check=g.product==='hold'?null:checks[g.product];
  const url=SITE_URL+g.href;
  const schema={'@context':'https://schema.org','@type':'Article',headline:g.title,description:g.question,
    abstract:g.answer,about:g.question,
    isPartOf:{'@type':'WebPage',url,breadcrumb:{'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'OudGuide',item:SITE_URL+'/en'},
      {'@type':'ListItem',position:2,name:'Destinations',item:SITE_URL+'/en/world'},
      {'@type':'ListItem',position:3,name:g.name,item:url},
    ]}},
    inLanguage:'en',url,mainEntityOfPage:url,datePublished:compiledOn,
    author:{'@type':'Organization',name:'OudGuide',url:SITE_URL+'/en/about'},
    spatialCoverage:{'@type':'Place',name:g.name},citation:[...g.sources.map(s=>s[1]),...g.rows.map(r=>r.url)]};
  return <article lang="en" className="container og-work" style={{maxWidth:860,paddingBlock:24}}>
    {g.indexable&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}}/>}
    <nav className="cluster" aria-label="Breadcrumb"><a href="/en">OudGuide</a>
      <a href="/en/world#buying">Destinations</a><span>{g.name}</span></nav>
    <h1>{g.title}</h1>
    <p className="meta">OudGuide · Desk research · <time dateTime={compiledOn}>17 December 2026</time> · {g.iso}</p>
    <section id="answer" className="direct-answer-box">
      <h2>{g.question}</h2><p>{g.answer}</p>
    </section>
    <nav className="cluster" aria-label="On this page">
      {check&&<a href="#compare">Compare offers</a>}{g.rows.length>0&&<a href="#trade">Trade figures</a>}
      {check&&<a href="#cost">Calculate cost</a>}<a href="#sources">Local sources</a>
    </nav>
    {check&&<section id="compare"><h2>{check[0]}</h2>
      {g.example&&<p>{g.example}</p>}<p>{check[1]}</p>
      <a href={'/en/guides/'+check[2]}>{check[3]}</a></section>}
    {g.retail && fieldCheck(g.slug) && <AnswerContext slug={g.slug} locale="en"/>}
    <Trade guide={g}/>
    {check&&<p><a href={'/en/faq#destination-'+g.iso.toLowerCase()}>Find this question in the FAQ Center</a> · <a href={'/en/research#market-'+g.iso.toLowerCase()}>View the evidence for {g.name}</a></p>}
    {check&&<section className="og-panel" id="cost">
      <h2>Compare delivered cost in {g.name}</h2>
      <p>Use the seller’s invoice currency. Check whether handling or clearance is already included. Run once per offer with the same target quantity.</p>
      <QuoteCheck ar={false} code={g.iso} name={g.name} defaultCurrency={ref.currency[0]||''} initialUnit={g.product==='oil'||g.product==='perfume'?'ml':'g'}/>
    </section>}
    <section id="sources"><h2>Local sources and limits</h2>
      <ul>{g.sources.map(([label,link])=><li key={link}><a href={link}>{label}</a></li>)}</ul>
      <p>Address examples and access information have limited scope. Confirm current acceptance with the responsible operator. No shop, stock, route, fee or permit has been verified for an individual order.</p>
      <div className="cluster">{check&&<a href={'/en/world/'+g.iso+'#cost'}>Geography and currency sources</a>}
        <a href="/en/research#destinations">Research method</a><a href="/en/faq">Buyer FAQs</a><a href="/en/corrections">Report a correction</a></div>
    </section>
  {g.retail && <ReadingLinks locale="en" slug={g.slug} />}
    </article>
}
