import { useEffect, useRef } from 'react';

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

/**
 * Unlocks / resumes the shared Web Audio context synchronously inside a user gesture (required on iOS Safari).
 */
export function unlockAudio(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume();
  }
}

/**
 * Synthesizes a calm, non-jarring local chime via Web Audio API + optional gentle haptic pulse.
 */
export function playCue(kind: 'inhale' | 'exhale' | 'work' | 'rest' | 'done', muted: boolean): void {
  if (!muted) {
    const ctx = getAudioContext();
    if (ctx) {
      const now = ctx.currentTime;
      const notes: Record<typeof kind, Array<{ freq: number; delay: number; dur: number }>> = {
        inhale: [{ freq: 396, delay: 0, dur: 0.22 }],
        exhale: [{ freq: 330, delay: 0, dur: 0.28 }],
        work: [
          { freq: 523.25, delay: 0, dur: 0.14 },
          { freq: 659.25, delay: 0.16, dur: 0.2 },
        ],
        rest: [{ freq: 440, delay: 0, dur: 0.25 }],
        done: [
          { freq: 523.25, delay: 0, dur: 0.16 },
          { freq: 659.25, delay: 0.18, dur: 0.16 },
          { freq: 783.99, delay: 0.36, dur: 0.35 },
        ],
      };

      for (const note of notes[kind]) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.freq, now + note.delay);
        gain.gain.setValueAtTime(0.0001, now + note.delay);
        gain.gain.exponentialRampToValueAtTime(0.09, now + note.delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + note.delay + note.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + note.delay);
        osc.stop(now + note.delay + note.dur + 0.02);
      }
    }
  }

  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    if (kind === 'work' || kind === 'done') {
      navigator.vibrate([80, 60, 80]);
    } else {
      navigator.vibrate(35);
    }
  }
}

/**
 * Requests a Screen Wake Lock while `active` is true so mobile screens do not dim during timers.
 */
export function useWakeLock(active: boolean): void {
  const sentinelRef = useRef<WakeLockSentinelLike | null>(null);

  useEffect(() => {
    let cancelled = false;

    const releaseLock = async () => {
      if (sentinelRef.current) {
        try {
          await sentinelRef.current.release();
        } catch {
          // Ignore release failures when tab is backgrounded
        }
        sentinelRef.current = null;
      }
    };

    const requestLock = async () => {
      if (!active || typeof navigator === 'undefined') return;
      const wakeLock = (
        navigator as {
          wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
        }
      ).wakeLock;
      if (!wakeLock) return;
      try {
        const sentinel = await wakeLock.request('screen');
        if (cancelled) {
          await sentinel.release();
        } else {
          sentinelRef.current = sentinel;
        }
      } catch {
        // Wake Lock may be unavailable in low-power mode or unsupported browsers
      }
    };

    if (active) {
      void requestLock();
    } else {
      void releaseLock();
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && active) {
        void requestLock();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      void releaseLock();
    };
  }, [active]);
}
