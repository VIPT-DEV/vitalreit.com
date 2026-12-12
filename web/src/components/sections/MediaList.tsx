import type { Locale } from '@/lib/i18n';
import type { SectionOf } from '@/lib/types';
import { Media } from '../Media';
import { SmartLink } from '../SmartLink';
import { SectionHead } from './SectionHead';
import styles from './MediaList.module.css';

type Props = { section: SectionOf<'sections.media-list'>; lang: Locale; id?: string };

/** A list of short items beside one image ("Our focus across the care continuum"). */
export function MediaList({ section, lang, id }: Props) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <SectionHead heading={section.heading} intro={section.intro} link={section.link} lang={lang} />
        <div className={styles.grid}>
          <ul className={styles.list}>
            {section.items.map((item, i) => (
              <li key={i} className={styles.item}>
                <h3 className={styles.title}>{item.title}</h3>
                {item.text && <p className={styles.text}>{item.text}</p>}
                {item.link && <SmartLink link={item.link} lang={lang} arrow className="link-arrow" />}
              </li>
            ))}
          </ul>
          <Media media={section.image} lang={lang} className={styles.media} />
        </div>
      </div>
    </section>
  );
}
