import type { Locale } from '@/lib/i18n';
import type { Card, Link, Media as MediaType } from '@/lib/types';
import { Media } from '../Media';
import { SmartLink } from '../SmartLink';
import styles from './Hero.module.css';

type Props = {
  section: { heading: string; intro?: string; image?: MediaType | null; link?: Link | null; quickLinks: Card[] };
  lang: Locale;
  headingLevel: 1 | 2;
};

export function Hero({ section, lang, headingLevel }: Props) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <section className="section">
      <div className="container">
        <Heading className={styles.heading}>{section.heading}</Heading>
        {section.intro && <p className={styles.intro}>{section.intro}</p>}
        {section.link && <p className={styles.cta}><SmartLink link={section.link} lang={lang} arrow className="link-arrow" /></p>}
        <Media media={section.image} lang={lang} className={styles.media} />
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
