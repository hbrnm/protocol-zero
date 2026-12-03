import type { LocalizedText } from './protocol';
import type { LabValues } from './storage';

export type DirectBiomarkerKey = keyof LabValues;
export type DerivedBiomarkerKey = 'homaIr' | 'tgHdlRatio';
export type BiomarkerKey = DirectBiomarkerKey | DerivedBiomarkerKey;

export type BiomarkerCategory = 'inflammation_liver' | 'metabolic_glycemic' | 'lipids_micronutrients';
export type BiomarkerZone = 'optimal' | 'standard' | 'out_of_range';

export type LeverTargetTab = 'plan' | 'supplements' | 'protocols';
export type LeverTargetSubTab =
  | 'overview'
  | 'nutrition'
  | 'fmd'
  | 'routine'
  | 'timers'
  | 'catalog'
  | 'calculators'
  | 'timing';

export interface BiomarkerEducationalLever {
  label: LocalizedText;
  targetTab: LeverTargetTab;
  targetSubTab?: LeverTargetSubTab;
}

export interface RangeBounds {
  min?: number;
  max?: number;
  minExclusive?: boolean;
  maxExclusive?: boolean;
}

export interface BiomarkerDefinition {
  key: BiomarkerKey;
  category: BiomarkerCategory;
  derived?: boolean;
  allowZero?: boolean;
  oneTimeTest?: boolean;
  sexContextNote?: boolean;
  conventionalUnit: string;
  siUnit: string;
  toSiMultiplier: number;
  optimal: RangeBounds;
  standard: RangeBounds;
  displayScale: {
    min: number;
    max: number;
  };
  educationalLevers?: readonly BiomarkerEducationalLever[];
}

export interface BiomarkerEvaluation {
  key: BiomarkerKey;
  valueConventional: number;
  zone: BiomarkerZone;
  derived: boolean;
}

export interface LabPanelEvaluation {
  evaluations: Partial<Record<BiomarkerKey, BiomarkerEvaluation>>;
  derived: {
    homaIr: number | null;
    tgHdlRatio: number | null;
  };
  summary: {
    total: number;
    optimal: number;
    standard: number;
    outOfRange: number;
  };
}

export interface BiomarkerDeltaComparison {
  key: BiomarkerKey;
  currentConventional: number | null;
  previousConventional: number | null;
  deltaConventional: number | null;
  currentZone: BiomarkerZone | null;
  previousZone: BiomarkerZone | null;
  derived: boolean;
}
