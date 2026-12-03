import { useMemo } from 'react';
import { ArrowRight, Calendar, Timer } from 'lucide-react';
import {
  LONGEVITY_ROUTINE,
  getFmdCycleProgress,
  summarizeBloodPressureLogs,
  type Locale,
  type WeeklyRoutineDay,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useActiveFmdCycle, useBloodPressureLogs } from '@/db/hooks';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn, getTodayDateString } from '@/lib/utils';
import type { TimerKind } from '@/features/protocols/ProtocolTimers';

interface TodayCardProps {
  locale: Locale;
  busyWeekMode: boolean;
  onNavigateTimer: (timer: TimerKind) => void;
  onNavigateFmd: () => void;
  onNavigateRoutine: () => void;
  onNavigateLabs: () => void;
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

export function TodayCard({
  locale,
  busyWeekMode,
  onNavigateTimer,
  onNavigateFmd,
  onNavigateRoutine,
  onNavigateLabs,
}: TodayCardProps) {
  const copy = WEB_UI_COPY[locale].plan;
  const { cycle } = useActiveFmdCycle();
  const { logs: bpLogs } = useBloodPressureLogs();

  const todayRoutine = useMemo(() => {
    const dayKey = JS_DAY_TO_KEY[new Date().getDay()] ?? 'mon';
    const list = busyWeekMode ? LONGEVITY_ROUTINE.busyWeek : LONGEVITY_ROUTINE.standardWeek;
    return list.find((d) => d.dayKey === dayKey) ?? list[0]!;
  }, [busyWeekMode]);

  const bpSummary = useMemo(() => summarizeBloodPressureLogs(bpLogs, 7), [bpLogs]);
  const fmdProgress =
    cycle && !cycle.completedAt
      ? getFmdCycleProgress(cycle.startDate, getTodayDateString())
      : null;

  return (
    <Card className="space-y-3 border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-[var(--fg)]" />
          <span className="text-xs font-semibold tracking-tight">
            {copy.todayBadge} · {todayRoutine.dayLabel[locale]}
          </span>
          {busyWeekMode && <Badge tone="neutral">{copy.todayBusyTag}</Badge>}
        </div>

        {bpSummary && (
          <button
            type="button"
            onClick={onNavigateLabs}
            className="cursor-pointer"
          >
            <Badge
              tone={
                bpSummary.zone === 'optimal'
                  ? 'optimal'
                  : bpSummary.zone === 'standard'
                    ? 'standard'
                    : 'alert'
              }
              className="tabular-nums"
            >
              {copy.todayBp7d}: {bpSummary.avgSystolic}/{bpSummary.avgDiastolic}
            </Badge>
          </button>
        )}
      </div>

      {fmdProgress !== null && (
        <button
          type="button"
          onClick={onNavigateFmd}
          className={cn(
            'flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium cursor-pointer',
            fmdProgress.isExpired
              ? 'border-[var(--standard)]/35 bg-[var(--standard-bg)] text-[var(--standard)]'
              : 'border-[var(--optimal)]/35 bg-[var(--optimal-bg)] text-[var(--optimal)]',
          )}
        >
          <span className="tabular-nums">
            {fmdProgress.isExpired
              ? copy.todayFmdExpired
              : `${copy.todayFmdActive} — ${WEB_UI_COPY[locale].protocols.activeFmd.dayLabel} ${fmdProgress.clampedDay}/6`}
          </span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      )}

      <div className="space-y-1 text-xs leading-relaxed">
        <div>
          <span className="font-semibold text-[var(--fg)]">{copy.todayTrainingLabel}: </span>
          <span className="text-[var(--muted)]">{todayRoutine.training[locale]}</span>
        </div>
        <div>
          <span className="font-semibold text-[var(--fg)]">{copy.todayThermalLabel}: </span>
          <span className="text-[var(--muted)]">{todayRoutine.thermal[locale]}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] pt-2.5">
        <button
          type="button"
          onClick={() => onNavigateTimer('breathing')}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg)] hover:bg-[var(--surface-subtle)] cursor-pointer"
        >
          <Timer className="h-3 w-3" />
          <span>{copy.todayQuickBreath}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigateTimer('cold')}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg)] hover:bg-[var(--surface-subtle)] cursor-pointer"
        >
          <Timer className="h-3 w-3" />
          <span>{copy.todayQuickCold}</span>
        </button>
        <button
          type="button"
          onClick={onNavigateRoutine}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
        >
          <span>{copy.todayQuickRoutine}</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </Card>
  );
}
