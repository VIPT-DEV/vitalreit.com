import { mediaUrl } from '@/lib/strapi';
import { t, type Locale } from '@/lib/i18n';
import type { Media as MediaType } from '@/lib/types';
import styles from './Media.module.css';

/**
 * An image from Strapi, or a grey box when none has been uploaded yet (as in the wireframes).
 * The box's shape comes from the className the section passes (an aspect-ratio).
 * Plain <img> for now; next/image can come once real photos are uploaded.
 */
export function Media({ media, lang, alt = '', className = '' }: { media?: MediaType | null; lang: Locale; alt?: string; className?: string }) {
  const src = mediaUrl(media?.url);
  const classes = `${styles.media} ${className}`;
  if (!src) return <div className={classes} role="img" aria-label={t(lang).imagePlaceholder} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={classes} src={src} alt={media?.alternativeText ?? alt} width={media?.width} height={media?.height} />;
}
