import type { Locale, PlanLevel, WorkoutTemplateId } from './storage';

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
  actionLink?: 'fmd' | 'training' | 'meals' | 'today';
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

export interface FmdExclusionItem {
  id: string;
  label: LocalizedText;
  reason: LocalizedText;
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
  exclusions: readonly FmdExclusionItem[];
  timeline: readonly FmdTimelineStage[];
  contraindications: readonly LocalizedText[];
  phases: readonly FmdPhase[];
  refeedingDays7To10: readonly LocalizedText[];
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

export interface GlycemicLever {
  id: string;
  order: number;
  title: LocalizedText;
  detail: LocalizedText;
  caution?: LocalizedText;
}

export interface WeeklyMenuDay {
  dayKey: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
  dayLabel: LocalizedText;
  breakfast: LocalizedText;
  lunch: LocalizedText;
  dinner: LocalizedText;
}

export type GroceryCategory = 'proteins' | 'legumes_plants' | 'veggies_greens' | 'healthy_fats';

export interface WeeklyGroceryItem {
  id: string;
  category: GroceryCategory;
  label: LocalizedText;
}

export interface NutritionGuideData {
  principlesSummary: LocalizedText;
  leucineNote: LocalizedText;
  glycemicLevers: readonly GlycemicLever[];
  weeklyMenu: readonly WeeklyMenuDay[];
  groceryList: readonly WeeklyGroceryItem[];
}

export interface WorkoutExercisePreset {
  id: string;
  name: LocalizedText;
  defaultSets: number;
  defaultReps: number;
  defaultWeightKg: number;
}

export interface WorkoutTemplate {
  id: WorkoutTemplateId;
  intensityTag: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  defaultZone2Minutes: number;
  exercises: readonly WorkoutExercisePreset[];
}

export interface DailyConsistencySummary {
  completedHabitsToday: number;
  totalHabitsPerDay: number;
  consecutiveDays: number;
  activeLast7Days: number;
  avgSleepLast7Days: number | null;
  totalSocialLast7Days: number;
  avgSocialLast7Days: number | null;
}

export interface WeeklyWorkoutSummary {
  isoWeek: string;
  sessionsCount: number;
  totalTonnageKg: number;
  totalZone2Minutes: number;
}

export interface IcsReminderItem {
  id: 'morning_light' | 'post_meal_walk' | 'early_dinner' | 'screens_off' | 'nsdr';
  enabled: boolean;
  time: string;
  durationMinutes: number;
}
