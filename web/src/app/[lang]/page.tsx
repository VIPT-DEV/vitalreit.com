import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Sections } from '@/components/sections/Sections';
import { getHomepage } from '@/lib/content';
import { isEnabledLocale } from '@/lib/i18n';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) return {};
  const seo = (await getHomepage(lang))?.seo;
  // Only set keys that have a value: in testing (Next 16.4), returning keys set to undefined dropped all of the page's metadata.
  const metadata: Metadata = {};
  if (seo?.metaTitle) metadata.title = { absolute: seo.metaTitle }; // otherwise the site name alone
  if (seo?.metaDescription) metadata.description = seo.metaDescription;
  if (seo?.noindex) metadata.robots = { index: false };
  return metadata;
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) notFound();
  const page = await getHomepage(lang);
  // Not published yet in Strapi: a 404 rather than an empty page.
  if (!page) notFound();
  return <Sections sections={page.sections ?? []} lang={lang} />;
}
