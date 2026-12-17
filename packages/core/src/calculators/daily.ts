import type { DailyConsistencySummary, WeeklyWorkoutSummary } from '../types/protocol';
import type { DailyLogEntry, WorkoutExerciseLog, WorkoutSession } from '../types/storage';

const TOTAL_DAILY_HABITS = 4;

function parseIsoDateMs(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

function formatUtcDate(ms: number): string {
  const dt = new Date(ms);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function countCompletedDailyHabits(entry: DailyLogEntry | undefined): number {
  if (!entry) return 0;
  let count = 0;
  if (entry.morningLight) count += 1;
  if (entry.screensOff) count += 1;
  if (entry.postMealWalk) count += 1;
  if (entry.nsdr) count += 1;
  return count;
}

function isActiveDay(entry: DailyLogEntry | undefined): boolean {
  if (!entry) return false;
  return countCompletedDailyHabits(entry) >= 2 || typeof entry.sleepHours === 'number';
}

export function calculateDailyConsistency(
  logs: readonly DailyLogEntry[],
  todayDate: string,
): DailyConsistencySummary {
  const byDate = new Map<string, DailyLogEntry>();
  for (const log of logs) {
    byDate.set(log.date, log);
  }

  const todayEntry = byDate.get(todayDate);
  const completedHabitsToday = countCompletedDailyHabits(todayEntry);
  const todayMs = parseIsoDateMs(todayDate);

  let consecutiveDays = 0;
  const startOffset = isActiveDay(todayEntry) ? 0 : 1;
  for (let i = startOffset; i < 365; i += 1) {
    const dStr = formatUtcDate(todayMs - i * 86400000);
    if (isActiveDay(byDate.get(dStr))) {
      consecutiveDays += 1;
    } else {
      break;
    }
  }

  let activeLast7Days = 0;
  const sleepValues: number[] = [];
  let totalSocialLast7Days = 0;
  let socialDaysLogged = 0;

  for (let i = 0; i < 7; i += 1) {
    const dStr = formatUtcDate(todayMs - i * 86400000);
    const entry = byDate.get(dStr);
    if (!entry) continue;
    if (isActiveDay(entry)) activeLast7Days += 1;
    if (typeof entry.sleepHours === 'number' && Number.isFinite(entry.sleepHours) && entry.sleepHours > 0) {
      sleepValues.push(entry.sleepHours);
    }
    if (entry.socialInteractions > 0) {
      totalSocialLast7Days += entry.socialInteractions;
      socialDaysLogged += 1;
    }
  }

  const avgSleepLast7Days =
    sleepValues.length > 0
      ? Math.round((sleepValues.reduce((s, v) => s + v, 0) / sleepValues.length) * 10) / 10
      : null;

  const avgSocialLast7Days =
    socialDaysLogged > 0
      ? Math.round((totalSocialLast7Days / 7) * 10) / 10
      : null;

  return {
    completedHabitsToday,
    totalHabitsPerDay: TOTAL_DAILY_HABITS,
    consecutiveDays,
    activeLast7Days,
    avgSleepLast7Days,
    totalSocialLast7Days,
    avgSocialLast7Days,
  };
}

export function calculateSessionTonnage(exercises: readonly WorkoutExerciseLog[]): number {
  let total = 0;
  for (const ex of exercises) {
    if (
      Number.isFinite(ex.sets) &&
      Number.isFinite(ex.reps) &&
      Number.isFinite(ex.weightKg) &&
      ex.sets > 0 &&
      ex.reps > 0 &&
      ex.weightKg >= 0
    ) {
      total += ex.sets * ex.reps * ex.weightKg;
    }
  }
  return Math.round(total);
}

export function summarizeWeeklyWorkouts(
  sessions: readonly WorkoutSession[],
  isoWeek: string,
): WeeklyWorkoutSummary {
  const weekSessions = sessions.filter((s) => s.isoWeek === isoWeek);
  let totalTonnageKg = 0;
  let totalZone2Minutes = 0;

  for (const session of weekSessions) {
    totalTonnageKg += calculateSessionTonnage(session.exercises);
    if (Number.isFinite(session.zone2Minutes) && session.zone2Minutes > 0) {
      totalZone2Minutes += Math.round(session.zone2Minutes);
    }
  }

  return {
    isoWeek,
    sessionsCount: weekSessions.length,
    totalTonnageKg: Math.round(totalTonnageKg),
    totalZone2Minutes,
  };
}
