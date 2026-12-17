import { useMemo } from 'react';
import { Minus, Plus, Users } from 'lucide-react';
import { calculateDailyConsistency, type Locale } from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useDailyLogs } from '@/db/hooks';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { getTodayDateString } from '@/lib/utils';

interface SocialHealthCardProps {
  locale: Locale;
}

export function SocialHealthCard({ locale }: SocialHealthCardProps) {
  const copy = WEB_UI_COPY[locale].labs;
  const todayDate = getTodayDateString();
  const { logs, getOrDefaultEntry, upsertDailyLog } = useDailyLogs();

  const todayEntry = getOrDefaultEntry(todayDate);
  const summary = useMemo(
    () => calculateDailyConsistency(logs, todayDate),
    [logs, todayDate],
  );

  const count = todayEntry.socialInteractions;

  const setCount = (next: number) => {
    const clamped = Math.max(0, Math.min(50, next));
    void upsertDailyLog(todayDate, { socialInteractions: clamped });
  };

  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-[var(--fg)]" />
            <h2 className="text-sm font-semibold">{copy.socialTitle}</h2>
          </div>
          <p className="text-xs leading-relaxed text-[var(--muted)]">{copy.socialSubtitle}</p>
        </div>
        <Badge tone={summary.totalSocialLast7Days >= 7 ? 'optimal' : 'neutral'} className="tabular-nums">
          {copy.socialWeekTotalLabel}: {summary.totalSocialLast7Days}
        </Badge>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
        <span className="text-xs font-medium text-[var(--fg)]">{copy.socialTodayLabel}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={count <= 0}
            onClick={() => setCount(count - 1)}
            aria-label="Decrease social interactions"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-subtle)] disabled:opacity-30 cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-[36px] text-center text-base font-semibold tabular-nums">
            {count}
          </span>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            aria-label="Increase social interactions"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <p className="text-[11px] text-[var(--muted)]">{copy.socialHint}</p>
    </Card>
  );
}
