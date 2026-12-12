import type { Locale } from '@/lib/i18n';
import type { SectionOf } from '@/lib/types';
import { Minus, Plus } from '../Icons';
import { RichText } from '../RichText';
import { SectionHead } from './SectionHead';
import styles from './Faq.module.css';

type Props = { section: SectionOf<'sections.faq'>; lang: Locale; id?: string };

/** Questions that open to show their answer. Built on <details>, so it works with the keyboard and without JavaScript. The first is open. */
export function Faq({ section, lang, id }: Props) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <SectionHead heading={section.heading} lang={lang} />
        <div className={styles.list}>
          {section.items.map((item, i) => (
            <details key={item.id} className={styles.item} open={i === 0}>
              <summary className={styles.question}>
                {item.question}
                <span className={styles.icon} aria-hidden="true"><Plus className={styles.plus} /><Minus className={styles.minus} /></span>
              </summary>
              <RichText blocks={item.answer} lang={lang} className={styles.answer} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
