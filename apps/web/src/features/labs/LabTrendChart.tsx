import { useMemo, useState } from 'react';
import {
  BIOMARKERS,
  evaluateLabPanel,
  fromConventionalUnit,
  getDictionary,
  type BiomarkerKey,
  type LabPanelEntry,
  type Locale,
  type UnitSystem,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn } from '@/lib/utils';

interface LabTrendChartProps {
  panels: readonly LabPanelEntry[];
  locale: Locale;
  unitSystem: UnitSystem;
}

interface TrendPoint {
  date: string;
  valueConventional: number;
  displayValue: number;
  zone: 'optimal' | 'standard' | 'out_of_range';
}

export function LabTrendChart({ panels, locale, unitSystem }: LabTrendChartProps) {
  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].labs;

  const seriesByKey = useMemo(() => {
    // Chronological order (oldest -> newest)
    const chronological = [...panels].sort(
      (a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt),
    );
    const map = new Map<BiomarkerKey, TrendPoint[]>();

    for (const panel of chronological) {
      const evaluated = evaluateLabPanel(panel.values);
      for (const key of Object.keys(evaluated.evaluations) as BiomarkerKey[]) {
        const ev = evaluated.evaluations[key];
        if (!ev) continue;
        const disp = fromConventionalUnit(key, ev.valueConventional, unitSystem);
        if (disp === null) continue;
        const list = map.get(key) ?? [];
        list.push({
          date: panel.date,
          valueConventional: ev.valueConventional,
          displayValue: disp,
          zone: ev.zone,
        });
        map.set(key, list);
      }
    }

    // Keep only biomarkers with at least 2 measurements
    const multiPoint = new Map<BiomarkerKey, TrendPoint[]>();
    for (const [k, pts] of map.entries()) {
      if (pts.length >= 2) {
        multiPoint.set(k, pts);
      }
    }
    return multiPoint;
  }, [panels, unitSystem]);

  const availableKeys = useMemo(() => Array.from(seriesByKey.keys()), [seriesByKey]);
  const [selectedKey, setSelectedKey] = useState<BiomarkerKey | null>(null);

  if (availableKeys.length === 0) return null;

  const activeKey =
    selectedKey && seriesByKey.has(selectedKey) ? selectedKey : availableKeys[0]!;
  const points = seriesByKey.get(activeKey) ?? [];
  const def = BIOMARKERS[activeKey];
  const unit = unitSystem === 'si' ? def.siUnit : def.conventionalUnit;

  // Compute chart domain in conventional units
  const values = points.map((p) => p.valueConventional);
  const optMin = def.optimal.min ?? def.displayScale.min;
  const optMax = def.optimal.max ?? def.displayScale.max;
  const rawMin = Math.min(...values, optMin);
  const rawMax = Math.max(...values, optMax);
  const pad = Math.max((rawMax - rawMin) * 0.18, 0.5);
  const yMin = Math.max(0, rawMin - pad);
  const yMax = rawMax + pad;

  const width = 460;
  const height = 150;
  const padX = 28;
  const padY = 18;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const toX = (idx: number) =>
    points.length <= 1 ? padX + plotW / 2 : padX + (idx / (points.length - 1)) * plotW;
  const toY = (val: number) => {
    if (yMax <= yMin) return padY + plotH / 2;
    const ratio = (val - yMin) / (yMax - yMin);
    return padY + plotH - ratio * plotH;
  };

  const optBandTop = Math.max(padY, Math.min(padY + plotH, toY(optMax)));
  const optBandBottom = Math.max(padY, Math.min(padY + plotH, toY(optMin)));
  const optBandHeight = Math.max(2, optBandBottom - optBandTop);

  const polylinePoints = points
    .map((pt, idx) => `${toX(idx).toFixed(1)},${toY(pt.valueConventional).toFixed(1)}`)
    .join(' ');

  const firstPt = points[0];
  const lastPt = points[points.length - 1];

  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold">{copy.trendTitle}</h2>
          <p className="text-[11px] text-[var(--muted)]">{copy.trendSubtitle}</p>
        </div>
        <Badge tone="optimal">{copy.trendOptimalBand}</Badge>
      </div>

      {/* Biomarker selector pills */}
      <div className="flex flex-wrap gap-1.5">
        {availableKeys.map((key) => {
          const isSelected = key === activeKey;
          const shortName = dict.labs.biomarkers[key].name.split(' (')[0];
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedKey(key)}
              className={cn(
                'rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                isSelected
                  ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--fg)]',
              )}
            >
              {shortName}
            </button>
          );
        })}
      </div>

      {/* Responsive SVG Plot */}
      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-36 w-full overflow-visible"
          role="img"
          aria-label={dict.labs.biomarkers[activeKey].name}
        >
          {/* Optimal band */}
          <rect
            x={padX}
            y={optBandTop}
            width={plotW}
            height={optBandHeight}
            rx={4}
            fill="var(--optimal)"
            fillOpacity={0.14}
          />

          {/* Trend polyline */}
          <polyline
            fill="none"
            stroke="var(--fg)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />

          {/* Points & value labels */}
          {points.map((pt, idx) => {
            const cx = toX(idx);
            const cy = toY(pt.valueConventional);
            const fillColor =
              pt.zone === 'optimal'
                ? 'var(--optimal)'
                : pt.zone === 'standard'
                  ? 'var(--standard)'
                  : 'var(--alert)';
            return (
              <g key={`${pt.date}_${idx}`}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={4.5}
                  fill={fillColor}
                  stroke="var(--surface)"
                  strokeWidth={2}
                />
                <text
                  x={cx}
                  y={Math.max(11, cy - 9)}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="var(--fg)"
                >
                  {pt.displayValue}
                </text>
              </g>
            );
          })}
        </svg>

        {firstPt && lastPt && (
          <div className="mt-1 flex items-center justify-between text-[11px] text-[var(--muted)] tabular-nums">
            <span>
              {firstPt.date}: {firstPt.displayValue} {unit}
            </span>
            <span className="font-medium text-[var(--fg)]">
              {lastPt.date}: {lastPt.displayValue} {unit}
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
