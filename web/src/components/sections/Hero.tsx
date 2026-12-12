import type { Locale } from '@/lib/i18n';
import type { Card, Link, Media as MediaType } from '@/lib/types';
import { Media } from '../Media';
import { SmartLink } from '../SmartLink';
import styles from './Hero.module.css';

type Props = {
  section: { heading: string; intro?: string; image?: MediaType | null; link?: Link | null; quickLinks: Card[] };
  lang: Locale;
  headingLevel: 1 | 2;
  id?: string;
};

/**
 * The big heading at the top of a page, with its intro, an optional link on the right and an optional wide image.
 * The image shows only once one is uploaded, so pages the wireframes draw without one (Careers, Investors) need nothing set.
 */
export function Hero({ section, lang, headingLevel, id }: Props) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <section className="section" id={id}>
      <div className="container">
        <div className={styles.head}>
          <div>
            <Heading className={styles.heading}>{section.heading}</Heading>
            {section.intro && <p className={styles.intro}>{section.intro}</p>}
          </div>
          {section.link && <SmartLink link={section.link} lang={lang} arrow className={`link-arrow ${styles.cta}`} />}
        </div>
        {section.image && <Media media={section.image} lang={lang} className={styles.media} />}
        {!!section.quickLinks?.length && (
          <ul className={styles.quickLinks}>
            {section.quickLinks.map((card, i) => (
              <li key={i} className={styles.quickLink}>
                <span className={styles.quickTitle}>{card.title}</span>
                {card.text && <p className={styles.quickText}>{card.text}</p>}
                {card.link && <SmartLink link={card.link} lang={lang} arrow className="link-arrow" />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
