import { BIOMARKERS, BIOMARKER_LIST } from '../data/biomarkers';
import type {
  BiomarkerDeltaComparison,
  BiomarkerEvaluation,
  BiomarkerKey,
  BiomarkerZone,
  LabPanelEvaluation,
  RangeBounds,
} from '../types/biomarker';
import type { LabValues, UnitSystem } from '../types/storage';

function isPositiveFinite(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function isNonNegativeFinite(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

function isInBounds(value: number, bounds: RangeBounds): boolean {
  if (bounds.min !== undefined) {
    if (bounds.minExclusive ? value <= bounds.min : value < bounds.min) {
      return false;
    }
  }
  if (bounds.max !== undefined) {
    if (bounds.maxExclusive ? value >= bounds.max : value > bounds.max) {
      return false;
    }
  }
  return true;
}

/**
 * HOMA-IR = (Fasting Glucose [mg/dL] * Fasting Insulin [µU/mL]) / 405
 */
export function calculateHomaIr(
  glucoseMgDl: number | null | undefined,
  insulinUuMl: number | null | undefined,
): number | null {
  if (!isPositiveFinite(glucoseMgDl) || !isPositiveFinite(insulinUuMl)) {
    return null;
  }
  return roundTo((glucoseMgDl * insulinUuMl) / 405, 2);
}

/**
 * TG / HDL ratio computed in conventional units (mg/dL)
 */
export function calculateTgHdlRatio(
  tgMgDl: number | null | undefined,
  hdlMgDl: number | null | undefined,
): number | null {
  if (!isPositiveFinite(tgMgDl) || !isPositiveFinite(hdlMgDl)) {
    return null;
  }
  return roundTo(tgMgDl / hdlMgDl, 2);
}

/**
 * Converts a user-entered value from the active UnitSystem into internal conventional units.
 */
export function toConventionalUnit(
  key: BiomarkerKey,
  value: number | null | undefined,
  fromSystem: UnitSystem,
): number | null {
  if (!isNonNegativeFinite(value)) {
    return null;
  }
  if (fromSystem === 'conventional') {
    return roundTo(value, 2);
  }
  const def = BIOMARKERS[key];
  return roundTo(value / def.toSiMultiplier, 2);
}

/**
 * Converts an internally stored conventional value into the selected display UnitSystem.
 */
export function fromConventionalUnit(
  key: BiomarkerKey,
  valueConventional: number | null | undefined,
  toSystem: UnitSystem,
): number | null {
  if (!isNonNegativeFinite(valueConventional)) {
    return null;
  }
  if (toSystem === 'conventional') {
    return roundTo(valueConventional, 2);
  }
  const def = BIOMARKERS[key];
  return roundTo(valueConventional * def.toSiMultiplier, 2);
}

/**
 * Evaluates a single biomarker value (in conventional units) into one of 3 zones.
 */
export function evaluateBiomarker(
  key: BiomarkerKey,
  valueConventional: number | null | undefined,
): BiomarkerEvaluation | null {
  if (!isNonNegativeFinite(valueConventional)) {
    return null;
  }

  const def = BIOMARKERS[key];
  if (!def.allowZero && valueConventional === 0) {
    return null;
  }

  let zone: BiomarkerZone = 'out_of_range';

  if (isInBounds(valueConventional, def.optimal)) {
    zone = 'optimal';
  } else if (isInBounds(valueConventional, def.standard)) {
    zone = 'standard';
  }

  return {
    key,
    valueConventional: roundTo(valueConventional, 2),
    zone,
    derived: Boolean(def.derived),
  };
}

/**
 * Evaluates a full LabValues record and automatically computes derived indices (HOMA-IR, TG/HDL).
 */
export function evaluateLabPanel(values: LabValues): LabPanelEvaluation {
  const evaluations: Partial<Record<BiomarkerKey, BiomarkerEvaluation>> = {};
  const summary = {
    total: 0,
    optimal: 0,
    standard: 0,
    outOfRange: 0,
  };

  const recordEval = (evaluation: BiomarkerEvaluation | null) => {
    if (!evaluation) return;
    evaluations[evaluation.key] = evaluation;
    summary.total += 1;
    if (evaluation.zone === 'optimal') summary.optimal += 1;
    else if (evaluation.zone === 'standard') summary.standard += 1;
    else summary.outOfRange += 1;
  };

  const directKeys = Object.keys(values) as Array<keyof LabValues>;
  for (const key of directKeys) {
    const raw = values[key];
    if (raw !== undefined) {
      recordEval(evaluateBiomarker(key, raw));
    }
  }

  const homaIr = calculateHomaIr(values.fastingGlucose, values.fastingInsulin);
  if (homaIr !== null) {
    recordEval(evaluateBiomarker('homaIr', homaIr));
  }

  const tgHdlRatio = calculateTgHdlRatio(values.triglycerides, values.hdl);
  if (tgHdlRatio !== null) {
    recordEval(evaluateBiomarker('tgHdlRatio', tgHdlRatio));
  }

  return {
    evaluations,
    derived: {
      homaIr,
      tgHdlRatio,
    },
    summary,
  };
}

/**
 * Compares two LabValues records (current vs. previous) across all present direct & derived biomarkers.
 */
export function compareLabPanels(
  current: LabValues,
  previous: LabValues,
): BiomarkerDeltaComparison[] {
  const curEval = evaluateLabPanel(current);
  const prevEval = evaluateLabPanel(previous);
  const rows: BiomarkerDeltaComparison[] = [];

  for (const def of BIOMARKER_LIST) {
    const c = curEval.evaluations[def.key];
    const p = prevEval.evaluations[def.key];
    if (!c && !p) continue;

    const delta =
      c && p ? roundTo(c.valueConventional - p.valueConventional, 2) : null;

    rows.push({
      key: def.key,
      currentConventional: c ? c.valueConventional : null,
      previousConventional: p ? p.valueConventional : null,
      deltaConventional: delta,
      currentZone: c ? c.zone : null,
      previousZone: p ? p.zone : null,
      derived: Boolean(def.derived),
    });
  }

  return rows;
}
