import { useMemo, useState } from 'react';
import { Copy, Plus, Save, Trash2 } from 'lucide-react';
import {
  WORKOUT_TEMPLATES,
  calculateSessionTonnage,
  getDictionary,
  summarizeWeeklyWorkouts,
  type Locale,
  type WorkoutExerciseLog,
  type WorkoutTemplateId,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useWorkoutSessions } from '@/db/hooks';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn, getIsoWeekString, getTodayDateString } from '@/lib/utils';

interface WorkoutLoggerProps {
  locale: Locale;
}

function buildExercisesFromTemplate(
  templateId: WorkoutTemplateId,
  locale: Locale,
): WorkoutExerciseLog[] {
  const tpl = WORKOUT_TEMPLATES.find((t) => t.id === templateId) ?? WORKOUT_TEMPLATES[0]!;
  return tpl.exercises.map((ex) => ({
    id: ex.id,
    name: ex.name[locale],
    sets: ex.defaultSets,
    reps: ex.defaultReps,
    weightKg: ex.defaultWeightKg,
  }));
}

export function WorkoutLogger({ locale }: WorkoutLoggerProps) {
  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].training;
  const { sessions, addSession, deleteSession } = useWorkoutSessions();

  const currentIsoWeek = getIsoWeekString();
  const weeklySummary = useMemo(
    () => summarizeWeeklyWorkouts(sessions, currentIsoWeek),
    [sessions, currentIsoWeek],
  );

  const [selectedTemplateId, setSelectedTemplateId] =
    useState<WorkoutTemplateId>('upper_strength');
  const [sessionDate, setSessionDate] = useState(getTodayDateString());
  const [exercises, setExercises] = useState<WorkoutExerciseLog[]>(() =>
    buildExercisesFromTemplate('upper_strength', locale),
  );
  const [zone2Minutes, setZone2Minutes] = useState('20');
  const [newExerciseName, setNewExerciseName] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const activeTemplate =
    WORKOUT_TEMPLATES.find((t) => t.id === selectedTemplateId) ?? WORKOUT_TEMPLATES[0]!;

  const lastMatchingSession = useMemo(
    () => sessions.find((s) => s.templateId === selectedTemplateId) ?? null,
    [sessions, selectedTemplateId],
  );

  const previewTonnage = useMemo(() => calculateSessionTonnage(exercises), [exercises]);

  const handleSelectTemplate = (templateId: WorkoutTemplateId) => {
    setSelectedTemplateId(templateId);
    const tpl = WORKOUT_TEMPLATES.find((t) => t.id === templateId) ?? WORKOUT_TEMPLATES[0]!;
    setExercises(buildExercisesFromTemplate(templateId, locale));
    setZone2Minutes(String(tpl.defaultZone2Minutes));
  };

  const handleRepeatLast = () => {
    if (!lastMatchingSession) return;
    setExercises(lastMatchingSession.exercises.map((ex) => ({ ...ex })));
    setZone2Minutes(String(lastMatchingSession.zone2Minutes));
  };

  const updateExerciseField = (
    index: number,
    field: 'name' | 'sets' | 'reps' | 'weightKg',
    rawValue: string,
  ) => {
    setExercises((prev) =>
      prev.map((item, idx) => {
        if (idx !== index) return item;
        if (field === 'name') return { ...item, name: rawValue };
        const n = Number(rawValue.replace(',', '.'));
        if (!Number.isFinite(n) || n < 0) return item;
        if (field === 'sets') return { ...item, sets: Math.max(1, Math.min(30, Math.round(n))) };
        if (field === 'reps') return { ...item, reps: Math.max(1, Math.min(200, Math.round(n))) };
        return { ...item, weightKg: Math.min(1000, Math.round(n * 10) / 10) };
      }),
    );
  };

  const handleAddExercise = () => {
    const cleaned = newExerciseName.trim();
    if (!cleaned) return;
    setExercises((prev) => [
      ...prev,
      {
        id: `custom_${Date.now()}`,
        name: cleaned,
        sets: 3,
        reps: 10,
        weightKg: 20,
      },
    ]);
    setNewExerciseName('');
  };

  const handleSaveSession = async () => {
    const z2 = Math.max(0, Math.min(600, Math.round(Number(zone2Minutes) || 0)));
    const validExercises = exercises.filter((e) => e.name.trim().length > 0);
    if (validExercises.length === 0 && z2 === 0) return;

    const dateStr = sessionDate || getTodayDateString();
    const [y, m, d] = dateStr.split('-').map(Number);
    const isoWeek = getIsoWeekString(new Date(y ?? 2026, (m ?? 1) - 1, d ?? 1));

    await addSession({
      id:
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : String(Date.now()),
      date: dateStr,
      isoWeek,
      templateId: selectedTemplateId,
      title: activeTemplate.title[locale],
      exercises: validExercises,
      zone2Minutes: z2,
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div className="space-y-4">
      {/* Automatic Weekly Totals */}
      <Card className="space-y-2.5 bg-[var(--surface-subtle)]/50">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold">{copy.weeklyTotalsTitle}</h2>
          <Badge tone="neutral" className="tabular-nums">
            {currentIsoWeek}
          </Badge>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
            <div className="text-base font-semibold tabular-nums">{weeklySummary.sessionsCount}</div>
            <div className="text-[11px] text-[var(--muted)]">{copy.sessionsLabel}</div>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
            <div className="text-base font-semibold tabular-nums">
              {weeklySummary.totalTonnageKg.toLocaleString()} kg
            </div>
            <div className="text-[11px] text-[var(--muted)]">{copy.tonnageLabel}</div>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
            <div className="text-base font-semibold tabular-nums text-[var(--optimal)]">
              {weeklySummary.totalZone2Minutes} min
            </div>
            <div className="text-[11px] text-[var(--muted)]">{copy.zone2Label}</div>
          </div>
        </div>
      </Card>

      {/* Session Entry Card */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">{copy.newSessionTitle}</h2>
          {lastMatchingSession && (
            <Button size="sm" variant="secondary" onClick={handleRepeatLast}>
              <Copy className="h-3.5 w-3.5" />
              <span>{copy.repeatLastButton}</span>
            </Button>
          )}
        </div>

        {/* Template Selector */}
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-[var(--muted)]">{copy.templateLabel}</div>
          <div className="grid grid-cols-2 gap-1.5">
            {WORKOUT_TEMPLATES.map((tpl) => {
              const active = tpl.id === selectedTemplateId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleSelectTemplate(tpl.id)}
                  className={cn(
                    'rounded-lg border p-2.5 text-left transition-colors cursor-pointer',
                    active
                      ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] hover:bg-[var(--surface-subtle)]',
                  )}
                >
                  <div className="text-[10px] font-semibold uppercase opacity-80">
                    {tpl.intensityTag[locale]}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold leading-snug">
                    {tpl.title[locale].split(' — ')[0]}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] leading-relaxed text-[var(--muted)]">
            {activeTemplate.subtitle[locale]}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="space-y-1 text-xs">
            <span className="text-[var(--muted)]">{copy.sessionDateLabel}</span>
            <Input
              type="date"
              value={sessionDate}
              onChange={(e) => setSessionDate(e.target.value)}
            />
          </label>
          <label className="space-y-1 text-xs">
            <span className="text-[var(--muted)]">{copy.zone2MinutesLabel}</span>
            <Input
              type="number"
              inputMode="numeric"
              min="0"
              max="600"
              value={zone2Minutes}
              onChange={(e) => setZone2Minutes(e.target.value)}
            />
          </label>
        </div>

        {/* Editable Exercise Rows */}
        {exercises.length > 0 && (
          <div className="space-y-2">
            <div className="grid grid-cols-12 gap-1.5 px-1 text-[11px] font-semibold text-[var(--muted)]">
              <span className="col-span-5">{copy.exerciseCol}</span>
              <span className="col-span-2 text-center">{copy.setsCol}</span>
              <span className="col-span-2 text-center">{copy.repsCol}</span>
              <span className="col-span-2 text-center">{copy.weightCol}</span>
              <span className="col-span-1" />
            </div>

            {exercises.map((ex, idx) => (
              <div key={ex.id} className="grid grid-cols-12 items-center gap-1.5">
                <Input
                  type="text"
                  value={ex.name}
                  onChange={(e) => updateExerciseField(idx, 'name', e.target.value)}
                  className="col-span-5 h-9 px-2 text-xs"
                />
                <Input
                  type="number"
                  inputMode="numeric"
                  min="1"
                  value={String(ex.sets)}
                  onChange={(e) => updateExerciseField(idx, 'sets', e.target.value)}
                  className="col-span-2 h-9 px-1.5 text-center text-xs tabular-nums"
                />
                <Input
                  type="number"
                  inputMode="numeric"
                  min="1"
                  value={String(ex.reps)}
                  onChange={(e) => updateExerciseField(idx, 'reps', e.target.value)}
                  className="col-span-2 h-9 px-1.5 text-center text-xs tabular-nums"
                />
                <Input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.5"
                  value={String(ex.weightKg)}
                  onChange={(e) => updateExerciseField(idx, 'weightKg', e.target.value)}
                  className="col-span-2 h-9 px-1.5 text-center text-xs tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => setExercises((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label={dict.common.delete}
                  className="col-span-1 flex h-9 items-center justify-center rounded-md text-[var(--muted)] hover:bg-[var(--alert-bg)] hover:text-[var(--alert)] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add Custom Exercise */}
        <div className="flex items-center gap-2">
          <Input
            type="text"
            value={newExerciseName}
            placeholder={copy.newExercisePlaceholder}
            onChange={(e) => setNewExerciseName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddExercise();
              }
            }}
            className="h-9 text-xs"
          />
          <Button size="sm" variant="secondary" onClick={handleAddExercise}>
            <Plus className="h-3.5 w-3.5" />
            <span>{copy.addExerciseButton}</span>
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
          <div className="text-xs text-[var(--muted)] tabular-nums">
            {copy.sessionTonnagePreview}:{' '}
            <strong className="text-[var(--fg)]">{previewTonnage.toLocaleString()} kg</strong>
          </div>
          <Button variant="primary" size="sm" onClick={() => void handleSaveSession()}>
            <Save className="h-3.5 w-3.5" />
            <span>{copy.saveSessionButton}</span>
          </Button>
        </div>
      </Card>

      {/* Saved Sessions History */}
      <div className="space-y-2.5">
        <h2 className="text-sm font-semibold">{copy.historyTitle}</h2>
        {sessions.length === 0 ? (
          <Card>
            <p className="text-xs text-[var(--muted)]">{copy.noSessions}</p>
          </Card>
        ) : (
          sessions.slice(0, 12).map((session) => {
            const tonnage = calculateSessionTonnage(session.exercises);
            const isConfirming = confirmDeleteId === session.id;
            return (
              <Card key={session.id} className="space-y-2 p-3.5 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold text-[var(--fg)]">{session.title}</div>
                    <div className="text-[11px] text-[var(--muted)] tabular-nums">
                      {session.date} · {session.isoWeek}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {tonnage > 0 && (
                      <Badge tone="neutral" className="tabular-nums">
                        {tonnage.toLocaleString()} kg
                      </Badge>
                    )}
                    {session.zone2Minutes > 0 && (
                      <Badge tone="optimal" className="tabular-nums">
                        Z2 {session.zone2Minutes}m
                      </Badge>
                    )}
                    {isConfirming ? (
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="danger"
                          className="h-7 px-2 text-[11px]"
                          onClick={() => {
                            setConfirmDeleteId(null);
                            void deleteSession(session.id);
                          }}
                        >
                          {dict.common.delete}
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
                        onClick={() => setConfirmDeleteId(session.id)}
                        aria-label={dict.common.delete}
                        className="rounded p-1 text-[var(--muted)] hover:bg-[var(--alert-bg)] hover:text-[var(--alert)] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                {session.exercises.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 text-[11px] text-[var(--muted)] tabular-nums">
                    {session.exercises.map((ex) => (
                      <span
                        key={ex.id}
                        className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5"
                      >
                        {ex.name}: {ex.sets}×{ex.reps}@{ex.weightKg}kg
                      </span>
                    ))}
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
