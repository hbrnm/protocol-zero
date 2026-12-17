import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, SkipForward, Volume2, VolumeX } from 'lucide-react';
import type { Locale, UserProfile } from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { playCue, useWakeLock } from '@/lib/audioWakeLock';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { formatMmSs, useDriftFreeTimer } from '@/lib/useDriftFreeTimer';
import { cn } from '@/lib/utils';
import { HeartRateZonesCard } from './HeartRateZonesCard';

export type TimerKind = 'breathing' | 'nsdr' | 'norwegian' | 'cold' | 'sauna';

interface ProtocolTimersProps {
  locale: Locale;
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  initialTimer?: TimerKind;
}

interface IntervalPhase {
  kind: 'warmup' | 'work' | 'recovery' | 'cooldown';
  durationSec: number;
  round?: number;
}

const NORWEGIAN_PHASES: readonly IntervalPhase[] = [
  { kind: 'warmup', durationSec: 180 },
  { kind: 'work', durationSec: 240, round: 1 },
  { kind: 'recovery', durationSec: 180, round: 1 },
  { kind: 'work', durationSec: 240, round: 2 },
  { kind: 'recovery', durationSec: 180, round: 2 },
  { kind: 'work', durationSec: 240, round: 3 },
  { kind: 'recovery', durationSec: 180, round: 3 },
  { kind: 'work', durationSec: 240, round: 4 },
  { kind: 'recovery', durationSec: 180, round: 4 },
  { kind: 'cooldown', durationSec: 120 },
];

const NORWEGIAN_TOTAL_SEC = NORWEGIAN_PHASES.reduce((sum, p) => sum + p.durationSec, 0);

function resolveNorwegianPosition(elapsedSec: number): {
  done: boolean;
  phaseIdx: number;
  phaseRemainingSec: number;
  totalRemainingSec: number;
} {
  if (elapsedSec >= NORWEGIAN_TOTAL_SEC) {
    return {
      done: true,
      phaseIdx: NORWEGIAN_PHASES.length - 1,
      phaseRemainingSec: 0,
      totalRemainingSec: 0,
    };
  }
  let cursor = 0;
  for (let i = 0; i < NORWEGIAN_PHASES.length; i += 1) {
    const p = NORWEGIAN_PHASES[i]!;
    if (elapsedSec < cursor + p.durationSec) {
      return {
        done: false,
        phaseIdx: i,
        phaseRemainingSec: cursor + p.durationSec - elapsedSec,
        totalRemainingSec: NORWEGIAN_TOTAL_SEC - elapsedSec,
      };
    }
    cursor += p.durationSec;
  }
  return {
    done: true,
    phaseIdx: NORWEGIAN_PHASES.length - 1,
    phaseRemainingSec: 0,
    totalRemainingSec: 0,
  };
}

function getPhaseStartSec(phaseIndex: number): number {
  let sum = 0;
  for (let i = 0; i < phaseIndex && i < NORWEGIAN_PHASES.length; i += 1) {
    sum += NORWEGIAN_PHASES[i]!.durationSec;
  }
  return sum;
}

export function ProtocolTimers({
  locale,
  profile,
  onUpdateProfile,
  initialTimer,
}: ProtocolTimersProps) {
  const copy = WEB_UI_COPY[locale].protocols.timers;
  const [activeTimer, setActiveTimer] = useState<TimerKind>(initialTimer ?? 'breathing');
  const [muted, setMuted] = useState(false);

  const [breathMinutes, setBreathMinutes] = useState<3 | 5 | 10>(5);
  const [nsdrMinutes, setNsdrMinutes] = useState<10 | 15 | 20>(10);
  const [coldMinutes, setColdMinutes] = useState<1 | 2 | 3>(2);
  const [saunaMinutes, setSaunaMinutes] = useState<15 | 20>(15);

  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const triggerDoneCue = useMemo(() => () => playCue('done', mutedRef.current), []);

  const breath = useDriftFreeTimer(breathMinutes * 60, triggerDoneCue);
  const nsdr = useDriftFreeTimer(nsdrMinutes * 60, triggerDoneCue);
  const norwegian = useDriftFreeTimer(NORWEGIAN_TOTAL_SEC, triggerDoneCue);
  const cold = useDriftFreeTimer(coldMinutes * 60, triggerDoneCue);
  const sauna = useDriftFreeTimer(saunaMinutes * 60, triggerDoneCue);

  useEffect(() => {
    if (initialTimer) {
      setActiveTimer(initialTimer);
    }
  }, [initialTimer]);

  useWakeLock(breath.running || nsdr.running || norwegian.running || cold.running || sauna.running);

  // Breathing cues
  const totalBreathCycles = breathMinutes * 6;
  const secInCycle = breath.elapsedSec % 10;
  const breathPhase: 'inhale' | 'exhale' = secInCycle < 4 ? 'inhale' : 'exhale';
  const breathPhaseRemaining = breathPhase === 'inhale' ? 4 - secInCycle : 10 - secInCycle;
  const currentCycleNumber = Math.min(totalBreathCycles, Math.floor(breath.elapsedSec / 10) + 1);

  const lastBreathPhaseRef = useRef<'inhale' | 'exhale' | null>(null);
  useEffect(() => {
    if (!breath.running || breath.done) {
      lastBreathPhaseRef.current = null;
      return;
    }
    if (lastBreathPhaseRef.current !== breathPhase) {
      lastBreathPhaseRef.current = breathPhase;
      playCue(breathPhase, mutedRef.current);
    }
  }, [breath.running, breath.done, breathPhase]);

  // Norwegian 4x4 cues
  const nPos = resolveNorwegianPosition(norwegian.elapsedSec);
  const currentNPhase = NORWEGIAN_PHASES[nPos.phaseIdx] ?? NORWEGIAN_PHASES[0]!;
  const lastNPhaseIdxRef = useRef<number | null>(null);

  useEffect(() => {
    if (!norwegian.running || nPos.done) {
      lastNPhaseIdxRef.current = null;
      return;
    }
    if (lastNPhaseIdxRef.current !== null && lastNPhaseIdxRef.current !== nPos.phaseIdx) {
      playCue(currentNPhase.kind === 'work' ? 'work' : 'rest', mutedRef.current);
    }
    lastNPhaseIdxRef.current = nPos.phaseIdx;
  }, [norwegian.running, nPos.done, nPos.phaseIdx, currentNPhase.kind]);

  const handleSkipNorwegianPhase = () => {
    const nextIdx = nPos.phaseIdx + 1;
    if (nextIdx >= NORWEGIAN_PHASES.length) {
      norwegian.seekElapsedSec(NORWEGIAN_TOTAL_SEC);
      playCue('done', muted);
      return;
    }
    norwegian.seekElapsedSec(getPhaseStartSec(nextIdx));
    if (norwegian.running) {
      const nextPhase = NORWEGIAN_PHASES[nextIdx]!;
      playCue(nextPhase.kind === 'work' ? 'work' : 'rest', muted);
    }
  };

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-2 bg-[var(--surface-subtle)]/60 py-3">
        <div className="space-y-0.5 text-xs">
          <div className="font-medium text-[var(--fg)]">{copy.intro}</div>
          <div className="text-[11px] text-[var(--muted)]">{copy.wakeLockNote}</div>
        </div>
        <Button size="sm" variant="secondary" onClick={() => setMuted((m) => !m)}>
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          <span>{muted ? copy.soundMuted : copy.soundOn}</span>
        </Button>
      </Card>

      {/* 5 Timer Selectors */}
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5">
        {(
          [
            { id: 'breathing', label: copy.breathingShort },
            { id: 'nsdr', label: copy.nsdrShort },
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
                'rounded-lg border px-2 py-2 text-xs font-semibold transition-colors cursor-pointer',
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

      {/* 1. SLOW 4-6 BREATHING */}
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

      {/* 2. NSDR (10 / 15 / 20 min) */}
      {activeTimer === 'nsdr' && (
        <Card className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold">{copy.nsdrTitle}</h2>
            <p className="text-xs text-[var(--muted)]">{copy.nsdrDesc}</p>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[var(--muted)]">{copy.durationLabel}:</span>
            <div className="flex items-center gap-1.5">
              {([10, 15, 20] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    nsdr.reset();
                    setNsdrMinutes(m);
                  }}
                  className={cn(
                    'rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums cursor-pointer',
                    nsdrMinutes === m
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
            {nsdr.done && <Badge tone="optimal">{copy.completed}</Badge>}
            <div className="mt-2 text-6xl font-semibold tracking-tight tabular-nums">
              {formatMmSs(nsdr.remainingSec)}
            </div>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[var(--muted)]">
              {copy.nsdrTip}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2">
            <Button
              variant="primary"
              onClick={() => (nsdr.running ? nsdr.pause() : nsdr.startOrResume())}
              className="min-w-[130px]"
            >
              {nsdr.running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{nsdr.running ? copy.pause : copy.start}</span>
            </Button>
            <Button variant="secondary" onClick={nsdr.reset}>
              <RotateCcw className="h-4 w-4" />
              <span>{copy.reset}</span>
            </Button>
          </div>
        </Card>
      )}

      {/* 3. NORWEGIAN 4x4 + HR ZONES */}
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
              <Button variant="secondary" onClick={handleSkipNorwegianPhase} disabled={nPos.done}>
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

      {/* 4. COLD SHOWER (1 / 2 / 3 min) */}
      {activeTimer === 'cold' && (
        <Card className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold">{copy.coldTitle}</h2>
            <p className="text-xs text-[var(--muted)]">{copy.coldDesc}</p>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[var(--muted)]">{copy.durationLabel}:</span>
            <div className="flex items-center gap-1.5">
              {([1, 2, 3] as const).map((m) => (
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

      {/* 5. SAUNA / HEAT (15 / 20 min) */}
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
