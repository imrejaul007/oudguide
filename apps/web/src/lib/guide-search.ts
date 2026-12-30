import {localGuides,compiledOn} from './local-buying.ts';
import {
  articleDirectAnswer,
  articlePath,
  articleSummary,
  articleTitle,
  isIndexableInLocale,
  listReviewedArticles,
} from './articles.ts';
import { searchCopy } from './search-copy.ts';

export type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
const aliases = new Map(
  Object.entries({
    oudh: 'oud',
    agarwood: 'oud',
    عود: 'oud',
    عوده: 'oud',
    تولة: 'tola',
    تولا: 'tola',
    توله: 'tola',
    تولات: 'tola',
    غاهارو: 'gaharu',
    كينام: 'kinam',
    كيمام: 'kinam',
    kynam: 'kinam',
    موري: 'muri',
    mori: 'muri',
    بخور: 'bakhoor',
    bakhour: 'bakhoor',
    دهن: 'oil',
    زيت: 'oil',
    oils: 'oil',
    تايلاند: 'thailand',
    سايتس: 'cites',
    وثائق: 'documents',
    documentation: 'documents',
    صلاحية: 'expiry',
    expire: 'expiry',
    expires: 'expiry',
    عينات: 'sample',
    عينة: 'sample',
    samples: 'sample',
    اسعار: 'price',
    سعر: 'price',
    prices: 'price',
    grams: 'gram',
    غرام: 'gram',
    جرام: 'gram',
    اوقية: 'ounce',
    اونصة: 'ounce',
    ounces: 'ounce',
    storage: 'store',
    تخزين: 'store',
  }),
);
const intents: Record<string, string> = {
  'using-oud/oud-shelf-life-and-longevity':
    'how long does oud last shelf life storage expiry ' +
    'مدة صلاحية العود كم يدوم ثبات',
  'glossary/tola':
    'how many grams in one tola weight conversion ounces ' + 'كم غرام وزن تولة',
  'trade/agarwood-documentation':
    'what paperwork do i need permits export import cites documents ' +
    'تصاريح التصدير والاستيراد',
};
const stop = new Set(
  (
    'the a an of in for is to how what does and do i my can on from with ' +
    'ما هل كيف في من عن هو هي كم'
  ).split(' '),
);
export function words(input: string) {
  return input
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[\p{M}ـ]/gu, '')
    .replace(/ى/g, 'ي')
    .split(/[^\p{L}\p{N}]+/u)
    .map((t) => t.replace(/^ال(?=[ء-ي]{3})/u, ''))
    .filter((t) => t && !stop.has(t))
    .map((t) => aliases.get(t) ?? t);
}
export const pageSize = 20;
export function eligibleGuides(locale: string) {
  return listReviewedArticles().filter((a) => isIndexableInLocale(a, locale));
}
function build(locale: string) {
  const articles = eligibleGuides(locale);
  const hubs = new Set(
    articles.filter((a) => a.kind === 'hub').map((a) => a.slug),
  );
  const other = locale === 'ar' ? 'en' : 'ar';
  const reviewed = articles
    .map((a) => {
      const root = a.slug.split('/')[0];
      const title = articleTitle(a, locale);
      const names = [
        title,
        articleTitle(a, other),
        a.slug.split('/').at(-1)!,
        intents[a.slug] ?? '',
        searchCopy[a.slug]?.[locale]?.[0] ?? '',
      ];
      return {
        slug: a.slug,
        title,
        href: articlePath(locale, a.slug),
        group: hubs.has(root) ? root : 'other',
        summary: articleSummary(a, locale),
        answer: articleDirectAnswer(a, locale),
        reviewed: a.reviewedOn,
        names: names.map((n) => words(n).join(' ')),
        head: new Set(words(names.join(' '))),
        body: new Set(
          words(
            articleSummary(a, locale) + ' ' + articleDirectAnswer(a, locale),
          ),
        ),
      };
    });
  const ar=locale==='ar';
  const local = localGuides.filter(g=>ar ? g.indexableAr : g.indexable).map(g=>{
    const names=[g.name,g.nameAr,g.iso,g.titleAr,g.questionAr,g.title,g.question,g.slug.split('/').at(-1)!, g.retail?'buy oud fragrance delivery':'access restrictions قيود الوصول'];
    return {slug:g.slug,title:ar?g.titleAr:g.title,href:ar?g.hrefAr:g.href,group:g.retail?'destinations':'advisories',summary:ar?g.questionAr:g.question,
      answer:ar?g.answerAr:g.answer,reviewed:compiledOn,names:names.map(n=>words(n).join(' ')),
      head:new Set(words(names.join(' '))),body:new Set(words(g.answer+' '+g.answerAr+' '+(g.example??'')+' '+(g.exampleAr??'')))};
  });
  return [...reviewed,...local]
    .sort(
      (a, b) =>
        a.title.localeCompare(b.title, locale) || a.slug.localeCompare(b.slug),
    );
}
type Row = ReturnType<typeof build>[number];
const cache = new Map<string, Row[]>();
export function guideIndex(language: string) {
  const locale = language === 'ar' ? 'ar' : 'en';
  if (!cache.has(locale)) cache.set(locale, build(locale));
  const rows = cache.get(locale)!;
  const groups = Array.from(new Set(rows.map((r) => r.group)))
    .map((id) => {
      const hub = rows.find((r) => r.slug === id);
      return {
        id,
        hub,
        label: id==='advisories'?'ملاحظات الوصول إلى الوجهات':id==='destinations'?(locale==='ar'?'أدلة الشراء حسب الوجهة':'Destination buying guides'):hub?.title ?? (locale === 'ar' ? 'أدلة أخرى' : 'Other guides'),
        items: rows.filter((r) => r.group === id),
      };
    })
    .sort(
      (a, b) =>
        Number(!a.hub) - Number(!b.hub) ||
        a.label.localeCompare(b.label, locale),
    );
  return { rows, groups };
}
export function findGuides(
  locale: string,
  query: string,
  topic: string,
  page: string,
) {
  const { rows, groups } = guideIndex(locale);
  const q = query.trim().slice(0, 160);
  const tokens = [...new Set(words(q))];
  const group = groups.find((g) => g.id === topic);
  const matches = (group?.items ?? rows)
    .map((row) => {
      if (!q) return { row, score: 0 };
      if (!tokens.length) return { row, score: -1 };
      const literal = q.toLowerCase();
      const exact =
        row.slug.split('/').at(-1) === literal ||
        row.title.toLowerCase() === literal;
      let score = row.names.includes(tokens.join(' ')) ? 1000 : 0;
      if (exact) score += 2000;
      for (const t of tokens) {
        if (row.head.has(t)) score += 12;
        else if (row.body.has(t)) score += 3;
        else if (t.length >= 4 && [...row.head].some((w) => w.startsWith(t)))
          score++;
        else return { row, score: -1 };
      }
      return { row, score };
    })
    .filter((m) => m.score >= 0)
    .sort((a, b) => b.score - a.score);
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const current = Math.min(pages, Math.max(1, Number.parseInt(page, 10) || 1));
  return {
    q,
    topic: group?.id ?? '',
    current,
    pages,
    total: matches.length,
    items: matches
      .slice((current - 1) * pageSize, current * pageSize)
      .map((m) => m.row),
  };
}
