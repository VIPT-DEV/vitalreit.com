import { NotFoundMessage } from '@/components/NotFoundMessage';
import { DEFAULT_LOCALE } from '@/lib/i18n';

/**
 * Shown, inside the header and footer, when a page calls notFound() (an unpublished homepage now; unknown slugs later).
 * Next.js doesn't pass the language here, so it uses the default one. Revisit when French is switched on.
 */
export default function NotFound() {
  return <NotFoundMessage lang={DEFAULT_LOCALE} />;
}
