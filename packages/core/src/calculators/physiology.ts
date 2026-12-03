import type { BiomarkerZone } from '../types/biomarker';
import type {
  BloodPressureEvaluation,
  BloodPressureSummary,
  DailyNutritionTargets,
  HeartRateZonesResult,
  WhtrResult,
} from '../types/physiology';
import type { BloodPressureLog } from '../types/storage';

function isFiniteInRange(value: number | null | undefined, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

/**
 * Computes Zone 2 (60-70%) and Norwegian 4x4 (85-95%) heart rate zones in BPM.
 * Uses Tanaka HRmax (208 - 0.7 * age) and upgrades to Karvonen (HRR) when a valid resting HR is provided.
 */
export function calculateHeartRateZones(
  age: number | null | undefined,
  restingHr?: number | null,
): HeartRateZonesResult | null {
  if (!isFiniteInRange(age, 16, 100)) {
    return null;
  }

  const hrMax = Math.round(208 - 0.7 * age);
  const validRhr =
    isFiniteInRange(restingHr, 35, 110) && restingHr < hrMax - 20 ? Math.round(restingHr) : null;

  if (validRhr !== null) {
    const reserve = hrMax - validRhr;
    return {
      method: 'karvonen',
      hrMax,
      restingHrUsed: validRhr,
      zone2: {
        min: Math.round(validRhr + reserve * 0.6),
        max: Math.round(validRhr + reserve * 0.7),
      },
      norwegian4x4: {
        min: Math.round(validRhr + reserve * 0.85),
        max: Math.round(validRhr + reserve * 0.95),
      },
    };
  }

  return {
    method: 'tanaka',
    hrMax,
    restingHrUsed: null,
    zone2: {
      min: Math.round(hrMax * 0.6),
      max: Math.round(hrMax * 0.7),
    },
    norwegian4x4: {
      min: Math.round(hrMax * 0.85),
      max: Math.round(hrMax * 0.95),
    },
  };
}

/**
 * Waist-to-Height Ratio (WHtR): stronger predictor of visceral fat risk than BMI.
 * Optimal < 0.50 | Elevated (Standard) 0.50 - 0.59 | High Risk >= 0.60
 */
export function calculateWhtr(
  waistCm: number | null | undefined,
  heightCm: number | null | undefined,
): WhtrResult | null {
  if (!isFiniteInRange(waistCm, 40, 220) || !isFiniteInRange(heightCm, 120, 240)) {
    return null;
  }

  const ratio = roundTo(waistCm / heightCm, 2);
  let zone: BiomarkerZone = 'out_of_range';
  if (ratio < 0.5) {
    zone = 'optimal';
  } else if (ratio < 0.6) {
    zone = 'standard';
  }

  return {
    ratio,
    zone,
    maxOptimalWaistCm: Math.floor(heightCm * 0.5),
  };
}

/**
 * Estimates daily protein (1.6-2.0 g/kg target weight), fiber (30-38 g), and baseline hydration (35 ml/kg).
 */
export function calculateDailyNutritionTargets(
  targetWeightKg: number | null | undefined,
): DailyNutritionTargets | null {
  if (!isFiniteInRange(targetWeightKg, 35, 220)) {
    return null;
  }

  return {
    proteinMinG: Math.round(targetWeightKg * 1.6),
    proteinMaxG: Math.round(targetWeightKg * 2.0),
    fiberMinG: 30,
    fiberMaxG: 38,
    waterLiters: roundTo(targetWeightKg * 0.035, 1),
  };
}

/**
 * Evaluates resting blood pressure against ESC/AHA preventive thresholds.
 * Optimal: < 120 AND < 80 | Elevated/Standard: 120-139 or 80-89 | High/Out of range: >= 140 or >= 90
 */
export function evaluateBloodPressure(
  systolic: number | null | undefined,
  diastolic: number | null | undefined,
): BloodPressureEvaluation | null {
  if (!isFiniteInRange(systolic, 60, 260) || !isFiniteInRange(diastolic, 30, 160)) {
    return null;
  }
  if (diastolic >= systolic) {
    return null;
  }

  const sys = Math.round(systolic);
  const dia = Math.round(diastolic);

  let zone: BiomarkerZone = 'standard';
  if (sys < 120 && dia < 80) {
    zone = 'optimal';
  } else if (sys >= 140 || dia >= 90) {
    zone = 'out_of_range';
  }

  return { systolic: sys, diastolic: dia, zone };
}

function parseIsoDateMs(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

/**
 * Computes a rolling window summary (default 7 days ending at the latest recorded reading).
 */
export function summarizeBloodPressureLogs(
  logs: readonly BloodPressureLog[],
  windowDays = 7,
): BloodPressureSummary | null {
  if (logs.length === 0 || windowDays < 1) {
    return null;
  }

  const sorted = [...logs].sort((a, b) => b.date.localeCompare(a.date));
  const latest = sorted[0];
  if (!latest) return null;

  const latestMs = parseIsoDateMs(latest.date);
  const cutoffMs = latestMs - (windowDays - 1) * 86400000;

  const inWindow = sorted.filter((entry) => parseIsoDateMs(entry.date) >= cutoffMs);
  if (inWindow.length === 0) return null;

  const avgSystolic = Math.round(
    inWindow.reduce((sum, item) => sum + item.systolic, 0) / inWindow.length,
  );
  const avgDiastolic = Math.round(
    inWindow.reduce((sum, item) => sum + item.diastolic, 0) / inWindow.length,
  );

  const rhrEntries = inWindow.filter(
    (item): item is BloodPressureLog & { restingHr: number } =>
      typeof item.restingHr === 'number' && Number.isFinite(item.restingHr),
  );
  const avgRestingHr =
    rhrEntries.length > 0
      ? Math.round(rhrEntries.reduce((sum, item) => sum + item.restingHr, 0) / rhrEntries.length)
      : null;

  const evaluated = evaluateBloodPressure(avgSystolic, avgDiastolic);
  if (!evaluated) return null;

  const oldestInWindow = inWindow[inWindow.length - 1] ?? latest;

  return {
    count: inWindow.length,
    avgSystolic,
    avgDiastolic,
    avgRestingHr,
    zone: evaluated.zone,
    windowStartDate: oldestInWindow.date,
    windowEndDate: latest.date,
  };
}

export interface FmdCycleProgress {
  elapsedDays: number;
  clampedDay: number;
  isExpired: boolean;
}

/**
 * Computes elapsed day (1..6) and expiration state (>7 days since start) for an active FMD cycle.
 */
export function getFmdCycleProgress(
  startDate: string,
  todayIsoDate: string,
): FmdCycleProgress {
  const startMs = parseIsoDateMs(startDate);
  const todayMs = parseIsoDateMs(todayIsoDate);
  const diffDays = Math.floor((todayMs - startMs) / 86400000) + 1;
  return {
    elapsedDays: diffDays,
    clampedDay: Math.max(1, Math.min(6, diffDays)),
    isExpired: diffDays > 7,
  };
}
