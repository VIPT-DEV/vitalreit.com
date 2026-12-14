import type { Metadata } from 'next';
import NextLink from 'next/link';
import { notFound } from 'next/navigation';
import { Close, SocialIcon } from '@/components/Icons';
import { LeadershipGroups } from '@/components/LeadershipGroups';
import { Media } from '@/components/Media';
import { RichText } from '@/components/RichText';
import { SubNav } from '@/components/SubNav';
import { getGlobal, getPerson, getPersonSlugs } from '@/lib/content';
import { isEnabledLocale, localizeHref, t, type Locale } from '@/lib/i18n';
import styles from './page.module.css';

/**
 * A leadership or trustee profile (1.1.X wireframe): name, title, LinkedIn and bio beside the photo,
 * then the group(s) the person belongs to. The wireframe shows it as a panel over the Leadership page;
 * for now it is a page of its own, so shared links and search engines work, and ⊗ goes back to the list.
 */
const LISTING = '/about/leadership-board';
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function load(params: Promise<{ lang: string; slug: string }>) {
  const { lang, slug } = await params;
  if (!isEnabledLocale(lang) || !SLUG.test(slug)) return null;
  const person = await getPerson(lang, slug);
  return person ? { lang: lang as Locale, person } : null;
}

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  const slugs = isEnabledLocale(params.lang) ? await getPersonSlugs(params.lang) : [];
  // Next needs at least one path to build ahead of time; people added later are built on their first visit.
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: 'bobby-julien' }];
}

export async function generateMetadata({ params }: PageProps<'/[lang]/about/leadership-board/[slug]'>): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { person } = found;
  // Only set keys that have a value (see the homepage's page.tsx).
  const metadata: Metadata = { title: person.seo?.metaTitle || person.name };
  const description = person.seo?.metaDescription || person.title;
  if (description) metadata.description = description;
  if (person.seo?.noindex) metadata.robots = { index: false };
  return metadata;
}

export default async function ProfilePage({ params }: PageProps<'/[lang]/about/leadership-board/[slug]'>) {
  const found = await load(params);
  if (!found) notFound();
  const { lang, person } = found;
  const words = t(lang);
  const global = await getGlobal(lang);
  return (
    <>
      <SubNav menu={global?.mainMenu ?? []} path={`${LISTING}/${person.slug}`} lang={lang} />
      <article className={styles.profile}>
        <div className={styles.text}>
          <NextLink href={localizeHref(LISTING, lang)} className={styles.close}>
            <Close /><span className="visually-hidden">{words.closeProfile}</span>
          </NextLink>
          <h1 className={styles.name}>{person.name}</h1>
          {person.title && <p className={styles.title}>{person.title}</p>}
          {person.linkedinUrl && (
            <a href={person.linkedinUrl} className={styles.linkedin} target="_blank" rel="noopener noreferrer">
              <SocialIcon platform="LinkedIn" /><span className="visually-hidden">{words.linkedinProfile}</span>
            </a>
          )}
          <RichText blocks={person.bio} lang={lang} className={styles.bio} />
        </div>
        <Media media={person.photo} lang={lang} alt={person.name} className={styles.photo} />
      </article>
      <LeadershipGroups groups={person.leadershipGroups} lang={lang} />
    </>
  );
}
