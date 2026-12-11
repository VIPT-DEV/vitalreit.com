import { getGlobal } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { Media } from '../Media';
import { SmartLink } from '../SmartLink';

type Props = { section: { block: 'Investor Relations contact' | 'Leasing and tenant support' }; lang: Locale };

/** A block edited once, in Global, and shown wherever this section is placed. */
export async function SiteBlock({ section, lang }: Props) {
  const global = await getGlobal(lang);
  if (!global) return null;

  if (section.block === 'Leasing and tenant support') {
    return (
      <section>
        <ul>
          {global.supportCards.map((card, i) => (
            <li key={i}>
              <h2>{card.title}</h2>
              {card.text && <p>{card.text}</p>}
              {card.link && <SmartLink link={card.link} lang={lang} />}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const ir = global.irContact;
  if (!ir) return null;
  return (
    <section>
      {ir.heading && <h2>{ir.heading}</h2>}
      {ir.intro && <p>{ir.intro}</p>}
      {ir.person && (
        <div>
          <Media media={ir.person.photo} lang={lang} alt={ir.person.name} />
          <strong>{ir.person.name}</strong>
          {ir.person.title && <p>{ir.person.title}</p>}
        </div>
      )}
      {ir.email && <a href={`mailto:${ir.email}`}>Email Investor Relations</a>}
      {ir.phone && <a href={`tel:${ir.phone.replace(/[^\d+]/g, '')}`}>Call {ir.phone}</a>}
    </section>
  );
}
