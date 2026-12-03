import type { BiomarkerZone, DirectBiomarkerKey } from './biomarker';
import type { LocalizedText } from './protocol';

export type HeartRateMethod = 'tanaka' | 'karvonen';

export interface HeartRateRange {
  min: number;
  max: number;
}

export interface HeartRateZonesResult {
  method: HeartRateMethod;
  hrMax: number;
  restingHrUsed: number | null;
  zone2: HeartRateRange;
  norwegian4x4: HeartRateRange;
}

export interface WhtrResult {
  ratio: number;
  zone: BiomarkerZone;
  maxOptimalWaistCm: number;
}

export interface DailyNutritionTargets {
  proteinMinG: number;
  proteinMaxG: number;
  fiberMinG: number;
  fiberMaxG: number;
  waterLiters: number;
}

export interface BloodPressureEvaluation {
  systolic: number;
  diastolic: number;
  zone: BiomarkerZone;
}

export interface BloodPressureSummary {
  count: number;
  avgSystolic: number;
  avgDiastolic: number;
  avgRestingHr: number | null;
  zone: BiomarkerZone;
  windowStartDate: string;
  windowEndDate: string;
}

export type SupplementTimingSlotId = 'morning_fat' | 'daytime_buffer' | 'evening_sleep';

export interface SupplementTimingItem {
  supplementId: string;
  name: LocalizedText;
  doseNote: LocalizedText;
  rationale: LocalizedText;
}

export interface SupplementTimingSlot {
  id: SupplementTimingSlotId;
  title: LocalizedText;
  subtitle: LocalizedText;
  caution?: LocalizedText;
  items: readonly SupplementTimingItem[];
}

export type LabOrderPresetId = 'essential' | 'complete';

export interface LabOrderPreset {
  id: LabOrderPresetId;
  title: LocalizedText;
  description: LocalizedText;
  markers: readonly DirectBiomarkerKey[];
}
