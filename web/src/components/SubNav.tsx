import { t, type Locale } from '@/lib/i18n';
import { findMenuSection } from '@/lib/menu';
import type { MenuItem } from '@/lib/types';
import { SmartLink } from './SmartLink';
import styles from './SubNav.module.css';

/**
 * The bar under the header on pages that belong to a main menu item with sub-links
 * ("About us · About Vital · Leadership & trustees…"), with the current page underlined.
 * Shows nothing on other pages.
 */
export function SubNav({ menu, path, lang }: { menu: MenuItem[]; path: string; lang: Locale }) {
  const section = findMenuSection(menu, path);
  if (!section) return null;
  const { item, subLinks, current } = section;
  return (
    <nav aria-label={t(lang).sectionMenu.replace('{section}', item.label)} className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.title}>{item.label}</p>
        <ul className={styles.list}>
          {subLinks.map((link) => (
            <li key={link.url}>
              <SmartLink link={link} lang={lang} className={styles.link}
                current={link !== current ? undefined : link.url === path ? 'page' : 'true'} />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
