// This inventory measures field presence only. Editorial approval is a separate decision.
import {
  articlePath,
  articleSections,
  articleTitle,
  isIndexableInLocale,
  listReviewedArticles,
} from '../apps/web/src/lib/articles.ts';
import { resolveSources } from '../apps/web/src/data/articles/sources.ts';
import { SITE_URL } from '../apps/web/src/lib/metadata.ts';

const missing = (s) => typeof s !== 'string' || !s.trim();
const incomplete = (items) => !items?.length || items.some(missing);
function gaps(a) {
  const fields = [
    'titleAr',
    'summaryAr',
    'directAnswerAr',
    'limitationsAr',
    'reviewMethodAr',
  ].filter((key) => missing(a[key]));
  if (a.nextSteps?.length && incomplete(a.nextStepsAr))
    fields.push('nextStepsAr');
  for (const [i, s] of articleSections(a, 'ar').entries()) {
    const prefix = 'section ' + (i + 1) + ' ';
    if (missing(s.headingAr)) fields.push(prefix + 'heading');
    if (s.body?.length && incomplete(s.bodyAr)) fields.push(prefix + 'body');
    if (s.list?.length && incomplete(s.listAr)) fields.push(prefix + 'list');
    if (s.callout && [s.callout.titleAr, s.callout.bodyAr].some(missing))
      fields.push(prefix + 'callout');
    if (
      s.image &&
      (missing(s.image.altAr) ||
        (s.image.caption && missing(s.image.captionAr)))
    )
      fields.push(prefix + 'image');
  }
  if (
    a.workedExample &&
    (missing(a.workedExample.situationAr) ||
      incomplete(a.workedExample.stepsAr) ||
      missing(a.workedExample.takeawayAr))
  )
    fields.push('example');
  return fields;
}
const rows = listReviewedArticles()
  .filter((a) => !isIndexableInLocale(a, 'ar'))
  .map((a) => {
    const fields = gaps(a);
    const sources = resolveSources(a.sourceIds)
      .filter(
        (s) =>
          missing(s.labelAr) || missing(s.scopeAr) || missing(s.publisherAr),
      )
      .map((s) => s.id);
    return [
      missing(a.directAnswerAr)
        ? 'Translate opening and check body'
        : fields.length
          ? 'Complete missing fields'
          : 'Check full draft',
      articleTitle(a, 'en'),
      SITE_URL + articlePath('en', a.slug),
      SITE_URL + articlePath('ar', a.slug),
      fields.join(' | '),
      sources.join(' | '),
      'Pending',
      '',
      '',
      '',
    ];
  })
  .sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));
const quote = (value) =>
  '"' + (/^[=+@-]/.test(value) ? "'" : '') + value.replaceAll('"', '""') + '"';
for (const row of [
  [
    'Next editorial task',
    'Title',
    'English',
    'Arabic',
    'Missing article fields',
    'Source IDs needing Arabic metadata',
    'Human review',
    'Reviewer',
    'Date',
    'Notes',
  ],
  ...rows,
])
  console.log(row.map(quote).join(','));
