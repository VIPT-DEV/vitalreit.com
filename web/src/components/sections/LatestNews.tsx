import { getLatestNews } from '@/lib/content';
import { formatDate, t, type Locale } from '@/lib/i18n';
import type { Link } from '@/lib/types';
import { SmartLink } from '../SmartLink';

type Props = { section: { heading?: string; link?: Link | null; count: number }; lang: Locale };

export async function LatestNews({ section, lang }: Props) {
  const news = await getLatestNews(lang, section.count);
  return (
    <section>
      {section.heading && <h2>{section.heading}</h2>}
      {section.link && <SmartLink link={section.link} lang={lang} />}
      {news.length ? (
        <ul>
          {news.map((item) => (
            <li key={item.documentId}>
              <SmartLink lang={lang} link={{ label: item.title, url: `/investors/news-events/${item.slug}` }} />
              <br />
              <time dateTime={item.date}>{formatDate(item.date, lang)}</time>
            </li>
          ))}
        </ul>
      ) : <p>{t(lang).noNews}</p>}
    </section>
  );
}
