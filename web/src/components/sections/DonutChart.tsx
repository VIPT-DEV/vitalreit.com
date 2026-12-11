import type { Chart } from '@/lib/types';

/** Colours from the wireframes (navy to light blue). The styling phase may change them. */
const COLOURS = ['#00325d', '#0a1f2e', '#009cde', '#3d7fa6', '#8fb8d1', '#c7dbe8'];
const RADIUS = 15.915; // circumference ≈ 100, so a segment's length is its percentage
const STROKE = 6;

/**
 * A donut chart drawn from the Key figures numbers in Strapi: one ring segment per entry, in order,
 * starting at 12 o'clock. The legend beside it carries the same numbers as text, for screen readers too.
 */
export function DonutChart({ chart }: { chart: Chart }) {
  const percents = chart.segments.map((s) => Number(s.percent));
  const segments = chart.segments.map((s, i) => ({
    ...s,
    percent: percents[i],
    colour: COLOURS[i % COLOURS.length],
    // Start at the top (offset 25), each segment after the ones before it.
    offset: 25 - percents.slice(0, i).reduce((sum, p) => sum + p, 0),
  }));
  return (
    <figure>
      <figcaption>{chart.title}</figcaption>
      <svg viewBox="0 0 42 42" width="120" height="120" role="img" aria-label={`${chart.title}: ${segments.map((s) => `${s.label} ${s.percent}%`).join(', ')}`}>
        <circle cx="21" cy="21" r={RADIUS} fill="none" stroke="#eef1f4" strokeWidth={STROKE} />
        {segments.map((s) => (
          <circle key={s.label} cx="21" cy="21" r={RADIUS} fill="none" stroke={s.colour} strokeWidth={STROKE}
            strokeDasharray={`${s.percent} ${100 - s.percent}`} strokeDashoffset={s.offset} />
        ))}
      </svg>
      <ul>
        {segments.map((s) => (
          <li key={s.label}><span aria-hidden="true" style={{ color: s.colour }}>●</span> {s.label} {s.percent}%</li>
        ))}
      </ul>
    </figure>
  );
}
