import { getInvestorEvents } from '@/lib/content';
import { formatDateRange, formatLongDate, t, type Locale } from '@/lib/i18n';
import type { InvestorEvent, SectionOf } from '@/lib/types';
import { Minus, Plus } from '../Icons';
import { SmartLink } from '../SmartLink';
import { SectionHead } from './SectionHead';
import styles from './InvestorEvents.module.css';

type Props = { section: SectionOf<'sections.investor-events'>; lang: Locale; id?: string };

/** An .ics file in a link, so "Add to calendar" works in Outlook, Google and Apple calendars without a server. */
function calendarHref(event: InvestorEvent): string {
  const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const end = event.end ?? new Date(new Date(event.start).getTime() + 60 * 60 * 1000).toISOString();
  const text = (value: string) => value.replace(/[\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, '\\n');
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Vital Infrastructure//Investor events//EN', 'BEGIN:VEVENT',
    `UID:${event.documentId}@vitalreit.com`, `DTSTAMP:${stamp(event.start)}`, `DTSTART:${stamp(event.start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${text(event.title)}`,
    ...(event.description ? [`DESCRIPTION:${text(event.description)}`] : []),
    ...(event.webcastUrl ? [`URL:${event.webcastUrl}`] : []),
    'END:VEVENT', 'END:VCALENDAR',
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`;
}

/**
 * Events from the Investor Event type. Calendar: the next event on a panel, past ones folded under "View past events".
 * Webcasts: past events that have a webcast link.
 */
export async function InvestorEvents({ section, lang, id }: Props) {
  const words = t(lang);
  const { next, past } = await getInvestorEvents(lang, section.count);
  const head = <SectionHead heading={section.heading} intro={section.intro} lang={lang} />;

  if (section.display === 'Webcasts') {
    const webcasts = past.filter((e) => e.webcastUrl).slice(0, section.count);
    return (
      <section className="section" id={id}>
        <div className="container">
          {head}
          {webcasts.length ? (
            <ul className={styles.webcasts}>
              {webcasts.map((e) => (
                <li key={e.documentId} className={styles.row}>
                  <span className={styles.date}>{formatLongDate(e.start, lang)}</span>
                  <span className={styles.title}>{e.title}</span>
                  <SmartLink link={{ label: words.listenToWebcast, url: e.webcastUrl!, openInNewTab: true }} lang={lang} arrow className="link-arrow" />
                </li>
              ))}
            </ul>
          ) : <p className={styles.empty}>{words.noEvents}</p>}
        </div>
      </section>
    );
  }

  const earlier = past.slice(0, section.count);
  return (
    <section className="section" id={id}>
      <div className="container">
        {head}
        {next ? (
          <article className={styles.next}>
            <p className={styles.day}>
              <span>{formatLongDate(next.start, lang, { month: 'long' })}</span>
              <strong>{formatLongDate(next.start, lang, { day: 'numeric' })}</strong>
              <span>{formatLongDate(next.start, lang, { year: 'numeric' })}</span>
            </p>
            <div className={styles.body}>
              <h3 className={styles.nextTitle}>{next.title}</h3>
              {next.end && next.end.slice(0, 10) !== next.start.slice(0, 10) && <p className={styles.date}>{formatDateRange(next.start, next.end, lang)}</p>}
              {next.description && <p className={styles.description}>{next.description}</p>}
              <p className={styles.actions}>
                <a className="button" href={calendarHref(next)} download={`${next.title}.ics`}>{words.addToCalendar}</a>
                {next.webcastUrl && <a className="button-secondary" href={next.webcastUrl} target="_blank" rel="noopener noreferrer">{words.joinWebcast}</a>}
              </p>
            </div>
          </article>
        ) : <p className={styles.empty}>{words.noEvents}</p>}
        {!!earlier.length && (
          <details className={styles.past}>
            <summary className={styles.pastToggle}>
              {words.pastEvents}
              <span className={styles.toggleIcon} aria-hidden="true"><Plus className={styles.plus} /><Minus className={styles.minus} /></span>
            </summary>
            <ul className={styles.pastList}>
              {earlier.map((e) => (
                <li key={e.documentId} className={styles.row}>
                  <span className={styles.date}>{formatDateRange(e.start, e.end, lang)}</span>
                  <span className={styles.title}>{e.title}</span>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </section>
  );
}
