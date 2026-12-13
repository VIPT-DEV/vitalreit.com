import { getGlobal } from '@/lib/content';
import { t, type Locale } from '@/lib/i18n';
import { Mail, Phone } from '../Icons';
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

  // Investor Relations contact (3.0 Investors and 5.0 Contact wireframes): a grey panel, the person, and email and call buttons.
  const ir = global.irContact;
  if (!ir) return null;
  const words = t(lang);
  return (
    <section className="section" id={id}>
      <div className="container">
        <div className={styles.contact}>
          {ir.heading && <h2>{ir.heading}</h2>}
          {ir.intro && <p className={styles.contactIntro}>{ir.intro}</p>}
          <div className={styles.person}>
            {ir.person && <Media media={ir.person.photo} lang={lang} alt={ir.person.name} className={styles.photo} />}
            <div>
              {ir.person && <p className={styles.personName}>{ir.person.name}</p>}
              {ir.person?.title && <p className={styles.personTitle}>{ir.person.title}</p>}
              <p className={styles.contactLinks}>
                {ir.email && <a className="button" href={`mailto:${ir.email}`}><Mail />{words.emailInvestorRelations}</a>}
                {ir.phone && <a className="button-secondary" href={`tel:${ir.phone.replace(/[^\d+]/g, '')}`}><Phone />{words.call} {ir.phone}</a>}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
