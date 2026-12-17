import type { WorkoutTemplate } from '../../types/protocol';

export const WORKOUT_TEMPLATES: readonly WorkoutTemplate[] = [
  {
    id: 'upper_strength',
    intensityTag: { ro: 'Forță 60–85% 1RM', en: 'Strength 60–85% 1RM' },
    title: { ro: 'Upper Body — Forță & Hipertrofie', en: 'Upper Body — Strength & Hypertrophy' },
    subtitle: {
      ro: '6–10 repetări controlate (RIR 2) pentru masă musculară, densitate osoasă și miokine antiinflamatoare.',
      en: '6–10 controlled reps (RIR 2) for muscle mass, bone density, and anti-inflammatory myokines.',
    },
    defaultZone2Minutes: 20,
    exercises: [
      { id: 'up_bench', name: { ro: 'Împins la piept (haltere / aparat)', en: 'Chest press (dumbbells / machine)' }, defaultSets: 3, defaultReps: 8, defaultWeightKg: 40 },
      { id: 'up_row', name: { ro: 'Ramat cu sprijin la piept (spate protejat)', en: 'Chest-supported row (back-friendly)' }, defaultSets: 3, defaultReps: 10, defaultWeightKg: 40 },
      { id: 'up_pulldown', name: { ro: 'Tracțiuni la helcometru (Lat Pulldown)', en: 'Lat pulldown' }, defaultSets: 3, defaultReps: 10, defaultWeightKg: 45 },
      { id: 'up_ohp', name: { ro: 'Împins pentru umeri (din șezut)', en: 'Seated shoulder press' }, defaultSets: 3, defaultReps: 10, defaultWeightKg: 24 },
      { id: 'up_facepull', name: { ro: 'Face pull / Postură umeri', en: 'Cable face pull' }, defaultSets: 3, defaultReps: 15, defaultWeightKg: 15 },
    ],
  },
  {
    id: 'lower_strength',
    intensityTag: { ro: 'Forță 60–85% 1RM', en: 'Strength 60–85% 1RM' },
    title: { ro: 'Lower Body — Forță & Stabilitate', en: 'Lower Body — Strength & Stability' },
    subtitle: {
      ro: 'Picioare și fesieri (cel mai mare „burete” de glucoză din corp), cu accent pe control articular.',
      en: 'Legs and glutes (the body’s largest glucose sink), emphasizing joint-friendly control.',
    },
    defaultZone2Minutes: 20,
    exercises: [
      { id: 'lo_press', name: { ro: 'Presă picioare / Goblet Squat', en: 'Leg press / Goblet squat' }, defaultSets: 3, defaultReps: 10, defaultWeightKg: 80 },
      { id: 'lo_rdl', name: { ro: 'Îndreptări românești cu gantere (RDL)', en: 'Dumbbell Romanian deadlift (RDL)' }, defaultSets: 3, defaultReps: 10, defaultWeightKg: 32 },
      { id: 'lo_curl', name: { ro: 'Flexii femurali la aparat', en: 'Seated / lying leg curl' }, defaultSets: 3, defaultReps: 12, defaultWeightKg: 35 },
      { id: 'lo_calves', name: { ro: 'Ridicări pe vârfuri (gambe)', en: 'Standing / seated calf raise' }, defaultSets: 3, defaultReps: 15, defaultWeightKg: 40 },
      { id: 'lo_core', name: { ro: 'Dead Bug / Pallof Press (core)', en: 'Dead bug / Pallof press (core)' }, defaultSets: 3, defaultReps: 12, defaultWeightKg: 10 },
    ],
  },
  {
    id: 'fullbody_endurance',
    intensityTag: { ro: 'Rezistență 40% 1RM', en: 'Endurance 40% 1RM' },
    title: { ro: 'Full Body — Rezistență Musculară (40% 1RM)', en: 'Full Body — Muscular Endurance (40% 1RM)' },
    subtitle: {
      ro: 'Greutăți moderate, 15–20 repetări curate, pauze scurte — susține reînnoirea imunitară și săptămânile aglomerate.',
      en: 'Moderate loads, 15–20 clean reps, short rests — supports immune renewal and busy weeks.',
    },
    defaultZone2Minutes: 15,
    exercises: [
      { id: 'fb_squat', name: { ro: 'Genuflexiuni goblet / Presă ușoară', en: 'Goblet squat / Light leg press' }, defaultSets: 3, defaultReps: 15, defaultWeightKg: 20 },
      { id: 'fb_push', name: { ro: 'Flotări / Împins piept moderat', en: 'Push-ups / Moderate chest press' }, defaultSets: 3, defaultReps: 15, defaultWeightKg: 20 },
      { id: 'fb_row', name: { ro: 'Ramat la cablu / TRX', en: 'Cable / TRX row' }, defaultSets: 3, defaultReps: 16, defaultWeightKg: 25 },
      { id: 'fb_hinge', name: { ro: 'Hip thrust / Kettlebell hinge', en: 'Hip thrust / Kettlebell hinge' }, defaultSets: 3, defaultReps: 15, defaultWeightKg: 20 },
      { id: 'fb_carry', name: { ro: 'Farmer’s Carry (mers cu gantere)', en: 'Farmer’s carry' }, defaultSets: 3, defaultReps: 30, defaultWeightKg: 24 },
    ],
  },
  {
    id: 'cardio_zone2',
    intensityTag: { ro: 'Cardio Zone 2 / HIIT', en: 'Zone 2 / HIIT Cardio' },
    title: { ro: 'Sesiune Cardio (Zone 2 sau 4×4)', en: 'Cardio Session (Zone 2 or 4×4)' },
    subtitle: {
      ro: 'Loghează rapid minutele de Zone 2 (mers înclinat, bicicletă, alergare ușoară) fără exerciții de forță.',
      en: 'Quickly log Zone 2 aerobic minutes (incline walk, cycling, easy jog) without lifting exercises.',
    },
    defaultZone2Minutes: 40,
    exercises: [],
  },
];
