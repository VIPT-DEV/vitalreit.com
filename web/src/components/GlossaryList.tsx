import type { Locale } from '@/lib/i18n';
import { slugify } from '@/lib/text';
import type { GlossaryTerm } from '@/lib/types';
import { RichText } from './RichText';
import styles from './GlossaryList.module.css';

/** Every term A to Z (6.6 wireframe): the term on the left, its definition on the right. Each term has an anchor, e.g. /glossary#leverage. */
export function GlossaryList({ terms, lang }: { terms: GlossaryTerm[]; lang: Locale }) {
  if (!terms.length) return null;
  return (
    <section className="section">
      <div className="container">
        <dl className={styles.list}>
          {terms.map((item) => (
            <div key={item.documentId} id={slugify(item.term)} className={styles.row}>
              <dt className={styles.term}>{item.term}</dt>
              <dd><RichText blocks={item.definition} lang={lang} className={styles.definition} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
