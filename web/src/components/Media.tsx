import { mediaUrl } from '@/lib/strapi';
import { t, type Locale } from '@/lib/i18n';
import type { Media as MediaType } from '@/lib/types';

/**
 * An image from Strapi, or a labelled grey box when none has been uploaded yet (the wireframes' placeholders).
 * Plain <img> for now; switching to next/image is part of the styling work.
 */
export function Media({ media, lang, alt = '' }: { media?: MediaType | null; lang: Locale; alt?: string }) {
  const src = mediaUrl(media?.url);
  if (!src) {
    return <div className="image-placeholder" role="img" aria-label={t(lang).imagePlaceholder}>{t(lang).imagePlaceholder}</div>;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={media?.alternativeText ?? alt} width={media?.width} height={media?.height} />;
}
