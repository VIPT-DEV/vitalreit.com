import type { Locale } from '@/lib/i18n';
import type { Section } from '@/lib/types';
import { Hero } from './Hero';
import { KeyFiguresSection } from './KeyFiguresSection';
import { Featured } from './Featured';
import { LatestNews } from './LatestNews';
import { SiteBlock } from './SiteBlock';

/**
 * Renders a page's sections in the order set in Strapi. Each section type maps to one component.
 * Sections not built yet render nothing on the live site and a visible note in development.
 */
export function Sections({ sections, lang }: { sections: Section[]; lang: Locale }) {
  return sections.map((section, i) => {
    const key = `${section.__component}-${section.id}`;
    const s = section as never;
    switch (section.__component) {
      case 'sections.hero': return <Hero key={key} section={s} lang={lang} headingLevel={i === 0 ? 1 : 2} />;
      case 'sections.key-figures': return <KeyFiguresSection key={key} section={s} lang={lang} />;
      case 'sections.featured': return <Featured key={key} section={s} lang={lang} />;
      case 'sections.latest-news': return <LatestNews key={key} section={s} lang={lang} />;
      case 'sections.site-block': return <SiteBlock key={key} section={s} lang={lang} />;
      default:
        return process.env.NODE_ENV === 'development'
          ? <p key={key} className="section container"><em>Section “{section.__component}” isn’t built yet (Phase 4b).</em></p>
          : null;
    }
  });
}
