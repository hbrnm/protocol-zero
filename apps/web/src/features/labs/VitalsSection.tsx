import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, HeartPulse, Trash2 } from 'lucide-react';
import {
  calculateDailyNutritionTargets,
  calculateWhtr,
  evaluateBloodPressure,
  getDictionary,
  summarizeBloodPressureLogs,
  type BiomarkerZone,
  type BloodPressureTimeOfDay,
  type Locale,
  type UserProfile,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useBloodPressureLogs } from '@/db/hooks';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn, getTodayDateString, parseDecimalInput } from '@/lib/utils';

interface VitalsSectionProps {
  locale: Locale;
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => Promise<void>;
}

function zoneToTone(zone: BiomarkerZone): 'optimal' | 'standard' | 'alert' {
  if (zone === 'optimal') return 'optimal';
  if (zone === 'standard') return 'standard';
  return 'alert';
}

export function VitalsSection({ locale, profile, onUpdateProfile }: VitalsSectionProps) {
  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].labs.vitals;
  const { logs, addLog, deleteLog } = useBloodPressureLogs();

  const [open, setOpen] = useState(false);
  const [subTab, setSubTab] = useState<'bp' | 'whtr'>('bp');

  const [bpDate, setBpDate] = useState(getTodayDateString());
  const [timeOfDay, setTimeOfDay] = useState<BloodPressureTimeOfDay>('morning');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [restingHr, setRestingHr] = useState('');

  const [waistCm, setWaistCm] = useState(profile.waistCm !== undefined ? String(profile.waistCm) : '');
  const [heightCm, setHeightCm] = useState(profile.heightCm !== undefined ? String(profile.heightCm) : '');
  const [targetWeightKg, setTargetWeightKg] = useState(
    profile.targetWeightKg !== undefined ? String(profile.targetWeightKg) : '',
  );

  useEffect(() => {
    const localWaist = parseDecimalInput(waistCm);
    if (profile.waistCm === undefined) {
      if (waistCm !== '' && Number.isFinite(localWaist)) setWaistCm('');
    } else if (localWaist !== profile.waistCm) {
      setWaistCm(String(profile.waistCm));
    }
  }, [profile.waistCm]);

  useEffect(() => {
    const localHeight = parseDecimalInput(heightCm);
    if (profile.heightCm === undefined) {
      if (heightCm !== '' && Number.isFinite(localHeight)) setHeightCm('');
    } else if (localHeight !== profile.heightCm) {
      setHeightCm(String(profile.heightCm));
    }
  }, [profile.heightCm]);

  useEffect(() => {
    const localWeight = parseDecimalInput(targetWeightKg);
    if (profile.targetWeightKg === undefined) {
      if (targetWeightKg !== '' && Number.isFinite(localWeight)) setTargetWeightKg('');
    } else if (localWeight !== profile.targetWeightKg) {
      setTargetWeightKg(String(profile.targetWeightKg));
    }
  }, [profile.targetWeightKg]);

  const bpSummary = useMemo(() => summarizeBloodPressureLogs(logs, 7), [logs]);

  const parsedBp = useMemo(() => {
    const sys = parseDecimalInput(systolic);
    const dia = parseDecimalInput(diastolic);
    return evaluateBloodPressure(sys, dia);
  }, [systolic, diastolic]);

  const whtrResult = useMemo(
    () => calculateWhtr(parseDecimalInput(waistCm), parseDecimalInput(heightCm)),
    [waistCm, heightCm],
  );

  const nutritionResult = useMemo(
    () => calculateDailyNutritionTargets(parseDecimalInput(targetWeightKg)),
    [targetWeightKg],
  );

  const zoneLabel = (zone: BiomarkerZone) => {
    if (zone === 'optimal') return dict.common.optimal;
    if (zone === 'standard') return dict.common.standard;
    return dict.common.outOfRange;
  };

  const persistNumericProfileField = (
    field: 'waistCm' | 'heightCm' | 'targetWeightKg',
    raw: string,
    min: number,
    max: number,
  ) => {
    if (!raw.trim()) {
      void onUpdateProfile({ [field]: undefined });
      return;
    }
    const n = parseDecimalInput(raw);
    if (Number.isFinite(n) && n >= min && n <= max) {
      void onUpdateProfile({ [field]: Math.round(n * 10) / 10 });
    }
  };

  const handleAddBp = async () => {
    if (!parsedBp) return;
    const parsedRhr = restingHr.trim() ? parseDecimalInput(restingHr) : undefined;
    const validRhr =
      parsedRhr !== undefined && Number.isFinite(parsedRhr) && parsedRhr >= 30 && parsedRhr <= 200
        ? Math.round(parsedRhr)
        : undefined;

    await addLog({
      id:
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : String(Date.now()),
      date: bpDate || getTodayDateString(),
      timeOfDay,
      systolic: parsedBp.systolic,
      diastolic: parsedBp.diastolic,
      restingHr: validRhr,
      createdAt: new Date().toISOString(),
    });
    setSystolic('');
    setDiastolic('');
    setRestingHr('');
  };

  return (
    <Card className="p-0 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold cursor-pointer hover:bg-[var(--surface-subtle)]"
      >
        <div className="flex items-center gap-2 min-w-0">
          <HeartPulse className="h-4 w-4 shrink-0 text-[var(--fg)]" />
          <span className="truncate">{copy.title}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {bpSummary && (
            <Badge tone={zoneToTone(bpSummary.zone)} className="tabular-nums">
              {bpSummary.avgSystolic}/{bpSummary.avgDiastolic}
            </Badge>
          )}
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>
      </button>

      {open && (
        <div className="space-y-4 border-t border-[var(--border)] p-4 text-xs">
          <p className="leading-relaxed text-[var(--muted)]">{copy.subtitle}</p>

          <div className="grid grid-cols-2 gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
            {(['bp', 'whtr'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSubTab(t)}
                className={cn(
                  'h-8 rounded-md px-2 text-xs font-semibold transition-colors cursor-pointer',
                  subTab === t
                    ? 'bg-[var(--surface)] text-[var(--fg)] border border-[var(--border)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)] border border-transparent',
                )}
              >
                {t === 'bp' ? copy.bpTab : copy.whtrTab}
              </button>
            ))}
          </div>

          {subTab === 'bp' ? (
            <div className="space-y-3.5">
              {bpSummary && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
                  <div>
                    <div className="text-[11px] font-semibold text-[var(--muted)]">
                      {copy.avg7dTitle} ({bpSummary.count} {copy.avg7dReadings})
                    </div>
                    <div className="mt-0.5 text-lg font-semibold tabular-nums">
                      {bpSummary.avgSystolic}/{bpSummary.avgDiastolic}{' '}
                      <span className="text-xs font-normal text-[var(--muted)]">mmHg</span>
                      {bpSummary.avgRestingHr !== null && (
                        <span className="ml-2 text-xs font-medium text-[var(--muted)]">
                          · {bpSummary.avgRestingHr} BPM
                        </span>
                      )}
                    </div>
                  </div>
                  <Badge tone={zoneToTone(bpSummary.zone)}>{zoneLabel(bpSummary.zone)}</Badge>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                <label className="space-y-1">
                  <span className="text-[var(--muted)]">{copy.systolicLabel}</span>
                  <Input
                    type="number"
                    inputMode="numeric"
                    placeholder="118"
                    value={systolic}
                    onChange={(e) => setSystolic(e.target.value)}
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[var(--muted)]">{copy.diastolicLabel}</span>
                  <Input
                    type="number"
                    inputMode="numeric"
                    placeholder="76"
                    value={diastolic}
                    onChange={(e) => setDiastolic(e.target.value)}
                  />
                </label>
                <label className="space-y-1 col-span-2 sm:col-span-1">
                  <span className="text-[var(--muted)]">{copy.rhrLabel}</span>
                  <Input
                    type="number"
                    inputMode="numeric"
                    placeholder="60"
                    value={restingHr}
                    onChange={(e) => setRestingHr(e.target.value)}
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <Input type="date" value={bpDate} onChange={(e) => setBpDate(e.target.value)} />
                <select
                  value={timeOfDay}
                  onChange={(e) => setTimeOfDay(e.target.value as BloodPressureTimeOfDay)}
                  className="h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 text-sm text-[var(--fg)]"
                >
                  <option value="morning">{copy.morning}</option>
                  <option value="evening">{copy.evening}</option>
                </select>
              </div>

              <Button
                variant="primary"
                size="sm"
                onClick={() => void handleAddBp()}
                disabled={!parsedBp}
              >
                {copy.addBpButton}
              </Button>

              <p className="text-[11px] leading-relaxed text-[var(--muted)]">{copy.bpOptimalHint}</p>

              {logs.length === 0 ? (
                <p className="text-[11px] text-[var(--muted)]">{copy.noBpLogs}</p>
              ) : (
                <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
                  {logs.slice(0, 8).map((entry) => {
                    const ev = evaluateBloodPressure(entry.systolic, entry.diastolic);
                    return (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between gap-2 px-3 py-2"
                      >
                        <div className="flex flex-wrap items-center gap-2 tabular-nums">
                          <span className="font-semibold">
                            {entry.systolic}/{entry.diastolic}
                          </span>
                          {entry.restingHr !== undefined && (
                            <span className="text-[var(--muted)]">{entry.restingHr} BPM</span>
                          )}
                          <span className="text-[11px] text-[var(--muted)]">
                            {entry.date} ·{' '}
                            {entry.timeOfDay === 'morning' ? copy.morning : copy.evening}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {ev && (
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
                          )}
                          <button
                            type="button"
                            onClick={() => void deleteLog(entry.id)}
                            aria-label={dict.common.delete}
                            className="rounded p-1 text-[var(--muted)] hover:bg-[var(--alert-bg)] hover:text-[var(--alert)] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="text-[var(--muted)]">{copy.waistLabel}</span>
                  <Input
                    type="number"
                    inputMode="decimal"
                    placeholder="88"
                    value={waistCm}
                    onChange={(e) => {
                      setWaistCm(e.target.value);
                      persistNumericProfileField('waistCm', e.target.value, 40, 220);
                    }}
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[var(--muted)]">{copy.heightLabel}</span>
                  <Input
                    type="number"
                    inputMode="decimal"
                    placeholder="180"
                    value={heightCm}
                    onChange={(e) => {
                      setHeightCm(e.target.value);
                      persistNumericProfileField('heightCm', e.target.value, 120, 240);
                    }}
                  />
                </label>
              </div>

              {whtrResult && (
                <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--muted)]">{copy.whtrRatioLabel}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-semibold tabular-nums">
                        {whtrResult.ratio.toFixed(2)}
                      </span>
                      <Badge tone={zoneToTone(whtrResult.zone)}>
                        {zoneLabel(whtrResult.zone)}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[var(--muted)] tabular-nums">
                    <span>{copy.whtrMaxWaistLabel}</span>
                    <span className="font-semibold text-[var(--fg)]">
                      &lt; {whtrResult.maxOptimalWaistCm} cm
                    </span>
                  </div>
                </div>
              )}
              <p className="text-[11px] leading-relaxed text-[var(--muted)]">{copy.whtrHint}</p>

              <div className="space-y-2.5 border-t border-[var(--border)] pt-3">
                <div className="font-semibold text-[var(--fg)]">{copy.nutritionTitle}</div>
                <label className="block space-y-1">
                  <span className="text-[var(--muted)]">{copy.targetWeightLabel}</span>
                  <Input
                    type="number"
                    inputMode="decimal"
                    placeholder="80"
                    value={targetWeightKg}
                    onChange={(e) => {
                      setTargetWeightKg(e.target.value);
                      persistNumericProfileField('targetWeightKg', e.target.value, 35, 220);
                    }}
                  />
                </label>

                {nutritionResult && (
                  <div className="grid grid-cols-3 gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-center">
                    <div>
                      <div className="text-[10px] text-[var(--muted)]">{copy.proteinTargetLabel}</div>
                      <div className="mt-0.5 text-sm font-semibold tabular-nums">
                        {nutritionResult.proteinMinG}–{nutritionResult.proteinMaxG} g
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[var(--muted)]">{copy.fiberTargetLabel}</div>
                      <div className="mt-0.5 text-sm font-semibold tabular-nums">
                        {nutritionResult.fiberMinG}–{nutritionResult.fiberMaxG} g
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[var(--muted)]">{copy.waterTargetLabel}</div>
                      <div className="mt-0.5 text-sm font-semibold tabular-nums">
                        {nutritionResult.waterLiters} L
                      </div>
                    </div>
                  </div>
                )}
                <p className="text-[11px] text-[var(--muted)]">{copy.profileSavedHint}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
