import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';
import { Sections } from '@/components/sections/Sections';
import { getContact } from '@/lib/content';
import { isEnabledLocale } from '@/lib/i18n';

/** /contact, from the Contact single type (5.0 wireframe): the form, Investor Relations contact and map, as sections. */
export async function generateMetadata({ params }: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) return {};
  const page = await getContact(lang);
  if (!page) return {};
  // Only set keys that have a value (see the homepage's page.tsx).
  const metadata: Metadata = { title: page.seo?.metaTitle || page.title };
  const description = page.seo?.metaDescription || page.intro;
  if (description) metadata.description = description;
  if (page.seo?.noindex) metadata.robots = { index: false };
  return metadata;
}

export default async function ContactPage({ params }: PageProps<'/[lang]/contact'>) {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) notFound();
  const page = await getContact(lang);
  // Not published yet in Strapi: a 404 rather than an empty page.
  if (!page) notFound();
  const sections = page.sections ?? [];
  // The wireframe has no page heading: the form's "Get in touch" is the h1. Without a form first, show the title.
  const startsWithHeading = ['sections.contact-form', 'sections.hero'].includes(sections[0]?.__component ?? '');
  return (
    <>
      {!startsWithHeading && <PageHeader title={page.title} intro={page.intro} lang={lang} />}
      <Sections sections={sections} lang={lang} startsPage={startsWithHeading} />
    </>
  );
}
