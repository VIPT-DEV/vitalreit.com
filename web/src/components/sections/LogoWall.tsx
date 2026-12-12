import type { Locale } from '@/lib/i18n';
import { mediaUrl } from '@/lib/strapi';
import type { SectionOf } from '@/lib/types';
import { SectionHead } from './SectionHead';
import styles from './LogoWall.module.css';

type Props = { section: SectionOf<'sections.logo-wall'>; lang: Locale; id?: string };

/** Logos of the chosen Healthcare Partners, in the order picked. A partner without a logo yet shows its name. */
export function LogoWall({ section, lang, id }: Props) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <SectionHead heading={section.heading} intro={section.intro} lang={lang} />
        <ul className={styles.wall}>
          {section.partners.map((partner) => {
            const src = mediaUrl(partner.logo?.url);
            // eslint-disable-next-line @next/next/no-img-element
            const logo = src ? <img src={src} alt={partner.name} className={styles.logo} /> : <span className={styles.name}>{partner.name}</span>;
            return (
              <li key={partner.documentId} className={styles.partner}>
                {partner.website ? <a href={partner.website} target="_blank" rel="noopener noreferrer">{logo}</a> : logo}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
