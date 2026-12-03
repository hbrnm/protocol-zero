import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Leaf,
  Minus,
  Plus,
  RotateCcw,
  Timer,
} from 'lucide-react';
import {
  PLANT_FOODS,
  getAnchorMaxCount,
  getAnchorsForLevel,
  getDictionary,
  type Locale,
  type PlanLevel,
  type PlantCategory,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useWeeklyLogs } from '@/db/hooks';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn, getRecentIsoWeeks } from '@/lib/utils';
import type { TimerKind } from '@/features/protocols/ProtocolTimers';
import { TodayCard } from './TodayCard';

interface PlanTabProps {
  locale: Locale;
  activeLevel: PlanLevel;
  busyWeekMode: boolean;
  onSelectLevel: (level: PlanLevel) => void;
  onNavigateLabs: () => void;
  onNavigateTimer: (timer: TimerKind) => void;
  onNavigateFmd: () => void;
  onNavigateRoutine: () => void;
}

const PLANT_CATEGORIES: readonly PlantCategory[] = [
  'vegetables',
  'fruits',
  'greens_herbs',
  'nuts_seeds',
  'legumes_grains',
  'spices_aromatics',
];

export function PlanTab({
  locale,
  activeLevel,
  busyWeekMode,
  onSelectLevel,
  onNavigateLabs,
  onNavigateTimer,
  onNavigateFmd,
  onNavigateRoutine,
}: PlanTabProps) {
  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].plan;
  const recentWeeks = getRecentIsoWeeks(4);
  const [weekIndex, setWeekIndex] = useState(0);
  const [expandedWhyId, setExpandedWhyId] = useState<string | null>(null);
  const [plantsDrawerOpen, setPlantsDrawerOpen] = useState(false);
  const [customPlant, setCustomPlant] = useState('');
  const selectedWeek = recentWeeks[weekIndex] ?? recentWeeks[0] ?? '2026-W49';

  const { logs, setAnchorCount, toggleAnchorItem, clearAnchorItems } = useWeeklyLogs(selectedWeek);
  const anchors = getAnchorsForLevel(activeLevel);

  const logMap = new Map(logs.map((l) => [l.anchorId, l]));

  const completedAnchorsCount = anchors.filter((anchor) => {
    const count = logMap.get(anchor.id)?.completedCount ?? 0;
    return count >= anchor.targetCount;
  }).length;

  const levelMeta = dict.plan.levels[String(activeLevel) as '1' | '2' | '3'];
  const presetPlantIds = new Set(PLANT_FOODS.map((p) => p.id));

  const handleAddCustomPlant = async () => {
    const cleaned = customPlant.trim();
    if (!cleaned) return;
    const itemId = `custom:${cleaned}`;
    const existingItems = logMap.get('thirty_plants')?.selectedItems ?? [];
    if (!existingItems.includes(itemId)) {
      await toggleAnchorItem('thirty_plants', itemId, 30);
    }
    setCustomPlant('');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight">{dict.plan.title}</h1>
        <p className="text-sm text-[var(--muted)]">{dict.plan.subtitle}</p>
      </div>

      {/* Today Contextual Pulse */}
      <TodayCard
        locale={locale}
        busyWeekMode={busyWeekMode}
        onNavigateTimer={onNavigateTimer}
        onNavigateFmd={onNavigateFmd}
        onNavigateRoutine={onNavigateRoutine}
        onNavigateLabs={onNavigateLabs}
      />

      {/* Progressive Level Segmented Control */}
      <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
        {([1, 2, 3] as const).map((lvl) => {
          const isSelected = activeLevel === lvl;
          const info = dict.plan.levels[String(lvl) as '1' | '2' | '3'];
          return (
            <button
              key={lvl}
              type="button"
              onClick={() => onSelectLevel(lvl)}
              className={cn(
                'flex flex-col items-center justify-center rounded-lg px-2 py-2 text-center transition-colors cursor-pointer',
                isSelected
                  ? 'bg-[var(--surface)] text-[var(--fg)] shadow-2xs border border-[var(--border)]'
                  : 'text-[var(--muted)] hover:text-[var(--fg)] border border-transparent',
              )}
            >
              <span className="text-xs font-semibold tabular-nums">
                {copy.levelTag} {lvl}
              </span>
              <span className="text-[11px] text-[var(--muted)]">{info.timeframe}</span>
            </button>
          );
        })}
      </div>

      {/* Active Level Summary + Week Switcher */}
      <Card className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold">{levelMeta.title}</h2>
            <p className="text-xs leading-relaxed text-[var(--muted)]">{levelMeta.summary}</p>
          </div>
          <Badge
            tone={completedAnchorsCount === anchors.length ? 'optimal' : 'neutral'}
            className="shrink-0 tabular-nums"
          >
            {completedAnchorsCount}/{anchors.length} {copy.completedOf}
          </Badge>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setWeekIndex((i) => Math.min(recentWeeks.length - 1, i + 1))}
            disabled={weekIndex >= recentWeeks.length - 1}
            aria-label={copy.previousWeekAria}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-center">
            <div className="text-xs font-semibold tabular-nums">{selectedWeek}</div>
            {weekIndex === 0 && (
              <div className="text-[11px] text-[var(--muted)]">{copy.currentWeek}</div>
            )}
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setWeekIndex((i) => Math.max(0, i - 1))}
            disabled={weekIndex === 0}
            aria-label={copy.nextWeekAria}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      {/* Anchors List */}
      <div className="space-y-2.5">
        {anchors.map((anchor) => {
          const logEntry = logMap.get(anchor.id);
          const current = logEntry?.completedCount ?? 0;
          const selectedItems = logEntry?.selectedItems ?? [];
          const customItems = selectedItems.filter((id) => !presetPlantIds.has(id));
          const isDone = current >= anchor.targetCount;
          const maxCount = getAnchorMaxCount(anchor);
          const pct = Math.min(100, Math.round((current / anchor.targetCount) * 100));
          const isWhyOpen = expandedWhyId === anchor.id;

          return (
            <Card key={anchor.id} className="space-y-2.5 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium text-[var(--muted)] tabular-nums">
                      L{anchor.level}
                    </span>
                    <h3 className="text-sm font-medium leading-snug">{anchor.title[locale]}</h3>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">
                    {anchor.detail[locale]}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setExpandedWhyId(isWhyOpen ? null : anchor.id)}
                      aria-expanded={isWhyOpen}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--muted)] underline-offset-2 hover:text-[var(--fg)] hover:underline cursor-pointer"
                    >
                      <Info className="h-3.5 w-3.5" />
                      <span>{isWhyOpen ? copy.hideWhyButton : copy.whyButton}</span>
                    </button>

                    {anchor.id === 'thirty_plants' && (
                      <button
                        type="button"
                        onClick={() => setPlantsDrawerOpen((v) => !v)}
                        aria-expanded={plantsDrawerOpen}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--optimal)] underline-offset-2 hover:underline cursor-pointer"
                      >
                        <Leaf className="h-3.5 w-3.5" />
                        <span>
                          {plantsDrawerOpen ? copy.plantsPickerClose : copy.plantsPickerOpen}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Tactile Stepper */}
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => void setAnchorCount(anchor.id, current - 1, anchor.targetCount)}
                    disabled={current <= 0}
                    aria-label={`${copy.decreaseAria} ${anchor.title[locale]}`}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] hover:bg-[var(--surface-subtle)] disabled:opacity-30 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <div
                    className={cn(
                      'min-w-[46px] text-center text-sm font-semibold tabular-nums',
                      isDone ? 'text-[var(--optimal)]' : 'text-[var(--fg)]',
                    )}
                  >
                    {current}/{anchor.targetCount}
                  </div>
                  <button
                    type="button"
                    onClick={() => void setAnchorCount(anchor.id, current + 1, anchor.targetCount)}
                    disabled={current >= maxCount}
                    aria-label={`${copy.increaseAria} ${anchor.title[locale]}`}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] hover:bg-[var(--surface-subtle)] disabled:opacity-30 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Biological Why & Evidence Drawer */}
              {isWhyOpen && (
                <div className="space-y-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]/70 p-3 text-xs leading-relaxed">
                  <div>
                    <span className="font-semibold text-[var(--fg)]">{copy.whyMechanismLabel}: </span>
                    <span className="text-[var(--muted)]">{anchor.why[locale]}</span>
                  </div>
                  <div className="text-[11px] text-[var(--muted)]">
                    <span className="font-semibold text-[var(--fg)]">{copy.whyEvidenceLabel}: </span>
                    <span>{anchor.evidence[locale]}</span>
                  </div>
                </div>
              )}

              {/* Interactive 30-Plants Weekly Picker */}
              {anchor.id === 'thirty_plants' && plantsDrawerOpen && (
                <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Input
                      type="text"
                      value={customPlant}
                      placeholder={copy.plantsCustomPlaceholder}
                      onChange={(e) => setCustomPlant(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          void handleAddCustomPlant();
                        }
                      }}
                      className="h-9 text-xs"
                    />
                    <Button size="sm" variant="primary" onClick={() => void handleAddCustomPlant()}>
                      {copy.plantsAddButton}
                    </Button>
                  </div>

                  {customItems.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {customItems.map((cid) => (
                        <button
                          key={cid}
                          type="button"
                          onClick={() => void toggleAnchorItem('thirty_plants', cid, 30)}
                          className="rounded-md border border-[var(--optimal)]/40 bg-[var(--optimal-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--optimal)] cursor-pointer"
                        >
                          {cid.replace(/^custom:/, '')} ×
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="space-y-2.5">
                    {PLANT_CATEGORIES.map((cat) => {
                      const items = PLANT_FOODS.filter((p) => p.category === cat);
                      return (
                        <div key={cat} className="space-y-1.5">
                          <div className="text-[11px] font-semibold text-[var(--muted)]">
                            {copy.plantCategories[cat]}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {items.map((plant) => {
                              const picked = selectedItems.includes(plant.id);
                              return (
                                <button
                                  key={plant.id}
                                  type="button"
                                  onClick={() =>
                                    void toggleAnchorItem('thirty_plants', plant.id, 30)
                                  }
                                  className={cn(
                                    'rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                                    picked
                                      ? 'border-[var(--optimal)]/40 bg-[var(--optimal-bg)] text-[var(--optimal)]'
                                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--fg)]',
                                  )}
                                >
                                  {plant.name[locale]}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {selectedItems.length > 0 && (
                    <div className="flex justify-end border-t border-[var(--border)] pt-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => void clearAnchorItems('thirty_plants', 30)}
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        {copy.plantsClearButton}
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Quiet Progress Line */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                <div
                  className={cn(
                    'h-full rounded-full transition-all',
                    isDone ? 'bg-[var(--optimal)]' : 'bg-[var(--fg)]/50',
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>

              {/* Contextual Quick Actions */}
              {anchor.id === 'slow_breathing' && (
                <div className="pt-1">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => onNavigateTimer('breathing')}
                  >
                    <Timer className="h-3.5 w-3.5" />
                    {copy.openBreathingTimer}
                  </Button>
                </div>
              )}

              {anchor.id === 'norwegian_4x4' && (
                <div className="pt-1">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => onNavigateTimer('norwegian')}
                  >
                    <Timer className="h-3.5 w-3.5" />
                    {copy.open4x4Timer}
                  </Button>
                </div>
              )}

              {anchor.id === 'fmd_quarterly' && (
                <div className="pt-1">
                  <Button size="sm" variant="secondary" onClick={onNavigateFmd}>
                    {copy.openFmdGuide}
                  </Button>
                </div>
              )}

              {anchor.id === 'lab_checkup' && (
                <div className="pt-1">
                  <Button size="sm" variant="secondary" onClick={onNavigateLabs}>
                    {copy.openLabsLink}
                  </Button>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
