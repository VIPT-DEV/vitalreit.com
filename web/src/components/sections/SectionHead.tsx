import type { Locale } from '@/lib/i18n';
import type { Link } from '@/lib/types';
import { SmartLink } from '../SmartLink';

/** A section's heading, optional link on the right ("Explore our portfolio →") and the short intro under them. */
export function SectionHead({ heading, intro, link, lang }: { heading?: string; intro?: string | null; link?: Link | null; lang: Locale }) {
  return (
    <>
      {(heading || link) && (
        <div className="section-head">
          {heading && <h2>{heading}</h2>}
          {link && <SmartLink link={link} lang={lang} arrow className="link-arrow" />}
        </div>
      )}
      {intro && <p className="section-intro">{intro}</p>}
    </>
  );
}
