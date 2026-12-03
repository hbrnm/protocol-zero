import { describe, expect, it } from 'vitest';
import en from '../../i18n/en.json';
import ro from '../../i18n/ro.json';
import { SAMPLE_LAB_PANEL_VALUES } from '../../data/biomarkers';
import { getAnchorMaxCountById, getAnchorsForLevel, WEEKLY_ANCHORS } from '../../data/levels';
import { PLANT_FOODS } from '../../data/plants';
import { FMD_PROTOCOL } from '../../data/protocols/fmd';
import { DAILY_NUTRITION_PROTOCOL } from '../../data/protocols/nutrition';
import { CORE_PROTOCOLS, FASTING_COMPARISON } from '../../data/protocols/overview';
import { LONGEVITY_ROUTINE } from '../../data/protocols/routine';
import { SUPPLEMENTS } from '../../data/supplements';
import { LAB_ORDER_PRESETS, SUPPLEMENT_TIMING_SLOTS } from '../../data/timing';
import {
  BackupPayloadV1Schema,
  DEFAULT_USER_PREFERENCES,
  EncryptedBackupEnvelopeSchema,
} from '../../types/storage';
import { evaluateLabPanel } from '../metabolic';

function collectKeys(obj: unknown, prefix = ''): string[] {
  if (typeof obj !== 'object' || obj === null) {
    return [prefix];
  }
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    keys.push(...collectKeys(v, next));
  }
  return keys.sort();
}

describe('dataset, i18n parity, and backup schema integrity', () => {
  it('maintains 100% key parity between ro.json and en.json', () => {
    const roKeys = collectKeys(ro);
    const enKeys = collectKeys(en);
    expect(roKeys).toEqual(enKeys);
  });

  it('returns progressive anchors per level (5 -> 9 -> 13) with biological explanations', () => {
    expect(getAnchorsForLevel(1)).toHaveLength(5);
    expect(getAnchorsForLevel(2)).toHaveLength(9);
    expect(getAnchorsForLevel(3)).toHaveLength(13);

    for (const anchor of WEEKLY_ANCHORS) {
      expect(anchor.why.ro.length).toBeGreaterThan(20);
      expect(anchor.why.en.length).toBeGreaterThan(20);
      expect(anchor.evidence.ro.length).toBeGreaterThan(10);
      expect(anchor.evidence.en.length).toBeGreaterThan(10);
    }

    expect(getAnchorMaxCountById('morning_light', 5)).toBe(7);
    expect(getAnchorMaxCountById('fmd_quarterly', 1)).toBe(1);
    expect(getAnchorMaxCountById('lab_checkup', 1)).toBe(1);
    expect(getAnchorMaxCountById('thirty_plants', 30)).toBe(60);
  });

  it('has complete bilingual datasets for core protocols, plants, timing, presets, supplements, FMD, and routines', () => {
    expect(CORE_PROTOCOLS).toHaveLength(6);
    expect(FASTING_COMPARISON).toHaveLength(3);
    expect(DAILY_NUTRITION_PROTOCOL.plateRules).toHaveLength(4);
    expect(DAILY_NUTRITION_PROTOCOL.mealTemplates.length).toBeGreaterThanOrEqual(5);
    expect(DAILY_NUTRITION_PROTOCOL.pantryStaples).toHaveLength(2);
    expect(DAILY_NUTRITION_PROTOCOL.avoidList.length).toBeGreaterThanOrEqual(3);
    expect(PLANT_FOODS.length).toBeGreaterThanOrEqual(45);
    const plantIds = new Set(PLANT_FOODS.map((p) => p.id));
    expect(plantIds.size).toBe(PLANT_FOODS.length);
    expect(SUPPLEMENT_TIMING_SLOTS).toHaveLength(3);
    expect(LAB_ORDER_PRESETS).toHaveLength(2);
    expect(SUPPLEMENTS.length).toBeGreaterThanOrEqual(12);
    expect(FMD_PROTOCOL.phases).toHaveLength(3);
    expect(FMD_PROTOCOL.timeline).toHaveLength(4);
    expect(FMD_PROTOCOL.contraindications.length).toBeGreaterThanOrEqual(3);
    expect(FMD_PROTOCOL.shoppingList.length).toBeGreaterThanOrEqual(15);
    expect(LONGEVITY_ROUTINE.triadExplanation).toHaveLength(3);
    expect(LONGEVITY_ROUTINE.thermalLogic).toHaveLength(2);
    expect(LONGEVITY_ROUTINE.standardWeek).toHaveLength(7);
    expect(LONGEVITY_ROUTINE.busyWeek).toHaveLength(7);
  });

  it('evaluates the sample demo blood panel cleanly across all 3 zones', () => {
    const res = evaluateLabPanel(SAMPLE_LAB_PANEL_VALUES);
    expect(res.derived.homaIr).not.toBeNull();
    expect(res.derived.tgHdlRatio).not.toBeNull();
    expect(res.summary.optimal).toBeGreaterThan(0);
    expect(res.summary.standard).toBeGreaterThan(0);
    expect(res.summary.outOfRange).toBeGreaterThan(0);
  });

  it('validates both legacy V1 backups and V1.4 backups containing bpLogs and fmdCycle', () => {
    const legacy = BackupPayloadV1Schema.safeParse({
      schemaVersion: 1,
      exportedAt: '2026-12-03T07:00:00.000Z',
      appName: 'protocol-0',
      data: {
        preferences: DEFAULT_USER_PREFERENCES,
        weeklyLogs: [],
        labPanels: [],
        fmdChecklist: [],
      },
    });
    expect(legacy.success).toBe(true);

    const v14 = BackupPayloadV1Schema.safeParse({
      schemaVersion: 1,
      exportedAt: '2026-12-03T07:00:00.000Z',
      appName: 'protocol-0',
      data: {
        preferences: DEFAULT_USER_PREFERENCES,
        weeklyLogs: [
          {
            id: '2026-W49_thirty_plants',
            isoWeek: '2026-W49',
            anchorId: 'thirty_plants',
            completedCount: 3,
            targetCount: 30,
            selectedItems: ['broccoli', 'garlic', 'walnuts'],
            updatedAt: '2026-12-03T07:00:00.000Z',
          },
        ],
        labPanels: [
          {
            id: 'panel-1',
            date: '2026-12-01',
            values: { hsCrp: 0.7, fastingGlucose: 82, fastingInsulin: 4.2 },
            createdAt: '2026-12-01T08:00:00.000Z',
          },
        ],
        fmdChecklist: [],
        bpLogs: [
          {
            id: 'bp-1',
            date: '2026-12-03',
            timeOfDay: 'morning',
            systolic: 118,
            diastolic: 76,
            restingHr: 58,
            createdAt: '2026-12-03T07:10:00.000Z',
          },
        ],
        fmdCycle: {
          id: 'active',
          startDate: '2026-12-01',
          checkedByDay: { '1': ['breakfast', 'lunch', 'water'] },
          completedAt: null,
          updatedAt: '2026-12-03T07:10:00.000Z',
        },
      },
    });
    expect(v14.success).toBe(true);

    const withProfile = BackupPayloadV1Schema.safeParse({
      schemaVersion: 1,
      exportedAt: '2026-12-03T07:00:00.000Z',
      appName: 'protocol-0',
      data: {
        preferences: {
          ...DEFAULT_USER_PREFERENCES,
          lastBackupAt: '2026-12-03T07:00:00.000Z',
          profile: { age: 41, heightCm: 181, waistCm: 92, targetWeightKg: 85 },
        },
        weeklyLogs: [],
        labPanels: [],
        fmdChecklist: [],
      },
    });
    expect(withProfile.success).toBe(true);

    const enc = EncryptedBackupEnvelopeSchema.safeParse({
      format: 'protocol0-encrypted-v1',
      kdf: 'PBKDF2-SHA256',
      iterations: 250000,
      cipher: 'AES-GCM-256',
      salt: 'YWJjZA==',
      iv: 'MTIzNDU2Nzg5MDEy',
      ciphertext: 'ZW5jcnlwdGVk',
      exportedAt: '2026-12-03T07:00:00.000Z',
    });
    expect(enc.success).toBe(true);

    const invalid = BackupPayloadV1Schema.safeParse({
      schemaVersion: 2,
      appName: 'other-app',
      data: {},
    });
    expect(invalid.success).toBe(false);
  });
});
