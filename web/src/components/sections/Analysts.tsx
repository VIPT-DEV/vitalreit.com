import type { Locale } from '@/lib/i18n';
import type { SectionOf } from '@/lib/types';
import { Media } from '../Media';
import { SectionHead } from './SectionHead';
import styles from './Analysts.module.css';

type Props = { section: SectionOf<'sections.analysts'>; lang: Locale; id?: string };

/** Firms and analysts covering Vital, in the order listed, in two columns. */
export function Analysts({ section, lang, id }: Props) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <SectionHead heading={section.heading} intro={section.intro} lang={lang} />
        <ul className={styles.list}>
          {section.analysts.map((a) => (
            <li key={a.id} className={styles.item}>
              <Media media={a.logo} lang={lang} alt={a.firm} className={styles.logo} />
              <span className={styles.firm}>
                {a.url ? <a href={a.url} target="_blank" rel="noopener noreferrer">{a.firm}</a> : a.firm}
              </span>
              {a.analyst && <span className={styles.analyst}>{a.analyst}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
