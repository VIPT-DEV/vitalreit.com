import { getGlobal } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { Media } from '../Media';
import { SmartLink } from '../SmartLink';
import styles from './SiteBlock.module.css';

type Props = { section: { block: 'Investor Relations contact' | 'Leasing and tenant support' }; lang: Locale; id?: string };

/** A block edited once, in Global, and shown wherever this section is placed. */
export async function SiteBlock({ section, lang, id }: Props) {
  const global = await getGlobal(lang);
  if (!global) return null;

  if (section.block === 'Leasing and tenant support') {
    return (
      <section className="section" id={id}>
        <ul className={`container ${styles.cards}`}>
          {global.supportCards.map((card, i) => (
            <li key={i} className={styles.card}>
              <h2>{card.title}</h2>
              {card.text && <p>{card.text}</p>}
              {card.link && <SmartLink link={card.link} lang={lang} arrow className="link-arrow" />}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const ir = global.irContact;
  if (!ir) return null;
  return (
    <section className="section" id={id}>
      <div className={`container ${styles.contact}`}>
        <div>
          {ir.heading && <h2>{ir.heading}</h2>}
          {ir.intro && <p>{ir.intro}</p>}
          <p className={styles.contactLinks}>
            {ir.email && <a className="link-arrow" href={`mailto:${ir.email}`}>{ir.email}</a>}
            {ir.phone && <a className="link-arrow" href={`tel:${ir.phone.replace(/[^\d+]/g, '')}`}>{ir.phone}</a>}
          </p>
        </div>
        {ir.person && (
          <div className={styles.person}>
            <Media media={ir.person.photo} lang={lang} alt={ir.person.name} className={styles.photo} />
            <strong>{ir.person.name}</strong>
            {ir.person.title && <span className={styles.personTitle}>{ir.person.title}</span>}
          </div>
        )}
      </div>
    </section>
  );
}
