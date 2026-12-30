import Link from 'next/link';
import { Leaf, Lock } from 'lucide-react';

export function Footer({ locale }: { locale: string }) {
  const isAr = locale === 'ar';

  const columns = [
    {
      title: isAr ? 'الموسوعة المعرفية' : 'Encyclopedia',
      links: [
        { href: `/${locale}/research`, label: isAr ? 'مركز الأبحاث' : 'Research Center' },
        { href: `/${locale}/faq`, label: isAr ? 'الأسئلة الشائعة' : 'FAQ Center' },
        { href: `/${locale}/guides/oud-basics/what-is-agarwood`, label: isAr ? 'ما هو العود؟' : 'What is Agarwood' },
        { href: `/${locale}/guides/sourcing/wild-and-cultivated-oud`, label: isAr ? 'البرّي والمستزرع' : 'Wild vs Plantation' },
        { href: `/${locale}/guides/production/oud-extraction-methods`, label: isAr ? 'طرق استخلاص دهن العود' : 'Oud extraction methods' },
        { href: `/${locale}/guides/trade/agarwood-documentation`, label: isAr ? 'لوائح سايتس' : 'CITES & Export Laws' },
        { href: `/${locale}/guides`, label: isAr ? 'كل الأدلة ←' : 'All Guides →' },
      ],
    },
    {
      title: isAr ? 'الدليل والأقاليم' : 'Origins & Directory',
      links: [
        { href: `/${locale}/directory`, label: isAr ? 'دليل المقطرين' : 'Distillers Directory' },
        { href: `/${locale}/directory/map`, label: isAr ? 'خريطة المنتجين' : 'Producer Map' },
        { href: `/${locale}/world`, label: isAr ? 'سجلّ 249 دولة وإقليماً' : '249 countries and territories' },
        { href: `/${locale}/market`, label: isAr ? 'سوق العود — نطاقات الأسعار' : 'Oud Market — Price Bands' },
        { href: `/${locale}/guides/origins/india/assam`, label: isAr ? 'الهند (أسام)' : 'Assam, India' },
        { href: `/${locale}/guides/origins/cambodia/koh-kong`, label: isAr ? 'كمبوديا (كوه كونغ)' : 'Koh Kong, Cambodia' },
      ],
    },
    {
      title: isAr ? 'للموردين والمشترين' : 'For Distillers & Buyers',
      links: [
        { href: `/${locale}/sourcing`, label: isAr ? 'مساعد التوريد' : 'Sourcing Assistant' },
        { href: `/${locale}/rfq`, label: isAr ? 'طلب توريد محايد' : 'Submit a Wholesale RFQ' },
        { href: `/${locale}/for-businesses/perfume-manufacturing`, label: isAr ? 'تصنيع العطور' : 'Perfume manufacturing' },
        { href: `/${locale}/for-businesses`, label: isAr ? 'إدارة ملف المورد' : 'Claim a business profile' },
        { href: `/${locale}/b2b`, label: isAr ? 'بوابة الجملة' : 'Wholesale Portal' },
        { href: `/${locale}/b2b/suppliers`, label: isAr ? 'واجهات المورّدين' : 'Supplier Storefronts' },
        { href: `/${locale}/partners/opportunities`, label: isAr ? 'بوابة الشركاء' : 'Partner Portal' },
        { href: `/${locale}/membership`, label: isAr ? 'شروط العضوية السنوية' : 'Annual membership terms' },
        { href: `/${locale}/shortlist`, label: isAr ? 'الموردون المحفوظون' : 'Saved suppliers' },
      ],
    },
    {
      title: isAr ? 'السياسات' : 'Policies',
      links: [
        { href: `/${locale}/services`, label: isAr ? 'جميع الخدمات' : 'All services' },
        { href: `/${locale}/about/ownership`, label: isAr ? 'الملكية والعلاقات التجارية' : 'Ownership and referrals' },
        { href: `/${locale}/contact`, label: isAr ? 'تواصل معنا' : 'Contact' },
        { href: `/${locale}/about`, label: isAr ? 'عن دليل العود' : 'About OudGuide' },
        { href: `/${locale}/editorial-policy`, label: isAr ? 'سياسة التحرير' : 'Editorial Policy' },
        { href: `/${locale}/verification`, label: isAr ? 'معنى شارات الملفات' : 'Profile Labels' },
        { href: `/${locale}/how-supplier-matching-works`, label: isAr ? 'كيف يعمل الربط' : 'How Matching Works' },
        { href: `/${locale}/accessibility`, label: isAr ? 'إمكانية الوصول' : 'Accessibility' },
      ],
    },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer-grid">
          {/* Brand block */}
          <div className="footer-brand-block">
            <div className="footer-brand-row">
              <div className="brand-mark">
                <img width={128} height={128} src="/logo.png" alt="OudGuide" />
              </div>
              <div>
                <span className="brand-name">OudGuide</span>
                <span className="brand-name-ar">· دَلِيلُ العُود</span>
              </div>
            </div>
            <p className="footer-lead">
              {isAr
                ? 'أدلة عن العود الطبيعي ودهن العود والعطور الشرقية، وسجل للموردين وخدمة لطلبات الجملة. يرتبط دليل العود بشركة المتالب للعطور في دبي.'
                : 'Oud guides, supplier records and wholesale introductions. OudGuide is related to Al Mutalib Perfumes in Dubai.'}
            </p>
            <div className="footer-col-trust">
              <span className="badge badge-glass"><Leaf size={11} /> {isAr ? 'دليل وثائق سايتس' : 'CITES documentation guide'}</span>
              <span className="badge badge-glass"><Lock size={11} /> {isAr ? 'بيانات الاتصال محجوبة افتراضياً' : 'Contact fields withheld by default'}</span>
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title} className="footer-col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} OudGuide · {isAr ? 'مرجع العود' : 'Agarwood reference'}
          </span>
          <div className="footer-meta">
            <Link href={`/${locale}/policies`}>{isAr ? 'الشروط والسياسات' : 'Policies'}</Link>
            <Link href={`/${locale}/privacy`}>{isAr ? 'الخصوصية' : 'Privacy'}</Link>
            <Link href={`/${locale}/corrections`}>{isAr ? 'تصحيحات' : 'Corrections'}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
