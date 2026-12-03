import Dexie, { type EntityTable } from 'dexie';
import {
  DEFAULT_USER_PREFERENCES,
  type ActiveFmdCycle,
  type BloodPressureLog,
  type FmdChecklistItem,
  type LabPanelEntry,
  type UserPreferences,
  type WeeklyAnchorLog,
} from '@protocol0/core';

export class ProtocolZeroDatabase extends Dexie {
  preferences!: EntityTable<UserPreferences, 'id'>;
  weeklyLogs!: EntityTable<WeeklyAnchorLog, 'id'>;
  labPanels!: EntityTable<LabPanelEntry, 'id'>;
  fmdChecklist!: EntityTable<FmdChecklistItem, 'itemId'>;
  bpLogs!: EntityTable<BloodPressureLog, 'id'>;
  fmdCycle!: EntityTable<ActiveFmdCycle, 'id'>;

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

let persistRequested = false;

/**
 * Best-effort request for persistent storage (reduces IndexedDB eviction risk on iOS/Safari).
 */
export async function requestPersistentStorage(): Promise<void> {
  if (persistRequested) return;
  persistRequested = true;
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) return;
  try {
    await navigator.storage.persist();
  } catch {
    // Unsupported or denied in private browsing; ignore silently
  }
}
