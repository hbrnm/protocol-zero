import { useEffect, useState } from 'react';
import {
  LONGEVITY_ROUTINE,
  getDictionary,
  type Locale,
  type UserProfile,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn } from '@/lib/utils';
import { HeartRateZonesCard } from './HeartRateZonesCard';
import { ProtocolTimers, type TimerKind } from './ProtocolTimers';
import { WorkoutLogger } from './WorkoutLogger';

export type TrainingSubTab = 'plan' | 'logger' | 'timers';

interface TrainingTabProps {
  locale: Locale;
  busyWeekMode: boolean;
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  onToggleBusyWeek: (enabled: boolean) => void;
  initialSubTab?: TrainingSubTab;
  initialTimer?: TimerKind;
}

export function TrainingTab({
  locale,
  busyWeekMode,
  profile,
  onUpdateProfile,
  onToggleBusyWeek,
  initialSubTab,
  initialTimer,
}: TrainingTabProps) {
  const dict = getDictionary(locale);
  const trCopy = WEB_UI_COPY[locale].training;
  const copy = WEB_UI_COPY[locale].protocols;

  const [subTab, setSubTab] = useState<TrainingSubTab>(initialSubTab ?? 'plan');
  const [timerSelection, setTimerSelection] = useState<TimerKind>(initialTimer ?? 'norwegian');

  useEffect(() => {
    if (initialSubTab) setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    if (initialTimer) setTimerSelection(initialTimer);
  }, [initialTimer]);

  const activeRoutine = busyWeekMode ? LONGEVITY_ROUTINE.busyWeek : LONGEVITY_ROUTINE.standardWeek;

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight">{trCopy.title}</h1>
        <p className="text-sm text-[var(--muted)]">{trCopy.subtitle}</p>
      </div>

      {/* 3 Sub-tabs */}
      <div className="grid grid-cols-3 gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
        {(['plan', 'logger', 'timers'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSubTab(t)}
            className={cn(
              'min-h-[38px] rounded-lg px-2 py-1 text-xs font-semibold transition-colors cursor-pointer',
              subTab === t
                ? 'bg-[var(--surface)] text-[var(--fg)] border border-[var(--border)] shadow-2xs'
                : 'text-[var(--muted)] hover:text-[var(--fg)] border border-transparent',
            )}
          >
            {t === 'plan'
              ? trCopy.tabPlan
              : t === 'logger'
                ? trCopy.tabLogger
                : trCopy.tabTimers}
          </button>
        ))}
      </div>

      {subTab === 'plan' && (
        <div className="space-y-4">
          {/* Heart Rate Zones Calculator */}
          <HeartRateZonesCard
            locale={locale}
            profile={profile}
            onUpdateProfile={onUpdateProfile}
          />

          {/* Busy Week Toggle */}
          <Card className="flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-sm font-semibold">{dict.protocols.busyWeekLabel}</div>
              <div className="text-xs text-[var(--muted)]">
                2× Full Body (40% 1RM) · 1× 4×4 · Sleep anchors
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={busyWeekMode}
              onClick={() => onToggleBusyWeek(!busyWeekMode)}
              className={cn(
                'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors cursor-pointer',
                busyWeekMode
                  ? 'border-[var(--optimal)] bg-[var(--optimal)]'
                  : 'border-[var(--border)] bg-[var(--surface-subtle)]',
              )}
            >
              <span
                className={cn(
                  'inline-block h-5 w-5 transform rounded-full bg-[var(--surface)] shadow-xs transition-transform',
                  busyWeekMode ? 'translate-x-6' : 'translate-x-1',
                )}
              />
            </button>
          </Card>

          {/* 7-Day Plan */}
          <Card className="divide-y divide-[var(--border)] py-1">
            {activeRoutine.map((row) => (
              <div key={row.dayKey} className="py-3 text-xs space-y-1">
                <div className="font-semibold text-[var(--fg)]">{row.dayLabel[locale]}</div>
                <div className="text-[var(--muted)]">
                  <span className="font-medium text-[var(--fg)]">{copy.trainingHeader}: </span>
                  {row.training[locale]}
                </div>
                <div className="text-[var(--muted)]">
                  <span className="font-medium text-[var(--fg)]">{copy.thermalHeader}: </span>
                  {row.thermal[locale]}
                </div>
              </div>
            ))}
          </Card>

          {/* Why the Movement Triad + Thermal Logic */}
          <Card className="space-y-3.5">
            <h2 className="text-sm font-semibold">{copy.routineWhyTitle}</h2>
            <div className="space-y-2">
              {LONGEVITY_ROUTINE.triadExplanation.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-xs space-y-0.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[var(--fg)]">{item.pillar[locale]}</span>
                    <Badge tone="neutral" className="tabular-nums">
                      {item.dose[locale]}
                    </Badge>
                  </div>
                  <p className="leading-relaxed text-[var(--muted)]">{item.mechanism[locale]}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[var(--border)] pt-3">
              <h3 className="text-xs font-semibold">{copy.routineThermalTitle}</h3>
              {LONGEVITY_ROUTINE.thermalLogic.map((item, idx) => (
                <div key={idx} className="text-xs leading-relaxed">
                  <span className="font-semibold text-[var(--fg)]">{item.title[locale]} </span>
                  <span className="text-[var(--muted)]">{item.detail[locale]}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Anti-Sabotage Rules */}
          <Card className="space-y-2">
            <h2 className="text-sm font-semibold">{copy.antiSabotageTitle}</h2>
            <ol className="list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--muted)]">
              {LONGEVITY_ROUTINE.antiSabotageRules.map((rule, idx) => (
                <li key={idx}>{rule[locale]}</li>
              ))}
            </ol>
          </Card>
        </div>
      )}

      {subTab === 'logger' && <WorkoutLogger locale={locale} />}

      {subTab === 'timers' && (
        <ProtocolTimers
          locale={locale}
          profile={profile}
          onUpdateProfile={onUpdateProfile}
          initialTimer={timerSelection}
        />
      )}
    </div>
  );
}
