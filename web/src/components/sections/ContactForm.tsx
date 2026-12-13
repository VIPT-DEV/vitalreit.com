import { t, type Locale } from '@/lib/i18n';
import type { SectionOf } from '@/lib/types';
import { Media } from '../Media';
import styles from './ContactForm.module.css';

type Props = { section: SectionOf<'sections.contact-form'>; lang: Locale; id?: string; headingLevel?: 1 | 2 };

/**
 * The "Get in touch" form, with an image beside it. The fields are fixed here, not in Strapi.
 * It doesn't send yet: who receives the messages is still to be decided, so the button is disabled with a note.
 */
export function ContactForm({ section, lang, id, headingLevel = 2 }: Props) {
  const words = t(lang);
  const Heading = headingLevel === 1 ? 'h1' : 'h2'; // h1 when it starts the page (Contact)
  const field = (name: string, label: string, opts: { type?: string; required?: boolean; autoComplete?: string; wide?: boolean } = {}) => (
    <label className={`${styles.field} ${opts.wide ? styles.wide : ''}`}>
      <span className={styles.label}>
        {label}
        {opts.required && <span className={styles.required} aria-hidden="true"> *</span>}
        {opts.required && <span className="visually-hidden"> ({words.required})</span>}
      </span>
      {opts.type === 'textarea'
        ? <textarea name={name} required={opts.required} rows={5} className={styles.input} />
        : <input name={name} type={opts.type ?? 'text'} required={opts.required} autoComplete={opts.autoComplete} className={styles.input} />}
    </label>
  );
  return (
    <section className="section" id={id}>
      <div className={`container ${styles.grid}`}>
        <div>
          {section.heading && <Heading className={styles.heading}>{section.heading}</Heading>}
          {section.intro && <p className={styles.intro}>{section.intro}</p>}
          <form className={styles.form} aria-describedby={`${id ?? 'contact'}-note`}>
            {field('firstName', words.firstName, { required: true, autoComplete: 'given-name' })}
            {field('lastName', words.lastName, { required: true, autoComplete: 'family-name' })}
            {field('company', words.company, { autoComplete: 'organization', wide: true })}
            {field('email', words.email, { type: 'email', required: true, autoComplete: 'email', wide: true })}
            {field('phone', words.phone, { type: 'tel', autoComplete: 'tel', wide: true })}
            {field('message', words.message, { type: 'textarea', required: true, wide: true })}
            <button type="submit" className={`button ${styles.submit}`} disabled>{section.buttonLabel || words.sendMessage}</button>
            <p id={`${id ?? 'contact'}-note`} className={styles.note}>{words.formComing}</p>
          </form>
        </div>
        <Media media={section.image} lang={lang} className={styles.media} />
      </div>
    </section>
  );
}
