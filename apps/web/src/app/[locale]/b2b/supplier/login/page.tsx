import type { Metadata } from 'next';

import { SupplierLoginForm } from '@/components/b2b/supplier-login-form';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
  const ar=(await params).locale==='ar';
  return {
  title: ar ? 'تسجيل دخول المورّدين' : 'Supplier Sign In',
  description: ar ? 'الدخول إلى لوحة المورّد في دليل العود.' : 'Sign in to the OudGuide supplier console.',
  robots: { index: false, follow: false },
};
}

export default async function B2bSupplierLoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  void params;
  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 560 }}>
        <div className="card-frame" style={{ padding: 32 }}>
          <SupplierLoginForm />
        </div>
      </div>
    </div>
  );
}
