import { useEffect, useState } from 'react';
import { AlertTriangle, ShieldAlert, X } from 'lucide-react';
import { FMD_PROTOCOL, getDictionary, type Locale } from '@protocol0/core';
import { Button } from '@/components/ui/button';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn } from '@/lib/utils';

interface FmdExclusionGateProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
  onConfirmEligible: () => void;
}

export function FmdExclusionGate({
  open,
  locale,
  onClose,
  onConfirmEligible,
}: FmdExclusionGateProps) {
  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].fmd;

  // Strictly ephemeral component state — NEVER persisted to IndexedDB
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    setFlaggedIds([]);
    setConfirmed(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const hasExclusion = flaggedIds.length > 0;

  const toggleFlag = (id: string) => {
    setFlaggedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.gateTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:rounded-2xl space-y-4">
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div className="flex items-start gap-2">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--standard)]" />
            <div>
              <h2 className="text-base font-semibold tracking-tight">{copy.gateTitle}</h2>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                {copy.gateSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2 text-xs">
          <div className="font-semibold text-[var(--fg)]">{copy.gateQuestion}</div>
          <div className="space-y-2">
            {FMD_PROTOCOL.exclusions.map((item) => {
              const checked = flaggedIds.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={cn(
                    'flex items-start gap-2.5 rounded-lg border p-3 cursor-pointer transition-colors',
                    checked
                      ? 'border-[var(--alert)]/50 bg-[var(--alert-bg)]/60'
                      : 'border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface-subtle)]/50',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleFlag(item.id)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-[var(--border)]"
                  />
                  <div className="space-y-0.5">
                    <div className="font-semibold text-[var(--fg)]">{item.label[locale]}</div>
                    <div className="text-[11px] leading-relaxed text-[var(--muted)]">
                      {item.reason[locale]}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {hasExclusion ? (
          <div className="flex items-start gap-2 rounded-lg border border-[var(--alert)]/40 bg-[var(--alert-bg)] p-3 text-xs leading-relaxed text-[var(--alert)]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{copy.gateBlockedWarning}</span>
          </div>
        ) : (
          <label className="flex items-start gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]/70 p-3 text-xs leading-relaxed cursor-pointer">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-[var(--border)]"
            />
            <span className="text-[var(--fg)]">{copy.gateConfirmCheckbox}</span>
          </label>
        )}

        <p className="text-[11px] leading-relaxed text-[var(--muted)]">
          {dict.app.disclaimer} · {copy.gatePrivacyNote}
        </p>

        <div className="flex items-center justify-end gap-2 border-t border-[var(--border)] pt-3">
          <Button variant="ghost" size="sm" onClick={onClose}>
            {copy.gateCancelButton}
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={hasExclusion || !confirmed}
            onClick={onConfirmEligible}
          >
            {copy.gateStartButton}
          </Button>
        </div>
      </div>
    </div>
  );
}
