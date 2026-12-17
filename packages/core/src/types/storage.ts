import { z } from 'zod';

export const LocaleSchema = z.enum(['ro', 'en']);
export type Locale = z.infer<typeof LocaleSchema>;

export const ThemeModeSchema = z.enum(['system', 'light', 'dark']);
export type ThemeMode = z.infer<typeof ThemeModeSchema>;

export const UnitSystemSchema = z.enum(['conventional', 'si']);
export type UnitSystem = z.infer<typeof UnitSystemSchema>;

export const PlanLevelSchema = z.union([z.literal(1), z.literal(2), z.literal(3)]);
export type PlanLevel = z.infer<typeof PlanLevelSchema>;

export const UserProfileSchema = z.object({
  age: z.number().int().min(16).max(100).optional(),
  heightCm: z.number().finite().min(120).max(240).optional(),
  waistCm: z.number().finite().min(40).max(220).optional(),
  targetWeightKg: z.number().finite().min(35).max(220).optional(),
});
export type UserProfile = z.infer<typeof UserProfileSchema>;

export const UserPreferencesSchema = z.object({
  id: z.literal('singleton'),
  locale: LocaleSchema,
  theme: ThemeModeSchema,
  unitSystem: UnitSystemSchema,
  activeLevel: PlanLevelSchema,
  busyWeekMode: z.boolean(),
  disclaimerAcceptedAt: z.string().nullable(),
  lastBackupAt: z.string().nullable().optional(),
  profile: UserProfileSchema.optional(),
});
export type UserPreferences = z.infer<typeof UserPreferencesSchema>;

export const WeeklyAnchorLogSchema = z.object({
  id: z.string().min(1),
  isoWeek: z.string().regex(/^\d{4}-W\d{2}$/),
  anchorId: z.string().min(1),
  completedCount: z.number().int().min(0),
  targetCount: z.number().int().min(1),
  selectedItems: z.array(z.string().min(1)).optional(),
  updatedAt: z.string().min(1),
});
export type WeeklyAnchorLog = z.infer<typeof WeeklyAnchorLogSchema>;

const nonNegativeFinite = z.number().finite().min(0).optional();

export const LabValuesSchema = z.object({
  hsCrp: nonNegativeFinite,
  homocysteine: nonNegativeFinite,
  ferritin: nonNegativeFinite,
  ggt: nonNegativeFinite,
  alt: nonNegativeFinite,
  neutrophils: nonNegativeFinite,
  lymphocytes: nonNegativeFinite,
  fastingGlucose: nonNegativeFinite,
  fastingInsulin: nonNegativeFinite,
  hba1c: nonNegativeFinite,
  uricAcid: nonNegativeFinite,
  apoB: nonNegativeFinite,
  triglycerides: nonNegativeFinite,
  hdl: nonNegativeFinite,
  lpA: nonNegativeFinite,
  vitaminD: nonNegativeFinite,
});
export type LabValues = z.infer<typeof LabValuesSchema>;

export const LabPanelEntrySchema = z.object({
  id: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  notes: z.string().max(1000).optional(),
  values: LabValuesSchema,
  createdAt: z.string().min(1),
});
export type LabPanelEntry = z.infer<typeof LabPanelEntrySchema>;

export const FmdChecklistItemSchema = z.object({
  itemId: z.string().min(1),
  checked: z.boolean(),
  updatedAt: z.string().min(1),
});
export type FmdChecklistItem = z.infer<typeof FmdChecklistItemSchema>;

export const GroceryChecklistItemSchema = z.object({
  itemId: z.string().min(1),
  checked: z.boolean(),
  updatedAt: z.string().min(1),
});
export type GroceryChecklistItem = z.infer<typeof GroceryChecklistItemSchema>;

export const BloodPressureTimeOfDaySchema = z.enum(['morning', 'evening']);
export type BloodPressureTimeOfDay = z.infer<typeof BloodPressureTimeOfDaySchema>;

export const BloodPressureLogSchema = z.object({
  id: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeOfDay: BloodPressureTimeOfDaySchema,
  systolic: z.number().int().min(60).max(260),
  diastolic: z.number().int().min(30).max(160),
  restingHr: z.number().int().min(30).max(200).optional(),
  createdAt: z.string().min(1),
});
export type BloodPressureLog = z.infer<typeof BloodPressureLogSchema>;

export const ActiveFmdCycleSchema = z.object({
  id: z.literal('active'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  checkedByDay: z.record(z.string(), z.array(z.string())),
  eligibilityConfirmedAt: z.string().nullable().optional(),
  completedAt: z.string().nullable(),
  updatedAt: z.string().min(1),
});
export type ActiveFmdCycle = z.infer<typeof ActiveFmdCycleSchema>;

export const DailyLogEntrySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  morningLight: z.boolean(),
  screensOff: z.boolean(),
  postMealWalk: z.boolean(),
  nsdr: z.boolean(),
  sleepHours: z.number().finite().min(0).max(24).optional(),
  sleepQuality: z.number().int().min(1).max(5).optional(),
  socialInteractions: z.number().int().min(0).max(50),
  updatedAt: z.string().min(1),
});
export type DailyLogEntry = z.infer<typeof DailyLogEntrySchema>;

export const WorkoutExerciseLogSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(120),
  sets: z.number().int().min(1).max(30),
  reps: z.number().int().min(1).max(200),
  weightKg: z.number().finite().min(0).max(1000),
});
export type WorkoutExerciseLog = z.infer<typeof WorkoutExerciseLogSchema>;

export const WorkoutTemplateIdSchema = z.enum([
  'upper_strength',
  'lower_strength',
  'fullbody_endurance',
  'cardio_zone2',
]);
export type WorkoutTemplateId = z.infer<typeof WorkoutTemplateIdSchema>;

export const WorkoutSessionSchema = z.object({
  id: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  isoWeek: z.string().regex(/^\d{4}-W\d{2}$/),
  templateId: WorkoutTemplateIdSchema,
  title: z.string().min(1).max(120),
  exercises: z.array(WorkoutExerciseLogSchema),
  zone2Minutes: z.number().int().min(0).max(600),
  notes: z.string().max(500).optional(),
  createdAt: z.string().min(1),
});
export type WorkoutSession = z.infer<typeof WorkoutSessionSchema>;

export const BackupPayloadV1Schema = z.object({
  schemaVersion: z.literal(1),
  exportedAt: z.string().min(1),
  appName: z.literal('protocol-0'),
  data: z.object({
    preferences: UserPreferencesSchema,
    weeklyLogs: z.array(WeeklyAnchorLogSchema),
    labPanels: z.array(LabPanelEntrySchema),
    fmdChecklist: z.array(FmdChecklistItemSchema),
    bpLogs: z.array(BloodPressureLogSchema).optional(),
    fmdCycle: ActiveFmdCycleSchema.nullable().optional(),
    dailyLogs: z.array(DailyLogEntrySchema).optional(),
    workoutSessions: z.array(WorkoutSessionSchema).optional(),
    groceryChecklist: z.array(GroceryChecklistItemSchema).optional(),
  }),
});
export type BackupPayloadV1 = z.infer<typeof BackupPayloadV1Schema>;

export const EncryptedBackupEnvelopeSchema = z.object({
  format: z.literal('protocol0-encrypted-v1'),
  kdf: z.literal('PBKDF2-SHA256'),
  iterations: z.number().int().min(100000),
  cipher: z.literal('AES-GCM-256'),
  salt: z.string().min(1),
  iv: z.string().min(1),
  ciphertext: z.string().min(1),
  exportedAt: z.string().min(1),
});
export type EncryptedBackupEnvelope = z.infer<typeof EncryptedBackupEnvelopeSchema>;

export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  id: 'singleton',
  locale: 'ro',
  theme: 'system',
  unitSystem: 'conventional',
  activeLevel: 1,
  busyWeekMode: false,
  disclaimerAcceptedAt: null,
  lastBackupAt: null,
  profile: {},
};
