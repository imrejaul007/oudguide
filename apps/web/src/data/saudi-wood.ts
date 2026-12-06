// Cached public price tables inspected 6 December. Review date is not a stock check.
const weights = [12, 28, 36, 125, 250];
export const saudiListings = [
  {
    name: 'Hindi chips',
    ar: 'هندي شيبس',
    source:
      'https://al7adi15.com/products/%D8%B9%D9%88%D8%AF-%D8%B7%D8%A8%D9%8A%D8%B9%D9%8A-%D9%87%D9%86%D8%AF%D9%8A-%D8%B4%D9%8A%D8%A8%D8%B3',
    prices: [125, 275, 320, 1046, 1944],
  },
  {
    name: 'Hindi Salla',
    ar: 'هندي سلا',
    source:
      'https://al7adi15.com/products/%D8%B9%D9%88%D8%AF-%D8%B7%D8%A8%D9%8A%D8%B9%D9%8A-%D9%87%D9%86%D8%AF%D9%8A-%D8%B3%D9%84%D8%A7',
    prices: [125, 275, 320, 1046, 1944],
  },
  {
    name: 'Hindi Mori',
    ar: 'هندي موري',
    source:
      'https://al7adi15.com/products/%D8%B9%D9%88%D8%AF-%D8%B7%D8%A8%D9%8A%D8%B9%D9%8A-%D9%87%D9%86%D8%AF%D9%8A-%D9%85%D9%88%D8%B1%D9%8A',
    prices: [244, 552, 710, 1969, 3925],
  },
  {
    name: 'Merauke Asghoun',
    ar: 'مروكي أصغون',
    source:
      'https://al7adi15.com/products/%D8%B9%D9%88%D8%AF-%D8%B7%D8%A8%D9%8A%D8%B9%D9%8A-%D9%85%D8%B1%D9%88%D9%83%D9%8A-%D8%A7%D8%B5%D8%BA%D9%88%D9%86',
    prices: [269, 609, 789, 2729, 5449],
  },
];
export const saudiRows = saudiListings.flatMap((item) =>
  weights.map((grams, i) => ({
    reviewed: '2026-12-06',
    market: 'SA',
    currency: 'SAR',
    seller: 'Al Hadi',
    product: item.name,
    productAr: item.ar,
    grams,
    price: item.prices[i],
    perGram: Number((item.prices[i] / grams).toFixed(4)),
    availability: 'Unknown',
    basis: 'Cached retail asking price, delivery excluded',
    source: item.source,
  })),
);
