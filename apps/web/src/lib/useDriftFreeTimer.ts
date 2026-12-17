import { useEffect, useRef, useState } from 'react';

export function formatMmSs(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function useDriftFreeTimer(totalDurationSec: number, onComplete: () => void) {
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
