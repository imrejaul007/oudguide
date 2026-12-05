import type { Metadata } from 'next';
import Link from 'next/link';
import { requireOperatorPage } from '@/lib/operator-auth';
import { AdminIntakeClient } from '@/components/admin/admin-intake-client';

export const dynamic='force-dynamic';
export const metadata: Metadata = {title:'Private Review Queue | OudGuide',robots:{index:false,follow:false}};

export default async function AdminReviewsPage({params}:{params:Promise<{locale:string}>}){
  const {locale}=await params;
  await requireOperatorPage(locale);
  const isAr=locale==='ar';
  return <main className="section"><div className="container" style={{maxWidth:980}}>
    <div className="masthead"><div className="masthead-inner">
      <span className="eyebrow">{isAr?'مساحة المشغّل':'Operator only'}</span>
      <h1>{isAr?'الطلبات الخاصة ومراجعة المشاركات':'Private requests and community moderation'}</h1>
      <p className="hero-lead">{isAr?'لا تُعرض البيانات الخاصة إلا بعد فتح طلب مُعيّن، ويُسجّل الاطلاع.':'Private details remain hidden until an individual request is opened and access is audited.'}</p>
      <Link className="btn btn-outline btn-sm" href={`/${locale}/admin`}>{isAr?'العودة للإدارة':'Back to dashboard'}</Link>
    </div></div>
    <AdminIntakeClient isAr={isAr}/>
  </div></main>;
}
