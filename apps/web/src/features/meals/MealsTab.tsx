import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Footprints,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  NUTRITION_GUIDE,
  getDictionary,
  type GroceryCategory,
  type Locale,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useDailyLogs, useGroceryChecklist } from '@/db/hooks';
import { SupplementsTab, type SupplementsSubTab } from '@/features/supplements/SupplementsTab';
import { playCue, useWakeLock } from '@/lib/audioWakeLock';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { formatMmSs, useDriftFreeTimer } from '@/lib/useDriftFreeTimer';
import { cn, getTodayDateString } from '@/lib/utils';

export type MealsSubTab = 'menu' | 'supplements';

interface MealsTabProps {
  locale: Locale;
  initialSubTab?: MealsSubTab;
  initialSupplementsSubTab?: SupplementsSubTab;
}

const GROCERY_CATEGORIES: readonly GroceryCategory[] = [
  'proteins',
  'legumes_plants',
  'veggies_greens',
  'healthy_fats',
];

const JS_DAY_TO_KEY = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

export function MealsTab({
  locale,
  initialSubTab,
  initialSupplementsSubTab,
}: MealsTabProps) {
  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].meals;

  const [subTab, setSubTab] = useState<MealsSubTab>(initialSubTab ?? 'menu');
  const [selectedDayKey, setSelectedDayKey] = useState<string>(
    () => JS_DAY_TO_KEY[new Date().getDay()] ?? 'mon',
  );
  const [autoMarkToday, setAutoMarkToday] = useState(true);

  const { itemsMap, toggleItem, resetChecklist } = useGroceryChecklist();
  const { upsertDailyLog } = useDailyLogs();

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  const handleWalkComplete = useMemo(
    () => () => {
      playCue('done', false);
      if (autoMarkToday) {
        void upsertDailyLog(getTodayDateString(), { postMealWalk: true });
      }
    },
    [autoMarkToday, upsertDailyLog],
  );

  const walkTimer = useDriftFreeTimer(600, handleWalkComplete);
  useWakeLock(walkTimer.running);

  const activeDayMenu =
    NUTRITION_GUIDE.weeklyMenu.find((d) => d.dayKey === selectedDayKey) ??
    NUTRITION_GUIDE.weeklyMenu[0]!;

  const checkedCount = NUTRITION_GUIDE.groceryList.filter(
    (item) => itemsMap.get(item.id)?.checked,
  ).length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight">{copy.title}</h1>
        <p className="text-sm text-[var(--muted)]">{copy.subtitle}</p>
      </div>

      {/* 2 Main Sub-tabs: Glycemia & Menu | Supplements */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
        {(['menu', 'supplements'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSubTab(t)}
            className={cn(
              'h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer',
              subTab === t
                ? 'bg-[var(--surface)] text-[var(--fg)] border border-[var(--border)] shadow-2xs'
                : 'text-[var(--muted)] hover:text-[var(--fg)] border border-transparent',
            )}
          >
            {t === 'menu' ? copy.tabMenu : copy.tabSupplements}
          </button>
        ))}
      </div>

      {subTab === 'menu' ? (
        <div className="space-y-4">
          {/* 10-Min Post-Meal Walk Timer */}
          <Card className="space-y-3.5 border-[var(--optimal)]/30 bg-[var(--surface)]">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <Footprints className="h-4 w-4 text-[var(--optimal)]" />
                  <h2 className="text-sm font-semibold">{copy.walkTimerTitle}</h2>
                </div>
                <p className="text-xs text-[var(--muted)]">{copy.walkTimerDesc}</p>
              </div>
              {walkTimer.done && <Badge tone="optimal">{copy.walkTimerDone}</Badge>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3">
              <div className="text-3xl font-semibold tracking-tight tabular-nums">
                {formatMmSs(walkTimer.remainingSec)}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() =>
                    walkTimer.running ? walkTimer.pause() : walkTimer.startOrResume()
                  }
                >
                  {walkTimer.running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{walkTimer.running ? copy.walkTimerPause : copy.walkTimerStart}</span>
                </Button>
                <Button size="sm" variant="secondary" onClick={walkTimer.reset}>
                  <RotateCcw className="h-4 w-4" />
                  <span className="sr-only">{copy.walkTimerReset}</span>
                </Button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-[var(--muted)] cursor-pointer">
              <input
                type="checkbox"
                checked={autoMarkToday}
                onChange={(e) => setAutoMarkToday(e.target.checked)}
                className="h-4 w-4 rounded border-[var(--border)]"
              />
              <span>{copy.walkTimerMarkToday}</span>
            </label>
          </Card>

          {/* 5 Glycemic Control Levers */}
          <Card className="space-y-3">
            <div className="space-y-0.5">
              <h2 className="text-sm font-semibold">{copy.glycemicTitle}</h2>
              <p className="text-xs text-[var(--muted)]">{copy.glycemicSubtitle}</p>
            </div>

            <div className="space-y-2">
              {NUTRITION_GUIDE.glycemicLevers.map((lever) => (
                <div
                  key={lever.id}
                  className="space-y-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-xs"
                >
                  <div className="font-semibold text-[var(--fg)]">
                    {lever.order}. {lever.title[locale]}
                  </div>
                  <p className="leading-relaxed text-[var(--muted)]">{lever.detail[locale]}</p>
                  {lever.caution && (
                    <div className="mt-1.5 flex items-start gap-1.5 rounded-md bg-[var(--standard-bg)] p-2 text-[11px] text-[var(--standard)]">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{lever.caution[locale]}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Nutrition Principles & Leucine Threshold */}
          <Card className="space-y-2 bg-[var(--surface-subtle)]/50 text-xs leading-relaxed">
            <h2 className="text-sm font-semibold text-[var(--fg)]">{copy.principlesTitle}</h2>
            <p className="text-[var(--muted)]">{NUTRITION_GUIDE.principlesSummary[locale]}</p>
            <p className="font-medium text-[var(--fg)]">{NUTRITION_GUIDE.leucineNote[locale]}</p>
          </Card>

          {/* 7-Day Anti-Inflammatory Sample Menu */}
          <Card className="space-y-3.5">
            <h2 className="text-sm font-semibold">{copy.menuTitle}</h2>

            <div className="grid grid-cols-7 gap-1">
              {NUTRITION_GUIDE.weeklyMenu.map((day) => {
                const active = day.dayKey === selectedDayKey;
                return (
                  <button
                    key={day.dayKey}
                    type="button"
                    onClick={() => setSelectedDayKey(day.dayKey)}
                    className={cn(
                      'rounded-lg border py-1.5 text-center text-[11px] font-semibold transition-colors cursor-pointer',
                      active
                        ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--fg)]',
                    )}
                  >
                    {day.dayLabel[locale].slice(0, 3)}
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5">
              <div className="py-2.5 text-xs space-y-0.5">
                <div className="font-semibold text-[var(--fg)]">{copy.breakfastLabel}</div>
                <p className="leading-relaxed text-[var(--muted)]">
                  {activeDayMenu.breakfast[locale]}
                </p>
              </div>
              <div className="py-2.5 text-xs space-y-0.5">
                <div className="font-semibold text-[var(--fg)]">{copy.lunchLabel}</div>
                <p className="leading-relaxed text-[var(--muted)]">{activeDayMenu.lunch[locale]}</p>
              </div>
              <div className="py-2.5 text-xs space-y-0.5">
                <div className="font-semibold text-[var(--fg)]">{copy.dinnerLabel}</div>
                <p className="leading-relaxed text-[var(--muted)]">
                  {activeDayMenu.dinner[locale]}
                </p>
              </div>
            </div>
          </Card>

          {/* Interactive Weekly Grocery List */}
          <Card className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold">{copy.groceryTitle}</h2>
                <p className="text-[11px] text-[var(--muted)] tabular-nums">
                  {checkedCount}/{NUTRITION_GUIDE.groceryList.length} {copy.checkedCount}
                </p>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => void resetChecklist()}
                disabled={checkedCount === 0}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {dict.common.reset}
              </Button>
            </div>

            <div className="space-y-3.5">
              {GROCERY_CATEGORIES.map((cat) => {
                const items = NUTRITION_GUIDE.groceryList.filter((i) => i.category === cat);
                return (
                  <div key={cat} className="space-y-1.5">
                    <h3 className="text-xs font-semibold text-[var(--muted)]">
                      {copy.groceryCategories[cat]}
                    </h3>
                    <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
                      {items.map((item) => {
                        const checked = Boolean(itemsMap.get(item.id)?.checked);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => void toggleItem(item.id)}
                            className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-xs transition-colors hover:bg-[var(--surface-subtle)]/60 cursor-pointer"
                          >
                            <span
                              className={cn(
                                'flex h-5 w-5 shrink-0 items-center justify-center rounded border',
                                checked
                                  ? 'border-[var(--optimal)] bg-[var(--optimal)] text-[var(--bg)]'
                                  : 'border-[var(--border)] bg-[var(--bg)]',
                              )}
                            >
                              {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                            </span>
                            <span
                              className={cn(
                                'flex-1 leading-snug',
                                checked && 'line-through text-[var(--muted)]',
                              )}
                            >
                              {item.label[locale]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      ) : (
        <SupplementsTab
          locale={locale}
          initialSubTab={initialSupplementsSubTab}
          embedded
        />
      )}
    </div>
  );
}
