import { getPropertiesInDevelopment } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import type { Link, Media as MediaType, PropertySummary } from '@/lib/types';
import { Media } from '../Media';
import { SmartLink } from '../SmartLink';

type Item = { id: number; title?: string; subtitle?: string; text?: string; image?: MediaType | null; link?: Link | null; property?: PropertySummary | null };
type Props = {
  section: { heading?: string; intro?: string; link?: Link | null; layout: 'Rows' | 'Carousel'; source: 'Chosen items' | 'Properties in development'; items: Item[] };
  lang: Locale;
};

/** An item that points at a property takes its name, place, photo and link from the property unless they're filled in. */
function fromProperty(item: Item) {
  const p = item.property;
  return {
    title: item.title || p?.name,
    subtitle: item.subtitle || (p ? `${p.city}, ${p.country}` : undefined),
    text: item.text,
    image: item.image ?? p?.images?.[0] ?? null,
    link: item.link ?? (p ? { label: p.name, url: `/portfolio/${p.slug}` } : null),
  };
}

/** Featured rows or a carousel. The carousel's scrolling is part of the styling phase; for now it's a list. */
export async function Featured({ section, lang }: Props) {
  const items = section.source === 'Properties in development'
    ? (await getPropertiesInDevelopment(lang)).map((property, i) => fromProperty({ id: i, property }))
    : section.items.map(fromProperty);
  return (
    <section data-layout={section.layout}>
      {section.heading && <h2>{section.heading}</h2>}
      {section.intro && <p>{section.intro}</p>}
      {section.link && <SmartLink link={section.link} lang={lang} />}
      <ul>
        {items.map((item, i) => (
          <li key={i}>
            <Media media={item.image} lang={lang} />
            <strong>{item.link ? <SmartLink link={item.link} lang={lang}>{item.title}</SmartLink> : item.title}</strong>
            {item.subtitle && <p>{item.subtitle}</p>}
            {item.text && <p>{item.text}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
