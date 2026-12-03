import { useEffect } from 'react';
import { Pause, Play, RotateCcw, SkipForward, Volume2, VolumeX } from 'lucide-react';
import type { Locale, UserProfile } from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn } from '@/lib/utils';
import { HeartRateZonesCard } from './HeartRateZonesCard';
import {
  formatMmSs,
  NORWEGIAN_PHASES,
  resolveNorwegianPosition,
  useProtocolTimers,
  type TimerKind,
} from './TimerContext';

export type { TimerKind } from './TimerContext';

interface ProtocolTimersProps {
  locale: Locale;
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  initialTimer?: TimerKind;
}

export function ProtocolTimers({
  locale,
  profile,
  onUpdateProfile,
  initialTimer,
}: ProtocolTimersProps) {
  const copy = WEB_UI_COPY[locale].protocols.timers;
  const {
    activeTimer,
    setActiveTimer,
    muted,
    toggleMuted,
    breathMinutes,
    setBreathMinutes,
    coldMinutes,
    setColdMinutes,
    saunaMinutes,
    setSaunaMinutes,
    breath,
    norwegian,
    cold,
    sauna,
    skipNorwegianPhase,
  } = useProtocolTimers();

  useEffect(() => {
    if (initialTimer) {
      setActiveTimer(initialTimer);
    }
  }, [initialTimer, setActiveTimer]);

  // Breathing display helpers
  const totalBreathCycles = breathMinutes * 6;
  const secInCycle = breath.elapsedSec % 10;
  const breathPhase: 'inhale' | 'exhale' = secInCycle < 4 ? 'inhale' : 'exhale';
  const breathPhaseRemaining = breathPhase === 'inhale' ? 4 - secInCycle : 10 - secInCycle;
  const currentCycleNumber = Math.min(totalBreathCycles, Math.floor(breath.elapsedSec / 10) + 1);

  // Norwegian 4x4 display helpers
  const nPos = resolveNorwegianPosition(norwegian.elapsedSec);
  const currentNPhase = NORWEGIAN_PHASES[nPos.phaseIdx] ?? NORWEGIAN_PHASES[0]!;

  return (
    <div className="space-y-4">
      {/* Intro & Mute Bar */}
      <Card className="flex flex-wrap items-center justify-between gap-2 bg-[var(--surface-subtle)]/60 py-3">
        <div className="space-y-0.5 text-xs">
          <div className="font-medium text-[var(--fg)]">{copy.intro}</div>
          <div className="text-[11px] text-[var(--muted)]">{copy.wakeLockNote}</div>
        </div>
        <Button size="sm" variant="secondary" onClick={toggleMuted}>
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          <span>{muted ? copy.soundMuted : copy.soundOn}</span>
        </Button>
      </Card>

      {/* 4 Timer Selectors */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {(
          [
            { id: 'breathing', label: copy.breathingShort },
            { id: 'norwegian', label: copy.norwegianShort },
            { id: 'cold', label: copy.coldShort },
            { id: 'sauna', label: copy.saunaShort },
          ] as const
        ).map((item) => {
          const active = activeTimer === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTimer(item.id)}
              className={cn(
                'rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer',
                active
                  ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--fg)]',
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TIMER 1: SLOW 4-6 BREATHING */}
      {activeTimer === 'breathing' && (
        <Card className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold">{copy.breathingTitle}</h2>
            <p className="text-xs text-[var(--muted)]">{copy.breathingDesc}</p>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[var(--muted)]">{copy.durationLabel}:</span>
            <div className="flex items-center gap-1.5">
              {([3, 5, 10] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    breath.reset();
                    setBreathMinutes(m);
                  }}
                  className={cn(
                    'rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums cursor-pointer',
                    breathMinutes === m
                      ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]',
                  )}
                >
                  {m} min
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-4">
            <div className="relative flex h-48 w-48 items-center justify-center">
              <div
                className={cn(
                  'absolute inset-4 rounded-full border-2 transition-transform ease-in-out',
                  breath.running
                    ? breathPhase === 'inhale'
                      ? 'scale-100 border-[var(--optimal)] bg-[var(--optimal)]/15 duration-[4000ms]'
                      : 'scale-65 border-[var(--fg)]/40 bg-[var(--surface-subtle)] duration-[6000ms]'
                    : 'scale-75 border-[var(--border)] bg-[var(--surface-subtle)] duration-300',
                )}
              />
              <div className="relative z-10 text-center">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {breath.done
                    ? copy.completed
                    : !breath.running && breath.elapsedSec === 0
                      ? copy.ready
                      : breathPhase === 'inhale'
                        ? copy.inhale
                        : copy.exhale}
                </div>
                <div className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">
                  {breath.done ? '0' : breathPhaseRemaining}s
                </div>
                <div className="mt-1 text-[11px] text-[var(--muted)] tabular-nums">
                  {copy.cycleLabel} {currentCycleNumber}/{totalBreathCycles} ·{' '}
                  {formatMmSs(breath.remainingSec)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2">
            <Button
              variant="primary"
              onClick={() => (breath.running ? breath.pause() : breath.startOrResume())}
              className="min-w-[130px]"
            >
              {breath.running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{breath.running ? copy.pause : copy.start}</span>
            </Button>
            <Button variant="secondary" onClick={breath.reset}>
              <RotateCcw className="h-4 w-4" />
              <span>{copy.reset}</span>
            </Button>
          </div>
        </Card>
      )}

      {/* TIMER 2: NORWEGIAN 4x4 + HR ZONES */}
      {activeTimer === 'norwegian' && (
        <div className="space-y-4">
          <Card className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-sm font-semibold">{copy.norwegianTitle}</h2>
              <p className="text-xs text-[var(--muted)]">{copy.norwegianDesc}</p>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-6 text-center">
              <Badge
                tone={
                  nPos.done
                    ? 'optimal'
                    : currentNPhase.kind === 'work'
                      ? 'alert'
                      : currentNPhase.kind === 'recovery'
                        ? 'optimal'
                        : 'neutral'
                }
              >
                {nPos.done
                  ? copy.completed
                  : `${copy.phases[currentNPhase.kind]}${
                      currentNPhase.round ? ` · ${copy.roundLabel} ${currentNPhase.round}/4` : ''
                    }`}
              </Badge>

              <div className="mt-3 text-6xl font-semibold tracking-tight tabular-nums">
                {formatMmSs(nPos.phaseRemainingSec)}
              </div>

              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[var(--muted)]">
                {nPos.done ? copy.completed : copy.phaseTips[currentNPhase.kind]}
              </p>

              <div className="mt-4 flex items-center gap-1.5">
                {NORWEGIAN_PHASES.map((p, idx) => (
                  <span
                    key={idx}
                    className={cn(
                      'h-2 rounded-full transition-all',
                      p.kind === 'work' ? 'w-5' : 'w-2.5',
                      idx < nPos.phaseIdx || nPos.done
                        ? 'bg-[var(--optimal)]'
                        : idx === nPos.phaseIdx
                          ? p.kind === 'work'
                            ? 'bg-[var(--alert)]'
                            : 'bg-[var(--fg)]'
                          : 'bg-[var(--border)]',
                    )}
                  />
                ))}
              </div>

              <div className="mt-2 text-[11px] text-[var(--muted)] tabular-nums">
                Total: {formatMmSs(nPos.totalRemainingSec)}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button
                variant="primary"
                onClick={() => (norwegian.running ? norwegian.pause() : norwegian.startOrResume())}
                className="min-w-[130px]"
              >
                {norwegian.running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{norwegian.running ? copy.pause : copy.start}</span>
              </Button>
              <Button variant="secondary" onClick={skipNorwegianPhase} disabled={nPos.done}>
                <SkipForward className="h-4 w-4" />
                <span>{copy.skipPhase}</span>
              </Button>
              <Button variant="ghost" onClick={norwegian.reset}>
                <RotateCcw className="h-4 w-4" />
                <span>{copy.reset}</span>
              </Button>
            </div>
          </Card>

          <HeartRateZonesCard
            locale={locale}
            profile={profile}
            onUpdateProfile={onUpdateProfile}
          />
        </div>
      )}

      {/* TIMER 3: COLD SHOWER (2m / 3m) */}
      {activeTimer === 'cold' && (
        <Card className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold">{copy.coldTitle}</h2>
            <p className="text-xs text-[var(--muted)]">{copy.coldDesc}</p>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[var(--muted)]">{copy.durationLabel}:</span>
            <div className="flex items-center gap-1.5">
              {([2, 3] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    cold.reset();
                    setColdMinutes(m);
                  }}
                  className={cn(
                    'rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums cursor-pointer',
                    coldMinutes === m
                      ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]',
                  )}
                >
                  {m} min
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-6 text-center">
            {cold.done && <Badge tone="optimal">{copy.completed}</Badge>}
            <div className="mt-2 text-6xl font-semibold tracking-tight tabular-nums">
              {formatMmSs(cold.remainingSec)}
            </div>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[var(--muted)]">
              {copy.coldTip}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2">
            <Button
              variant="primary"
              onClick={() => (cold.running ? cold.pause() : cold.startOrResume())}
              className="min-w-[130px]"
            >
              {cold.running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{cold.running ? copy.pause : copy.start}</span>
            </Button>
            <Button variant="secondary" onClick={cold.reset}>
              <RotateCcw className="h-4 w-4" />
              <span>{copy.reset}</span>
            </Button>
          </div>
        </Card>
      )}

      {/* TIMER 4: SAUNA / HEAT (15m / 20m) */}
      {activeTimer === 'sauna' && (
        <Card className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold">{copy.saunaTitle}</h2>
            <p className="text-xs text-[var(--muted)]">{copy.saunaDesc}</p>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[var(--muted)]">{copy.durationLabel}:</span>
            <div className="flex items-center gap-1.5">
              {([15, 20] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    sauna.reset();
                    setSaunaMinutes(m);
                  }}
                  className={cn(
                    'rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums cursor-pointer',
                    saunaMinutes === m
                      ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]',
                  )}
                >
                  {m} min
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-6 text-center">
            {sauna.done && <Badge tone="optimal">{copy.completed}</Badge>}
            <div className="mt-2 text-6xl font-semibold tracking-tight tabular-nums">
              {formatMmSs(sauna.remainingSec)}
            </div>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[var(--muted)]">
              {copy.saunaTip}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2">
            <Button
              variant="primary"
              onClick={() => (sauna.running ? sauna.pause() : sauna.startOrResume())}
              className="min-w-[130px]"
            >
              {sauna.running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{sauna.running ? copy.pause : copy.start}</span>
            </Button>
            <Button variant="secondary" onClick={sauna.reset}>
              <RotateCcw className="h-4 w-4" />
              <span>{copy.reset}</span>
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
