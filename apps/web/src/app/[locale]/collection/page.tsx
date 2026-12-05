import { BuyerShell, buyerMeta } from '@/components/tools/buyer-shell';
import Journal from '@/components/tools/journal';
export const generateMetadata = buyerMeta('collection');
export default async function Collection({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <BuyerShell locale={locale} section="collection">
      <Journal ar={locale === 'ar'} />
    </BuyerShell>
  );
}
