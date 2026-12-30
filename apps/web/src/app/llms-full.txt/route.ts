import { answerFeed } from '../../lib/answer-feed.ts';
import {buyingGuides,compiledOn,localReferences,researchLimit} from '../../lib/local-buying.ts';
import { articleLimitations } from '../../lib/articles.ts';
import { resolveSources } from '../../data/articles/sources.ts';
import { NextResponse } from 'next/server.js';
import { SITE_URL } from '../../lib/metadata.ts';
import {
  articleDirectAnswer,
  articlePath,
  articleTitle,
  articleSummary,
  listReviewedArticles,
} from '../../lib/articles.ts';

export const dynamic = 'force-static';

/**
 * /llms-full.txt — the single-fetch full-text source for RAG.
 *
 * The companion to /llms.txt. llms.txt is the link map: one short line per
 * page, so an engine that wants the answer has to fetch each target. RAG
 * systems prefer one fetchable full-text source over crawling the HTML
 * tree, so this file carries the whole corpus inline: the same topical
 * grouping as llms.txt, but each entry opens with its direct answer — the
 * paragraph written to be the answer to the page's question — so the
 * engine has the substance, not just the pointer.
 *
 * The English map links to separate English and Arabic answer feeds.
 *
 * It is generated from the live corpus at build time, not hand-maintained:
 * a new reviewed article appears here without anyone remembering. It is a
 * root-level file route served by the Next router, like llms.txt itself —
 * not a locale-prefixed page, so it is neither sitemapped nor linked from
 * the map as a markdown link.
 */

/**
 * The topical sections, in the same reading order as llms.txt so the two
 * files present the corpus identically. `quality` leads, because the
 * original-data records live under quality/*. A section with no reviewed
 * article is skipped.
 */
const SECTIONS: Array<{ key: string; heading: string }> = [
  { key: 'quality', heading: 'Quality, grading and authenticity' },
  { key: 'oud-basics', heading: 'Oud basics' },
  { key: 'glossary', heading: 'Glossary — grade and trade vocabulary' },
  { key: 'products', heading: 'Product families and formats' },
  { key: 'comparisons', heading: 'Origin comparisons' },
  { key: 'buying', heading: 'Buying guides' },
  { key: 'sourcing', heading: 'Sourcing and supplier selection' },
  { key: 'trade', heading: 'Trade, documentation and CITES' },
  { key: 'using-oud', heading: 'Using oud' },
  { key: 'culture', heading: 'Culture and traditions' },
  { key: 'fragrance', heading: 'Fragrance and perfumery' },
  { key: 'production', heading: 'Production and extraction' },
  { key: 'collecting', heading: 'Collecting and keeping oud' },
  { key: 'origins', heading: 'Origins — countries and documented regions' },
];

/**
 * One entry: the answer up front, then the source the engine can fetch for
 * the full page, so the record is self-contained but stays attributable.
 */
function entry(reviewed: ReturnType<typeof listReviewedArticles>[number]): string {
  const url = `${SITE_URL}${articlePath('en', reviewed.slug)}`;
  const answer = articleDirectAnswer(reviewed, 'en');
  const title = articleTitle(reviewed, 'en');
  return `### ${title}\n${answer}\n\nSource: ${url}\nReviewed: ${reviewed.reviewedOn}\nScope: ${articleLimitations(reviewed, "en")}\nReferences: ${resolveSources(reviewed.sourceIds).map(s=>s.url).join(" ")}\n`;
}

export function GET() {
  const reviewed = listReviewedArticles();
  const bySlug = new Map(reviewed.map(a=>[a.slug,a]));
  const lines: string[] = [];

  lines.push(`# OudGuide — full corpus`);
  lines.push(``, `Commercial relationships and ownership — ${SITE_URL}/en/about/ownership`,
    `English answers with references — ${SITE_URL}/data/answers-en.json`,
    `Arabic answers with references — ${SITE_URL}/data/answers-ar.json`, ``);
  lines.push(
    `${SITE_URL} is a reference for natural agarwood (oud). This file inlines the direct answer to every reviewed question in the corpus, grouped the way the topical sections are grouped on the site, so a RAG system can read the whole answer surface in one fetch instead of crawling the HTML tree. Each entry includes the page it came from; the original data assets are OudGuide-compiled, dated records, not a market index or average.`
  );
  lines.push(``);

  const bySection = new Map<string, string[]>();
  for (const a of reviewed) {
    const key = a.slug.split('/')[0];
    (bySection.get(key) ?? bySection.set(key, []).get(key)).push(a.slug);
  }

  const emitted = new Set<string>();
  for (const { key, heading } of SECTIONS) {
    const slugs = bySection.get(key);
    if (!slugs || slugs.length === 0) continue;
    lines.push(`## ${heading}`);
    lines.push(``);
    for (const slug of slugs) {
      const text = entry(bySlug.get(slug)!);
      if (text) {
        lines.push(text);
        lines.push(``);
        emitted.add(slug);
      }
    }
  }

  // Any reviewed article that belongs to no section above — a new topical
  // area lands here rather than vanishing from the full corpus.
  const unsectioned = reviewed.filter((a) => !emitted.has(a.slug));
  if (unsectioned.length) {
    lines.push(`## Other guides`);
    lines.push(``);
    for (const a of unsectioned) {
      const text = entry(a);
      if (text) {
        lines.push(text);
        lines.push(``);
      }
    }
  }

  lines.push('## Destination buying guides · English desk research',researchLimit);
  for(const g of buyingGuides){
    lines.push('### '+g.title+' · '+g.question,g.answer,'','Source: '+SITE_URL+g.href,
      'Compiled: '+compiledOn,'References: '+localReferences(g).map(s=>s.url).join(' '),'');
  }
  const arabic = answerFeed('ar');
  lines.push('## الأدلة والمصطلحات العربية', '',
    'الملكية والعلاقات التجارية — '+arabic.ownership,
    'إرسال تصحيح — '+arabic.corrections, '');
  for (const row of arabic.answers) {
    lines.push('### '+row.title, row.answer, '',
      'الصفحة — '+row.url,
      'المراجع — '+row.referencesUrl);
    if (row.limitations) lines.push('حدود الإجابة — '+row.limitations);
    for (const ref of row.references) lines.push('- '+ref.title+' — '+ref.url);
    lines.push('');
  }
  return new NextResponse(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
