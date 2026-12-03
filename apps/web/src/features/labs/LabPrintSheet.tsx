import {
  BIOMARKERS,
  compareLabPanels,
  evaluateLabPanel,
  fromConventionalUnit,
  getDictionary,
  type BiomarkerDefinition,
  type BiomarkerKey,
  type BiomarkerZone,
  type LabPanelEntry,
  type Locale,
  type RangeBounds,
  type UnitSystem,
} from '@protocol0/core';
import { WEB_UI_COPY } from '@/lib/uiCopy';

interface LabPrintSheetProps {
  panel: LabPanelEntry | null;
  comparePanel?: LabPanelEntry | null;
  locale: Locale;
  unitSystem: UnitSystem;
}

function formatUnit(def: BiomarkerDefinition, unitSystem: UnitSystem): string {
  return unitSystem === 'si' ? def.siUnit : def.conventionalUnit;
}

function formatBounds(
  def: BiomarkerDefinition,
  bounds: RangeBounds,
  unitSystem: UnitSystem,
): string {
  const conv = (n: number) => {
    const converted = fromConventionalUnit(def.key, n, unitSystem);
    return converted !== null ? String(converted) : String(n);
  };
  if (bounds.min !== undefined && bounds.max !== undefined) {
    if (bounds.min === 0) {
      return `${bounds.maxExclusive ? '<' : '<='} ${conv(bounds.max)}`;
    }
    return `${conv(bounds.min)}–${conv(bounds.max)}`;
  }
  if (bounds.min !== undefined) {
    return `${bounds.minExclusive ? '>' : '>='} ${conv(bounds.min)}`;
  }
  if (bounds.max !== undefined) {
    return `${bounds.maxExclusive ? '<' : '<='} ${conv(bounds.max)}`;
  }
  return '—';
}

export function LabPrintSheet({
  panel,
  comparePanel,
  locale,
  unitSystem,
}: LabPrintSheetProps) {
  if (!panel) return null;

  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].labs;
  const evaluated = evaluateLabPanel(panel.values);

  const zoneText = (zone: BiomarkerZone | null): string => {
    if (!zone) return '—';
    if (zone === 'optimal') return dict.common.optimal;
    if (zone === 'standard') return dict.common.standard;
    return dict.common.outOfRange;
  };

  if (comparePanel) {
    const rows = compareLabPanels(panel.values, comparePanel.values);
    return (
      <section className="print-only text-[#111111]">
        <div className="border-b border-[#d4d4d8] pb-3">
          <div className="flex items-baseline justify-between gap-4">
            <h1 className="text-lg font-bold tracking-tight">{copy.printSheet.compareTitle}</h1>
            <span className="text-xs text-[#52525b] tabular-nums">
              {comparePanel.date} → {panel.date}
            </span>
          </div>
          {panel.notes && <p className="mt-1 text-xs text-[#52525b]">{panel.notes}</p>}
          <div className="mt-2 flex flex-wrap gap-4 text-xs tabular-nums">
            <span>
              <strong>{copy.summaryOptimal}:</strong> {evaluated.summary.optimal}
            </span>
            <span>
              <strong>{copy.summaryStandard}:</strong> {evaluated.summary.standard}
            </span>
            <span>
              <strong>{copy.summaryOutOfRange}:</strong> {evaluated.summary.outOfRange}
            </span>
            <span className="text-[#52525b]">
              ({unitSystem === 'si' ? 'SI / mmol/L' : 'mg/dL'})
            </span>
          </div>
        </div>

        <table className="mt-4 w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#a1a1aa] text-[11px] uppercase tracking-wider text-[#52525b]">
              <th className="py-2 pr-2">{copy.printSheet.markerCol}</th>
              <th className="py-2 pr-2">
                {copy.printSheet.previousCol} ({comparePanel.date})
              </th>
              <th className="py-2 pr-2">
                {copy.printSheet.currentCol} ({panel.date})
              </th>
              <th className="py-2 pr-2">{copy.printSheet.deltaCol}</th>
              <th className="py-2 pr-2">{copy.printSheet.optimalCol}</th>
              <th className="py-2">{copy.printSheet.statusCol}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e4e4e7]">
            {rows.map((row) => {
              const def = BIOMARKERS[row.key];
              const meta = dict.labs.biomarkers[row.key];
              const unit = formatUnit(def, unitSystem);
              const prevDisp =
                row.previousConventional !== null
                  ? fromConventionalUnit(row.key, row.previousConventional, unitSystem)
                  : null;
              const curDisp =
                row.currentConventional !== null
                  ? fromConventionalUnit(row.key, row.currentConventional, unitSystem)
                  : null;
              const deltaDisp =
                curDisp !== null && prevDisp !== null
                  ? Math.round((curDisp - prevDisp) * 100) / 100
                  : null;
              const deltaStr =
                deltaDisp === null
                  ? '—'
                  : deltaDisp > 0
                    ? `+${deltaDisp}`
                    : String(deltaDisp);

              return (
                <tr key={row.key}>
                  <td className="py-1.5 pr-2 font-medium">
                    {meta.name.split(' (')[0]}
                    {def.derived ? ' *' : ''}
                  </td>
                  <td className="py-1.5 pr-2 tabular-nums text-[#52525b]">
                    {prevDisp !== null ? `${prevDisp} ${unit}` : '—'}
                  </td>
                  <td className="py-1.5 pr-2 font-semibold tabular-nums">
                    {curDisp !== null ? `${curDisp} ${unit}` : '—'}
                  </td>
                  <td className="py-1.5 pr-2 tabular-nums">{deltaStr}</td>
                  <td className="py-1.5 pr-2 tabular-nums">
                    {formatBounds(def, def.optimal, unitSystem)} {unit}
                  </td>
                  <td className="py-1.5 font-medium">{zoneText(row.currentZone)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <footer className="mt-5 border-t border-[#d4d4d8] pt-3 text-[10px] leading-relaxed text-[#52525b]">
          <p>{dict.app.disclaimer}</p>
          <p className="mt-1">{copy.printSheet.generatedLocal} · Protocol 0</p>
        </footer>
      </section>
    );
  }

  return (
    <section className="print-only text-[#111111]">
      <div className="border-b border-[#d4d4d8] pb-3">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-lg font-bold tracking-tight">{copy.printSheet.title}</h1>
          <span className="text-xs text-[#52525b] tabular-nums">{panel.date}</span>
        </div>
        {panel.notes && <p className="mt-1 text-xs text-[#52525b]">{panel.notes}</p>}
        <div className="mt-2 flex flex-wrap gap-4 text-xs tabular-nums">
          <span>
            <strong>{copy.summaryOptimal}:</strong> {evaluated.summary.optimal}
          </span>
          <span>
            <strong>{copy.summaryStandard}:</strong> {evaluated.summary.standard}
          </span>
          <span>
            <strong>{copy.summaryOutOfRange}:</strong> {evaluated.summary.outOfRange}
          </span>
          <span className="text-[#52525b]">
            ({unitSystem === 'si' ? 'SI / mmol/L' : 'mg/dL'})
          </span>
        </div>
      </div>

      <table className="mt-4 w-full border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-[#a1a1aa] text-[11px] uppercase tracking-wider text-[#52525b]">
            <th className="py-2 pr-3">{copy.printSheet.markerCol}</th>
            <th className="py-2 pr-3">{copy.printSheet.valueCol}</th>
            <th className="py-2 pr-3">{copy.printSheet.optimalCol}</th>
            <th className="py-2 pr-3">{copy.printSheet.standardCol}</th>
            <th className="py-2">{copy.printSheet.statusCol}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e4e4e7]">
          {(Object.keys(evaluated.evaluations) as BiomarkerKey[]).map((key) => {
            const ev = evaluated.evaluations[key];
            if (!ev) return null;
            const def = BIOMARKERS[key];
            const meta = dict.labs.biomarkers[key];
            const unit = formatUnit(def, unitSystem);
            const displayVal = fromConventionalUnit(key, ev.valueConventional, unitSystem);

            return (
              <tr key={key}>
                <td className="py-2 pr-3 font-medium">
                  {meta.name}
                  {def.derived ? ` (${copy.derivedTag})` : ''}
                </td>
                <td className="py-2 pr-3 font-semibold tabular-nums">
                  {displayVal} {unit}
                </td>
                <td className="py-2 pr-3 tabular-nums">
                  {formatBounds(def, def.optimal, unitSystem)} {unit}
                </td>
                <td className="py-2 pr-3 tabular-nums">
                  {formatBounds(def, def.standard, unitSystem)} {unit}
                </td>
                <td className="py-2 font-medium">{zoneText(ev.zone)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <footer className="mt-6 border-t border-[#d4d4d8] pt-3 text-[10px] leading-relaxed text-[#52525b]">
        <p>{dict.app.disclaimer}</p>
        <p className="mt-1">{copy.printSheet.generatedLocal} · Protocol 0</p>
      </footer>
    </section>
  );
}
