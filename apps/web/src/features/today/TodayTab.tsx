import { useMemo, useState } from 'react';
import {
  Bell,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Footprints,
  Moon,
  Timer,
} from 'lucide-react';
import {
  DEFAULT_ICS_REMINDERS,
  LONGEVITY_ROUTINE,
  calculateDailyConsistency,
  generateProtocolIcs,
  type IcsReminderItem,
  type Locale,
  type PlanLevel,
  type WeeklyRoutineDay,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { downloadIcsCalendarFile } from '@/db/backup';
import { useActiveFmdCycle, useDailyLogs } from '@/db/hooks';
import { PlanTab } from '@/features/plan/PlanTab';
import type { TimerKind } from '@/features/training/ProtocolTimers';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn, getTodayDateString } from '@/lib/utils';

interface TodayTabProps {
  locale: Locale;
  activeLevel: PlanLevel;
  busyWeekMode: boolean;
  onSelectLevel: (level: PlanLevel) => void;
  onNavigateLabs: () => void;
  onNavigateMealsWalk: () => void;
  onNavigateTimer: (timer: TimerKind) => void;
  onNavigateFmd: () => void;
  onNavigateTraining: () => void;
}

const JS_DAY_TO_KEY: readonly WeeklyRoutineDay['dayKey'][] = [
  'sun',
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat',
];

function computeFmdDay(startDate: string): number {
  const [y, m, d] = startDate.split('-').map(Number);
  const startMs = Date.UTC(y ?? 2026, (m ?? 1) - 1, d ?? 1);
  const now = new Date();
  const todayMs = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(1, Math.min(6, Math.floor((todayMs - startMs) / 86400000) + 1));
}

export function TodayTab({
  locale,
  activeLevel,
  busyWeekMode,
  onSelectLevel,
  onNavigateLabs,
  onNavigateMealsWalk,
  onNavigateTimer,
  onNavigateFmd,
  onNavigateTraining,
}: TodayTabProps) {
  const copy = WEB_UI_COPY[locale].today;
  const todayDate = getTodayDateString();
  const { logs, getOrDefaultEntry, upsertDailyLog } = useDailyLogs();
  const { cycle } = useActiveFmdCycle();

  const todayEntry = getOrDefaultEntry(todayDate);
  const consistency = useMemo(
    () => calculateDailyConsistency(logs, todayDate),
    [logs, todayDate],
  );

  const [remindersOpen, setRemindersOpen] = useState(false);
  const [reminders, setReminders] = useState<IcsReminderItem[]>(() =>
    DEFAULT_ICS_REMINDERS.map((r) => ({ ...r })),
  );
  const [icsExported, setIcsExported] = useState(false);
  const [weeklyPlanOpen, setWeeklyPlanOpen] = useState(false);

  const todayRoutine = useMemo(() => {
    const dayKey = JS_DAY_TO_KEY[new Date().getDay()] ?? 'mon';
    const list = busyWeekMode ? LONGEVITY_ROUTINE.busyWeek : LONGEVITY_ROUTINE.standardWeek;
    return list.find((d) => d.dayKey === dayKey) ?? list[0]!;
  }, [busyWeekMode]);

  const activeFmdDay =
    cycle && !cycle.completedAt ? computeFmdDay(cycle.startDate) : null;

  const habitRows: Array<{
    key: 'morningLight' | 'screensOff' | 'postMealWalk' | 'nsdr';
    checked: boolean;
  }> = [
    { key: 'morningLight', checked: todayEntry.morningLight },
    { key: 'postMealWalk', checked: todayEntry.postMealWalk },
    { key: 'nsdr', checked: todayEntry.nsdr },
    { key: 'screensOff', checked: todayEntry.screensOff },
  ];

  const handleExportIcs = () => {
    const content = generateProtocolIcs(reminders, locale, todayDate);
    downloadIcsCalendarFile(content);
    setIcsExported(true);
    window.setTimeout(() => setIcsExported(false), 4500);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">{copy.title}</h1>
          <p className="text-sm text-[var(--muted)]">{copy.subtitle}</p>
        </div>
        <Badge tone="neutral" className="tabular-nums">
          {todayRoutine.dayLabel[locale]} · {todayDate}
        </Badge>
      </div>

      {/* Active FMD Banner if running */}
      {activeFmdDay !== null && (
        <button
          type="button"
          onClick={onNavigateFmd}
          className="flex w-full items-center justify-between rounded-xl border border-[var(--optimal)]/35 bg-[var(--optimal-bg)] px-4 py-2.5 text-left text-xs font-semibold text-[var(--optimal)] cursor-pointer"
        >
          <span className="tabular-nums">
            FMD DIY — {WEB_UI_COPY[locale].protocols.activeFmd.dayLabel} {activeFmdDay}/6
          </span>
          <span>→</span>
        </button>
      )}

      {/* Calm Consistency Strip (Streak + 7-day active + 7-day sleep avg) */}
      <div className="grid grid-cols-3 gap-2">
        <Card className="p-3 text-center">
          <div className="text-lg font-semibold tabular-nums text-[var(--fg)]">
            {consistency.consecutiveDays}
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--muted)]">{copy.consecutiveDays}</div>
        </Card>
        <Card className="p-3 text-center">
          <div className="text-lg font-semibold tabular-nums text-[var(--optimal)]">
            {consistency.activeLast7Days}/7
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--muted)]">{copy.activeLast7}</div>
        </Card>
        <Card className="p-3 text-center">
          <div className="text-lg font-semibold tabular-nums text-[var(--fg)]">
            {consistency.avgSleepLast7Days !== null ? `${consistency.avgSleepLast7Days}h` : '—'}
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--muted)]">{copy.avgSleep7d}</div>
        </Card>
      </div>

      {/* Daily Circadian Checklist */}
      <Card className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">{copy.checklistTitle}</h2>
          <Badge
            tone={consistency.completedHabitsToday === 4 ? 'optimal' : 'neutral'}
            className="tabular-nums"
          >
            {consistency.completedHabitsToday}/4
          </Badge>
        </div>

        <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
          {habitRows.map((row) => {
            const meta = copy.habits[row.key];
            return (
              <button
                key={row.key}
                type="button"
                onClick={() => void upsertDailyLog(todayDate, { [row.key]: !row.checked })}
                className="flex w-full items-start gap-3 px-3.5 py-3 text-left transition-colors hover:bg-[var(--surface-subtle)]/60 cursor-pointer"
              >
                <span
                  className={cn(
                    'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border',
                    row.checked
                      ? 'border-[var(--optimal)] bg-[var(--optimal)] text-[var(--bg)]'
                      : 'border-[var(--border)] bg-[var(--bg)]',
                  )}
                >
                  {row.checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    className={cn(
                      'text-xs font-semibold leading-snug',
                      row.checked && 'line-through text-[var(--muted)]',
                    )}
                  >
                    {meta.title}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--muted)]">{meta.detail}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quick Timers Row */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <Button size="sm" variant="secondary" onClick={onNavigateMealsWalk}>
            <Footprints className="h-3.5 w-3.5" />
            <span>{copy.quickWalkTimer}</span>
          </Button>
          <Button size="sm" variant="secondary" onClick={() => onNavigateTimer('nsdr')}>
            <Timer className="h-3.5 w-3.5" />
            <span>{copy.quickNsdrTimer}</span>
          </Button>
          <Button size="sm" variant="secondary" onClick={() => onNavigateTimer('breathing')}>
            <Timer className="h-3.5 w-3.5" />
            <span>{copy.quickBreathTimer}</span>
          </Button>
        </div>
      </Card>

      {/* Manual Sleep Log */}
      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Moon className="h-4 w-4 text-[var(--fg)]" />
          <h2 className="text-sm font-semibold">{copy.sleepTitle}</h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs">
            <span className="text-[var(--muted)]">{copy.sleepHoursLabel}</span>
            <Input
              type="number"
              inputMode="decimal"
              step="0.5"
              min="0"
              max="24"
              placeholder="ex. 7.5"
              value={todayEntry.sleepHours !== undefined ? String(todayEntry.sleepHours) : ''}
              onChange={(e) => {
                const raw = e.target.value;
                if (!raw.trim()) {
                  void upsertDailyLog(todayDate, { sleepHours: undefined });
                  return;
                }
                const n = Number(raw.replace(',', '.'));
                if (Number.isFinite(n) && n >= 0 && n <= 24) {
                  void upsertDailyLog(todayDate, { sleepHours: Math.round(n * 10) / 10 });
                }
              }}
            />
          </label>

          <div className="space-y-1 text-xs">
            <span className="text-[var(--muted)]">{copy.sleepQualityLabel}</span>
            <div className="grid grid-cols-5 gap-1">
              {([1, 2, 3, 4, 5] as const).map((q) => {
                const selected = todayEntry.sleepQuality === q;
                return (
                  <button
                    key={q}
                    type="button"
                    title={copy.sleepQualityLevels[q - 1]}
                    onClick={() => void upsertDailyLog(todayDate, { sleepQuality: q })}
                    className={cn(
                      'flex h-11 flex-col items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer',
                      selected
                        ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--fg)]',
                    )}
                  >
                    <span>{q}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Card>

      {/* Today Movement Preview */}
      <Card className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <Calendar className="h-4 w-4 text-[var(--fg)]" />
            <span>{todayRoutine.dayLabel[locale]}</span>
          </div>
          <Button size="sm" variant="ghost" onClick={onNavigateTraining}>
            {WEB_UI_COPY[locale].training.tabLogger} →
          </Button>
        </div>
        <div className="space-y-1 text-xs leading-relaxed text-[var(--muted)]">
          <div>
            <strong className="text-[var(--fg)]">
              {WEB_UI_COPY[locale].protocols.trainingHeader}:{' '}
            </strong>
            {todayRoutine.training[locale]}
          </div>
          <div>
            <strong className="text-[var(--fg)]">
              {WEB_UI_COPY[locale].protocols.thermalHeader}:{' '}
            </strong>
            {todayRoutine.thermal[locale]}
          </div>
        </div>
      </Card>

      {/* Offline Phone Calendar Alarms (.ics) */}
      <Card className="p-0 overflow-hidden">
        <button
          type="button"
          onClick={() => setRemindersOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold cursor-pointer hover:bg-[var(--surface-subtle)]"
        >
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 shrink-0 text-[var(--fg)]" />
            <span>{copy.remindersTitle}</span>
          </div>
          {remindersOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {remindersOpen && (
          <div className="space-y-3 border-t border-[var(--border)] p-4 text-xs">
            <p className="leading-relaxed text-[var(--muted)]">{copy.remindersSubtitle}</p>

            <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
              {reminders.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 px-3 py-2"
                >
                  <label className="flex flex-1 items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.enabled}
                      onChange={(e) => {
                        const next = reminders.map((r, i) =>
                          i === idx ? { ...r, enabled: e.target.checked } : r,
                        );
                        setReminders(next);
                      }}
                      className="h-4 w-4 rounded border-[var(--border)]"
                    />
                    <span className={cn('font-medium', !item.enabled && 'text-[var(--muted)]')}>
                      {copy.reminderLabels[item.id]}
                    </span>
                  </label>
                  <input
                    type="time"
                    value={item.time}
                    disabled={!item.enabled}
                    onChange={(e) => {
                      const next = reminders.map((r, i) =>
                        i === idx ? { ...r, time: e.target.value } : r,
                      );
                      setReminders(next);
                    }}
                    className="h-9 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 text-xs font-medium tabular-nums disabled:opacity-40"
                  />
                </div>
              ))}
            </div>

            <Button
              size="sm"
              variant="primary"
              className="w-full"
              disabled={!reminders.some((r) => r.enabled)}
              onClick={handleExportIcs}
            >
              <Bell className="h-3.5 w-3.5" />
              <span>{copy.remindersExportButton}</span>
            </Button>

            {icsExported && (
              <div className="rounded-lg bg-[var(--optimal-bg)] p-2.5 text-[var(--optimal)]">
                {copy.remindersExported}
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Collapsible Progressive Plan (Level 1-3) & 30-Plants Picker */}
      <Card className="p-0 overflow-hidden">
        <button
          type="button"
          onClick={() => setWeeklyPlanOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold cursor-pointer hover:bg-[var(--surface-subtle)]"
        >
          <span>{weeklyPlanOpen ? copy.weeklyPlanToggleClose : copy.weeklyPlanToggleOpen}</span>
          {weeklyPlanOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {weeklyPlanOpen && (
          <div className="border-t border-[var(--border)] p-4">
            <PlanTab
              locale={locale}
              activeLevel={activeLevel}
              onSelectLevel={onSelectLevel}
              onNavigateLabs={onNavigateLabs}
              onNavigateTimer={onNavigateTimer}
              onNavigateFmd={onNavigateFmd}
            />
          </div>
        )}
      </Card>
    </div>
  );
}
