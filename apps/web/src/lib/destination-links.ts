import { articlePath, getArticle, isIndexableInLocale } from './articles.ts';

const services = [
  ['fragrance-oils', 'Fragrance oil samples', 'عيّنات الزيوت العطرية'],
  ['wholesale-perfumes', 'Wholesale perfume', 'العطور بالجملة'],
  ['white-label-perfume', 'White label perfume', 'عطور بعلامتك التجارية'],
  ['perfume-manufacturing', 'Custom manufacturing', 'تصنيع العطور حسب الطلب'],
];

export function destinationLinks(slug: string, locale: string) {
  const match = /^(buying\/in\/[^/]+)(?:\/[^/]+)?$/.exec(slug);
  if (!match) return [];
  const parent = match[1];
  const targets = [
    [parent, 'Country buying guide', 'دليل الشراء في البلد'],
    ...services.map(([suffix, en, ar]) => [parent + '/' + suffix, en, ar]),
  ];
  return targets.flatMap(([target, en, ar]) => {
    if (target === slug) return [];
    const record = getArticle(target);
    const lang = isIndexableInLocale(record, locale) ? locale : 'en';
    if (!isIndexableInLocale(record, lang)) return [];
    return [{
      href: articlePath(lang, target), lang,
      label: locale === 'ar' ? ar + (lang === 'en' ? ' (بالإنجليزية)' : '') : en,
    }];
  });
}
