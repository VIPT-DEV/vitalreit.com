import { getPropertiesInDevelopment } from '@/lib/content';
import { t, type Locale } from '@/lib/i18n';
import type { Link, Media as MediaType, PropertySummary } from '@/lib/types';
import { Carousel } from '../Carousel';
import { ArrowUpRight } from '../Icons';
import { Media } from '../Media';
import { SmartLink } from '../SmartLink';
import styles from './Featured.module.css';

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

export async function Featured({ section, lang }: Props) {
  const items = section.source === 'Properties in development'
    ? (await getPropertiesInDevelopment(lang)).map((property, i) => fromProperty({ id: i, property }))
    : section.items.map(fromProperty);
  const cards = items.map((item, i) => (
    <li key={i} className={styles.card}>
      <Media media={item.image} lang={lang} className={styles.media} />
      <div className={styles.caption}>
        <div>
          <h3 className={styles.title}>{item.link ? <SmartLink link={item.link} lang={lang}>{item.title}</SmartLink> : item.title}</h3>
          {item.subtitle && <p className={styles.subtitle}>{item.subtitle}</p>}
          {item.text && <p className={styles.text}>{item.text}</p>}
        </div>
        {item.link && <ArrowUpRight className={styles.icon} />}
      </div>
    </li>
  ));
  const words = t(lang);
  return (
    <section className="section">
      <div className="container">
        {(section.heading || section.link) && (
          <div className="section-head">
            {section.heading && <h2>{section.heading}</h2>}
            {section.link && <SmartLink link={section.link} lang={lang} arrow className="link-arrow" />}
          </div>
        )}
        {section.intro && <p className={styles.intro}>{section.intro}</p>}
        {section.layout === 'Carousel'
          ? <Carousel label={section.heading ?? ''} words={{ previous: words.previous, next: words.next }}>{cards}</Carousel>
          : <ul className={styles.rows}>{cards}</ul>}
      </div>
    </section>
  );
}
