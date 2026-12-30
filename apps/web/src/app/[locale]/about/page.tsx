import { SearchPage } from '@/components/search-page';
import Link from 'next/link';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { policyPageFor } from '@/lib/copy/policy-pages';
import { PolicyPageView } from '@/components/policy/policy-page';

/**
 * About OudGuide: what the site is, who runs it, and what it does not claim.
 *
 * The wording lives in `lib/copy/policy-pages.ts`, so that the eleven
 * policy pages cannot describe the same rule in eleven different ways,
 * and so that the Arabic is reviewed in one file rather than eleven.
 *
 * This page states what the site actually does. Where a decision has
 * not been approved — the operating entity, the retention periods, the
 * tax treatment, the renewal terms, the price of a supplier
 * introduction — the page names the constraint rather than publishing a
 * policy that does not exist.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const page = policyPageFor('about');
  const isAr = locale === 'ar';

  return buildMetadata({
    path: `/${locale}/${page.path}`,
    title: isAr ? page.title.ar : page.title.en,
    description: isAr ? page.description.ar : page.description.en,
    locale,
    alternateLocalePath: `/${locale === 'ar' ? 'en' : 'ar'}/${page.path}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = policyPageFor('about');

  return <>
      <SearchPage locale={locale} metadata={await generateMetadata({params})} kind="AboutPage" />
    <PolicyPageView page={page} locale={locale} />
    <nav className="container cluster" style={{gap:16,paddingBottom:36}} aria-label={locale==='ar'?'روابط ذات صلة':'Related pages'}>
      <Link className="btn btn-primary" href={`/${locale}/services`}>{locale==='ar'?'جميع الخدمات':'Explore services'}</Link>
      <Link href={`/${locale}/about/ownership`}>{locale==='ar'?'الملكية والعلاقات التجارية':'Ownership and referrals'}</Link>
      <Link href={`/${locale}/contact`}>{locale==='ar'?'تواصل معنا':'Contact us'}</Link>
    </nav>
  </>;
}
