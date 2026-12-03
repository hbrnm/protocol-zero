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
  weeksTrackedCount: number;
  hasActiveFmd: boolean;
}

export async function getLocalDataStats(): Promise<LocalDataStats> {
  const [labPanelsCount, bpLogsCount, weeklyLogs, activeFmd] = await Promise.all([
    db.labPanels.count(),
    db.bpLogs.count(),
    db.weeklyLogs.toArray(),
    db.fmdCycle.get('active'),
  ]);
  const distinctWeeks = new Set(weeklyLogs.map((l) => l.isoWeek));
  return {
    labPanelsCount,
    bpLogsCount,
    weeksTrackedCount: distinctWeeks.size,
    hasActiveFmd: Boolean(activeFmd && !activeFmd.completedAt),
  };
}

export async function buildBackupPayload(): Promise<BackupPayloadV1> {
  const nowIso = new Date().toISOString();
  const currentPrefs = await ensureDefaultPreferences();
  const updatedPrefs = { ...currentPrefs, lastBackupAt: nowIso };
  await db.preferences.put(updatedPrefs);

  const [weeklyLogs, labPanels, fmdChecklist, bpLogs, fmdCycle] = await Promise.all([
    db.weeklyLogs.toArray(),
    db.labPanels.toArray(),
    db.fmdChecklist.toArray(),
    db.bpLogs.toArray(),
    db.fmdCycle.get('active'),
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
    },
  };

  return BackupPayloadV1Schema.parse(payload);
}

function triggerJsonDownload(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'application/json' });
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
  triggerJsonDownload(json, `protocol0-backup-${getTodayDateString()}.json`);
}

export async function downloadEncryptedBackupJson(password: string): Promise<void> {
  const payload = await buildBackupPayload();
  const plainJson = JSON.stringify(payload);
  const envelope = await encryptBackupText(plainJson, password);
  triggerJsonDownload(
    JSON.stringify(envelope, null, 2),
    `protocol0-backup-${getTodayDateString()}.p0enc.json`,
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

export async function importBackupAtomic(payload: BackupPayloadV1): Promise<void> {
  await db.transaction(
    'rw',
    [db.preferences, db.weeklyLogs, db.labPanels, db.fmdChecklist, db.bpLogs, db.fmdCycle],
    async () => {
      await db.preferences.clear();
      await db.weeklyLogs.clear();
      await db.labPanels.clear();
      await db.fmdChecklist.clear();
      await db.bpLogs.clear();
      await db.fmdCycle.clear();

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
    },
  );
}

export async function wipeAllLocalData(): Promise<void> {
  await db.transaction(
    'rw',
    [db.preferences, db.weeklyLogs, db.labPanels, db.fmdChecklist, db.bpLogs, db.fmdCycle],
    async () => {
      await db.preferences.clear();
      await db.weeklyLogs.clear();
      await db.labPanels.clear();
      await db.fmdChecklist.clear();
      await db.bpLogs.clear();
      await db.fmdCycle.clear();
      await db.preferences.put(DEFAULT_USER_PREFERENCES);
    },
  );
}
