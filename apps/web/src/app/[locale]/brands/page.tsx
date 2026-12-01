import { notFound, permanentRedirect } from 'next/navigation';
import { isSupportedLocale } from '@/lib/articles';

/** The former scope page has been replaced by the published brand directory. */
export default async function BrandsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  permanentRedirect(`/${locale}/directory/brands`);
}
