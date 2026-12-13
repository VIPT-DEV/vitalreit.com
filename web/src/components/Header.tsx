import NextLink from 'next/link';
import { ENABLED_LOCALES, localizeHref, t, type Locale } from '@/lib/i18n';
import type { Global, Link } from '@/lib/types';
import { Search } from './Icons';
import { MobileMenu } from './MobileMenu';
import { NavDropdown } from './NavDropdown';
import { SmartLink } from './SmartLink';
import styles from './Header.module.css';

export function Header({ global, lang }: { global: Global | null; lang: Locale }) {
  const words = t(lang);
  const menu = global?.mainMenu ?? [];
  const toMobile = (link: Link) => ({ label: link.label, href: localizeHref(link.url, lang), newTab: !!link.openInNewTab });
  return (
    <header className={styles.header}>
      <a href="#content" className="skip-link">{words.skipToContent}</a>
      <div className={`container ${styles.inner}`}>
        {/* Text wordmark until there's a logo file. */}
        <NextLink href={localizeHref('/', lang)} className={styles.logo}>{global?.siteName ?? 'Vital Infrastructure'}</NextLink>
        <nav aria-label={words.menu} className={styles.nav}>
          <ul className={styles.navList}>
            {menu.map((item) => (
              <li key={item.url}>
                {item.subLinks?.length ? (
                  <NavDropdown label={item.label}>
                    <ul>{item.subLinks.map((link) => <li key={link.url}><SmartLink link={link} lang={lang} className={styles.panelLink} /></li>)}</ul>
                  </NavDropdown>
                ) : <SmartLink link={item} lang={lang} className={styles.navLink} />}
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          {/* Language switcher: hidden until a second language is enabled in src/lib/i18n.ts. */}
          {ENABLED_LOCALES.length > 1 && (
            <nav aria-label={words.language} className={styles.languages}>
              {ENABLED_LOCALES.map((l) => <NextLink key={l} href={localizeHref('/', l)} lang={l}>{l.toUpperCase()}</NextLink>)}
            </nav>
          )}
          <NextLink href={localizeHref('/search', lang)} className={styles.iconButton}>
            <Search /><span className="visually-hidden">{words.search}</span>
          </NextLink>
          <MobileMenu
            items={menu.map((item) => ({ ...toMobile(item), subLinks: item.subLinks?.map(toMobile) ?? [] }))}
            search={localizeHref('/search', lang)}
            words={{ open: words.openMenu, close: words.closeMenu, menu: words.menu, back: words.back, search: words.search }}
          />
        </div>
      </div>
    </header>
  );
}
