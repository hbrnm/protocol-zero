import Dexie, { type EntityTable } from 'dexie';
import {
  DEFAULT_USER_PREFERENCES,
  type ActiveFmdCycle,
  type BloodPressureLog,
  type DailyLogEntry,
  type FmdChecklistItem,
  type GroceryChecklistItem,
  type LabPanelEntry,
  type UserPreferences,
  type WeeklyAnchorLog,
  type WorkoutSession,
} from '@protocol0/core';

export class ProtocolZeroDatabase extends Dexie {
  preferences!: EntityTable<UserPreferences, 'id'>;
  weeklyLogs!: EntityTable<WeeklyAnchorLog, 'id'>;
  labPanels!: EntityTable<LabPanelEntry, 'id'>;
  fmdChecklist!: EntityTable<FmdChecklistItem, 'itemId'>;
  bpLogs!: EntityTable<BloodPressureLog, 'id'>;
  fmdCycle!: EntityTable<ActiveFmdCycle, 'id'>;
  dailyLogs!: EntityTable<DailyLogEntry, 'date'>;
  workoutSessions!: EntityTable<WorkoutSession, 'id'>;
  groceryChecklist!: EntityTable<GroceryChecklistItem, 'itemId'>;

  constructor() {
    super('ProtocolZeroDB');
    this.version(1).stores({
      preferences: 'id',
      weeklyLogs: 'id, isoWeek, anchorId',
      labPanels: 'id, date, createdAt',
      fmdChecklist: 'itemId',
    });
    this.version(2).stores({
      preferences: 'id',
      weeklyLogs: 'id, isoWeek, anchorId',
      labPanels: 'id, date, createdAt',
      fmdChecklist: 'itemId',
      bpLogs: 'id, date, createdAt',
      fmdCycle: 'id',
    });
    this.version(3).stores({
      preferences: 'id',
      weeklyLogs: 'id, isoWeek, anchorId',
      labPanels: 'id, date, createdAt',
      fmdChecklist: 'itemId',
      bpLogs: 'id, date, createdAt',
      fmdCycle: 'id',
      dailyLogs: 'date',
      workoutSessions: 'id, date, isoWeek, templateId',
      groceryChecklist: 'itemId',
    });
  }
}

export const db = new ProtocolZeroDatabase();

export async function ensureDefaultPreferences(): Promise<UserPreferences> {
  const existing = await db.preferences.get('singleton');
  if (existing) {
    return existing;
  }
  await db.preferences.put(DEFAULT_USER_PREFERENCES);
  return DEFAULT_USER_PREFERENCES;
}
