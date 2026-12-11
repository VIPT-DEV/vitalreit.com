import { copyrightLine, currentYear, t, type Locale } from '@/lib/i18n';
import type { Blocks, Global, KeyFigures } from '@/lib/types';
import { SmartLink } from './SmartLink';

/** Strapi "blocks" text with links (the newsletter consent line). Full rich text arrives with the section pages. */
function SimpleBlocks({ blocks, lang }: { blocks?: Blocks; lang: Locale }) {
  return blocks?.map((block, i) => (
    <p key={i}>
      {block.children.map((child, j) => child.type === 'link' && child.url
        ? <SmartLink key={j} lang={lang} link={{ url: child.url, label: child.children?.map((c) => c.text).join('') ?? child.url }} />
        : <span key={j}>{child.text}</span>)}
    </p>
  ));
}

export async function Footer({ global, keyFigures, lang }: { global: Global | null; keyFigures: KeyFigures | null; lang: Locale }) {
  const words = t(lang);
  const newsletter = global?.newsletter;
  const year = await currentYear();
  return (
    <footer>
      {newsletter && (
        <section aria-labelledby="newsletter-heading">
          <h2 id="newsletter-heading">{newsletter.heading}</h2>
          <p>{newsletter.text}</p>
          {/* The sign-up isn't connected yet: Vital hasn't chosen the email tool. */}
          <form aria-describedby="newsletter-coming">
            <input type="email" placeholder={words.emailPlaceholder} aria-label={words.emailPlaceholder} disabled />
            <button type="submit" disabled>{newsletter.buttonLabel}</button>
            <span id="newsletter-coming">{words.signupComing}</span>
          </form>
          <SimpleBlocks blocks={newsletter.consent} lang={lang} />
        </section>
      )}
      {global?.tagline && <p>{global.tagline}</p>}
      {!!global?.externalLinks.length && (
        <ul>{global.externalLinks.map((link) => <li key={link.url}><SmartLink link={link} lang={lang} /></li>)}</ul>
      )}
      {!!global?.socialLinks.length && (
        <ul aria-label={words.social}>
          {global.socialLinks.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.platform}</a></li>)}
        </ul>
      )}
      {keyFigures?.figuresNote && <p>{keyFigures.figuresNote}</p>}
      {global?.copyright && <p>{copyrightLine(global.copyright, year)}</p>}
      <nav aria-label={words.footerMenu}>
        <ul>{global?.footerNav.map((link) => <li key={link.url}><SmartLink link={link} lang={lang} /></li>)}</ul>
      </nav>
    </footer>
  );
}
