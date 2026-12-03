export type EvidenceTier = 1 | 2 | 3;

export type Omega3Form = 'rTG' | 'TG' | 'EE' | 'unknown';
export type Omega3Rating = 'weak' | 'acceptable' | 'strong';

export interface Omega3LabelInput {
  totalOilMg: number;
  epaMg: number;
  dhaMg: number;
  form: Omega3Form;
  bottlePrice?: number;
  capsulesPerBottle?: number;
}

export interface Omega3LabelResult {
  activeMgPerCapsule: number;
  concentrationPercent: number;
  rating: Omega3Rating;
  capsulesFor2000mg: number;
  isEthylEsterWarning: boolean;
  daysPerBottle: number | null;
  monthlyCost: number | null;
}

export type MagnesiumForm = 'bisglycinate' | 'malate' | 'citrate' | 'oxide';
export type MagnesiumAbsorption = 'high' | 'moderate' | 'very_low';

export interface MagnesiumLabelInput {
  elementalMgPerCapsule: number;
  form: MagnesiumForm;
  hasOxideInIngredients: boolean;
  bottlePrice?: number;
  capsulesPerBottle?: number;
}

export interface MagnesiumLabelResult {
  capsulesFor300mg: number;
  absorption: MagnesiumAbsorption;
  isBufferedOxideAlert: boolean;
  isLowAbsorptionForm: boolean;
  daysPerBottle: number | null;
  monthlyCost: number | null;
}

export type VitaminDUnit = 'ui' | 'mcg';

export interface VitaminDConversionResult {
  ui: number;
  mcg: number;
  recommendK2: boolean;
}
