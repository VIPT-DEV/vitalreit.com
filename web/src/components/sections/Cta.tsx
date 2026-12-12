import type { Locale } from '@/lib/i18n';
import type { SectionOf } from '@/lib/types';
import { SmartLink } from '../SmartLink';
import styles from './Cta.module.css';

type Props = { section: SectionOf<'sections.cta'>; lang: Locale; id?: string };

/** A heading, short text and a button ("Build your career at Vital · View careers"). Boxed puts it on a grey panel. */
export function Cta({ section, lang, id }: Props) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <div className={`${styles.cta} ${section.style === 'Boxed' ? styles.boxed : ''}`}>
          <div>
            <h2 className={styles.heading}>{section.heading}</h2>
            {section.text && <p className={styles.text}>{section.text}</p>}
          </div>
          {section.link && <SmartLink link={section.link} lang={lang} className="button" arrow={/^https?:/.test(section.link.url) || section.link.openInNewTab} />}
        </div>
      </div>
    </section>
  );
}
