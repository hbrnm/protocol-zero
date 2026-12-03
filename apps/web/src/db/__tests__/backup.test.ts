import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_USER_PREFERENCES } from '@protocol0/core';
import {
  buildBackupPayload,
  getLocalDataStats,
  importBackupAtomic,
  inspectBackupFileText,
  unlockEncryptedBackup,
  wipeAllLocalData,
} from '@/db/backup';
import { db } from '@/db/database';
import { encryptBackupText } from '@/lib/cryptoBackup';

describe('IndexedDB atomic backup, wipe, and restore', () => {
  beforeEach(async () => {
    await wipeAllLocalData();
  });

  it('exports, wipes, and atomically restores all 6 Dexie tables identically', async () => {
    await db.preferences.put({
      ...DEFAULT_USER_PREFERENCES,
      locale: 'en',
      theme: 'dark',
      unitSystem: 'si',
      activeLevel: 3,
      busyWeekMode: true,
      disclaimerAcceptedAt: '2026-12-01T08:00:00.000Z',
      profile: { age: 38, heightCm: 178, waistCm: 84, targetWeightKg: 76 },
    });

    await db.weeklyLogs.put({
      id: '2026-W49_morning_light',
      isoWeek: '2026-W49',
      anchorId: 'morning_light',
      completedCount: 5,
      targetCount: 5,
      updatedAt: '2026-12-03T07:00:00.000Z',
    });

    await db.labPanels.put({
      id: 'panel-1',
      date: '2026-12-01',
      notes: 'Baseline panel',
      values: { hsCrp: 0.7, fastingGlucose: 83, fastingInsulin: 4.1 },
      createdAt: '2026-12-01T09:00:00.000Z',
    });

    await db.fmdChecklist.put({
      itemId: 'avocado',
      checked: true,
      updatedAt: '2026-12-02T10:00:00.000Z',
    });

    await db.bpLogs.put({
      id: 'bp-1',
      date: '2026-12-03',
      timeOfDay: 'morning',
      systolic: 116,
      diastolic: 74,
      restingHr: 56,
      createdAt: '2026-12-03T07:30:00.000Z',
    });

    await db.fmdCycle.put({
      id: 'active',
      startDate: '2026-12-01',
      checkedByDay: { '1': ['breakfast', 'water'] },
      completedAt: null,
      updatedAt: '2026-12-03T08:00:00.000Z',
    });

    const payload = await buildBackupPayload();
    const inspected = inspectBackupFileText(JSON.stringify(payload));
    expect(inspected.kind).toBe('plain');

    await wipeAllLocalData();

    const statsAfterWipe = await getLocalDataStats();
    expect(statsAfterWipe).toEqual({
      labPanelsCount: 0,
      bpLogsCount: 0,
      weeksTrackedCount: 0,
      hasActiveFmd: false,
    });
    expect(await db.preferences.get('singleton')).toEqual(DEFAULT_USER_PREFERENCES);

    await importBackupAtomic(payload);

    const statsAfterImport = await getLocalDataStats();
    expect(statsAfterImport).toEqual({
      labPanelsCount: 1,
      bpLogsCount: 1,
      weeksTrackedCount: 1,
      hasActiveFmd: true,
    });
    expect((await db.preferences.get('singleton'))?.profile?.age).toBe(38);
    expect((await db.labPanels.get('panel-1'))?.values.hsCrp).toBe(0.7);
    expect((await db.fmdChecklist.get('avocado'))?.checked).toBe(true);
    expect((await db.fmdCycle.get('active'))?.checkedByDay['1']).toEqual(['breakfast', 'water']);
  });

  it('unlocks encrypted backup envelopes and rejects invalid files or wrong passwords', async () => {
    const payload = await buildBackupPayload();
    const envelope = await encryptBackupText(JSON.stringify(payload), 'secret-1234');
    const inspected = inspectBackupFileText(JSON.stringify(envelope));

    expect(inspected.kind).toBe('encrypted');
    if (inspected.kind !== 'encrypted') return;

    const failed = await unlockEncryptedBackup(inspected.envelope, 'wrong-password');
    expect(failed).toEqual({ ok: false });

    const unlocked = await unlockEncryptedBackup(inspected.envelope, 'secret-1234');
    expect(unlocked.ok).toBe(true);
    if (unlocked.ok) {
      expect(unlocked.payload.appName).toBe('protocol-0');
    }

    expect(inspectBackupFileText('not json')).toEqual({ kind: 'invalid' });
    expect(inspectBackupFileText('{"schemaVersion":99}')).toEqual({ kind: 'invalid' });
  });
});
