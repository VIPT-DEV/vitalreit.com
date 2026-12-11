import NextLink from 'next/link';
import { localizeHref, t, type Locale } from '@/lib/i18n';

export function NotFoundMessage({ lang }: { lang: Locale }) {
  const words = t(lang);
  return (
    <section>
      <h1>{words.notFoundTitle}</h1>
      <p>{words.notFoundText}</p>
      <NextLink href={localizeHref('/', lang)}>{words.home}</NextLink>
    </section>
  );
}
