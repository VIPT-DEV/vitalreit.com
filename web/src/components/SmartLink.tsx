import NextLink from 'next/link';
import { localizeHref, type Locale } from '@/lib/i18n';
import type { Link } from '@/lib/types';
import { ArrowDown, ArrowRight, ArrowUpRight } from './Icons';

const isExternal = (url: string) => /^https?:\/\//.test(url);
/** Not a page of this site: email, phone and calendar links are plain links. */
const isOtherScheme = (url: string) => /^(mailto|tel|data):/.test(url);
const isDownload = (link: Link) =>
  /\.(pdf|xlsx?|docx?|pptx?|zip|csv)$/i.test(link.url) || link.url.includes('/uploads/') || /^(download|télécharger)/i.test(link.label);
/** "#tax-information": a jump to a section further down the page. */
const isOnPage = (url: string) => url.startsWith('#');

/**
 * A link from Strapi: internal paths get the language prefix; external ones open as configured.
 * With arrow, it gets the icon the wireframes use: ↓ downloads or jumps down the page, ↗ leaves the site, → otherwise.
 */
export function SmartLink({ link, lang, children, className, arrow, current }: {
  link: Link; lang: Locale; children?: React.ReactNode; className?: string; arrow?: boolean;
  /** Marks the link as the page you're on ('page') or the section it's in ('true'). */
  current?: 'page' | 'true';
}) {
  const external = isExternal(link.url);
  const Icon = isDownload(link) || isOnPage(link.url) ? ArrowDown : external || link.openInNewTab ? ArrowUpRight : ArrowRight;
  const content = <>{children ?? link.label}{arrow && <Icon />}</>;
  if (external || link.openInNewTab || isOtherScheme(link.url) || isOnPage(link.url)) {
    return (
      <a href={localizeHref(link.url, lang)} className={className} aria-current={current}
        target={link.openInNewTab ? '_blank' : undefined} rel={link.openInNewTab ? 'noopener noreferrer' : undefined}>
        {content}
      </a>
    );
  }
  return <NextLink href={localizeHref(link.url, lang)} className={className} aria-current={current}>{content}</NextLink>;
}
