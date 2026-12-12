import { getLatestResults } from '@/lib/content';
import { t, type Locale } from '@/lib/i18n';
import { fileHref } from '@/lib/strapi';
import type { SectionOf } from '@/lib/types';
import { SmartLink } from '../SmartLink';
import { SectionHead } from './SectionHead';
import styles from './LatestResults.module.css';

type Props = { section: SectionOf<'sections.latest-results'>; lang: Locale; id?: string };

/**
 * The latest quarter's results documents ("Q3 2026 Results"). Each row names a document type; the site finds that
 * quarter's file in Reports & Filings. The webcast row links the results call from Investor Events.
 * Leave the heading empty in Strapi to show "Q3 2026 Results" with the current quarter filled in.
 */
export async function LatestResults({ section, lang, id }: Props) {
  const words = t(lang);
  const ids = section.rows.flatMap((r) => (r.reportType ? [r.reportType.documentId] : []));
  const results = await getLatestResults(lang, ids);
  const heading = section.heading || (results ? `${results.quarter} ${results.year} ${words.results}` : words.results);
  const rows = section.rows.flatMap((row) => {
    if (row.isWebcast) {
      const url = results?.webcast?.webcastUrl;
      return url ? [{ row, link: { label: words.watchWebcast, url, openInNewTab: true } }] : [];
    }
    const doc = results?.documents.find((d) => d.reportType?.documentId === row.reportType?.documentId);
    const url = doc && fileHref({ file: doc.file, url: doc.externalUrl });
    return url ? [{ row, link: { label: words.download, url } }] : [];
  });
  return (
    <section className="section" id={id}>
      <div className="container">
        <SectionHead heading={heading} link={section.link} lang={lang} />
        {rows.length ? (
          <ul className={styles.list}>
            {rows.map(({ row, link }) => (
              <li key={row.id} className={styles.item}>
                <span className={styles.label}>{row.label}</span>
                <SmartLink link={link} lang={lang} arrow className="link-arrow">
                  {link.label}<span className="visually-hidden"> {row.label}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
