const descriptions: Record<string, string> = {
  'al-mutalib-perfumes': 'بحسب إفادة المورد، تشمل منتجاته دهن العود الهندي والكمبودي المعتّق والعطور الزيتية ورقائق العود، بالجملة والتجزئة.',
  'hojai-artisan-alembics': 'يذكر المورد أنه يقطّر دهن عود آسام بالماء في أوعية نحاسية على الحطب ويعرض رقائق معتّقة من مزارع في هوجاي.',
  'koh-kong-agarwood-cooperative': 'تفيد التعاونية بأنها تنتج رقائق العود المزروع من نوع أكويلاريا كراسنا وتقطّر زيته بالبخار في مقاطعة كوه كونغ.',
  'borneo-gaharu-nusantara': 'يذكر المورد أنه ينتج ويصدّر رقائق العود والزيوت المقطرة بالماء في شرق كاليمانتان بإندونيسيا.',
  'najd-oud-heritage': 'يذكر المورد أنه يستورد ويوزّع أخشاب المروكي والكلاكاسي وعود آسام المعتّق والزيوت العطرية بالجملة في البطحاء بالرياض.',
};
export function supplierText(slug: string, en: string | undefined, ar: boolean) {
  return ar ? descriptions[slug] || 'اطلب من المورد وصف المواد المتاحة وأدلة منشئها.' : en;
}
const materials: Record<string, string> = {
  'Oud wood': 'خشب العود', 'Oud oil': 'دهن العود', 'Perfume oil': 'زيت عطري',
  'Finished perfume': 'عطر جاهز', 'Bakhoor/incense': 'بخور',
};
export function materialLabel(name: string, ar: boolean) {
  return ar ? materials[name] || name : name;
}

export function minimumLabel(value: string, ar: boolean) {
  if (!ar) return value;
  return value.replace(/\bwood\b/gi, 'خشب عود').replace(/\bchips\b/gi, 'رقائق عود')
    .replace(/\boil\b/gi, 'دهن عود').replace(/\btolas?\b/gi, 'تولة')
    .replace(/(\d)\s*kg\b/gi, '$1 كغ').replace(/(\d)\s*g\b/gi, '$1 غ');
}
