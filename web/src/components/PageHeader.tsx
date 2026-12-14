import { formatLongDate, t, type Locale } from '@/lib/i18n';
import styles from './PageHeader.module.css';

/**
 * A page's title and intro, for pages that don't start with a Hero section.
 * Legal pages show it centred, with the "Current as of" date (the Last updated field in Strapi).
 * Split puts the intro beside the title (Glossary wireframe).
 */
export function PageHeader({ title, intro, lastUpdated, centred, split, lang }: {
  title: string; intro?: string | null; lastUpdated?: string | null; centred?: boolean; split?: boolean; lang: Locale;
}) {
  return (
    <header className={`section ${centred ? styles.centred : ''}`}>
      <div className={`container ${split ? styles.split : ''}`}>
        {lastUpdated && <p className={styles.date}>{t(lang).currentAsOf} {formatLongDate(lastUpdated, lang)}</p>}
        <h1 className={styles.title}>{title}</h1>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
    </header>
  );
}
