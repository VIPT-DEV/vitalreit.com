import type { Locale } from '@/lib/i18n';
import type { SectionOf } from '@/lib/types';
import { RichText } from '../RichText';
import styles from './RichTextSection.module.css';

type Props = { section: SectionOf<'sections.rich-text'>; lang: Locale; id?: string };

/** Free-form text in a readable column. On Legal pages the column is centred (see the page template). */
export function RichTextSection({ section, lang, id }: Props) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <RichText blocks={section.body} lang={lang} className={styles.body} />
      </div>
    </section>
  );
}
