import { getPropertiesInDevelopment } from '@/lib/content';
import { t, type Locale } from '@/lib/i18n';
import type { Link, Media as MediaType, PropertySummary } from '@/lib/types';
import { Carousel } from '../Carousel';
import { ArrowUpRight } from '../Icons';
import { Media } from '../Media';
import { SmartLink } from '../SmartLink';
import { SectionHead } from './SectionHead';
import styles from './Featured.module.css';

type Item = { id: number; title?: string; subtitle?: string; text?: string; image?: MediaType | null; link?: Link | null; property?: PropertySummary | null };
type Props = {
  section: { heading?: string; intro?: string; link?: Link | null; layout: 'Rows' | 'Carousel'; source: 'Chosen items' | 'Properties in development'; items: Item[] };
  lang: Locale;
  id?: string;
};

/** An item that points at a property takes its name, place, photo and link from the property unless they're filled in. */
function fromProperty(item: Item, lang: Locale) {
  const p = item.property;
  return {
    title: item.title || p?.name,
    subtitle: item.subtitle || (p ? `${p.city}, ${p.country}` : undefined),
    text: item.text,
    image: item.image ?? p?.images?.[0] ?? null,
    link: item.link ?? (p ? { label: t(lang).viewProperty, url: `/portfolio/${p.slug}` } : null),
  };
}

export async function Featured({ section, lang, id }: Props) {
  const items = section.source === 'Properties in development'
    ? (await getPropertiesInDevelopment(lang)).map((property, i) => fromProperty({ id: i, property }, lang))
    : section.items.map((item) => fromProperty(item, lang));
  // Carousel: compact cards, the whole card is the link. Rows: a large image beside the text and a link (Portfolio wireframe).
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
  const rows = items.map((item, i) => (
    <li key={i} className={styles.row}>
      <Media media={item.image} lang={lang} className={styles.rowMedia} />
      <div className={styles.rowText}>
        <h3 className={styles.rowTitle}>{item.title}</h3>
        {item.subtitle && <p className={styles.subtitle}>{item.subtitle}</p>}
        {item.text && <p className={styles.rowBody}>{item.text}</p>}
        {item.link && <SmartLink link={item.link} lang={lang} arrow className="link-arrow" />}
      </div>
    </li>
  ));
  const words = t(lang);
  return (
    <section className="section" id={id}>
      <div className="container">
        <SectionHead heading={section.heading} intro={section.intro} link={section.link} lang={lang} />
        {section.layout === 'Carousel'
          ? <Carousel label={section.heading ?? ''} words={{ previous: words.previous, next: words.next }}>{cards}</Carousel>
          : <ul className={styles.rows}>{rows}</ul>}
      </div>
    </section>
  );
}
