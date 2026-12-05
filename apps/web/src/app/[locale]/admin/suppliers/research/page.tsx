import leads from '@/data/supplier-leads.json';
import { requireOperatorPage } from '@/lib/operator-auth';
import candidates from '@/data/supplier-candidates.json';
import { ResearchQueue } from '@/components/admin/research-queue';
export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Supplier research | Oud Guide',
  robots: { index: false, follow: false },
};
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  await requireOperatorPage(locale);
  return (
    <ResearchQueue
      ar={locale === 'ar'}
      candidates={candidates.map((c) => ({
        ...c,
        ...(Object.hasOwn(leads, c.id)
          ? leads[c.id as keyof typeof leads]
          : { kind: 'missing', lead: '', followUp: '', screened: '' }),
      }))}
    />
  );
}
