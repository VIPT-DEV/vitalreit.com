import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { NotFoundMessage } from '@/components/NotFoundMessage';
import { getGlobal, getKeyFigures } from '@/lib/content';
import { DEFAULT_LOCALE, t } from '@/lib/i18n';

export const metadata: Metadata = { title: t(DEFAULT_LOCALE).notFoundTitle };

/** The 404 page for addresses with no page at all. It sits outside app/[lang], so it adds the header and footer itself. */
export default async function RootNotFound() {
  const lang = DEFAULT_LOCALE;
  const [global, keyFigures] = await Promise.all([getGlobal(lang), getKeyFigures(lang)]);
  return (
    <>
      <Header global={global} lang={lang} />
      <main id="content"><NotFoundMessage lang={lang} /></main>
      <Footer global={global} keyFigures={keyFigures} lang={lang} />
    </>
  );
}
