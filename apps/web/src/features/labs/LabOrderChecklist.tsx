import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, ClipboardList, Copy, Maximize2, X } from 'lucide-react';
import {
  BIOMARKER_LIST,
  LAB_ORDER_PRESETS,
  getDictionary,
  type DirectBiomarkerKey,
  type LabOrderPresetId,
  type LabPanelEntry,
  type Locale,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { useBodyScrollLock } from '@/lib/useBodyScrollLock';
import { cn } from '@/lib/utils';

interface LabOrderChecklistProps {
  locale: Locale;
  savedPanels: readonly LabPanelEntry[];
}

export function LabOrderChecklist({ locale, savedPanels }: LabOrderChecklistProps) {
  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].labs.orderChecklist;

  const lpAAlreadyTested = useMemo(
    () => savedPanels.some((p) => typeof p.values.lpA === 'number'),
    [savedPanels],
  );

  const [open, setOpen] = useState(false);
  const [receptionMode, setReceptionMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedMarkers, setSelectedMarkers] = useState<DirectBiomarkerKey[]>(() => [
    ...(LAB_ORDER_PRESETS[0]?.markers ?? []),
  ]);

  const directBiomarkers = useMemo(
    () => BIOMARKER_LIST.filter((b) => !b.derived),
    [],
  );

  useBodyScrollLock(receptionMode);

  useEffect(() => {
    if (!receptionMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReceptionMode(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [receptionMode]);

  const applyPreset = (presetId: LabOrderPresetId) => {
    const preset = LAB_ORDER_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const next = preset.markers.filter((m) => !(m === 'lpA' && lpAAlreadyTested));
    setSelectedMarkers([...next]);
  };

  const toggleMarker = (key: DirectBiomarkerKey) => {
    setSelectedMarkers((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const orderedSelected = useMemo(
    () =>
      directBiomarkers
        .map((b) => b.key as DirectBiomarkerKey)
        .filter((k) => selectedMarkers.includes(k)),
    [directBiomarkers, selectedMarkers],
  );

  const handleCopyList = async () => {
    const lines = orderedSelected.map((key, idx) => `${idx + 1}. ${dict.labs.biomarkers[key].name}`);
    const text = `${copy.receptionHeader}\n\n${lines.join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable on non-HTTPS origins; reception screen remains available
    }
  };

  return (
    <>
      <Card className="p-0 overflow-hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold cursor-pointer hover:bg-[var(--surface-subtle)]"
        >
          <div className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4 shrink-0 text-[var(--fg)]" />
            <span>{copy.title}</span>
          </div>
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {open && (
          <div className="space-y-3 border-t border-[var(--border)] p-4 text-xs">
            <p className="leading-relaxed text-[var(--muted)]">{copy.subtitle}</p>

            {/* Presets */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {LAB_ORDER_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-left transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
                >
                  <div className="font-semibold text-[var(--fg)]">{preset.title[locale]}</div>
                  <p className="mt-0.5 text-[11px] leading-snug text-[var(--muted)]">
                    {preset.description[locale]}
                  </p>
                </button>
              ))}
            </div>

            {/* Marker Toggles */}
            <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
              {directBiomarkers.map((def) => {
                const key = def.key as DirectBiomarkerKey;
                const checked = selectedMarkers.includes(key);
                const meta = dict.labs.biomarkers[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleMarker(key)}
                    className="flex w-full items-center gap-2.5 px-3 py-2 text-left transition-colors hover:bg-[var(--surface-subtle)]/60 cursor-pointer"
                  >
                    <span
                      className={cn(
                        'flex h-4 w-4 shrink-0 items-center justify-center rounded border',
                        checked
                          ? 'border-[var(--optimal)] bg-[var(--optimal)] text-[var(--bg)]'
                          : 'border-[var(--border)] bg-[var(--bg)]',
                      )}
                    >
                      {checked && <Check className="h-3 w-3 stroke-[2.5]" />}
                    </span>
                    <span className="flex-1 text-xs font-medium text-[var(--fg)]">{meta.name}</span>
                    {key === 'lpA' && lpAAlreadyTested && (
                      <Badge tone="optimal">{copy.lpAAlreadyTested}</Badge>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-[11px] font-medium text-[var(--muted)] tabular-nums">
                {orderedSelected.length} {copy.selectedCount}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => void handleCopyList()}
                  disabled={orderedSelected.length === 0}
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copied ? copy.copiedButton : copy.copyButton}</span>
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => setReceptionMode(true)}
                  disabled={orderedSelected.length === 0}
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>{copy.receptionModeButton}</span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Clean Fullscreen Reception Screen */}
      {receptionMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.receptionHeader}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg)] p-5"
        >
          <div className="flex max-h-[92vh] w-full max-w-lg flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-3">
              <div>
                <h2 className="text-base font-semibold tracking-tight">{copy.receptionHeader}</h2>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{copy.receptionHint}</p>
              </div>
              <button
                type="button"
                onClick={() => setReceptionMode(false)}
                aria-label={copy.closeReceptionButton}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--fg)] hover:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ol className="mt-4 flex-1 list-decimal space-y-2.5 overflow-y-auto pl-6 text-sm font-medium text-[var(--fg)]">
              {orderedSelected.map((key) => (
                <li key={key} className="leading-snug">
                  {dict.labs.biomarkers[key].name}
                </li>
              ))}
            </ol>

            <div className="mt-4 border-t border-[var(--border)] pt-3">
              <Button variant="primary" className="w-full" onClick={() => setReceptionMode(false)}>
                {copy.closeReceptionButton}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
