import { describe, expect, it } from 'vitest';
import {
  calculateHomaIr,
  calculateNlr,
  calculateTgHdlRatio,
  evaluateBiomarker,
  compareLabPanels,
  evaluateLabPanel,
  fromConventionalUnit,
  toConventionalUnit,
} from '../metabolic';

describe('metabolic calculators', () => {
  describe('calculateHomaIr', () => {
    it('calculates HOMA-IR rounded to 2 decimals', () => {
      expect(calculateHomaIr(85, 4)).toBe(0.84);
      expect(calculateHomaIr(100, 10)).toBe(2.47);
    });

    it('returns null for zero, negative, NaN, or missing values', () => {
      expect(calculateHomaIr(0, 5)).toBeNull();
      expect(calculateHomaIr(85, 0)).toBeNull();
      expect(calculateHomaIr(-80, 4)).toBeNull();
      expect(calculateHomaIr(Number.NaN, 4)).toBeNull();
      expect(calculateHomaIr(undefined, 4)).toBeNull();
    });
  });

  describe('calculateTgHdlRatio', () => {
    it('calculates TG/HDL ratio in mg/dL', () => {
      expect(calculateTgHdlRatio(75, 60)).toBe(1.25);
      expect(calculateTgHdlRatio(150, 50)).toBe(3);
    });

    it('returns null for invalid inputs', () => {
      expect(calculateTgHdlRatio(100, 0)).toBeNull();
      expect(calculateTgHdlRatio(-10, 50)).toBeNull();
      expect(calculateTgHdlRatio(null, 50)).toBeNull();
    });
  });

  describe('unit conversions (conventional <-> SI)', () => {
    it('converts glucose between mmol/L and mg/dL', () => {
      expect(toConventionalUnit('fastingGlucose', 5.0, 'si')).toBe(90.09);
      expect(fromConventionalUnit('fastingGlucose', 90, 'si')).toBe(4.99);
    });

    it('converts vitamin D between nmol/L and ng/mL', () => {
      expect(toConventionalUnit('vitaminD', 100, 'si')).toBe(40.06);
      expect(fromConventionalUnit('vitaminD', 50, 'si')).toBe(124.8);
    });

    it('converts uric acid between µmol/L and mg/dL', () => {
      expect(toConventionalUnit('uricAcid', 356.88, 'si')).toBe(6);
      expect(fromConventionalUnit('uricAcid', 5, 'si')).toBe(297.4);
    });

    it('returns null on negative or non-finite values', () => {
      expect(toConventionalUnit('fastingGlucose', -1, 'si')).toBeNull();
      expect(fromConventionalUnit('vitaminD', Number.POSITIVE_INFINITY, 'si')).toBeNull();
    });
  });

  describe('evaluateBiomarker (3-zone classification)', () => {
    it('classifies hs-CRP boundaries without gaps', () => {
      expect(evaluateBiomarker('hsCrp', 0.4)?.zone).toBe('optimal');
      expect(evaluateBiomarker('hsCrp', 1.0)?.zone).toBe('standard');
      expect(evaluateBiomarker('hsCrp', 3.0)?.zone).toBe('standard');
      expect(evaluateBiomarker('hsCrp', 3.1)?.zone).toBe('out_of_range');
    });

    it('classifies fasting glucose low, optimal, standard, and high', () => {
      expect(evaluateBiomarker('fastingGlucose', 65)?.zone).toBe('out_of_range');
      expect(evaluateBiomarker('fastingGlucose', 72)?.zone).toBe('standard');
      expect(evaluateBiomarker('fastingGlucose', 82)?.zone).toBe('optimal');
      expect(evaluateBiomarker('fastingGlucose', 95)?.zone).toBe('standard');
      expect(evaluateBiomarker('fastingGlucose', 100)?.zone).toBe('out_of_range');
    });

    it('classifies Lp(a) as binary optimal vs out_of_range at 30 mg/dL', () => {
      expect(evaluateBiomarker('lpA', 29.9)?.zone).toBe('optimal');
      expect(evaluateBiomarker('lpA', 30)?.zone).toBe('out_of_range');
    });

    it('classifies HDL where higher is better', () => {
      expect(evaluateBiomarker('hdl', 65)?.zone).toBe('optimal');
      expect(evaluateBiomarker('hdl', 50)?.zone).toBe('standard');
      expect(evaluateBiomarker('hdl', 38)?.zone).toBe('out_of_range');
    });
  });

  describe('evaluateLabPanel', () => {
    it('evaluates direct values and automatically appends HOMA-IR and TG/HDL', () => {
      const result = evaluateLabPanel({
        hsCrp: 0.6,
        fastingGlucose: 84,
        fastingInsulin: 4.0,
        triglycerides: 70,
        hdl: 65,
        vitaminD: 22,
      });

      expect(result.derived.homaIr).toBe(0.83);
      expect(result.derived.tgHdlRatio).toBe(1.08);
      expect(result.evaluations.homaIr?.zone).toBe('optimal');
      expect(result.evaluations.tgHdlRatio?.zone).toBe('optimal');
      expect(result.evaluations.vitaminD?.zone).toBe('out_of_range');
      expect(result.summary).toEqual({
        total: 8,
        optimal: 7,
        standard: 0,
        outOfRange: 1,
      });
    });
  });

  describe('compareLabPanels', () => {
    it('computes deltas for direct and derived biomarkers across two panels', () => {
      const rows = compareLabPanels(
        { hsCrp: 0.7, fastingGlucose: 84, fastingInsulin: 4.5 },
        { hsCrp: 2.1, fastingGlucose: 96, fastingInsulin: 9.0 },
      );

      const hsCrpRow = rows.find((r) => r.key === 'hsCrp');
      const homaRow = rows.find((r) => r.key === 'homaIr');
      expect(hsCrpRow?.deltaConventional).toBe(-1.4);
      expect(hsCrpRow?.currentZone).toBe('optimal');
      expect(hsCrpRow?.previousZone).toBe('standard');
      expect(homaRow?.currentConventional).toBe(0.93);
      expect(homaRow?.previousConventional).toBe(2.13);
      expect(homaRow?.deltaConventional).toBe(-1.2);
    });
  });

  describe('calculateNlr', () => {
    it('computes NLR identically for percentages and absolute counts', () => {
      expect(calculateNlr(56, 34)).toBe(1.65);
      expect(calculateNlr(3.36, 2.04)).toBe(1.65);
      expect(calculateNlr(0, 30)).toBeNull();
      expect(calculateNlr(50, 0)).toBeNull();
    });

    it('derives nlr automatically inside evaluateLabPanel', () => {
      const res = evaluateLabPanel({ neutrophils: 66, lymphocytes: 22 });
      expect(res.derived.nlr).toBe(3);
      expect(res.evaluations.nlr?.zone).toBe('standard');
    });
  });
});
