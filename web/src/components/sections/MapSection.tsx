import { t, type Locale } from '@/lib/i18n';
import type { SectionOf } from '@/lib/types';
import { SmartLink } from '../SmartLink';
import styles from './MapSection.module.css';

type Props = { section: SectionOf<'sections.map'>; lang: Locale; id?: string };

/**
 * An office: heading, address, phone, and the map. The embedded Google map needs an API key from Vital,
 * so for now the map is a grey box and a link opens the spot in Google Maps.
 */
export function MapSection({ section, lang, id }: Props) {
  const words = t(lang);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${section.latitude},${section.longitude}`;
  return (
    <section className="section" id={id}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.details}>
          {section.heading && <h2 className={styles.heading}>{section.heading}</h2>}
          {section.address && <address className={styles.address}>{section.address}</address>}
          {section.phone && <a className={styles.phone} href={`tel:${section.phone.replace(/[^\d+]/g, '')}`}>{section.phone}</a>}
          <SmartLink link={{ label: words.openMap, url: mapsUrl, openInNewTab: true }} lang={lang} arrow className="link-arrow" />
        </div>
        <div className={styles.map} role="img" aria-label={words.mapPlaceholder} />
      </div>
    </section>
  );
}
