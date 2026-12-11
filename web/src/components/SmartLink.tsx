import NextLink from 'next/link';
import { localizeHref, type Locale } from '@/lib/i18n';
import type { Link } from '@/lib/types';

/** A link from Strapi: internal paths get the language prefix; external ones open as configured. */
export function SmartLink({ link, lang, children }: { link: Link; lang: Locale; children?: React.ReactNode }) {
  const label = children ?? link.label;
  const external = /^https?:\/\//.test(link.url);
  if (external || link.openInNewTab) {
    return (
      <a href={localizeHref(link.url, lang)} target={link.openInNewTab ? '_blank' : undefined} rel={link.openInNewTab ? 'noopener noreferrer' : undefined}>
        {label}
      </a>
    );
  }
  return <NextLink href={localizeHref(link.url, lang)}>{label}</NextLink>;
}
