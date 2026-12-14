import NextLink from 'next/link';
import { localizeHref, type Locale } from '@/lib/i18n';
import { slugify } from '@/lib/text';
import type { LeadershipGroup } from '@/lib/types';
import { Media } from './Media';
import styles from './LeadershipGroups.module.css';

/** Profiles live under the Leadership & trustees page, at a fixed path (see the profile route). */
export const profileHref = (slug: string, lang: Locale) => localizeHref(`/about/leadership-board/${slug}`, lang);

/**
 * The Leadership & trustees groups (1.1 wireframe): one block per group, four cards a row,
 * each card a photo (or grey box), name and title, linking to the profile.
 */
export function LeadershipGroups({ groups, lang }: { groups: LeadershipGroup[]; lang: Locale }) {
  return groups.filter((g) => g.members?.length).map((group) => (
    <section key={group.documentId} className="section" id={slugify(group.name)}>
      <div className="container">
        <h2 className={styles.heading}>{group.name}</h2>
        <ul className={styles.grid}>
          {group.members.map((person) => (
            <li key={person.slug}>
              <NextLink href={profileHref(person.slug, lang)} className={styles.card}>
                <Media media={person.photo} lang={lang} className={styles.photo} />
                <span className={styles.name}>{person.name}</span>
                {person.title && <span className={styles.title}>{person.title}</span>}
              </NextLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  ));
}
