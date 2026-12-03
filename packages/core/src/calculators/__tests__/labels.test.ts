import { describe, expect, it } from 'vitest';
import {
  convertVitaminD,
  parseMagnesiumLabel,
  parseOmega3Label,
} from '../labels';

describe('supplement label calculators', () => {
  describe('parseOmega3Label', () => {
    it('identifies strong rTG concentration, capsule count, and monthly cost for 2,000 mg', () => {
      expect(
        parseOmega3Label({
          totalOilMg: 1000,
          epaMg: 500,
          dhaMg: 250,
          form: 'rTG',
          bottlePrice: 90,
          capsulesPerBottle: 90,
        }),
      ).toEqual({
        activeMgPerCapsule: 750,
        concentrationPercent: 75,
        rating: 'strong',
        capsulesFor2000mg: 3,
        isEthylEsterWarning: false,
        daysPerBottle: 30,
        monthlyCost: 90,
      });
    });

    it('flags weak EE fish oil and exposes higher real monthly cost', () => {
      expect(
        parseOmega3Label({
          totalOilMg: 1000,
          epaMg: 180,
          dhaMg: 120,
          form: 'EE',
          bottlePrice: 35,
          capsulesPerBottle: 60,
        }),
      ).toEqual({
        activeMgPerCapsule: 300,
        concentrationPercent: 30,
        rating: 'weak',
        capsulesFor2000mg: 7,
        isEthylEsterWarning: true,
        daysPerBottle: 8,
        monthlyCost: 122.5,
      });
    });

    it('handles omitted price/bottle fields cleanly', () => {
      const res = parseOmega3Label({ totalOilMg: 1000, epaMg: 400, dhaMg: 200, form: 'TG' });
      expect(res?.daysPerBottle).toBeNull();
      expect(res?.monthlyCost).toBeNull();
    });

    it('returns null when EPA + DHA exceeds total oil or inputs are invalid', () => {
      expect(
        parseOmega3Label({ totalOilMg: 1000, epaMg: 700, dhaMg: 400, form: 'TG' }),
      ).toBeNull();
      expect(
        parseOmega3Label({ totalOilMg: 0, epaMg: 100, dhaMg: 100, form: 'TG' }),
      ).toBeNull();
      expect(
        parseOmega3Label({ totalOilMg: 1000, epaMg: 0, dhaMg: 0, form: 'TG' }),
      ).toBeNull();
    });
  });

  describe('parseMagnesiumLabel', () => {
    it('flags buffered oxide hidden inside a bisglycinate label and computes monthly cost', () => {
      expect(
        parseMagnesiumLabel({
          elementalMgPerCapsule: 100,
          form: 'bisglycinate',
          hasOxideInIngredients: true,
          bottlePrice: 60,
          capsulesPerBottle: 90,
        }),
      ).toEqual({
        capsulesFor300mg: 3,
        absorption: 'high',
        isBufferedOxideAlert: true,
        isLowAbsorptionForm: false,
        daysPerBottle: 30,
        monthlyCost: 60,
      });
    });

    it('marks pure oxide as very low absorption without duplicate buffered alert', () => {
      expect(
        parseMagnesiumLabel({
          elementalMgPerCapsule: 150,
          form: 'oxide',
          hasOxideInIngredients: true,
        }),
      ).toEqual({
        capsulesFor300mg: 2,
        absorption: 'very_low',
        isBufferedOxideAlert: false,
        isLowAbsorptionForm: true,
        daysPerBottle: null,
        monthlyCost: null,
      });
    });

    it('returns null on invalid elemental dosage', () => {
      expect(
        parseMagnesiumLabel({
          elementalMgPerCapsule: 0,
          form: 'malate',
          hasOxideInIngredients: false,
        }),
      ).toBeNull();
    });
  });

  describe('convertVitaminD', () => {
    it('converts UI to mcg and recommends K2 at >= 2000 UI', () => {
      expect(convertVitaminD(2000, 'ui')).toEqual({
        ui: 2000,
        mcg: 50,
        recommendK2: true,
      });
      expect(convertVitaminD(1000, 'ui')).toEqual({
        ui: 1000,
        mcg: 25,
        recommendK2: false,
      });
    });

    it('converts mcg to UI', () => {
      expect(convertVitaminD(100, 'mcg')).toEqual({
        ui: 4000,
        mcg: 100,
        recommendK2: true,
      });
    });

    it('returns null on non-positive values', () => {
      expect(convertVitaminD(0, 'ui')).toBeNull();
      expect(convertVitaminD(-50, 'mcg')).toBeNull();
    });
  });
});
