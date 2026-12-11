import { getKeyFigures } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import type { Chart, Stat } from '@/lib/types';
import { DonutChart } from './DonutChart';
import styles from './KeyFigures.module.css';

type Props = {
  section: { heading?: string; intro?: string; showAssetsUnderManagement: boolean; showPropertyCount: boolean; showGrossLeasableArea: boolean;
    showRegionalSpread: boolean; showAssetMix: boolean; showRegions: boolean };
  lang: Locale;
};

/**
 * The numbers come from the Key figures type, so every page showing them stays in step.
 * Laid out as in the wireframe: number tiles on the left, charts on the right, row by row.
 */
export async function KeyFiguresSection({ section, lang }: Props) {
  const figures = await getKeyFigures(lang);
  if (!figures) return null;
  const stats = [
    section.showAssetsUnderManagement && figures.assetsUnderManagement,
    section.showPropertyCount && figures.propertyCount,
    section.showGrossLeasableArea && figures.grossLeasableArea,
  ].filter(Boolean) as Stat[];
  const charts = [section.showRegionalSpread && figures.regionalSpread, section.showAssetMix && figures.assetMix].filter(Boolean) as Chart[];
  const tiles: React.ReactNode[] = [];
  for (let i = 0; i < Math.max(stats.length, charts.length); i++) {
    if (stats[i]) tiles.push(
      <div key={`s${i}`} className={`${styles.tile} ${styles.stat}`}>
        <strong className={styles.value}>{stats[i].value}</strong>
        <span className={styles.label}>{stats[i].label}</span>
      </div>,
    );
    if (charts[i]) tiles.push(<div key={`c${i}`} className={styles.tile}><DonutChart chart={charts[i]} lang={lang} /></div>);
  }
  return (
    <section className="section">
      <div className="container">
        {section.heading && <h2 className={styles.heading}>{section.heading}</h2>}
        {section.intro && <p className={styles.intro}>{section.intro}</p>}
        <div className={styles.grid}>
          {tiles}
          {section.showRegions && !!figures.regions.length && (
            <ul className={`${styles.tile} ${styles.regions}`}>
              {figures.regions.map((r) => (
                <li key={r.region} className={styles.region}>
                  <strong>{r.region}</strong>
                  {[r.properties, r.grossLeasableArea, r.assetsUnderManagement].filter(Boolean).map((v) => <span key={v}>{v}</span>)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
