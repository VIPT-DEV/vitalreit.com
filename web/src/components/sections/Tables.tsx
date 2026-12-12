import { t, type Locale } from '@/lib/i18n';
import { fileHref } from '@/lib/strapi';
import type { SectionOf, Table } from '@/lib/types';
import { Mail, Minus, Plus } from '../Icons';
import { RichText } from '../RichText';
import { SmartLink } from '../SmartLink';
import styles from './Tables.module.css';

type Props = { section: SectionOf<'sections.tables'>; lang: Locale; id?: string };

function TableBlock({ table, lang }: { table: Table; lang: Locale }) {
  const href = table.download && fileHref(table.download);
  return (
    <div className={styles.table}>
      <table>
        <caption className={styles.caption}>{table.title}</caption>
        <tbody>
          {table.rows.map((row, i) => <tr key={i}><th scope="row">{row.label}</th><td>{row.value}</td></tr>)}
        </tbody>
      </table>
      {href && table.download && <SmartLink link={{ label: table.download.label, url: href }} lang={lang} arrow className={`link-arrow ${styles.download}`} />}
    </div>
  );
}

/**
 * Text and tables, e.g. tax information. The first table is shown and the rest are folded under the "more" label
 * ("Browse previous tax years"). The optional card sits beside the tables.
 */
export function Tables({ section, lang, id }: Props) {
  const [first, ...rest] = section.tables;
  const card = section.card;
  const isEmail = card?.link?.url.startsWith('mailto:');
  return (
    <section className="section" id={id}>
      <div className="container">
        {section.heading && <div className="section-head"><h2>{section.heading}</h2></div>}
        <RichText blocks={section.body} lang={lang} className={styles.body} />
        <div className={styles.grid}>
          <div>
            {first && <TableBlock table={first} lang={lang} />}
            {!!rest.length && (
              <details className={styles.more}>
                <summary className={styles.moreToggle}>
                  {section.moreLabel || t(lang).showMore}
                  <span className={styles.toggleIcon} aria-hidden="true"><Plus className={styles.plus} /><Minus className={styles.minus} /></span>
                </summary>
                {rest.map((table, i) => <TableBlock key={i} table={table} lang={lang} />)}
              </details>
            )}
          </div>
          {card && (
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              {card.text && <p className={styles.cardText}>{card.text}</p>}
              {card.link && (
                <SmartLink link={card.link} lang={lang} className="button">
                  {isEmail && <Mail />}{card.link.label}
                </SmartLink>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
