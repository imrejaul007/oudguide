// Match a subject to an existing editorial illustration. Leave unrelated pages unillustrated.
const art = {
  'oud-wood': ['Agarwood heartwood', 'خشب العود الداخلي'],
  'oud-chip': ['Agarwood chips for incense', 'رقائق عود للبخور'],
  'dehn-al-oud': ['An oud oil vial', 'قارورة دهن العود'],
  'attar-still': ['A traditional distillation vessel', 'وعاء تقطير تقليدي'],
  'private-label': ['Perfume packaging and bottles', 'عبوات وزجاجات العطور'],
};
export function editorialImage(slug: string, ar: boolean) {
  let key: keyof typeof art | undefined;
  if (/private-label|white-label|perfume-manufacturing|packaging|wholesale-perfumes/.test(slug)) key = 'private-label';
  else if (/distill|extraction|attar|^production(\/|$)/.test(slug)) key = 'attar-still';
  else if (/chips?|bakhoor|burning|incense|maamoul/.test(slug)) key = 'oud-chip';
  else if (/oud-oil|dehn|dehnal|shelf-life|fragrance-oils|perfume-oils|mukhallat/.test(slug)) key = 'dehn-al-oud';
  else if (/^origins\/|agarwood|oud-wood|^oud-basics|sinking-grade/.test(slug)) key = 'oud-wood';
  if (!key) return null;
  const alt = art[key][ar ? 1 : 0];
  return { src: '/images/hero-' + key + '.svg', preview: '/previews/' + key + '.png', alt };
}
