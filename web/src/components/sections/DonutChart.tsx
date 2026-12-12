import type { Locale } from '@/lib/i18n';
import type { Chart } from '@/lib/types';
import styles from './DonutChart.module.css';

const COLOURS = 6; // --chart-1 … --chart-6 in src/styles/tokens.css
const RADIUS = 15.915; // circumference ≈ 100, so a segment's length is its percentage
const STROKE = 7;

/**
 * A donut chart drawn from the Key figures numbers in Strapi: one ring segment per entry, in order,
 * starting at 12 o'clock. The legend beside it carries the same numbers as text, for screen readers too.
 */
export function DonutChart({ chart, lang }: { chart: Chart; lang: Locale }) {
  const percents = chart.segments.map((s) => Number(s.percent));
  const segments = chart.segments.map((s, i) => ({
    ...s,
    percent: percents[i],
    colour: `var(--chart-${(i % COLOURS) + 1})`,
    // Start at the top (offset 25), each segment after the ones before it.
    offset: 25 - percents.slice(0, i).reduce((sum, p) => sum + p, 0),
  }));
  const format = (n: number) => `${n.toLocaleString(lang)}%`;
  return (
    <figure className={styles.figure}>
      <figcaption className={styles.title}>{chart.title}</figcaption>
      <svg viewBox="0 0 42 42" className={styles.chart} role="img"
        aria-label={`${chart.title}: ${segments.map((s) => `${s.label} ${format(s.percent)}`).join(', ')}`}>
        {segments.map((s) => (
          <circle key={s.label} cx="21" cy="21" r={RADIUS} fill="none" stroke={s.colour} strokeWidth={STROKE}
            strokeDasharray={`${s.percent} ${100 - s.percent}`} strokeDashoffset={s.offset} />
        ))}
      </svg>
      <ul className={styles.legend}>
        {segments.map((s) => (
          <li key={s.label}><span className={styles.dot} style={{ background: s.colour }} aria-hidden="true" />{s.label} {format(s.percent)}</li>
        ))}
      </ul>
    </figure>
  );
}
