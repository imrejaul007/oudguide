import { productTypeGroups } from '../data/product-type-taxonomy.ts';

export function normalizeProductTypeQuery(value: string) {
  return value.normalize('NFKD').toLowerCase().replace(/[\p{M}ـ]/gu, '').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}
export function findProductTypes(query: string, groupId = '') {
  const tokens = normalizeProductTypeQuery(query.slice(0, 160)).split(' ').filter(Boolean);
  return productTypeGroups.filter(group => !groupId || group.id === groupId).map(group => ({
    ...group,
    types: group.types.filter(type => {
      const text = normalizeProductTypeQuery([type.en, type.ar, type.id, group.en, group.ar].join(' '));
      return tokens.every(token => text.includes(token));
    }),
  })).filter(group => group.types.length);
}
export function productTaxonomyResponse(query = '', group = '') {
  const groups = findProductTypes(query, group);
  return {
    version: '2026-12-14',
    scope: 'Independent editorial classification, not inventory, offers, verified origin or application approval.',
    count: groups.reduce((sum, item) => sum + item.types.length, 0),
    groups: groups.map(({ id, en, ar, parent, types }) => ({ id, en, ar, relatedFamily: '/en/products/' + parent, types })),
  };
}
