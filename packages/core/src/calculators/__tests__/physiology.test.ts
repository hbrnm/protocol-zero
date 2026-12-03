import { describe, expect, it } from 'vitest';
import {
  calculateDailyNutritionTargets,
  calculateHeartRateZones,
  calculateWhtr,
  evaluateBloodPressure,
  getFmdCycleProgress,
  summarizeBloodPressureLogs,
} from '../physiology';

describe('physiology calculators', () => {
  describe('calculateHeartRateZones', () => {
    it('computes Tanaka HRmax and BPM zones when resting HR is omitted', () => {
      // Age 40 -> Tanaka HRmax = round(208 - 28) = 180
      expect(calculateHeartRateZones(40)).toEqual({
        method: 'tanaka',
        hrMax: 180,
        restingHrUsed: null,
        zone2: { min: 108, max: 126 },
        norwegian4x4: { min: 153, max: 171 },
      });
    });

    it('upgrades to Karvonen HRR when a valid resting HR is provided', () => {
      // Age 40 -> HRmax 180, RHR 60 -> HRR 120
      // Zone 2: 60 + 72 = 132 to 60 + 84 = 144
      // 4x4: 60 + 102 = 162 to 60 + 114 = 174
      expect(calculateHeartRateZones(40, 60)).toEqual({
        method: 'karvonen',
        hrMax: 180,
        restingHrUsed: 60,
        zone2: { min: 132, max: 144 },
        norwegian4x4: { min: 162, max: 174 },
      });
    });

    it('returns null for invalid ages', () => {
      expect(calculateHeartRateZones(10)).toBeNull();
      expect(calculateHeartRateZones(120)).toBeNull();
      expect(calculateHeartRateZones(Number.NaN)).toBeNull();
    });
  });

  describe('calculateWhtr', () => {
    it('classifies optimal, elevated, and high-risk waist-to-height ratios', () => {
      expect(calculateWhtr(85, 180)).toEqual({
        ratio: 0.47,
        zone: 'optimal',
        maxOptimalWaistCm: 90,
      });
      expect(calculateWhtr(98, 180)?.zone).toBe('standard');
      expect(calculateWhtr(110, 180)?.zone).toBe('out_of_range');
    });

    it('returns null for out-of-bounds inputs', () => {
      expect(calculateWhtr(0, 180)).toBeNull();
      expect(calculateWhtr(85, 50)).toBeNull();
    });
  });

  describe('calculateDailyNutritionTargets', () => {
    it('calculates protein, fiber, and water targets from target weight', () => {
      expect(calculateDailyNutritionTargets(80)).toEqual({
        proteinMinG: 128,
        proteinMaxG: 160,
        fiberMinG: 30,
        fiberMaxG: 38,
        waterLiters: 2.8,
      });
      expect(calculateDailyNutritionTargets(20)).toBeNull();
    });
  });

  describe('blood pressure evaluation & 7-day summary', () => {
    it('classifies systolic/diastolic according to ESC/AHA thresholds', () => {
      expect(evaluateBloodPressure(116, 74)?.zone).toBe('optimal');
      expect(evaluateBloodPressure(128, 82)?.zone).toBe('standard');
      expect(evaluateBloodPressure(142, 85)?.zone).toBe('out_of_range');
      expect(evaluateBloodPressure(125, 92)?.zone).toBe('out_of_range');
      expect(evaluateBloodPressure(80, 90)).toBeNull();
    });

    it('computes a rolling 7-day average excluding stale readings', () => {
      const summary = summarizeBloodPressureLogs([
        {
          id: '1',
          date: '2026-12-03',
          timeOfDay: 'morning',
          systolic: 118,
          diastolic: 76,
          restingHr: 58,
          createdAt: '2026-12-03T07:00:00Z',
        },
        {
          id: '2',
          date: '2026-12-01',
          timeOfDay: 'evening',
          systolic: 120,
          diastolic: 78,
          restingHr: 62,
          createdAt: '2026-12-01T20:00:00Z',
        },
        {
          id: 'old',
          date: '2026-11-10',
          timeOfDay: 'morning',
          systolic: 155,
          diastolic: 98,
          restingHr: 80,
          createdAt: '2026-11-10T07:00:00Z',
        },
      ]);

      expect(summary).toEqual({
        count: 2,
        avgSystolic: 119,
        avgDiastolic: 77,
        avgRestingHr: 60,
        zone: 'optimal',
        windowStartDate: '2026-12-01',
        windowEndDate: '2026-12-03',
      });
    });
  });

  describe('getFmdCycleProgress', () => {
    it('computes active day 1..6 and flags cycles older than 7 days as expired', () => {
      expect(getFmdCycleProgress('2026-12-01', '2026-12-01')).toEqual({
        elapsedDays: 1,
        clampedDay: 1,
        isExpired: false,
      });
      expect(getFmdCycleProgress('2026-12-01', '2026-12-06')).toEqual({
        elapsedDays: 6,
        clampedDay: 6,
        isExpired: false,
      });
      expect(getFmdCycleProgress('2026-12-01', '2026-12-07')).toEqual({
        elapsedDays: 7,
        clampedDay: 6,
        isExpired: false,
      });
      expect(getFmdCycleProgress('2026-12-01', '2026-12-08')).toEqual({
        elapsedDays: 8,
        clampedDay: 6,
        isExpired: true,
      });
    });
  });
});
