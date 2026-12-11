import { getKeyFigures } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import type { Stat } from '@/lib/types';
import { DonutChart } from './DonutChart';

type Props = {
  section: { heading?: string; intro?: string; showAssetsUnderManagement: boolean; showPropertyCount: boolean; showGrossLeasableArea: boolean;
    showRegionalSpread: boolean; showAssetMix: boolean; showRegions: boolean };
  lang: Locale;
};

const StatBox = ({ stat }: { stat?: Stat | null }) => stat ? <div><strong>{stat.value}</strong> <span>{stat.label}</span></div> : null;

/** The numbers come from the Key figures type, so every page showing them stays in step. */
export async function KeyFiguresSection({ section, lang }: Props) {
  const figures = await getKeyFigures(lang);
  if (!figures) return null;
  return (
    <section>
      {section.heading && <h2>{section.heading}</h2>}
      {section.intro && <p>{section.intro}</p>}
      {section.showAssetsUnderManagement && <StatBox stat={figures.assetsUnderManagement} />}
      {section.showPropertyCount && <StatBox stat={figures.propertyCount} />}
      {section.showGrossLeasableArea && <StatBox stat={figures.grossLeasableArea} />}
      {section.showRegionalSpread && figures.regionalSpread && <DonutChart chart={figures.regionalSpread} />}
      {section.showAssetMix && figures.assetMix && <DonutChart chart={figures.assetMix} />}
      {section.showRegions && (
        <ul>
          {figures.regions.map((r) => (
            <li key={r.region}>
              <strong>{r.region}</strong> {[r.properties, r.grossLeasableArea, r.assetsUnderManagement].filter(Boolean).join(' · ')}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
