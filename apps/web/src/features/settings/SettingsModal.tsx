import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Download, Lock, ShieldCheck, Smartphone, Trash2, Unlock, Upload, X } from 'lucide-react';
import {
  getDictionary,
  type BackupPayloadV1,
  type EncryptedBackupEnvelope,
  type Locale,
  type ThemeMode,
  type UnitSystem,
  type UserPreferences,
} from '@protocol0/core';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  downloadBackupJson,
  downloadEncryptedBackupJson,
  getLocalDataStats,
  importBackupAtomic,
  inspectBackupFileText,
  unlockEncryptedBackup,
  wipeAllLocalData,
  type LocalDataStats,
} from '@/db/backup';
import { isWebCryptoAvailable } from '@/lib/cryptoBackup';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { useBodyScrollLock } from '@/lib/useBodyScrollLock';
import { cn } from '@/lib/utils';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  preferences: UserPreferences;
  onUpdatePreferences: (patch: Partial<Omit<UserPreferences, 'id'>>) => Promise<void>;
  isStandalone: boolean;
  canPromptInstall: boolean;
  onPromptInstall: () => Promise<boolean>;
}

export function SettingsModal({
  open,
  onClose,
  preferences,
  onUpdatePreferences,
  isStandalone,
  canPromptInstall,
  onPromptInstall,
}: SettingsModalProps) {
  const dict = getDictionary(preferences.locale);
  const copy = WEB_UI_COPY[preferences.locale].settings;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [stats, setStats] = useState<LocalDataStats | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ tone: 'ok' | 'err'; text: string } | null>(null);
  const [confirmWipeStep, setConfirmWipeStep] = useState(0);

  // Encrypted export flow
  const [encryptOpen, setEncryptOpen] = useState(false);
  const [encryptPassword, setEncryptPassword] = useState('');
  const [confirmEncryptPassword, setConfirmEncryptPassword] = useState('');
  const [busyCrypto, setBusyCrypto] = useState(false);

  // Pending import flows (no browser window.confirm / window.prompt)
  const [pendingEncrypted, setPendingEncrypted] = useState<EncryptedBackupEnvelope | null>(null);
  const [decryptPassword, setDecryptPassword] = useState('');
  const [pendingImportPayload, setPendingImportPayload] = useState<BackupPayloadV1 | null>(null);

  const cryptoSupported = isWebCryptoAvailable();
  useBodyScrollLock(open);

  const refreshStats = () => {
    void getLocalDataStats()
      .then(setStats)
      .catch(() => setStats(null));
  };

  const resetTransient = () => {
    setConfirmWipeStep(0);
    setStatusMessage(null);
    setEncryptOpen(false);
    setEncryptPassword('');
    setConfirmEncryptPassword('');
    setPendingEncrypted(null);
    setDecryptPassword('');
    setPendingImportPayload(null);
  };

  const handleClose = () => {
    resetTransient();
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    refreshStats();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open) return null;

  const handlePlainExport = async () => {
    setStatusMessage(null);
    try {
      await downloadBackupJson();
      refreshStats();
    } catch {
      setStatusMessage({ tone: 'err', text: copy.exportError });
    }
  };

  const handleEncryptedExport = async () => {
    if (encryptPassword.length < 8) {
      setStatusMessage({ tone: 'err', text: copy.encryptPasswordMin });
      return;
    }
    if (encryptPassword !== confirmEncryptPassword) {
      setStatusMessage({ tone: 'err', text: copy.encryptPasswordMismatch });
      return;
    }
    setBusyCrypto(true);
    try {
      await downloadEncryptedBackupJson(encryptPassword);
      setEncryptPassword('');
      setConfirmEncryptPassword('');
      setEncryptOpen(false);
      setStatusMessage({ tone: 'ok', text: copy.encryptedExportDone });
      refreshStats();
    } catch {
      setStatusMessage({ tone: 'err', text: copy.exportError });
    } finally {
      setBusyCrypto(false);
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setStatusMessage(null);
    setPendingEncrypted(null);
    setPendingImportPayload(null);

    try {
      const rawText = await file.text();
      const inspected = inspectBackupFileText(rawText);
      if (inspected.kind === 'invalid') {
        setStatusMessage({ tone: 'err', text: copy.importError });
        return;
      }
      if (inspected.kind === 'encrypted') {
        setPendingEncrypted(inspected.envelope);
        setDecryptPassword('');
        return;
      }
      setPendingImportPayload(inspected.payload);
    } catch {
      setStatusMessage({ tone: 'err', text: copy.importError });
    }
  };

  const handleUnlockEncrypted = async () => {
    if (!pendingEncrypted || !decryptPassword) return;
    setBusyCrypto(true);
    try {
      const unlocked = await unlockEncryptedBackup(pendingEncrypted, decryptPassword);
      if (!unlocked.ok) {
        setStatusMessage({ tone: 'err', text: copy.decryptError });
        return;
      }
      setPendingEncrypted(null);
      setDecryptPassword('');
      setStatusMessage(null);
      setPendingImportPayload(unlocked.payload);
    } catch {
      setStatusMessage({ tone: 'err', text: copy.decryptError });
    } finally {
      setBusyCrypto(false);
    }
  };

  const handleConfirmImport = async () => {
    if (!pendingImportPayload) return;
    try {
      await importBackupAtomic(pendingImportPayload);
      setPendingImportPayload(null);
      setStatusMessage({ tone: 'ok', text: copy.importSuccess });
      refreshStats();
    } catch {
      setStatusMessage({ tone: 'err', text: copy.importError });
    }
  };

  const handleWipe = async () => {
    if (confirmWipeStep === 0) {
      setConfirmWipeStep(1);
      return;
    }
    try {
      await wipeAllLocalData();
      setConfirmWipeStep(0);
      setStatusMessage({ tone: 'ok', text: copy.wipeDone });
      refreshStats();
    } catch {
      setConfirmWipeStep(0);
      setStatusMessage({ tone: 'err', text: copy.wipeError });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={dict.settings.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <h2 className="text-base font-semibold">{dict.settings.title}</h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label={copy.closeAria}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-5 text-xs">
          {/* Language */}
          <div className="space-y-2">
            <div className="font-semibold">{dict.settings.language}</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(['ro', 'en'] as const).map((lang: Locale) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => void onUpdatePreferences({ locale: lang })}
                  className={cn(
                    'h-10 rounded-lg border font-medium cursor-pointer',
                    preferences.locale === lang
                      ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]',
                  )}
                >
                  {lang === 'ro' ? 'Română' : 'English'}
                </button>
              ))}
            </div>
          </div>

          {/* Theme */}
          <div className="space-y-2">
            <div className="font-semibold">{dict.settings.theme}</div>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'system', label: copy.themeSystem },
                  { id: 'light', label: copy.themeLight },
                  { id: 'dark', label: copy.themeDark },
                ] as const
              ).map((item: { id: ThemeMode; label: string }) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => void onUpdatePreferences({ theme: item.id })}
                  className={cn(
                    'h-10 rounded-lg border font-medium cursor-pointer',
                    preferences.theme === item.id
                      ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]',
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Unit System */}
          <div className="space-y-2">
            <div className="font-semibold">{dict.settings.units}</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'conventional', label: copy.unitConventional },
                  { id: 'si', label: copy.unitSi },
                ] as const
              ).map((item: { id: UnitSystem; label: string }) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => void onUpdatePreferences({ unitSystem: item.id })}
                  className={cn(
                    'h-10 rounded-lg border font-medium cursor-pointer',
                    preferences.unitSystem === item.id
                      ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]',
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* PWA Install Guide (hidden when already installed standalone) */}
          {!isStandalone && (
            <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/70 p-3">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--fg)]">
                <Smartphone className="h-4 w-4" />
                <span>{copy.pwaInstallTitle}</span>
              </div>
              {canPromptInstall && (
                <Button
                  size="sm"
                  variant="primary"
                  className="w-full"
                  onClick={() => void onPromptInstall()}
                >
                  {copy.pwaInstallButton}
                </Button>
              )}
              <p className="leading-relaxed text-[var(--muted)]">{copy.pwaIosStep}</p>
              <p className="leading-relaxed text-[var(--muted)]">{copy.pwaAndroidStep}</p>
            </div>
          )}

          {/* Data Sovereignty, Local Stats & Plain/Encrypted Backup */}
          <div className="space-y-3 border-t border-[var(--border)] pt-4">
            <div className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="h-4 w-4 text-[var(--optimal)]" />
              <span>{dict.settings.backup}</span>
            </div>

            {stats && (
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 space-y-1">
                <div className="text-[11px] font-semibold text-[var(--fg)]">
                  {copy.localStatsTitle}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--muted)] tabular-nums">
                  <span>
                    <strong className="text-[var(--fg)]">{stats.labPanelsCount}</strong>{' '}
                    {copy.statPanels}
                  </span>
                  <span>
                    <strong className="text-[var(--fg)]">{stats.bpLogsCount}</strong>{' '}
                    {copy.statBp}
                  </span>
                  <span>
                    <strong className="text-[var(--fg)]">{stats.weeksTrackedCount}</strong>{' '}
                    {copy.statWeeks}
                  </span>
                </div>
                <div className="text-[11px] text-[var(--muted)] tabular-nums">
                  {copy.lastBackupLabel}{' '}
                  <span className="font-medium text-[var(--fg)]">
                    {preferences.lastBackupAt
                      ? preferences.lastBackupAt.slice(0, 10)
                      : copy.lastBackupNever}
                  </span>
                </div>
              </div>
            )}

            <p className="leading-relaxed text-[var(--muted)]">{copy.backupDescription}</p>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <Button variant="secondary" onClick={() => void handlePlainExport()}>
                <Download className="h-4 w-4" />
                {dict.settings.exportJson}
              </Button>
              {cryptoSupported && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setEncryptOpen((v) => !v);
                    setStatusMessage(null);
                  }}
                >
                  <Lock className="h-4 w-4" />
                  {copy.exportEncryptedButton}
                </Button>
              )}
              <Button
                variant="secondary"
                className={cryptoSupported ? 'sm:col-span-2' : ''}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-4 w-4" />
                {dict.settings.importJson}
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={(e) => void handleFileChange(e)}
                className="hidden"
              />
            </div>

            {/* Inline Encrypted Export Password Drawer */}
            {encryptOpen && (
              <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
                <label className="block space-y-1">
                  <span className="font-medium text-[var(--fg)]">{copy.encryptPasswordLabel}</span>
                  <Input
                    type="password"
                    value={encryptPassword}
                    placeholder={copy.encryptPasswordPlaceholder}
                    onChange={(e) => setEncryptPassword(e.target.value)}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-medium text-[var(--fg)]">{copy.encryptConfirmLabel}</span>
                  <Input
                    type="password"
                    value={confirmEncryptPassword}
                    placeholder={copy.encryptConfirmPlaceholder}
                    onChange={(e) => setConfirmEncryptPassword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        void handleEncryptedExport();
                      }
                    }}
                  />
                </label>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    disabled={busyCrypto}
                    onClick={() => void handleEncryptedExport()}
                  >
                    <Lock className="h-3.5 w-3.5" />
                    {copy.confirmEncryptedExport}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setEncryptOpen(false);
                      setEncryptPassword('');
                      setConfirmEncryptPassword('');
                    }}
                  >
                    {dict.common.cancel}
                  </Button>
                </div>
              </div>
            )}

            {/* Inline Encrypted Import Unlock Drawer */}
            {pendingEncrypted && (
              <div className="space-y-2 rounded-lg border border-[var(--standard)]/40 bg-[var(--standard-bg)]/50 p-3">
                <div className="flex items-center gap-1.5 font-semibold text-[var(--fg)]">
                  <Unlock className="h-4 w-4" />
                  <span>{copy.decryptPromptTitle}</span>
                </div>
                <Input
                  type="password"
                  value={decryptPassword}
                  placeholder={copy.decryptPasswordPlaceholder}
                  onChange={(e) => setDecryptPassword(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      void handleUnlockEncrypted();
                    }
                  }}
                />
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    disabled={busyCrypto || !decryptPassword}
                    onClick={() => void handleUnlockEncrypted()}
                  >
                    {copy.decryptButton}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setPendingEncrypted(null);
                      setDecryptPassword('');
                    }}
                  >
                    {dict.common.cancel}
                  </Button>
                </div>
              </div>
            )}

            {/* Inline Atomic Import Confirmation Card */}
            {pendingImportPayload && (
              <div className="space-y-2.5 rounded-lg border border-[var(--optimal)]/40 bg-[var(--optimal-bg)]/50 p-3">
                <div className="font-semibold text-[var(--fg)]">{copy.importConfirmTitle}</div>
                <p className="text-[var(--muted)] tabular-nums">
                  {copy.importConfirmBody} <strong>{pendingImportPayload.exportedAt.slice(0, 10)}</strong> (
                  {pendingImportPayload.data.labPanels.length} {copy.statPanels},{' '}
                  {pendingImportPayload.data.bpLogs?.length ?? 0} {copy.statBp}).
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => void handleConfirmImport()}
                  >
                    {copy.importConfirmButton}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setPendingImportPayload(null)}
                  >
                    {dict.common.cancel}
                  </Button>
                </div>
              </div>
            )}

            <Button
              variant="danger"
              className="w-full"
              onClick={() => void handleWipe()}
            >
              <Trash2 className="h-4 w-4" />
              {confirmWipeStep === 0 ? dict.settings.wipeData : copy.wipeConfirm2}
            </Button>

            {statusMessage && (
              <div
                className={cn(
                  'rounded-lg p-2.5',
                  statusMessage.tone === 'ok'
                    ? 'bg-[var(--optimal-bg)] text-[var(--optimal)]'
                    : 'bg-[var(--alert-bg)] text-[var(--alert)]',
                )}
              >
                {statusMessage.text}
              </div>
            )}
          </div>

          {/* Manifesto & Sources */}
          <div className="space-y-2 border-t border-[var(--border)] pt-4">
            <div className="font-semibold">{copy.manifestTitle}</div>
            <p className="leading-relaxed text-[var(--muted)]">{copy.manifestBody}</p>
            <div className="pt-1 font-medium text-[var(--fg)]">{copy.sourcesTitle}</div>
            <ul className="list-disc space-y-1 pl-4 text-[11px] text-[var(--muted)]">
              {copy.sources.map((src, idx) => (
                <li key={idx}>{src}</li>
              ))}
            </ul>
            <p className="pt-2 text-[11px] text-[var(--muted)]">{copy.licenseLine}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
