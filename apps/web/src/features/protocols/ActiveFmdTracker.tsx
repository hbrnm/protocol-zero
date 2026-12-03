import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { getFmdCycleProgress, type Locale } from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useActiveFmdCycle } from '@/db/hooks';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn, getTodayDateString } from '@/lib/utils';

interface ActiveFmdTrackerProps {
  locale: Locale;
}

const DAILY_TASK_IDS = [
  'breakfast',
  'lunch',
  'snack',
  'dinner',
  'water',
  'electrolytes',
] as const;

export function ActiveFmdTracker({ locale }: ActiveFmdTrackerProps) {
  const copy = WEB_UI_COPY[locale].protocols.activeFmd;
  const { cycle, startCycle, toggleDayTask, completeCycleAndMarkPlan, clearCycle } =
    useActiveFmdCycle();

  const progress = useMemo(
    () => (cycle ? getFmdCycleProgress(cycle.startDate, getTodayDateString()) : null),
    [cycle],
  );
  const computedDay = progress?.clampedDay ?? 1;
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  if (!cycle) {
    return (
      <Card className="space-y-3 border-[var(--border)] bg-[var(--surface-subtle)]/50">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold">{copy.title}</h2>
          <p className="text-xs leading-relaxed text-[var(--muted)]">{copy.idleDescription}</p>
        </div>
        <Button size="sm" variant="primary" onClick={() => void startCycle()}>
          <Play className="h-3.5 w-3.5" />
          <span>{copy.startButton}</span>
        </Button>
      </Card>
    );
  }

  const activeDay = selectedDay ?? computedDay;
  const checkedForDay = cycle.checkedByDay[String(activeDay)] ?? [];
  const tasksForDay =
    activeDay === 6
      ? DAILY_TASK_IDS.filter((id) => id !== 'electrolytes')
      : DAILY_TASK_IDS;

  return (
    <Card className="space-y-3.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-semibold">{copy.title}</h2>
            {cycle.completedAt ? (
              <Badge tone="optimal">{copy.completedBadge}</Badge>
            ) : progress?.isExpired ? (
              <Badge tone="standard">{copy.expiredBadge}</Badge>
            ) : (
              <Badge tone="neutral" className="tabular-nums">
                {copy.dayLabel} {computedDay}/6
              </Badge>
            )}
          </div>
          <p className="text-[11px] text-[var(--muted)] tabular-nums">
            {copy.startedOn} {cycle.startDate}
          </p>
        </div>

        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setSelectedDay(null);
            void clearCycle();
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{copy.resetButton}</span>
        </Button>
      </div>

      {/* Day 1-6 selector */}
      <div className="grid grid-cols-6 gap-1">
        {[1, 2, 3, 4, 5, 6].map((dayNum) => {
          const dayTasks = cycle.checkedByDay[String(dayNum)] ?? [];
          const requiredCount = dayNum === 6 ? 5 : 6;
          const dayDone = dayTasks.length >= requiredCount;
          const isSelected = activeDay === dayNum;
          return (
            <button
              key={dayNum}
              type="button"
              onClick={() => setSelectedDay(dayNum)}
              className={cn(
                'flex flex-col items-center justify-center rounded-lg border py-1.5 text-xs font-semibold tabular-nums transition-colors cursor-pointer',
                isSelected
                  ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                  : dayDone
                    ? 'border-[var(--optimal)]/40 bg-[var(--optimal-bg)] text-[var(--optimal)]'
                    : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--fg)]',
              )}
            >
              <span>
                {copy.dayShortPrefix}
                {dayNum}
              </span>
              <span className="text-[10px] opacity-80">
                {dayTasks.length}/{requiredCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Daily Checkboxes */}
      <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
        {tasksForDay.map((taskId) => {
          const checked = checkedForDay.includes(taskId);
          return (
            <button
              key={taskId}
              type="button"
              onClick={() => void toggleDayTask(activeDay, taskId)}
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
              <span className={cn('flex-1', checked && 'line-through text-[var(--muted)]')}>
                {copy.tasks[taskId]}
              </span>
            </button>
          );
        })}
      </div>

      {!cycle.completedAt && (
        <Button
          size="sm"
          variant="primary"
          className="w-full"
          onClick={() => void completeCycleAndMarkPlan()}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{copy.completeAndLogButton}</span>
        </Button>
      )}
    </Card>
  );
}
