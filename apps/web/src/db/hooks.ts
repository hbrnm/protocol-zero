import { useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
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
import { getIsoWeekString, getTodayDateString } from '@/lib/utils';
import { db, ensureDefaultPreferences } from './database';

export function usePreferences(): {
  preferences: UserPreferences;
  isLoading: boolean;
  updatePreferences: (patch: Partial<Omit<UserPreferences, 'id'>>) => Promise<void>;
} {
  useEffect(() => {
    void ensureDefaultPreferences();
  }, []);

  const record = useLiveQuery(() => db.preferences.get('singleton'), []);

  const updatePreferences = async (patch: Partial<Omit<UserPreferences, 'id'>>) => {
    const current = (await db.preferences.get('singleton')) ?? DEFAULT_USER_PREFERENCES;
    await db.preferences.put({ ...current, ...patch, id: 'singleton' });
  };

  return {
    preferences: record ?? DEFAULT_USER_PREFERENCES,
    isLoading: record === undefined,
    updatePreferences,
  };
}

export function useDailyLogs(): {
  logs: DailyLogEntry[];
  isLoading: boolean;
  getOrDefaultEntry: (date: string) => DailyLogEntry;
  upsertDailyLog: (
    date: string,
    patch: Partial<Omit<DailyLogEntry, 'date' | 'updatedAt'>>,
  ) => Promise<void>;
} {
  const logs = useLiveQuery(
    async () => {
      const items = await db.dailyLogs.toArray();
      return items.sort((a, b) => b.date.localeCompare(a.date));
    },
    [],
  );

  const resolved = logs ?? [];

  const getOrDefaultEntry = (date: string): DailyLogEntry => {
    const found = resolved.find((l) => l.date === date);
    if (found) return found;
    return {
      date,
      morningLight: false,
      screensOff: false,
      postMealWalk: false,
      nsdr: false,
      socialInteractions: 0,
      updatedAt: new Date().toISOString(),
    };
  };

  const upsertDailyLog = async (
    date: string,
    patch: Partial<Omit<DailyLogEntry, 'date' | 'updatedAt'>>,
  ) => {
    const existing = await db.dailyLogs.get(date);
    const base: DailyLogEntry = existing ?? {
      date,
      morningLight: false,
      screensOff: false,
      postMealWalk: false,
      nsdr: false,
      socialInteractions: 0,
      updatedAt: new Date().toISOString(),
    };
    await db.dailyLogs.put({
      ...base,
      ...patch,
      date,
      updatedAt: new Date().toISOString(),
    });
  };

  return {
    logs: resolved,
    isLoading: logs === undefined,
    getOrDefaultEntry,
    upsertDailyLog,
  };
}

export function useWeeklyLogs(isoWeek: string): {
  logs: WeeklyAnchorLog[];
  isLoading: boolean;
  setAnchorCount: (anchorId: string, completedCount: number, targetCount: number) => Promise<void>;
  toggleAnchorItem: (anchorId: string, itemId: string, targetCount: number) => Promise<void>;
  clearAnchorItems: (anchorId: string, targetCount: number) => Promise<void>;
} {
  const logs = useLiveQuery(
    () => db.weeklyLogs.where('isoWeek').equals(isoWeek).toArray(),
    [isoWeek],
  );

  const setAnchorCount = async (anchorId: string, completedCount: number, targetCount: number) => {
    const id = `${isoWeek}_${anchorId}`;
    const existing = await db.weeklyLogs.get(id);
    const clamped = Math.max(0, Math.min(completedCount, targetCount * 2));
    await db.weeklyLogs.put({
      id,
      isoWeek,
      anchorId,
      completedCount: clamped,
      targetCount,
      selectedItems: existing?.selectedItems,
      updatedAt: new Date().toISOString(),
    });
  };

  const toggleAnchorItem = async (anchorId: string, itemId: string, targetCount: number) => {
    const id = `${isoWeek}_${anchorId}`;
    const existing = await db.weeklyLogs.get(id);
    const prevItems = existing?.selectedItems ?? [];
    const exists = prevItems.includes(itemId);
    const nextItems = exists
      ? prevItems.filter((item) => item !== itemId)
      : [...prevItems, itemId];

    await db.weeklyLogs.put({
      id,
      isoWeek,
      anchorId,
      completedCount: nextItems.length,
      targetCount,
      selectedItems: nextItems,
      updatedAt: new Date().toISOString(),
    });
  };

  const clearAnchorItems = async (anchorId: string, targetCount: number) => {
    const id = `${isoWeek}_${anchorId}`;
    await db.weeklyLogs.put({
      id,
      isoWeek,
      anchorId,
      completedCount: 0,
      targetCount,
      selectedItems: [],
      updatedAt: new Date().toISOString(),
    });
  };

  return {
    logs: logs ?? [],
    isLoading: logs === undefined,
    setAnchorCount,
    toggleAnchorItem,
    clearAnchorItems,
  };
}

export function useWorkoutSessions(): {
  sessions: WorkoutSession[];
  isLoading: boolean;
  addSession: (session: WorkoutSession) => Promise<void>;
  deleteSession: (id: string) => Promise<void>;
} {
  const sessions = useLiveQuery(
    async () => {
      const items = await db.workoutSessions.toArray();
      return items.sort(
        (a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt),
      );
    },
    [],
  );

  const addSession = async (session: WorkoutSession) => {
    await db.workoutSessions.put(session);
  };

  const deleteSession = async (id: string) => {
    await db.workoutSessions.delete(id);
  };

  return {
    sessions: sessions ?? [],
    isLoading: sessions === undefined,
    addSession,
    deleteSession,
  };
}

export function useLabPanels(): {
  panels: LabPanelEntry[];
  isLoading: boolean;
  addPanel: (panel: LabPanelEntry) => Promise<void>;
  deletePanel: (id: string) => Promise<void>;
} {
  const panels = useLiveQuery(
    async () => {
      const items = await db.labPanels.toArray();
      return items.sort(
        (a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt),
      );
    },
    [],
  );

  const addPanel = async (panel: LabPanelEntry) => {
    await db.labPanels.put(panel);
  };

  const deletePanel = async (id: string) => {
    await db.labPanels.delete(id);
  };

  return {
    panels: panels ?? [],
    isLoading: panels === undefined,
    addPanel,
    deletePanel,
  };
}

export function useFmdChecklist(): {
  itemsMap: Map<string, FmdChecklistItem>;
  isLoading: boolean;
  toggleItem: (itemId: string) => Promise<void>;
  resetChecklist: () => Promise<void>;
} {
  const items = useLiveQuery(() => db.fmdChecklist.toArray(), []);

  const itemsMap = new Map<string, FmdChecklistItem>();
  if (items) {
    for (const item of items) {
      itemsMap.set(item.itemId, item);
    }
  }

  const toggleItem = async (itemId: string) => {
    const existing = await db.fmdChecklist.get(itemId);
    await db.fmdChecklist.put({
      itemId,
      checked: existing ? !existing.checked : true,
      updatedAt: new Date().toISOString(),
    });
  };

  const resetChecklist = async () => {
    await db.fmdChecklist.clear();
  };

  return {
    itemsMap,
    isLoading: items === undefined,
    toggleItem,
    resetChecklist,
  };
}

export function useGroceryChecklist(): {
  itemsMap: Map<string, GroceryChecklistItem>;
  isLoading: boolean;
  toggleItem: (itemId: string) => Promise<void>;
  resetChecklist: () => Promise<void>;
} {
  const items = useLiveQuery(() => db.groceryChecklist.toArray(), []);

  const itemsMap = new Map<string, GroceryChecklistItem>();
  if (items) {
    for (const item of items) {
      itemsMap.set(item.itemId, item);
    }
  }

  const toggleItem = async (itemId: string) => {
    const existing = await db.groceryChecklist.get(itemId);
    await db.groceryChecklist.put({
      itemId,
      checked: existing ? !existing.checked : true,
      updatedAt: new Date().toISOString(),
    });
  };

  const resetChecklist = async () => {
    await db.groceryChecklist.clear();
  };

  return {
    itemsMap,
    isLoading: items === undefined,
    toggleItem,
    resetChecklist,
  };
}

export function useBloodPressureLogs(): {
  logs: BloodPressureLog[];
  latestRestingHr: number | null;
  isLoading: boolean;
  addLog: (entry: BloodPressureLog) => Promise<void>;
  deleteLog: (id: string) => Promise<void>;
} {
  const logs = useLiveQuery(
    async () => {
      const items = await db.bpLogs.toArray();
      return items.sort(
        (a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt),
      );
    },
    [],
  );

  const resolved = logs ?? [];
  const withRhr = resolved.find((item) => typeof item.restingHr === 'number');

  const addLog = async (entry: BloodPressureLog) => {
    await db.bpLogs.put(entry);
  };

  const deleteLog = async (id: string) => {
    await db.bpLogs.delete(id);
  };

  return {
    logs: resolved,
    latestRestingHr: withRhr?.restingHr ?? null,
    isLoading: logs === undefined,
    addLog,
    deleteLog,
  };
}

export function useActiveFmdCycle(): {
  cycle: ActiveFmdCycle | null;
  isLoading: boolean;
  startCycle: (startDate?: string) => Promise<void>;
  toggleDayTask: (dayNumber: number, taskId: string) => Promise<void>;
  completeCycleAndMarkPlan: () => Promise<void>;
  clearCycle: () => Promise<void>;
} {
  const record = useLiveQuery(() => db.fmdCycle.get('active'), []);

  const startCycle = async (startDate: string = getTodayDateString()) => {
    const now = new Date().toISOString();
    await db.fmdCycle.put({
      id: 'active',
      startDate,
      checkedByDay: {},
      eligibilityConfirmedAt: now,
      completedAt: null,
      updatedAt: now,
    });
  };

  const toggleDayTask = async (dayNumber: number, taskId: string) => {
    const existing = await db.fmdCycle.get('active');
    if (!existing) return;
    const dayKey = String(dayNumber);
    const current = existing.checkedByDay[dayKey] ?? [];
    const nextDayTasks = current.includes(taskId)
      ? current.filter((t) => t !== taskId)
      : [...current, taskId];
    await db.fmdCycle.put({
      ...existing,
      checkedByDay: {
        ...existing.checkedByDay,
        [dayKey]: nextDayTasks,
      },
      updatedAt: new Date().toISOString(),
    });
  };

  const completeCycleAndMarkPlan = async () => {
    const existing = await db.fmdCycle.get('active');
    const now = new Date().toISOString();
    const isoWeek = getIsoWeekString();
    await db.transaction('rw', [db.fmdCycle, db.weeklyLogs], async () => {
      if (existing) {
        await db.fmdCycle.put({
          ...existing,
          completedAt: now,
          updatedAt: now,
        });
      }
      await db.weeklyLogs.put({
        id: `${isoWeek}_fmd_quarterly`,
        isoWeek,
        anchorId: 'fmd_quarterly',
        completedCount: 1,
        targetCount: 1,
        updatedAt: now,
      });
    });
  };

  const clearCycle = async () => {
    await db.fmdCycle.delete('active');
  };

  return {
    cycle: record ?? null,
    isLoading: record === undefined,
    startCycle,
    toggleDayTask,
    completeCycleAndMarkPlan,
    clearCycle,
  };
}
