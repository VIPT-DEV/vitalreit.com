import NextLink from 'next/link';
import { ENABLED_LOCALES, localizeHref, t, type Locale } from '@/lib/i18n';
import type { Global } from '@/lib/types';
import { SmartLink } from './SmartLink';

export function Header({ global, lang }: { global: Global | null; lang: Locale }) {
  const words = t(lang);
  return (
    <header>
      <a href="#content">{words.skipToContent}</a>
      <NextLink href={localizeHref('/', lang)}>{global?.siteName ?? 'Vital Infrastructure'}</NextLink>
      <nav aria-label={words.menu}>
        <ul>
          {global?.headerNav.map((link) => <li key={link.url}><SmartLink link={link} lang={lang} /></li>)}
        </ul>
      </nav>
      {/* Language switcher: hidden until a second language is enabled in src/lib/i18n.ts. */}
      {ENABLED_LOCALES.length > 1 && (
        <nav aria-label={words.language}>
          {ENABLED_LOCALES.map((l) => <NextLink key={l} href={localizeHref('/', l)} lang={l}>{l.toUpperCase()}</NextLink>)}
        </nav>
      )}
    </header>
  );
}
