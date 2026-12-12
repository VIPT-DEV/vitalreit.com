import NextLink from 'next/link';
import { copyrightLine, currentYear, localizeHref, t, type Locale } from '@/lib/i18n';
import type { Blocks, Global, KeyFigures } from '@/lib/types';
import { SocialIcon } from './Icons';
import { SmartLink } from './SmartLink';
import styles from './Footer.module.css';

/** Strapi "blocks" text with links (the newsletter consent line). Full rich text arrives with the section pages. */
function SimpleBlocks({ blocks, lang, className }: { blocks?: Blocks; lang: Locale; className?: string }) {
  return blocks?.map((block, i) => (
    <p key={i} className={className}>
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
    <footer className={styles.footer}>
      <div className="container">
        {newsletter && (
          <section aria-labelledby="newsletter-heading" className={styles.row}>
            <div className={styles.newsletterText}>
              <h2 id="newsletter-heading">{newsletter.heading}</h2>
              <p>{newsletter.text}</p>
              <SimpleBlocks blocks={newsletter.consent} lang={lang} className={styles.consent} />
            </div>
            {/* The sign-up isn't connected yet: Vital hasn't chosen the email tool. */}
            <form className={styles.form} aria-describedby="newsletter-coming">
              <input className={styles.input} type="email" placeholder={words.emailPlaceholder} aria-label={words.emailPlaceholder} disabled />
              <button className={styles.button} type="submit" disabled>{newsletter.buttonLabel}</button>
              <span id="newsletter-coming" className={styles.formNote}>{words.signupComing}</span>
            </form>
          </section>
        )}

        <div className={styles.row}>
          <div className={styles.brand}>
            <NextLink href={localizeHref('/', lang)} className={styles.logo}>{global?.siteName ?? 'Vital Infrastructure'}</NextLink>
            {global?.tagline && <p className={styles.tagline}>{global.tagline}</p>}
          </div>
          {!!global?.externalLinks.length && (
            <ul className={styles.inlineList}>
              {global.externalLinks.map((link) => <li key={link.url}><SmartLink link={link} lang={lang} arrow className={styles.externalLink} /></li>)}
            </ul>
          )}
          {!!global?.socialLinks.length && (
            <ul aria-label={words.social} className={styles.social}>
              {global.socialLinks.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    <SocialIcon platform={s.platform} /><span className="visually-hidden">{s.platform}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.bottom}>
          {keyFigures?.figuresNote && <p>{keyFigures.figuresNote}</p>}
          <div className={styles.bottomLine}>
            {global?.copyright && <p>{copyrightLine(global.copyright, year)}</p>}
            <nav aria-label={words.footerMenu}>
              <ul className={styles.legal}>{global?.footerNav.map((link) => <li key={link.url}><SmartLink link={link} lang={lang} /></li>)}</ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
