export function publicCopy(input: unknown) {
  if (!input || typeof input !== 'object') return null;
  const data = input as Record<string, unknown>;
  const clean = (key: string, min: number, max: number) => {
    const s = typeof data[key] === 'string' ? data[key].trim() : '';
    if (
      s.length < min ||
      s.length > max ||
      /@|https?:|www\.|(?:\p{Nd}[\s().+-]*){8,}/iu.test(s)
    )
      return '';
    return s;
  };
  const headline = clean('headline', 5, 160),
    body = clean('body', 20, 4000),
    disclosure = clean('disclosure', 2, 250);
  return headline && body && disclosure ? { headline, body, disclosure } : null;
}
