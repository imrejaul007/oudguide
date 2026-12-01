/** All shortlist controls use supplier slugs. Older ID entries remain readable. */
export const SHORTLIST_KEY = 'oudguide_shortlist';
export const SHORTLIST_EVENT = 'oudguide:shortlist-changed';

export function parseShortlist(raw: string | null): string[] {
  try {
    const value: unknown = JSON.parse(raw ?? '[]');
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter((entry): entry is string =>
      typeof entry === 'string' && entry.length > 0 && entry.length <= 200
    ))];
  } catch {
    return [];
  }
}

export function shortlistedProducers<T extends { id: string; slug: string }>(
  producers: T[],
  saved: readonly string[]
): T[] {
  const keys = new Set(saved);
  return producers.filter((producer) => keys.has(producer.slug) || keys.has(producer.id));
}

export function removeShortlistedProducer(
  saved: readonly string[],
  producer: { id: string; slug: string }
): string[] {
  return saved.filter((key) => key !== producer.slug && key !== producer.id);
}
