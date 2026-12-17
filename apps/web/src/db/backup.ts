import {
  BackupPayloadV1Schema,
  DEFAULT_USER_PREFERENCES,
  EncryptedBackupEnvelopeSchema,
  type BackupPayloadV1,
  type EncryptedBackupEnvelope,
} from '@protocol0/core';
import { decryptBackupEnvelope, encryptBackupText } from '@/lib/cryptoBackup';
import { getTodayDateString } from '@/lib/utils';
import { db, ensureDefaultPreferences } from './database';

export interface LocalDataStats {
  labPanelsCount: number;
  bpLogsCount: number;
  dailyLogsCount: number;
  workoutSessionsCount: number;
  weeksTrackedCount: number;
}

export async function getLocalDataStats(): Promise<LocalDataStats> {
  const [labPanelsCount, bpLogsCount, dailyLogsCount, workoutSessionsCount, weeklyLogs] =
    await Promise.all([
      db.labPanels.count(),
      db.bpLogs.count(),
      db.dailyLogs.count(),
      db.workoutSessions.count(),
      db.weeklyLogs.toArray(),
    ]);
  const distinctWeeks = new Set(weeklyLogs.map((l) => l.isoWeek));
  return {
    labPanelsCount,
    bpLogsCount,
    dailyLogsCount,
    workoutSessionsCount,
    weeksTrackedCount: distinctWeeks.size,
  };
}

export async function buildBackupPayload(): Promise<BackupPayloadV1> {
  const nowIso = new Date().toISOString();
  const currentPrefs = await ensureDefaultPreferences();
  const updatedPrefs = { ...currentPrefs, lastBackupAt: nowIso };
  await db.preferences.put(updatedPrefs);

  const [
    weeklyLogs,
    labPanels,
    fmdChecklist,
    bpLogs,
    fmdCycle,
    dailyLogs,
    workoutSessions,
    groceryChecklist,
  ] = await Promise.all([
    db.weeklyLogs.toArray(),
    db.labPanels.toArray(),
    db.fmdChecklist.toArray(),
    db.bpLogs.toArray(),
    db.fmdCycle.get('active'),
    db.dailyLogs.toArray(),
    db.workoutSessions.toArray(),
    db.groceryChecklist.toArray(),
  ]);

  const payload: BackupPayloadV1 = {
    schemaVersion: 1,
    exportedAt: nowIso,
    appName: 'protocol-0',
    data: {
      preferences: updatedPrefs,
      weeklyLogs,
      labPanels,
      fmdChecklist,
      bpLogs,
      fmdCycle: fmdCycle ?? null,
      dailyLogs,
      workoutSessions,
      groceryChecklist,
    },
  };

  return BackupPayloadV1Schema.parse(payload);
}

function triggerDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function downloadBackupJson(): Promise<void> {
  const payload = await buildBackupPayload();
  const json = JSON.stringify(payload, null, 2);
  triggerDownload(json, `protocol0-backup-${getTodayDateString()}.json`, 'application/json');
}

export async function downloadEncryptedBackupJson(password: string): Promise<void> {
  const payload = await buildBackupPayload();
  const plainJson = JSON.stringify(payload);
  const envelope = await encryptBackupText(plainJson, password);
  triggerDownload(
    JSON.stringify(envelope, null, 2),
    `protocol0-backup-${getTodayDateString()}.p0enc.json`,
    'application/json',
  );
}

export function downloadIcsCalendarFile(icsContent: string): void {
  triggerDownload(
    icsContent,
    `protocol0-reminders-${getTodayDateString()}.ics`,
    'text/calendar;charset=utf-8',
  );
}

export type ParsedBackupFile =
  | { kind: 'plain'; payload: BackupPayloadV1 }
  | { kind: 'encrypted'; envelope: EncryptedBackupEnvelope }
  | { kind: 'invalid' };

export function inspectBackupFileText(rawText: string): ParsedBackupFile {
  try {
    const parsed: unknown = JSON.parse(rawText);
    const enc = EncryptedBackupEnvelopeSchema.safeParse(parsed);
    if (enc.success) {
      return { kind: 'encrypted', envelope: enc.data };
    }
    const plain = BackupPayloadV1Schema.safeParse(parsed);
    if (plain.success) {
      return { kind: 'plain', payload: plain.data };
    }
    return { kind: 'invalid' };
  } catch {
    return { kind: 'invalid' };
  }
}

export async function unlockEncryptedBackup(
  envelope: EncryptedBackupEnvelope,
  password: string,
): Promise<{ ok: true; payload: BackupPayloadV1 } | { ok: false }> {
  try {
    const decryptedText = await decryptBackupEnvelope(envelope, password);
    const parsed: unknown = JSON.parse(decryptedText);
    const validated = BackupPayloadV1Schema.safeParse(parsed);
    if (!validated.success) {
      return { ok: false };
    }
    return { ok: true, payload: validated.data };
  } catch {
    return { ok: false };
  }
}

const ALL_TABLES = [
  db.preferences,
  db.weeklyLogs,
  db.labPanels,
  db.fmdChecklist,
  db.bpLogs,
  db.fmdCycle,
  db.dailyLogs,
  db.workoutSessions,
  db.groceryChecklist,
] as const;

export async function importBackupAtomic(payload: BackupPayloadV1): Promise<void> {
  await db.transaction('rw', [...ALL_TABLES], async () => {
    await Promise.all(ALL_TABLES.map((table) => table.clear()));

    await db.preferences.put(payload.data.preferences);
    if (payload.data.weeklyLogs.length > 0) {
      await db.weeklyLogs.bulkPut(payload.data.weeklyLogs);
    }
    if (payload.data.labPanels.length > 0) {
      await db.labPanels.bulkPut(payload.data.labPanels);
    }
    if (payload.data.fmdChecklist.length > 0) {
      await db.fmdChecklist.bulkPut(payload.data.fmdChecklist);
    }
    if (payload.data.bpLogs && payload.data.bpLogs.length > 0) {
      await db.bpLogs.bulkPut(payload.data.bpLogs);
    }
    if (payload.data.fmdCycle) {
      await db.fmdCycle.put(payload.data.fmdCycle);
    }
    if (payload.data.dailyLogs && payload.data.dailyLogs.length > 0) {
      await db.dailyLogs.bulkPut(payload.data.dailyLogs);
    }
    if (payload.data.workoutSessions && payload.data.workoutSessions.length > 0) {
      await db.workoutSessions.bulkPut(payload.data.workoutSessions);
    }
    if (payload.data.groceryChecklist && payload.data.groceryChecklist.length > 0) {
      await db.groceryChecklist.bulkPut(payload.data.groceryChecklist);
    }
  });
}

export async function wipeAllLocalData(): Promise<void> {
  await db.transaction('rw', [...ALL_TABLES], async () => {
    await Promise.all(ALL_TABLES.map((table) => table.clear()));
    await db.preferences.put(DEFAULT_USER_PREFERENCES);
  });
}
