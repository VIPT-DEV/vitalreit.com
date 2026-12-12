import { getKeyFigures } from '@/lib/content';
import { t, type Locale } from '@/lib/i18n';
import type { Chart, Stat } from '@/lib/types';
import { DonutChart } from './DonutChart';
import { SectionHead } from './SectionHead';
import styles from './KeyFigures.module.css';

type Props = {
  section: { heading?: string; intro?: string; showAssetsUnderManagement: boolean; showPropertyCount: boolean; showGrossLeasableArea: boolean;
    showRegionalSpread: boolean; showAssetMix: boolean; showRegions: boolean };
  lang: Locale;
  id?: string;
};

/**
 * The numbers come from the Key figures type, so every page showing them stays in step.
 * Laid out as in the wireframe: number tiles on the left, charts on the right, row by row.
 */
export async function KeyFiguresSection({ section, lang, id }: Props) {
  const words = t(lang);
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
    <section className="section" id={id}>
      <div className="container">
        <SectionHead heading={section.heading} intro={section.intro} lang={lang} />
        <div className={styles.grid}>
          {tiles}
          {section.showRegions && !!figures.regions.length && (
            <ul className={styles.regions}>
              {figures.regions.map((r) => (
                <li key={r.region} className={`${styles.tile} ${styles.region}`}>
                  <h3 className={styles.regionName}>{r.region}</h3>
                  <dl>
                    {([[words.properties, r.properties], [words.grossLeasableArea, r.grossLeasableArea], [words.assetsUnderManagement, r.assetsUnderManagement]] as const)
                      .filter(([, value]) => value)
                      .map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                  </dl>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
