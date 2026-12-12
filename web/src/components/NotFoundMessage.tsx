import { t, type Locale } from '@/lib/i18n';
import { SmartLink } from './SmartLink';
import styles from './NotFoundMessage.module.css';

export function NotFoundMessage({ lang }: { lang: Locale }) {
  const words = t(lang);
  return (
    <section className={`container ${styles.notFound}`}>
      <h1>{words.notFoundTitle}</h1>
      <p>{words.notFoundText}</p>
      <SmartLink link={{ label: words.home, url: '/' }} lang={lang} arrow className="link-arrow" />
    </section>
  );
}
