import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { playCue, unlockAudio, useWakeLock } from '@/lib/audioWakeLock';

export type TimerKind = 'breathing' | 'norwegian' | 'cold' | 'sauna';

export interface IntervalPhase {
  kind: 'warmup' | 'work' | 'recovery' | 'cooldown';
  durationSec: number;
  round?: number;
}

export const NORWEGIAN_PHASES: readonly IntervalPhase[] = [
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

export const NORWEGIAN_TOTAL_SEC = NORWEGIAN_PHASES.reduce((sum, p) => sum + p.durationSec, 0);

export function resolveNorwegianPosition(elapsedSec: number): {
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

export function getPhaseStartSec(phaseIndex: number): number {
  let sum = 0;
  for (let i = 0; i < phaseIndex && i < NORWEGIAN_PHASES.length; i += 1) {
    sum += NORWEGIAN_PHASES[i]!.durationSec;
  }
  return sum;
}

export function formatMmSs(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface DriftFreeTimerState {
  running: boolean;
  elapsedSec: number;
  remainingSec: number;
  done: boolean;
  startOrResume: () => void;
  pause: () => void;
  reset: () => void;
  seekElapsedSec: (targetSec: number) => void;
}

function useDriftFreeTimer(
  totalDurationSec: number,
  mutedRef: { current: boolean },
  onComplete: () => void,
): DriftFreeTimerState {
  const [running, setRunning] = useState(false);
  const [accumulatedMs, setAccumulatedMs] = useState(0);
  const [startedAtMs, setStartedAtMs] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const completedRef = useRef(false);

  const totalMs = totalDurationSec * 1000;
  const rawElapsedMs =
    running && startedAtMs !== null ? accumulatedMs + (nowMs - startedAtMs) : accumulatedMs;
  const clampedElapsedMs = Math.max(0, Math.min(totalMs, rawElapsedMs));
  const elapsedSec = Math.floor(clampedElapsedMs / 1000);
  const remainingSec = Math.max(0, totalDurationSec - elapsedSec);
  const done = clampedElapsedMs >= totalMs;

  useEffect(() => {
    if (!running) return;
    const tick = () => setNowMs(Date.now());
    const id = window.setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [running]);

  useEffect(() => {
    if (done && running && !completedRef.current) {
      completedRef.current = true;
      setRunning(false);
      setAccumulatedMs(totalMs);
      setStartedAtMs(null);
      onComplete();
    }
  }, [done, running, totalMs, onComplete]);

  const startOrResume = () => {
    unlockAudio(mutedRef.current);
    const now = Date.now();
    if (done) {
      completedRef.current = false;
      setAccumulatedMs(0);
      setStartedAtMs(now);
      setNowMs(now);
      setRunning(true);
      return;
    }
    completedRef.current = false;
    setStartedAtMs(now);
    setNowMs(now);
    setRunning(true);
  };

  const pause = () => {
    if (!running || startedAtMs === null) return;
    const now = Date.now();
    setAccumulatedMs((prev) => Math.min(totalMs, prev + (now - startedAtMs)));
    setStartedAtMs(null);
    setNowMs(now);
    setRunning(false);
  };

  const reset = () => {
    completedRef.current = false;
    setRunning(false);
    setAccumulatedMs(0);
    setStartedAtMs(null);
    setNowMs(Date.now());
  };

  const seekElapsedSec = (targetSec: number) => {
    const now = Date.now();
    const targetMs = Math.max(0, Math.min(totalMs, targetSec * 1000));
    completedRef.current = targetMs >= totalMs;
    setAccumulatedMs(targetMs);
    if (running) {
      if (targetMs >= totalMs) {
        setRunning(false);
        setStartedAtMs(null);
      } else {
        setStartedAtMs(now);
      }
    }
    setNowMs(now);
  };

  return { running, elapsedSec, remainingSec, done, startOrResume, pause, reset, seekElapsedSec };
}

interface TimerContextValue {
  activeTimer: TimerKind;
  setActiveTimer: (kind: TimerKind) => void;
  muted: boolean;
  toggleMuted: () => void;
  breathMinutes: 3 | 5 | 10;
  setBreathMinutes: (m: 3 | 5 | 10) => void;
  coldMinutes: 2 | 3;
  setColdMinutes: (m: 2 | 3) => void;
  saunaMinutes: 15 | 20;
  setSaunaMinutes: (m: 15 | 20) => void;
  breath: DriftFreeTimerState;
  norwegian: DriftFreeTimerState;
  cold: DriftFreeTimerState;
  sauna: DriftFreeTimerState;
  skipNorwegianPhase: () => void;
  activeRunningTimer: { kind: TimerKind; remainingSec: number } | null;
}

const TimerContext = createContext<TimerContextValue | null>(null);

export function TimerProvider({ children }: { children: ReactNode }) {
  const [activeTimer, setActiveTimer] = useState<TimerKind>('breathing');
  const [muted, setMuted] = useState(false);

  const [breathMinutes, setBreathMinutes] = useState<3 | 5 | 10>(5);
  const [coldMinutes, setColdMinutes] = useState<2 | 3>(2);
  const [saunaMinutes, setSaunaMinutes] = useState<15 | 20>(15);

  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const triggerDoneCue = useMemo(() => () => playCue('done', mutedRef.current), []);

  const breath = useDriftFreeTimer(breathMinutes * 60, mutedRef, triggerDoneCue);
  const norwegian = useDriftFreeTimer(NORWEGIAN_TOTAL_SEC, mutedRef, triggerDoneCue);
  const cold = useDriftFreeTimer(coldMinutes * 60, mutedRef, triggerDoneCue);
  const sauna = useDriftFreeTimer(saunaMinutes * 60, mutedRef, triggerDoneCue);

  useWakeLock(breath.running || norwegian.running || cold.running || sauna.running);

  // Breathing cues on inhale/exhale transitions
  const secInCycle = breath.elapsedSec % 10;
  const breathPhase: 'inhale' | 'exhale' = secInCycle < 4 ? 'inhale' : 'exhale';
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

  // Norwegian 4x4 phase transition cues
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

  const skipNorwegianPhase = () => {
    unlockAudio(mutedRef.current);
    const nextIdx = nPos.phaseIdx + 1;
    if (nextIdx >= NORWEGIAN_PHASES.length) {
      norwegian.seekElapsedSec(NORWEGIAN_TOTAL_SEC);
      playCue('done', mutedRef.current);
      return;
    }
    const nextStart = getPhaseStartSec(nextIdx);
    norwegian.seekElapsedSec(nextStart);
    if (norwegian.running) {
      const nextPhase = NORWEGIAN_PHASES[nextIdx]!;
      playCue(nextPhase.kind === 'work' ? 'work' : 'rest', mutedRef.current);
    }
  };

  const toggleMuted = () => {
    setMuted((prev) => {
      const next = !prev;
      if (!next) unlockAudio(false);
      return next;
    });
  };

  const activeRunningTimer: { kind: TimerKind; remainingSec: number } | null = norwegian.running
    ? { kind: 'norwegian', remainingSec: norwegian.remainingSec }
    : breath.running
      ? { kind: 'breathing', remainingSec: breath.remainingSec }
      : cold.running
        ? { kind: 'cold', remainingSec: cold.remainingSec }
        : sauna.running
          ? { kind: 'sauna', remainingSec: sauna.remainingSec }
          : null;

  return (
    <TimerContext.Provider
      value={{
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
        activeRunningTimer,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
}

export function useProtocolTimers(): TimerContextValue {
  const ctx = useContext(TimerContext);
  if (!ctx) {
    throw new Error('useProtocolTimers must be used inside TimerProvider');
  }
  return ctx;
}
