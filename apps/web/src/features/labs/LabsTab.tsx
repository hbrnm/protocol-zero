import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  FileDiff,
  FlaskConical,
  Info,
  Pencil,
  Printer,
  Trash2,
} from 'lucide-react';
import {
  BIOMARKERS,
  BIOMARKER_LIST,
  SAMPLE_LAB_PANEL_VALUES,
  evaluateLabPanel,
  fromConventionalUnit,
  getDictionary,
  toConventionalUnit,
  type BiomarkerCategory,
  type BiomarkerDefinition,
  type BiomarkerKey,
  type BiomarkerZone,
  type DirectBiomarkerKey,
  type LabPanelEntry,
  type LabValues,
  type LeverTargetSubTab,
  type LeverTargetTab,
  type Locale,
  type RangeBounds,
  type UnitSystem,
  type UserProfile,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLabPanels } from '@/db/hooks';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn, getTodayDateString, parseDecimalInput } from '@/lib/utils';
import { LabOrderChecklist } from './LabOrderChecklist';
import { LabPrintSheet } from './LabPrintSheet';
import { LabTrendChart } from './LabTrendChart';
import { VitalsSection } from './VitalsSection';

interface LabsTabProps {
  locale: Locale;
  unitSystem: UnitSystem;
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  onNavigateLever: (tab: LeverTargetTab, subTab?: LeverTargetSubTab) => void;
}

const CATEGORIES: readonly BiomarkerCategory[] = [
  'inflammation_liver',
  'metabolic_glycemic',
  'lipids_micronutrients',
];

function formatUnit(def: BiomarkerDefinition, unitSystem: UnitSystem): string {
  return unitSystem === 'si' ? def.siUnit : def.conventionalUnit;
}

function formatBounds(
  def: BiomarkerDefinition,
  bounds: RangeBounds,
  unitSystem: UnitSystem,
): string {
  const conv = (n: number) => {
    const converted = fromConventionalUnit(def.key, n, unitSystem);
    return converted !== null ? String(converted) : String(n);
  };
  if (bounds.min !== undefined && bounds.max !== undefined) {
    if (bounds.min === 0) {
      return `${bounds.maxExclusive ? '<' : '<='} ${conv(bounds.max)}`;
    }
    return `${conv(bounds.min)}–${conv(bounds.max)}`;
  }
  if (bounds.min !== undefined) {
    return `${bounds.minExclusive ? '>' : '>='} ${conv(bounds.min)}`;
  }
  if (bounds.max !== undefined) {
    return `${bounds.maxExclusive ? '<' : '<='} ${conv(bounds.max)}`;
  }
  return '—';
}

function zoneToTone(zone: BiomarkerZone): 'optimal' | 'standard' | 'alert' {
  if (zone === 'optimal') return 'optimal';
  if (zone === 'standard') return 'standard';
  return 'alert';
}

function clampPercent(value: number, min: number, max: number): number {
  if (max <= min) return 0;
  return Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
}

function BiomarkerBar({
  def,
  valueConventional,
  zone,
}: {
  def: BiomarkerDefinition;
  valueConventional: number;
  zone: BiomarkerZone;
}) {
  const { min, max } = def.displayScale;
  const optStart = clampPercent(def.optimal.min ?? min, min, max);
  const optEnd = clampPercent(def.optimal.max ?? max, min, max);
  const stdStart = clampPercent(def.standard.min ?? min, min, max);
  const stdEnd = clampPercent(def.standard.max ?? max, min, max);
  const markerPos = clampPercent(valueConventional, min, max);

  const markerColor =
    zone === 'optimal'
      ? 'bg-[var(--optimal)]'
      : zone === 'standard'
        ? 'bg-[var(--standard)]'
        : 'bg-[var(--alert)]';

  return (
    <div className="relative h-2 w-full rounded-full bg-[var(--alert)]/20">
      <div
        className="absolute top-0 bottom-0 rounded-full bg-[var(--standard)]/30"
        style={{ left: `${stdStart}%`, width: `${Math.max(0, stdEnd - stdStart)}%` }}
      />
      <div
        className="absolute top-0 bottom-0 rounded-full bg-[var(--optimal)]/45"
        style={{ left: `${optStart}%`, width: `${Math.max(0, optEnd - optStart)}%` }}
      />
      <div
        className={cn(
          'absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--surface)] shadow-xs',
          markerColor,
        )}
        style={{ left: `${markerPos}%` }}
      />
    </div>
  );
}

export function LabsTab({
  locale,
  unitSystem,
  profile,
  onUpdateProfile,
  onNavigateLever,
}: LabsTabProps) {
  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].labs;
  const { panels, addPanel, deletePanel } = useLabPanels();

  const decodingSectionRef = useRef<HTMLDivElement | null>(null);
  const [editingPanel, setEditingPanel] = useState<LabPanelEntry | null>(null);
  const [printState, setPrintState] = useState<{
    panel: LabPanelEntry;
    comparePanel?: LabPanelEntry | null;
  } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isSampleMode, setIsSampleMode] = useState(false);
  const [drawDate, setDrawDate] = useState(getTodayDateString());
  const [notes, setNotes] = useState('');
  const [rawInputs, setRawInputs] = useState<Partial<Record<DirectBiomarkerKey, string>>>({});
  const [openCategories, setOpenCategories] = useState<Record<BiomarkerCategory, boolean>>({
    inflammation_liver: true,
    metabolic_glycemic: true,
    lipids_micronutrients: false,
  });
  const [showPreDraw, setShowPreDraw] = useState(false);
  const prevUnitSystemRef = useRef<UnitSystem>(unitSystem);

  useEffect(() => {
    const prevUnit = prevUnitSystemRef.current;
    if (prevUnit === unitSystem) return;
    prevUnitSystemRef.current = unitSystem;

    if (isSampleMode) {
      populateInputsFromValues(SAMPLE_LAB_PANEL_VALUES);
      return;
    }

    setRawInputs((prev) => {
      const converted: Partial<Record<DirectBiomarkerKey, string>> = {};
      for (const def of BIOMARKER_LIST) {
        if (def.derived) continue;
        const key = def.key as DirectBiomarkerKey;
        const rawStr = prev[key];
        if (!rawStr || rawStr.trim() === '') continue;
        const parsed = parseDecimalInput(rawStr);
        if (!Number.isFinite(parsed) || parsed < 0) {
          converted[key] = rawStr;
          continue;
        }
        const conv = toConventionalUnit(key, parsed, prevUnit);
        const nextDisp = conv !== null ? fromConventionalUnit(key, conv, unitSystem) : null;
        converted[key] = nextDisp !== null ? String(nextDisp) : rawStr;
      }
      return converted;
    });
  }, [unitSystem, isSampleMode]);

  useEffect(() => {
    if (!printState) return;
    const handleAfterPrint = () => setPrintState(null);
    window.addEventListener('afterprint', handleAfterPrint);
    const timer = window.setTimeout(() => {
      window.print();
    }, 60);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [printState]);

  const { normalizedValues, invalidInputKeys } = useMemo(() => {
    const vals: LabValues = {};
    const invalid = new Set<DirectBiomarkerKey>();
    for (const def of BIOMARKER_LIST) {
      if (def.derived) continue;
      const key = def.key as DirectBiomarkerKey;
      const rawStr = rawInputs[key];
      if (!rawStr || rawStr.trim() === '') continue;
      const parsed = parseDecimalInput(rawStr);
      const isValid = Number.isFinite(parsed) && (def.allowZero ? parsed >= 0 : parsed > 0);
      if (!isValid) {
        invalid.add(key);
        continue;
      }
      const conventional = toConventionalUnit(key, parsed, unitSystem);
      if (conventional !== null) {
        vals[key] = conventional;
      }
    }
    return { normalizedValues: vals, invalidInputKeys: invalid };
  }, [rawInputs, unitSystem]);

  const liveEval = useMemo(() => evaluateLabPanel(normalizedValues), [normalizedValues]);

  const populateInputsFromValues = (values: LabValues) => {
    const populated: Partial<Record<DirectBiomarkerKey, string>> = {};
    for (const def of BIOMARKER_LIST) {
      if (def.derived) continue;
      const key = def.key as DirectBiomarkerKey;
      const val = values[key];
      if (val !== undefined) {
        const displayVal = fromConventionalUnit(key, val, unitSystem);
        if (displayVal !== null) {
          populated[key] = String(displayVal);
        }
      }
    }
    setRawInputs(populated);
  };

  const resetForm = () => {
    setEditingPanel(null);
    setIsSampleMode(false);
    setDrawDate(getTodayDateString());
    setNotes('');
    setRawInputs({});
  };

  const handleLoadSample = () => {
    setEditingPanel(null);
    setIsSampleMode(true);
    setDrawDate(getTodayDateString());
    setNotes(locale === 'ro' ? 'Buletin exemplu (educațional)' : 'Sample panel (educational)');
    populateInputsFromValues(SAMPLE_LAB_PANEL_VALUES);
    setOpenCategories({
      inflammation_liver: false,
      metabolic_glycemic: false,
      lipids_micronutrients: false,
    });
    window.setTimeout(() => {
      decodingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleStartEdit = (panel: LabPanelEntry) => {
    setEditingPanel(panel);
    setIsSampleMode(false);
    setDrawDate(panel.date);
    setNotes(panel.notes ?? '');
    populateInputsFromValues(panel.values);
    setOpenCategories({
      inflammation_liver: true,
      metabolic_glycemic: true,
      lipids_micronutrients: true,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSave = async () => {
    if (liveEval.summary.total === 0) return;
    await addPanel({
      id:
        editingPanel?.id ??
        (typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : String(Date.now())),
      date: drawDate || getTodayDateString(),
      notes: notes.trim() || undefined,
      values: normalizedValues,
      createdAt: editingPanel?.createdAt ?? new Date().toISOString(),
    });
    resetForm();
  };

  const toggleCategory = (cat: BiomarkerCategory) => {
    setOpenCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const zoneLabel = (zone: BiomarkerZone) => {
    if (zone === 'optimal') return dict.common.optimal;
    if (zone === 'standard') return dict.common.standard;
    return dict.common.outOfRange;
  };

  return (
    <>
      <LabPrintSheet
        panel={printState?.panel ?? null}
        comparePanel={printState?.comparePanel ?? null}
        locale={locale}
        unitSystem={unitSystem}
      />

      <div className="no-print space-y-5">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">{dict.labs.title}</h1>
          <p className="text-sm text-[var(--muted)]">{dict.labs.subtitle}</p>
        </div>

        {/* Educational Disclaimer */}
        <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3 text-xs leading-relaxed text-[var(--muted)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg)]" />
          <span>{dict.app.disclaimer}</span>
        </div>

        {/* Pre-Draw Rules Accordion */}
        <Card className="p-0 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowPreDraw((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold cursor-pointer hover:bg-[var(--surface-subtle)]"
          >
            <span>{dict.labs.preDraw.title}</span>
            {showPreDraw ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {showPreDraw && (
            <ol className="list-decimal space-y-1.5 border-t border-[var(--border)] px-8 py-3 text-xs leading-relaxed text-[var(--muted)]">
              <li>{dict.labs.preDraw.rule1}</li>
              <li>{dict.labs.preDraw.rule2}</li>
              <li>{dict.labs.preDraw.rule3}</li>
            </ol>
          )}
        </Card>

        {/* Lab Reception Order Checklist */}
        <LabOrderChecklist locale={locale} savedPanels={panels} />

        {/* Home Vitals: Blood Pressure 7-day Avg & WHtR */}
        <VitalsSection locale={locale} profile={profile} onUpdateProfile={onUpdateProfile} />

        {/* Lab Entry / Edit Form */}
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold">
              {editingPanel ? copy.editPanelTitle : copy.newPanelTitle}
            </h2>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={handleLoadSample}>
                <FlaskConical className="h-3.5 w-3.5" />
                {copy.loadSample}
              </Button>
              <Badge tone="neutral">{unitSystem === 'si' ? 'SI (mmol/L)' : 'mg/dL'}</Badge>
            </div>
          </div>

          {isSampleMode && (
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-2.5 text-xs text-[var(--muted)]">
              {copy.sampleLoadedNotice}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-xs">
              <span className="font-medium text-[var(--muted)]">{copy.drawDate}</span>
              <Input
                type="date"
                value={drawDate}
                onChange={(e) => setDrawDate(e.target.value)}
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-medium text-[var(--muted)]">{copy.notesLabel}</span>
              <Input
                type="text"
                value={notes}
                placeholder={copy.notesPlaceholder}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>
          </div>

          <div className="space-y-2.5">
            {CATEGORIES.map((category) => {
              const items = BIOMARKER_LIST.filter((b) => b.category === category && !b.derived);
              const isOpen = openCategories[category];
              return (
                <div
                  key={category}
                  className="overflow-hidden rounded-lg border border-[var(--border)]"
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(category)}
                    className="flex w-full items-center justify-between bg-[var(--surface-subtle)] px-3.5 py-2.5 text-left text-xs font-semibold cursor-pointer"
                  >
                    <span>{dict.labs.categories[category]}</span>
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2">
                      {items.map((def) => {
                        const key = def.key as DirectBiomarkerKey;
                        const labelMeta = dict.labs.biomarkers[key];
                        const unit = formatUnit(def, unitSystem);
                        const isInvalid = invalidInputKeys.has(key);
                        return (
                          <label key={key} className="space-y-1 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-medium text-[var(--fg)] truncate">
                                {labelMeta.name}
                              </span>
                              <span className="shrink-0 text-[11px] text-[var(--muted)] tabular-nums">
                                {unit}
                              </span>
                            </div>
                            <Input
                              type="number"
                              inputMode="decimal"
                              step="any"
                              min={def.allowZero ? '0' : '0.01'}
                              aria-invalid={isInvalid}
                              className={isInvalid ? 'border-[var(--alert)]' : undefined}
                              placeholder={`${copy.optimalRangeLabel}: ${formatBounds(def, def.optimal, unitSystem)}`}
                              value={rawInputs[key] ?? ''}
                              onChange={(e) => {
                                setIsSampleMode(false);
                                setRawInputs((prev) => ({ ...prev, [key]: e.target.value }));
                              }}
                            />
                            {isInvalid && (
                              <span className="block text-[11px] text-[var(--alert)]">
                                {copy.invalidValueHint}
                              </span>
                            )}
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              variant="primary"
              onClick={() => void handleSave()}
              disabled={liveEval.summary.total === 0}
            >
              {editingPanel ? copy.updatePanel : copy.savePanel}
            </Button>
            {editingPanel ? (
              <Button variant="secondary" onClick={resetForm}>
                {copy.cancelEdit}
              </Button>
            ) : (
              <Button
                variant="ghost"
                onClick={resetForm}
                disabled={Object.keys(rawInputs).length === 0}
              >
                {copy.clearForm}
              </Button>
            )}
          </div>
        </Card>

        {/* Live Decoding Panel */}
        <div ref={decodingSectionRef}>
          <Card className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">{copy.liveDecoding}</h2>
              {liveEval.summary.total > 0 && (
                <div className="flex items-center gap-1.5 tabular-nums">
                  <Badge tone="optimal">{liveEval.summary.optimal} {copy.summaryOptimal}</Badge>
                  <Badge tone="standard">{liveEval.summary.standard} {copy.summaryStandard}</Badge>
                  <Badge tone="alert">{liveEval.summary.outOfRange} {copy.summaryOutOfRange}</Badge>
                </div>
              )}
            </div>

            {liveEval.summary.total === 0 ? (
              <p className="text-xs text-[var(--muted)]">{copy.emptyDecoding}</p>
            ) : (
              <div className="space-y-4">
                {(Object.keys(liveEval.evaluations) as BiomarkerKey[]).map((key) => {
                  const ev = liveEval.evaluations[key];
                  if (!ev) return null;
                  const def = BIOMARKERS[key];
                  const meta = dict.labs.biomarkers[key];
                  const displayVal = fromConventionalUnit(key, ev.valueConventional, unitSystem);
                  const unit = formatUnit(def, unitSystem);
                  const showLevers =
                    ev.zone !== 'optimal' &&
                    def.educationalLevers &&
                    def.educationalLevers.length > 0;

                  return (
                    <div
                      key={key}
                      className="space-y-2 border-t border-[var(--border)] pt-3 first:border-t-0 first:pt-0"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-semibold">{meta.name}</span>
                            {def.derived && <Badge tone="neutral">{copy.derivedTag}</Badge>}
                            {def.oneTimeTest && <Badge tone="neutral">{copy.oneTimeTag}</Badge>}
                            {def.sexContextNote && <Badge tone="neutral">{copy.sexNoteTag}</Badge>}
                          </div>
                          <p className="text-[11px] text-[var(--muted)]">{meta.note}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-sm font-semibold tabular-nums">
                            {displayVal}{' '}
                            <span className="text-[11px] font-normal text-[var(--muted)]">
                              {unit}
                            </span>
                          </div>
                          <Badge tone={zoneToTone(ev.zone)}>{zoneLabel(ev.zone)}</Badge>
                        </div>
                      </div>

                      <BiomarkerBar
                        def={def}
                        valueConventional={ev.valueConventional}
                        zone={ev.zone}
                      />

                      <div className="flex items-center justify-between text-[11px] text-[var(--muted)] tabular-nums">
                        <span>
                          {copy.optimalRangeLabel}: {formatBounds(def, def.optimal, unitSystem)}{' '}
                          {unit}
                        </span>
                        <span>
                          {copy.standardRangeLabel}: {formatBounds(def, def.standard, unitSystem)}{' '}
                          {unit}
                        </span>
                      </div>

                      {showLevers && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          <span className="text-[11px] text-[var(--muted)]">
                            {copy.leversLabel}
                          </span>
                          {def.educationalLevers!.map((lever, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => onNavigateLever(lever.targetTab, lever.targetSubTab)}
                              className="inline-flex items-center gap-0.5 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--fg)] hover:bg-[var(--border)]/60 cursor-pointer"
                            >
                              <span>{lever.label[locale]}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>

        {/* Native SVG Trend Chart */}
        {panels.length >= 2 && (
          <LabTrendChart panels={panels} locale={locale} unitSystem={unitSystem} />
        )}

        {/* Saved History */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold">{copy.historyTitle}</h2>
          {panels.length === 0 ? (
            <Card>
              <p className="text-xs text-[var(--muted)]">{copy.noHistory}</p>
            </Card>
          ) : (
            panels.map((panel, index) => {
              const evaluated = evaluateLabPanel(panel.values);
              const prevPanel = panels[index + 1];
              const prevEval = prevPanel ? evaluateLabPanel(prevPanel.values) : null;
              const isConfirmingDelete = confirmDeleteId === panel.id;

              return (
                <Card key={panel.id} className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold tabular-nums">{panel.date}</div>
                      {panel.notes && (
                        <p className="text-xs text-[var(--muted)]">{panel.notes}</p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-1">
                      <Badge tone="optimal" className="tabular-nums">
                        {evaluated.summary.optimal}
                      </Badge>
                      <Badge tone="standard" className="tabular-nums">
                        {evaluated.summary.standard}
                      </Badge>
                      <Badge tone="alert" className="tabular-nums">
                        {evaluated.summary.outOfRange}
                      </Badge>

                      <button
                        type="button"
                        onClick={() => setPrintState({ panel })}
                        title={copy.printAction}
                        aria-label={copy.printAction}
                        className="ml-1 rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)] cursor-pointer"
                      >
                        <Printer className="h-4 w-4" />
                      </button>

                      {prevPanel && (
                        <button
                          type="button"
                          onClick={() => setPrintState({ panel, comparePanel: prevPanel })}
                          title={copy.printCompareAction}
                          aria-label={copy.printCompareAction}
                          className="rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)] cursor-pointer"
                        >
                          <FileDiff className="h-4 w-4" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleStartEdit(panel)}
                        title={copy.editAction}
                        aria-label={copy.editAction}
                        className="rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>

                      {isConfirmingDelete ? (
                        <div className="flex items-center gap-1">
                          <Button
                            size="sm"
                            variant="danger"
                            className="h-7 px-2 text-[11px]"
                            onClick={() => {
                              if (editingPanel?.id === panel.id) resetForm();
                              setConfirmDeleteId(null);
                              void deletePanel(panel.id);
                            }}
                          >
                            {copy.deleteConfirmInline}
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 px-2 text-[11px]"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            {dict.common.cancel}
                          </Button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(panel.id)}
                          title={dict.common.delete}
                          aria-label={dict.common.delete}
                          className="rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--alert-bg)] hover:text-[var(--alert)] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {(Object.keys(evaluated.evaluations) as BiomarkerKey[]).map((key) => {
                      const ev = evaluated.evaluations[key];
                      if (!ev) return null;
                      const def = BIOMARKERS[key];
                      const disp = fromConventionalUnit(key, ev.valueConventional, unitSystem);
                      const prevVal = prevEval?.evaluations[key]?.valueConventional;
                      const prevDisp =
                        prevVal !== undefined
                          ? fromConventionalUnit(key, prevVal, unitSystem)
                          : null;

                      return (
                        <div
                          key={key}
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-xs"
                        >
                          <div className="truncate text-[11px] text-[var(--muted)]">
                            {dict.labs.biomarkers[key].name.split(' (')[0]}
                          </div>
                          <div className="mt-0.5 flex items-baseline justify-between gap-1">
                            <span className="font-semibold tabular-nums">
                              {disp}{' '}
                              <span className="text-[10px] font-normal text-[var(--muted)]">
                                {formatUnit(def, unitSystem)}
                              </span>
                            </span>
                            <span
                              className={cn(
                                'h-2 w-2 rounded-full',
                                ev.zone === 'optimal'
                                  ? 'bg-[var(--optimal)]'
                                  : ev.zone === 'standard'
                                    ? 'bg-[var(--standard)]'
                                    : 'bg-[var(--alert)]',
                              )}
                            />
                          </div>
                          {prevDisp !== null && (
                            <div className="mt-1 text-[10px] text-[var(--muted)] tabular-nums">
                              {copy.previousDelta}: {prevDisp} → {disp}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </Card>
              );
            })
          )}
        </div>

        {/* Mobile Floating Jump Pill to Live Decoding */}
        {liveEval.summary.total > 0 && (
          <div className="fixed right-4 bottom-20 z-20 md:hidden">
            <button
              type="button"
              onClick={() =>
                decodingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-fg)] shadow-md tabular-nums cursor-pointer"
            >
              <ArrowDown className="h-3.5 w-3.5" />
              <span>
                {copy.jumpToDecoding} ({liveEval.summary.total})
              </span>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
