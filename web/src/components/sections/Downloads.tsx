import { t, type Locale } from '@/lib/i18n';
import { fileHref } from '@/lib/strapi';
import type { Download, SectionOf } from '@/lib/types';
import { Plus } from '../Icons';
import { SmartLink } from '../SmartLink';
import { SectionHead } from './SectionHead';
import styles from './Downloads.module.css';

type Props = { section: SectionOf<'sections.downloads'>; lang: Locale; id?: string };

function DownloadLink({ item, lang, label }: { item: Download | { file?: Download['file']; url?: string | null }; lang: Locale; label: string }) {
  const href = fileHref(item);
  if (!href) return <span className={styles.missing}>{label}</span>;
  return <SmartLink link={{ label, url: href }} lang={lang} arrow className="link-arrow" />;
}

/**
 * Document downloads. With a highlighted document (Sustainability), it sits on a grey panel on the left and the
 * groups on the right; without one (Governance), the links fill two columns.
 */
export function Downloads({ section, lang, id }: Props) {
  const words = t(lang);
  const { highlight } = section;
  const groups = section.groups.filter((g) => g.items.length);
  return (
    <section className="section" id={id}>
      <div className="container">
        <SectionHead heading={section.heading} intro={section.intro} lang={lang} />
        <div className={highlight ? styles.withHighlight : undefined}>
          {highlight && (
            <div className={styles.highlight}>
              <h3 className={styles.highlightTitle}>{highlight.title}</h3>
              {highlight.text && <p className={styles.highlightText}>{highlight.text}</p>}
              <DownloadLink item={highlight} lang={lang} label={`${words.download} ${highlight.title}`} />
              {!!highlight.otherEditions?.length && (
                <details className={styles.editions}>
                  <summary className="link-arrow">{words.otherEditions} <Plus /></summary>
                  <ul>{highlight.otherEditions.map((d, i) => <li key={i}><DownloadLink item={d} lang={lang} label={d.label} /></li>)}</ul>
                </details>
              )}
            </div>
          )}
          <div className={styles.groups}>
            {groups.map((group) => (
              <div key={group.id}>
                {group.title && <h3 className={styles.groupTitle}>{group.title}</h3>}
                <ul className={highlight ? styles.list : `${styles.list} ${styles.twoColumns}`}>
                  {group.items.map((d, i) => <li key={i} className={styles.item}><DownloadLink item={d} lang={lang} label={d.label} /></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
