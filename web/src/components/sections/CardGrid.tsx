import type { Locale } from '@/lib/i18n';
import type { SectionOf } from '@/lib/types';
import { SmartLink } from '../SmartLink';
import { SectionHead } from './SectionHead';
import styles from './CardGrid.module.css';

type Props = { section: SectionOf<'sections.card-grid'>; lang: Locale; id?: string };

/**
 * Cards with a heading, in one of three layouts (wireframes):
 * Cards = grey boxes in a row (Careers), Columns beside heading = text columns next to the heading (About),
 * List = stacked rows with dividers ("Why invest in Vital").
 */
export function CardGrid({ section, lang, id }: Props) {
  const cards = (
    <ul className={styles[section.layout === 'Cards' ? 'cards' : section.layout === 'List' ? 'list' : 'columns']}>
      {section.cards.map((card, i) => (
        <li key={i} className={styles.card}>
          <h3 className={styles.title}>{card.title}</h3>
          {card.text && <p className={styles.text}>{card.text}</p>}
          {card.link && <SmartLink link={card.link} lang={lang} arrow className="link-arrow" />}
        </li>
      ))}
    </ul>
  );
  if (section.layout === 'Columns beside heading') {
    return (
      <section className="section" id={id}>
        <div className={`container ${styles.beside}`}>
          <div>
            {section.heading && <h2 className={styles.besideHeading}>{section.heading}</h2>}
            {section.intro && <p className={styles.besideIntro}>{section.intro}</p>}
            {section.link && <p className={styles.besideLink}><SmartLink link={section.link} lang={lang} arrow className="link-arrow" /></p>}
          </div>
          {cards}
        </div>
      </section>
    );
  }
  return (
    <section className="section" id={id}>
      <div className="container">
        <SectionHead heading={section.heading} intro={section.intro} link={section.link} lang={lang} />
        {cards}
      </div>
    </section>
  );
}
