import { cacheLife } from 'next/cache';

/**
 * Languages. English is served without a prefix (/about), other languages with one (/fr/about).
 * To switch French on: add 'fr' to ENABLED_LOCALES here and PREFIXED_LOCALES in src/proxy.ts, add the French locale
 * in Strapi, and give French pages <html lang="fr"> (the root layout in src/app/layout.tsx uses DEFAULT_LOCALE).
 */
export const DEFAULT_LOCALE = 'en';
export const ALL_LOCALES = ['en', 'fr'] as const;
export const ENABLED_LOCALES: readonly Locale[] = ['en'];

export type Locale = (typeof ALL_LOCALES)[number];

export const isEnabledLocale = (value: string): value is Locale => (ENABLED_LOCALES as readonly string[]).includes(value);

/** Adds the language prefix to an internal path: ("/about", "fr") → "/fr/about". External URLs are returned as they are. */
export function localizeHref(href: string, lang: Locale): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  if (lang === DEFAULT_LOCALE) return href;
  return href === '/' ? `/${lang}` : `/${lang}${href}`;
}

const DATE_LOCALES: Record<Locale, string> = { en: 'en-US', fr: 'fr-CA' };

/** Formats a Strapi date ("2026-10-15") the way the wireframes show it (10/15/2026). */
export function formatDate(value: string, lang: Locale): string {
  return new Date(`${value.slice(0, 10)}T00:00:00Z`).toLocaleDateString(DATE_LOCALES[lang], {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC',
  });
}

/** Words the site shows that don't come from Strapi. */
const DICTIONARY = {
  en: { skipToContent: 'Skip to content', menu: 'Main menu', openMenu: 'Open menu', closeMenu: 'Close menu', search: 'Search',
    previous: 'Previous', next: 'Next', footerMenu: 'Legal', social: 'Social media', language: 'Language',
    emailPlaceholder: 'Enter your email', signupComing: 'Sign-up opens soon.', notFoundTitle: 'Page not found',
    notFoundText: 'The page you were looking for doesn’t exist or has moved.', home: 'Go to the homepage', noNews: 'No news yet.',
    imagePlaceholder: 'Image to come' },
  fr: { skipToContent: 'Passer au contenu', menu: 'Menu principal', openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu', search: 'Recherche',
    previous: 'Précédent', next: 'Suivant', footerMenu: 'Mentions légales', social: 'Réseaux sociaux', language: 'Langue',
    emailPlaceholder: 'Votre courriel', signupComing: 'Inscription bientôt disponible.', notFoundTitle: 'Page introuvable',
    notFoundText: 'La page demandée n’existe pas ou a été déplacée.', home: 'Aller à l’accueil', noNews: 'Aucune nouvelle pour le moment.',
    imagePlaceholder: 'Image à venir' },
} satisfies Record<Locale, Record<string, string>>;

export const t = (lang: Locale) => DICTIONARY[lang];

/** The current year, for the copyright line. Cached for a day so pages can still be prerendered. */
export async function currentYear(): Promise<number> {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}

/** "© 2026 Vital Infrastructure…", or the year placed wherever the text says {year}. */
export function copyrightLine(text: string, year: number): string {
  return text.includes('{year}') ? `© ${text.replace('{year}', String(year))}` : `© ${year} ${text}`;
}
