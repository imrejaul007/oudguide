import type { Article } from '../data/articles/types.ts';
import { articlePath, articleSummary, articleTitle } from './articles.ts';

/** Only card fields cross the server/client boundary; article bodies stay on the server. */
export interface ArticlePreview {
  slug: string;
  href: string;
  title: string;
  summary: string;
  reviewedOn?: string;
}

export function homeArticlePreviews(articles: Article[], locale: string): ArticlePreview[] {
  return articles
    .filter((article) => article.state === 'reviewed' && article.kind !== 'hub')
    .slice(0, 6)
    .map((article) => ({
      slug: article.slug,
      href: articlePath(locale, article.slug),
      title: articleTitle(article, locale),
      summary: articleSummary(article, locale),
      reviewedOn: article.reviewedOn,
    }));
}
