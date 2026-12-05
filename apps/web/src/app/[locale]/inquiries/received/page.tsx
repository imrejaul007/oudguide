import { buildMetadata } from '@/lib/metadata';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasIntakeReceipt } from '@/lib/intake-receipt';

export const dynamic = 'force-dynamic';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params;
 return buildMetadata({
   path: `/${locale}/inquiries/received`,
   locale,
   noindex: true,
   title: locale==='ar'?'إيصال طلب التوريد':'Wholesale inquiry receipt',
   description: locale==='ar'?'إيصال خاص بطلب التوريد المرسل للمراجعة اليدوية.':'Private receipt for a sourcing request submitted for manual review.',
 });
}

export default async function ReceivedPage({params,searchParams}:{
  params:Promise<{locale:string}>;searchParams:Promise<{submitted?:string}>;
}){
  const {locale}=await params;
  const {submitted}=await searchParams;
  if (!await hasIntakeReceipt('rfq',submitted)) notFound();
  const isAr=locale==='ar';
  return <div className="section"><div className="container" style={{maxWidth:760}}>
    <section className="card-frame" style={{padding:34,marginTop:48}}>
      <span className="eyebrow">{isAr?'إيصال طلب التوريد':'Wholesale inquiry receipt'}</span>
      <h1 style={{marginTop:14}}>{isAr?'تم حفظ طلبك للمراجعة اليدوية':'Your inquiry is saved for manual review'}</h1>
      <p className="text-body" style={{marginTop:20}}>{isAr
        ? 'حُفظت تفاصيل طلبك في سجل خاص ومشفّر. لم نرسل رمز تحقق تلقائياً ولم ننقل بياناتك إلى أي مورد. قد يتواصل المشغّل معك للتحقق من الطلب قبل أي إجراء إضافي.'
        : 'Your complete requirement is stored in an encrypted private review queue. No automatic OTP was sent and no supplier has received your contact details. The operator may contact you to verify the request before any further action.'}</p>
      <p style={{marginTop:20,overflowWrap:'anywhere'}}><strong>{isAr?'رقم المرجع':'Reference'}:</strong> {submitted}</p>
      <Link className="btn btn-outline btn-sm" href={`/${locale}/`} style={{marginTop:24}}>{isAr?'الرئيسية':'Return to OudGuide'}</Link>
    </section>
  </div></div>;
}
