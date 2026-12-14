import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GlossaryList } from '@/components/GlossaryList';
import { LeadershipGroups } from '@/components/LeadershipGroups';
import { PageHeader } from '@/components/PageHeader';
import { Sections } from '@/components/sections/Sections';
import { SubNav } from '@/components/SubNav';
import { getGlobal, getGlossaryTerms, getLeadershipGroups, getPageByPath, getPagePaths } from '@/lib/content';
import { isEnabledLocale, t, type Locale } from '@/lib/i18n';
import type { Page } from '@/lib/types';
import styles from './page.module.css';

/**
 * Every page made in Strapi's Page type, at its path (/about, /investors/governance…).
 * The page's template decides the layout: Sections pages show their sections; Legal pages a centred text column.
 * Leadership adds the leadership groups, Glossary the terms. Other templates with their own data
 * (News listing, Property search…) are built in later phases; until then they show their title, intro and any sections.
 */

// Paths are lowercase words joined by hyphens (the same rule Strapi enforces), so anything else is a 404 without asking Strapi.
const SEGMENT = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Templates whose own data is shown; the rest get a note in development. */
const BUILT: Page['template'][] = ['Sections', 'Legal', 'Leadership', 'Glossary'];

async function load(params: Promise<{ lang: string; path: string[] }>): Promise<{ lang: Locale; page: Page; path: string } | null> {
  const { lang, path } = await params;
  if (!isEnabledLocale(lang) || !path.every((s) => SEGMENT.test(s))) return null;
  const pagePath = `/${path.join('/')}`;
  const page = await getPageByPath(lang, pagePath);
  return page ? { lang, page, path: pagePath } : null;
}

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  const paths = isEnabledLocale(params.lang) ? await getPagePaths(params.lang) : [];
  // Next needs at least one path to build ahead of time; pages added later are built on their first visit.
  return paths.length ? paths.map((p) => ({ path: p.slice(1).split('/') })) : [{ path: ['about'] }];
}

export async function generateMetadata({ params }: PageProps<'/[lang]/[...path]'>): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { page } = found;
  // Only set keys that have a value (see the homepage's page.tsx).
  const metadata: Metadata = { title: page.seo?.metaTitle || page.title };
  const description = page.seo?.metaDescription || page.intro;
  if (description) metadata.description = description;
  if (page.seo?.noindex) metadata.robots = { index: false };
  return metadata;
}

export default async function StrapiPage({ params }: PageProps<'/[lang]/[...path]'>) {
  const found = await load(params);
  if (!found) notFound();
  const { lang, page, path } = found;
  const sections = page.sections ?? [];
  const global = await getGlobal(lang);
  const subNav = <SubNav menu={global?.mainMenu ?? []} path={path} lang={lang} />;

  if (page.template === 'Legal') {
    return (
      <>
        {subNav}
        <div className={styles.legal}>
          <PageHeader title={page.title} intro={page.intro} lastUpdated={page.lastUpdated} centred lang={lang} />
          <Sections sections={sections} lang={lang} startsPage={false} />
        </div>
      </>
    );
  }

  // A page that starts with a Hero uses it as its heading; otherwise the page's title and intro.
  const startsWithHero = sections[0]?.__component === 'sections.hero';
  const [groups, terms] = await Promise.all([
    page.template === 'Leadership' ? getLeadershipGroups(lang) : [],
    page.template === 'Glossary' ? getGlossaryTerms(lang) : [],
  ]);
  return (
    <>
      {subNav}
      {!startsWithHero && <PageHeader title={page.title} intro={page.intro} split={page.template === 'Glossary'} lang={lang} />}
      {page.template === 'Leadership' && <LeadershipGroups groups={groups} lang={lang} />}
      {page.template === 'Glossary' && <GlossaryList terms={terms} lang={lang} />}
      {!BUILT.includes(page.template) && process.env.NODE_ENV === 'development' && (
        <p className="section container"><em>{t(lang).templateComing.replace('{template}', page.template)}</em></p>
      )}
      <Sections sections={sections} lang={lang} startsPage={startsWithHero} />
    </>
  );
}
