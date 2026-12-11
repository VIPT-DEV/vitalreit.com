import type { Locale } from '@/lib/i18n';
import type { Card, Link, Media as MediaType } from '@/lib/types';
import { Media } from '../Media';
import { SmartLink } from '../SmartLink';

type Props = {
  section: { heading: string; intro?: string; image?: MediaType | null; link?: Link | null; quickLinks: Card[] };
  lang: Locale;
  headingLevel: 1 | 2;
};

export function Hero({ section, lang, headingLevel }: Props) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <section>
      <Heading>{section.heading}</Heading>
      {section.intro && <p>{section.intro}</p>}
      {section.link && <SmartLink link={section.link} lang={lang} />}
      <Media media={section.image} lang={lang} />
      {!!section.quickLinks?.length && (
        <ul>
          {section.quickLinks.map((card, i) => (
            <li key={i}>
              <strong>{card.title}</strong>
              {card.text && <p>{card.text}</p>}
              {card.link && <SmartLink link={card.link} lang={lang} />}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
