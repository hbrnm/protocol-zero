import type { Locale, PlanLevel } from './storage';

export type LocalizedText = Record<Locale, string>;

export interface WeeklyAnchorDefinition {
  id: string;
  level: PlanLevel;
  targetCount: number;
  unitType: 'days' | 'sessions' | 'plants' | 'quarter' | 'biannual';
  title: LocalizedText;
  detail: LocalizedText;
  why: LocalizedText;
  evidence: LocalizedText;
}

export interface CoreProtocolPillar {
  id: string;
  order: number;
  costBadge: LocalizedText;
  evidenceLevel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  whatItIs: LocalizedText;
  whatItDoes: LocalizedText;
  whyChosen: LocalizedText;
  replacesHype: LocalizedText;
  howToApply: LocalizedText;
  precautions?: LocalizedText;
  actionLink?: 'fmd' | 'routine' | 'nutrition';
}

export interface FastingComparisonRow {
  id: 'tre' | 'adf' | 'fmd';
  method: LocalizedText;
  structure: LocalizedText;
  proteinIntake: LocalizedText;
  autophagyLevel: LocalizedText;
  muscleRisk: LocalizedText;
  primaryGoal: LocalizedText;
}

export interface FmdTimelineStage {
  days: LocalizedText;
  title: LocalizedText;
  mechanism: LocalizedText;
}

export interface FmdMealRow {
  meal: LocalizedText;
  items: LocalizedText;
  role: LocalizedText;
}

export interface FmdPhase {
  id: 'day1' | 'days2_5' | 'day6_transition';
  title: LocalizedText;
  kcalTarget: string;
  macrosSummary: LocalizedText;
  meals: readonly FmdMealRow[];
  notes: readonly LocalizedText[];
}

export interface FmdShoppingItem {
  id: string;
  category: 'produce' | 'healthy_fats' | 'pantry' | 'beverages_spices';
  label: LocalizedText;
  quantity: LocalizedText;
}

export interface FmdBatchStep {
  interval: string;
  action: LocalizedText;
  details: LocalizedText;
}

export interface FmdWorkoutDay {
  day: LocalizedText;
  strength: LocalizedText;
  cardio: LocalizedText;
}

export interface FmdProtocolData {
  overview: LocalizedText;
  frequency: LocalizedText;
  timeline: readonly FmdTimelineStage[];
  contraindications: readonly LocalizedText[];
  phases: readonly FmdPhase[];
  soupVariations: readonly { name: LocalizedText; ingredients: LocalizedText }[];
  coreRules: readonly LocalizedText[];
  shoppingList: readonly FmdShoppingItem[];
  batchCooking: readonly FmdBatchStep[];
  workoutDeload: readonly FmdWorkoutDay[];
  day6AvoidList: readonly LocalizedText[];
}

export interface WeeklyRoutineDay {
  dayKey: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
  dayLabel: LocalizedText;
  training: LocalizedText;
  thermal: LocalizedText;
}

export interface TriadPillarExplanation {
  pillar: LocalizedText;
  dose: LocalizedText;
  mechanism: LocalizedText;
}

export interface ThermalLogicItem {
  title: LocalizedText;
  detail: LocalizedText;
}

export interface LongevityRoutineData {
  triadExplanation: readonly TriadPillarExplanation[];
  thermalLogic: readonly ThermalLogicItem[];
  standardWeek: readonly WeeklyRoutineDay[];
  busyWeek: readonly WeeklyRoutineDay[];
  antiSabotageRules: readonly LocalizedText[];
}

export interface PlateRuleItem {
  id: string;
  portion: LocalizedText;
  title: LocalizedText;
  detail: LocalizedText;
}

export type MealTemplateSlot = 'morning' | 'main' | 'quick';

export interface MealTemplateItem {
  id: string;
  slot: MealTemplateSlot;
  title: LocalizedText;
  prepMinutes: string;
  proteinGrams: string;
  plantsCount: string;
  formula: LocalizedText;
  swapNote: LocalizedText;
}

export interface PantryCategoryGroup {
  id: string;
  title: LocalizedText;
  items: LocalizedText;
}

export interface DailyNutritionProtocolData {
  overview: LocalizedText;
  plateRules: readonly PlateRuleItem[];
  mealOrderRule: {
    title: LocalizedText;
    steps: LocalizedText;
    rationale: LocalizedText;
  };
  circadianWindow: {
    title: LocalizedText;
    detail: LocalizedText;
  };
  mealTemplates: readonly MealTemplateItem[];
  pantryStaples: readonly PantryCategoryGroup[];
  avoidList: readonly LocalizedText[];
}
