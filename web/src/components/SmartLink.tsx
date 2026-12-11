import NextLink from 'next/link';
import { localizeHref, type Locale } from '@/lib/i18n';
import type { Link } from '@/lib/types';
import { ArrowDown, ArrowRight, ArrowUpRight } from './Icons';

const isExternal = (url: string) => /^https?:\/\//.test(url);
const isDownload = (link: Link) =>
  /\.(pdf|xlsx?|docx?|pptx?|zip)$/i.test(link.url) || link.url.includes('/uploads/') || /^(download|télécharger)/i.test(link.label);

/**
 * A link from Strapi: internal paths get the language prefix; external ones open as configured.
 * With arrow, it gets the icon the wireframes use: ↗ leaves the site, ↓ downloads, → otherwise.
 */
export function SmartLink({ link, lang, children, className, arrow }: {
  link: Link; lang: Locale; children?: React.ReactNode; className?: string; arrow?: boolean;
}) {
  const external = isExternal(link.url);
  const Icon = external || link.openInNewTab ? ArrowUpRight : isDownload(link) ? ArrowDown : ArrowRight;
  const content = <>{children ?? link.label}{arrow && <Icon />}</>;
  if (external || link.openInNewTab) {
    return (
      <a href={localizeHref(link.url, lang)} className={className}
        target={link.openInNewTab ? '_blank' : undefined} rel={link.openInNewTab ? 'noopener noreferrer' : undefined}>
        {content}
      </a>
    );
  }
  return <NextLink href={localizeHref(link.url, lang)} className={className}>{content}</NextLink>;
}
