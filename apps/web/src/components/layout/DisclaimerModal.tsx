import { ShieldCheck } from 'lucide-react';
import type { Locale } from '@protocol0/core';
import { Button } from '@/components/ui/button';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { useBodyScrollLock } from '@/lib/useBodyScrollLock';

interface DisclaimerModalProps {
  open: boolean;
  locale: Locale;
  onToggleLocale: () => void;
  onAccept: () => void;
}

export function DisclaimerModal({
  open,
  locale,
  onToggleLocale,
  onAccept,
}: DisclaimerModalProps) {
  useBodyScrollLock(open);

  if (!open) return null;

  const copy = WEB_UI_COPY[locale].disclaimerModal;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
    >
      <div className="w-full max-w-md rounded-t-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:rounded-2xl">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[var(--accent)] text-sm font-bold text-[var(--accent-fg)] tabular-nums"
            >
              0
            </span>
            <h2 className="text-base font-semibold tracking-tight">{copy.title}</h2>
          </div>
          <button
            type="button"
            onClick={onToggleLocale}
            className="flex h-8 min-w-[38px] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 text-xs font-semibold uppercase tracking-wider text-[var(--fg)] cursor-pointer"
          >
            {locale === 'ro' ? 'EN' : 'RO'}
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">{copy.body1}</p>
        <p className="mt-3 text-xs font-semibold text-[var(--fg)]">{copy.body2}</p>

        <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--muted)]">
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--optimal)]" />
            <span>{copy.privacyPoint}</span>
          </li>
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--optimal)]" />
            <span>{copy.medicalPoint}</span>
          </li>
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--optimal)]" />
            <span>{copy.evidencePoint}</span>
          </li>
        </ul>

        <div className="mt-5">
          <Button variant="primary" className="w-full" onClick={onAccept}>
            {copy.acceptButton}
          </Button>
        </div>
      </div>
    </div>
  );
}
