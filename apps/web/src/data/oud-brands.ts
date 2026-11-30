export const aromaOudCollection = 'https://aromasouq.shop/oud-agarwood';

export const oudBrands = [
  { slug: 'al-mutalib', name: 'Al Mutalib', spelling: 'Al Mutalib Royal Heritage', focus: 'Multi-origin oud and Dubai blends', focusAr: 'عود متعدد المناشئ وخلطات دبي', guide: 'al-mutalib-compare-oud-lots' },
  { slug: 'oudh-assam', name: 'Oudh Assam', focus: 'Hindi oud and Northeast India', focusAr: 'العود الهندي وشمال شرق الهند', guide: 'oudh-assam-hindi-oud-evaluation' },
  { slug: 'colaba-oud', name: 'Colaba Oud', spelling: 'Silani Ceylon Division', focus: 'Hindi and Sri Lankan Silani selections', focusAr: 'مختارات العود الهندي والسيلاني', guide: 'colaba-oud-hindi-silani-comparison' },
  { slug: 'silani-oud-island', name: 'Silani Oud Island', focus: 'Sri Lankan Silani oud', focusAr: 'عود سيلاني من سريلانكا', guide: 'colaba-oud-hindi-silani-comparison', catalog: false },
  { slug: 'nusantara-oudh', name: 'Nusantara Oudh', focus: 'Indonesian and Papuan selections', focusAr: 'مختارات إندونيسية وبابوية', guide: 'nusantara-jayapura-indonesian-papuan-oud' },
  { slug: 'jayapura-wood-atelier', name: 'Jayapura Wood Atelier', focus: 'Indonesian Papua selections', focusAr: 'مختارات بابوا الإندونيسية', guide: 'nusantara-jayapura-indonesian-papuan-oud' },
  { slug: 'al-majlis-oud', name: 'Al Majlis Oud', spelling: 'Cambodi Royal', focus: 'Cambodian-style oud selections', focusAr: 'مختارات العود بالطابع الكمبودي', guide: 'al-majlis-cambodian-oud' },
  { slug: 'siam-royal-oud', name: 'Siam Royal Oud', focus: 'Thai-style oud, including Trat', focusAr: 'عود بالطابع التايلاندي، بما فيه ترات', guide: 'siam-royal-trat-oud-sampling' },
  { slug: 'surma-forest-agarwood', name: 'Surma Forest Agarwood', focus: 'Sylhet and Barlekha catalog selections', focusAr: 'مختارات سيلهيت وبارليخا في الكتالوج', guide: 'surma-forest-sylhet-barlekha-oud' },
  { slug: 'tanah-malaya-oudh', name: 'Tanah Malaya Oudh', focus: 'Malaysian oud selections', focusAr: 'مختارات العود الماليزي', guide: 'tanah-malaya-oud-peninsula-sabah' },
  { slug: 'kachin-forest-reserves', name: 'Kachin Forest Reserves', focus: 'Myanmar-associated oud selections', focusAr: 'مختارات عود مرتبطة بميانمار', guide: 'kachin-forest-myanmar-oud-provenance' },
  { slug: 'mindanao-mountain-reserves', name: 'Mindanao Mountain Reserves', focus: 'Philippine-associated oud selections', focusAr: 'مختارات عود مرتبطة بالفلبين', guide: 'mindanao-leyte-philippine-oud' },
] satisfies Array<{
  slug: string;
  name: string;
  spelling?: string;
  focus: string;
  focusAr: string;
  guide: string;
  catalog?: false;
}>;
