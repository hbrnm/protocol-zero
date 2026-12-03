import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  CORE_PROTOCOLS,
  FASTING_COMPARISON,
  FMD_PROTOCOL,
  LONGEVITY_ROUTINE,
  getDictionary,
  type FmdShoppingItem,
  type Locale,
  type UserProfile,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useFmdChecklist } from '@/db/hooks';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn } from '@/lib/utils';
import { ActiveFmdTracker } from './ActiveFmdTracker';
import { FmdPrintSheet } from './FmdPrintSheet';
import { HeartRateZonesCard } from './HeartRateZonesCard';
import { NutritionSection } from './NutritionSection';
import { ProtocolTimers, type TimerKind } from './ProtocolTimers';

export type ProtocolSubTab = 'overview' | 'nutrition' | 'fmd' | 'routine' | 'timers';

interface ProtocolsTabProps {
  locale: Locale;
  busyWeekMode: boolean;
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  onToggleBusyWeek: (enabled: boolean) => void;
  initialSubTab?: ProtocolSubTab;
  initialTimer?: TimerKind;
}

const SHOPPING_CATEGORIES: readonly FmdShoppingItem['category'][] = [
  'produce',
  'healthy_fats',
  'pantry',
  'beverages_spices',
];

export function ProtocolsTab({
  locale,
  busyWeekMode,
  profile,
  onUpdateProfile,
  onToggleBusyWeek,
  initialSubTab,
  initialTimer,
}: ProtocolsTabProps) {
  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].protocols;

  const [subTab, setSubTab] = useState<ProtocolSubTab>(initialSubTab ?? 'overview');
  const [timerSelection, setTimerSelection] = useState<TimerKind>(initialTimer ?? 'breathing');
  const [expandedPillarId, setExpandedPillarId] = useState<string | null>('circadian_sleep');
  const [selectedPhaseId, setSelectedPhaseId] = useState<'day1' | 'days2_5' | 'day6_transition'>('day1');
  const [printingFmd, setPrintingFmd] = useState(false);
  const { itemsMap, toggleItem, resetChecklist } = useFmdChecklist();

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  useEffect(() => {
    if (initialTimer) {
      setTimerSelection(initialTimer);
    }
  }, [initialTimer]);

  useEffect(() => {
    if (!printingFmd) return;
    const handleAfterPrint = () => setPrintingFmd(false);
    window.addEventListener('afterprint', handleAfterPrint);
    const timer = window.setTimeout(() => {
      window.print();
    }, 50);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [printingFmd]);

  const activePhase =
    FMD_PROTOCOL.phases.find((p) => p.id === selectedPhaseId) ?? FMD_PROTOCOL.phases[0];

  const checkedTotal = FMD_PROTOCOL.shoppingList.filter(
    (item) => itemsMap.get(item.id)?.checked,
  ).length;

  const activeRoutine = busyWeekMode ? LONGEVITY_ROUTINE.busyWeek : LONGEVITY_ROUTINE.standardWeek;

  const jumpToSubTab = (target: ProtocolSubTab, timer?: TimerKind) => {
    if (timer) setTimerSelection(timer);
    setSubTab(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <FmdPrintSheet active={printingFmd} locale={locale} />

      <div className="no-print space-y-5">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">{dict.protocols.title}</h1>
          <p className="text-sm text-[var(--muted)]">{dict.protocols.subtitle}</p>
        </div>

        {/* 5 Sub-tabs */}
        <div className="flex flex-wrap gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
          {(['overview', 'nutrition', 'fmd', 'routine', 'timers'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSubTab(t)}
              className={cn(
                'min-h-[38px] flex-1 min-w-[30%] sm:min-w-0 rounded-lg px-2 py-1.5 text-xs font-semibold leading-tight transition-colors cursor-pointer',
                subTab === t
                  ? 'bg-[var(--surface)] text-[var(--fg)] border border-[var(--border)] shadow-2xs'
                  : 'text-[var(--muted)] hover:text-[var(--fg)] border border-transparent',
              )}
            >
              {dict.protocols.tabs[t]}
            </button>
          ))}
        </div>

        {/* SUB-TAB 1: WHY & SCIENCE (THE 6 PROTOCOLS + FASTING COMPARISON) */}
        {subTab === 'overview' && (
          <div className="space-y-5">
            {/* Principle Card */}
            <Card className="space-y-1.5 bg-[var(--surface-subtle)]/60">
              <h2 className="text-sm font-semibold">{copy.overview.principleTitle}</h2>
              <p className="text-xs leading-relaxed text-[var(--muted)]">
                {copy.overview.principleBody}
              </p>
            </Card>

            {/* The 6 Foundational Protocols */}
            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold">{copy.overview.pillarsHeading}</h2>
              {CORE_PROTOCOLS.map((pillar) => {
                const isOpen = expandedPillarId === pillar.id;
                return (
                  <Card key={pillar.id} className="overflow-hidden p-0">
                    <button
                      type="button"
                      onClick={() => setExpandedPillarId(isOpen ? null : pillar.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-3 p-4 text-left cursor-pointer hover:bg-[var(--surface-subtle)]/50"
                    >
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-semibold leading-snug">{pillar.title[locale]}</h3>
                        <p className="text-xs text-[var(--muted)]">{pillar.subtitle[locale]}</p>
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          <Badge tone="optimal">{pillar.evidenceLevel[locale]}</Badge>
                          <Badge tone="neutral">{pillar.costBadge[locale]}</Badge>
                        </div>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" />
                      ) : (
                        <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="space-y-3 border-t border-[var(--border)] bg-[var(--bg)]/60 p-4 text-xs leading-relaxed">
                        <div>
                          <div className="font-semibold text-[var(--fg)]">
                            {copy.overview.whatItIsLabel}
                          </div>
                          <p className="mt-0.5 text-[var(--muted)]">{pillar.whatItIs[locale]}</p>
                        </div>

                        <div>
                          <div className="font-semibold text-[var(--fg)]">
                            {copy.overview.whatItDoesLabel}
                          </div>
                          <p className="mt-0.5 text-[var(--muted)]">{pillar.whatItDoes[locale]}</p>
                        </div>

                        <div>
                          <div className="font-semibold text-[var(--fg)]">
                            {copy.overview.whyChosenLabel}
                          </div>
                          <p className="mt-0.5 text-[var(--muted)]">{pillar.whyChosen[locale]}</p>
                        </div>

                        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
                          <span className="font-semibold text-[var(--fg)]">
                            {copy.overview.replacesHypeLabel}:{' '}
                          </span>
                          <span className="text-[var(--muted)]">{pillar.replacesHype[locale]}</span>
                        </div>

                        <div>
                          <div className="font-semibold text-[var(--fg)]">
                            {copy.overview.howToApplyLabel}
                          </div>
                          <p className="mt-0.5 text-[var(--muted)]">{pillar.howToApply[locale]}</p>
                        </div>

                        {pillar.precautions && (
                          <div className="flex items-start gap-2 rounded-lg bg-[var(--standard-bg)] p-2.5 text-[var(--standard)]">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                            <div>
                              <span className="font-semibold">{copy.overview.precautionsLabel}: </span>
                              <span>{pillar.precautions[locale]}</span>
                            </div>
                          </div>
                        )}

                        {pillar.actionLink && (
                          <div className="pt-1">
                            <Button
                              size="sm"
                              variant="primary"
                              onClick={() => jumpToSubTab(pillar.actionLink!)}
                            >
                              <span>
                                {pillar.actionLink === 'fmd'
                                  ? copy.overview.openFmdButton
                                  : pillar.actionLink === 'nutrition'
                                    ? copy.overview.openNutritionButton
                                    : copy.overview.openRoutineButton}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        )}

                        {pillar.id === 'slow_breathing' && (
                          <div className="pt-1">
                            <Button
                              size="sm"
                              variant="primary"
                              onClick={() => jumpToSubTab('timers', 'breathing')}
                            >
                              <span>{copy.overview.openTimersButton}</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>

            {/* Fasting Comparison: TRE vs ADF vs FMD */}
            <Card className="space-y-3.5">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold">{copy.overview.fastingCompareTitle}</h2>
                <p className="text-xs leading-relaxed text-[var(--muted)]">
                  {copy.overview.fastingCompareSubtitle}
                </p>
              </div>

              <div className="space-y-3">
                {FASTING_COMPARISON.map((row) => (
                  <div
                    key={row.id}
                    className="space-y-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-xs"
                  >
                    <div className="font-semibold text-[var(--fg)]">{row.method[locale]}</div>
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      <div>
                        <span className="font-medium text-[var(--fg)]">
                          {copy.overview.structureLabel}:{' '}
                        </span>
                        <span className="text-[var(--muted)]">{row.structure[locale]}</span>
                      </div>
                      <div>
                        <span className="font-medium text-[var(--fg)]">
                          {copy.overview.autophagyLabel}:{' '}
                        </span>
                        <span className="text-[var(--muted)]">{row.autophagyLevel[locale]}</span>
                      </div>
                      <div>
                        <span className="font-medium text-[var(--fg)]">
                          {copy.overview.proteinLabel}:{' '}
                        </span>
                        <span className="text-[var(--muted)]">{row.proteinIntake[locale]}</span>
                      </div>
                      <div>
                        <span className="font-medium text-[var(--fg)]">
                          {copy.overview.muscleLabel}:{' '}
                        </span>
                        <span className="text-[var(--muted)]">{row.muscleRisk[locale]}</span>
                      </div>
                    </div>
                    <div className="border-t border-[var(--border)] pt-1.5">
                      <span className="font-medium text-[var(--fg)]">
                        {copy.overview.goalLabel}:{' '}
                      </span>
                      <span className="text-[var(--muted)]">{row.primaryGoal[locale]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* SUB-TAB 2: DAILY NUTRITION & MEAL TEMPLATES */}
        {subTab === 'nutrition' && <NutritionSection locale={locale} profile={profile} />}

        {/* SUB-TAB 3: FMD DIY */}
        {subTab === 'fmd' && (
          <div className="space-y-4">
            {/* Active 6-Day FMD Companion */}
            <ActiveFmdTracker locale={locale} />

            {/* FMD Intro + Print Button + 6-Day Biological Timeline */}
            <Card className="space-y-3.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h2 className="text-sm font-semibold">{copy.fmdIntroTitle}</h2>
                <Button size="sm" variant="secondary" onClick={() => setPrintingFmd(true)}>
                  <Printer className="h-3.5 w-3.5" />
                  <span>{copy.fmdPrintButton}</span>
                </Button>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted)]">
                {FMD_PROTOCOL.overview[locale]}
              </p>
              <p className="text-[11px] font-medium text-[var(--fg)]">
                {FMD_PROTOCOL.frequency[locale]}
              </p>

              <div className="space-y-2 border-t border-[var(--border)] pt-3">
                <h3 className="text-xs font-semibold">{copy.fmdTimelineTitle}</h3>
                <div className="space-y-2">
                  {FMD_PROTOCOL.timeline.map((stage, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-xs space-y-0.5"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="neutral" className="tabular-nums">
                          {stage.days[locale]}
                        </Badge>
                        <span className="font-semibold text-[var(--fg)]">{stage.title[locale]}</span>
                      </div>
                      <p className="leading-relaxed text-[var(--muted)]">{stage.mechanism[locale]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Contraindications & Safety */}
            <Card className="space-y-2 border-[var(--standard)]/30 bg-[var(--standard-bg)]/60">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--standard)]">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <h2>{copy.fmdContraindicationsTitle}</h2>
              </div>
              <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--fg)]">
                {FMD_PROTOCOL.contraindications.map((item, idx) => (
                  <li key={idx}>{item[locale]}</li>
                ))}
              </ul>
            </Card>

            {/* Phase Selector */}
            <div className="grid grid-cols-3 gap-1.5">
              {FMD_PROTOCOL.phases.map((phase) => {
                const active = phase.id === selectedPhaseId;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => setSelectedPhaseId(phase.id)}
                    className={cn(
                      'rounded-lg border px-2.5 py-2 text-center text-xs font-medium transition-colors cursor-pointer',
                      active
                        ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--fg)]',
                    )}
                  >
                    <div className="truncate">{phase.title[locale].split(' — ')[0]}</div>
                    <div className="text-[10px] opacity-80 tabular-nums">{phase.kcalTarget}</div>
                  </button>
                );
              })}
            </div>

            {/* Active Phase Menu */}
            {activePhase && (
              <Card className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold">{activePhase.title[locale]}</h2>
                    <Badge tone="neutral" className="tabular-nums">{activePhase.kcalTarget}</Badge>
                  </div>
                  <p className="text-xs text-[var(--muted)] tabular-nums">
                    {activePhase.macrosSummary[locale]}
                  </p>
                </div>

                <div className="divide-y divide-[var(--border)]">
                  {activePhase.meals.map((row, idx) => (
                    <div key={idx} className="py-2.5 text-xs space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[var(--fg)]">{row.meal[locale]}</span>
                        <span className="text-[11px] text-[var(--muted)]">{row.role[locale]}</span>
                      </div>
                      <p className="leading-relaxed text-[var(--muted)]">{row.items[locale]}</p>
                    </div>
                  ))}
                </div>

                {activePhase.notes.map((n, idx) => (
                  <p
                    key={idx}
                    className="rounded-lg bg-[var(--surface-subtle)] p-2.5 text-xs text-[var(--muted)]"
                  >
                    {n[locale]}
                  </p>
                ))}
              </Card>
            )}

            {/* Core Rules + Soup Variations */}
            <Card className="space-y-3">
              <h2 className="text-sm font-semibold">{copy.fmdRulesTitle}</h2>
              <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--muted)]">
                {FMD_PROTOCOL.coreRules.map((rule, idx) => (
                  <li key={idx}>{rule[locale]}</li>
                ))}
              </ul>
              <div className="border-t border-[var(--border)] pt-3 space-y-2">
                <h3 className="text-xs font-semibold">{copy.fmdSoupsTitle}</h3>
                {FMD_PROTOCOL.soupVariations.map((soup, idx) => (
                  <div key={idx} className="text-xs">
                    <span className="font-medium text-[var(--fg)]">{soup.name[locale]}: </span>
                    <span className="text-[var(--muted)]">{soup.ingredients[locale]}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Interactive Shopping List */}
            <Card className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold">{copy.fmdShoppingTitle}</h2>
                  <p className="text-[11px] text-[var(--muted)] tabular-nums">
                    {checkedTotal}/{FMD_PROTOCOL.shoppingList.length} {copy.checkedCount}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => void resetChecklist()}
                  disabled={checkedTotal === 0}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {dict.common.reset}
                </Button>
              </div>

              <div className="space-y-4">
                {SHOPPING_CATEGORIES.map((cat) => {
                  const items = FMD_PROTOCOL.shoppingList.filter((i) => i.category === cat);
                  return (
                    <div key={cat} className="space-y-1.5">
                      <h3 className="text-xs font-semibold text-[var(--muted)]">
                        {copy.shoppingCategories[cat]}
                      </h3>
                      <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
                        {items.map((item) => {
                          const checked = Boolean(itemsMap.get(item.id)?.checked);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => void toggleItem(item.id)}
                              className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-xs transition-colors hover:bg-[var(--surface-subtle)]/60 cursor-pointer"
                            >
                              <span
                                className={cn(
                                  'flex h-5 w-5 shrink-0 items-center justify-center rounded border',
                                  checked
                                    ? 'border-[var(--optimal)] bg-[var(--optimal)] text-[var(--bg)]'
                                    : 'border-[var(--border)] bg-[var(--bg)]',
                                )}
                              >
                                {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                              </span>
                              <span
                                className={cn(
                                  'flex-1 leading-snug',
                                  checked && 'line-through text-[var(--muted)]',
                                )}
                              >
                                {item.label[locale]}
                              </span>
                              <span className="shrink-0 text-[11px] text-[var(--muted)] tabular-nums">
                                {item.quantity[locale]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Batch Cooking Timeline */}
            <Card className="space-y-3">
              <h2 className="text-sm font-semibold">{copy.fmdBatchTitle}</h2>
              <div className="divide-y divide-[var(--border)]">
                {FMD_PROTOCOL.batchCooking.map((step, idx) => (
                  <div key={idx} className="py-2.5 text-xs space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge tone="neutral" className="tabular-nums">{step.interval}</Badge>
                      <span className="font-semibold">{step.action[locale]}</span>
                    </div>
                    <p className="leading-relaxed text-[var(--muted)]">{step.details[locale]}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Workout Deload + Day 6 Avoid */}
            <Card className="space-y-3">
              <h2 className="text-sm font-semibold">{copy.fmdWorkoutTitle}</h2>
              <div className="divide-y divide-[var(--border)]">
                {FMD_PROTOCOL.workoutDeload.map((w, idx) => (
                  <div key={idx} className="py-2.5 text-xs space-y-1">
                    <div className="font-semibold">{w.day[locale]}</div>
                    <div className="text-[var(--muted)]">
                      <span className="font-medium text-[var(--fg)]">{copy.strengthHeader}: </span>
                      {w.strength[locale]}
                    </div>
                    <div className="text-[var(--muted)]">
                      <span className="font-medium text-[var(--fg)]">{copy.cardioHeader}: </span>
                      {w.cardio[locale]}
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-[var(--border)] pt-3 space-y-1.5">
                <h3 className="text-xs font-semibold text-[var(--alert)]">{copy.fmdDay6AvoidTitle}</h3>
                <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--muted)]">
                  {FMD_PROTOCOL.day6AvoidList.map((item, idx) => (
                    <li key={idx}>{item[locale]}</li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        )}

        {/* SUB-TAB 3: WEEKLY ROUTINE */}
        {subTab === 'routine' && (
          <div className="space-y-4">
            {/* Why the Movement Triad + Heat/Cold Logic */}
            <Card className="space-y-3.5">
              <h2 className="text-sm font-semibold">{copy.routineWhyTitle}</h2>
              <div className="space-y-2">
                {LONGEVITY_ROUTINE.triadExplanation.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-xs space-y-0.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[var(--fg)]">{item.pillar[locale]}</span>
                      <Badge tone="neutral" className="tabular-nums">
                        {item.dose[locale]}
                      </Badge>
                    </div>
                    <p className="leading-relaxed text-[var(--muted)]">{item.mechanism[locale]}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-[var(--border)] pt-3">
                <h3 className="text-xs font-semibold">{copy.routineThermalTitle}</h3>
                {LONGEVITY_ROUTINE.thermalLogic.map((item, idx) => (
                  <div key={idx} className="text-xs leading-relaxed">
                    <span className="font-semibold text-[var(--fg)]">{item.title[locale]} </span>
                    <span className="text-[var(--muted)]">{item.detail[locale]}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Heart Rate Zones Calculator (Tanaka / Karvonen) */}
            <HeartRateZonesCard locale={locale} profile={profile} onUpdateProfile={onUpdateProfile} />

            {/* Busy Week Toggle */}
            <Card className="flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-sm font-semibold">{dict.protocols.busyWeekLabel}</div>
                <div className="text-xs text-[var(--muted)]">{copy.busyWeekSummary}</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={busyWeekMode}
                onClick={() => onToggleBusyWeek(!busyWeekMode)}
                className={cn(
                  'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors cursor-pointer',
                  busyWeekMode
                    ? 'border-[var(--optimal)] bg-[var(--optimal)]'
                    : 'border-[var(--border)] bg-[var(--surface-subtle)]',
                )}
              >
                <span
                  className={cn(
                    'inline-block h-5 w-5 transform rounded-full bg-[var(--surface)] shadow-xs transition-transform',
                    busyWeekMode ? 'translate-x-6' : 'translate-x-1',
                  )}
                />
              </button>
            </Card>

            {/* 7-Day Routine */}
            <Card className="divide-y divide-[var(--border)] py-1">
              {activeRoutine.map((row) => (
                <div key={row.dayKey} className="py-3 text-xs space-y-1">
                  <div className="font-semibold text-[var(--fg)]">{row.dayLabel[locale]}</div>
                  <div className="text-[var(--muted)]">
                    <span className="font-medium text-[var(--fg)]">{copy.trainingHeader}: </span>
                    {row.training[locale]}
                  </div>
                  <div className="text-[var(--muted)]">
                    <span className="font-medium text-[var(--fg)]">{copy.thermalHeader}: </span>
                    {row.thermal[locale]}
                  </div>
                </div>
              ))}
            </Card>

            {/* Anti-Sabotage Rules */}
            <Card className="space-y-2">
              <h2 className="text-sm font-semibold">{copy.antiSabotageTitle}</h2>
              <ol className="list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--muted)]">
                {LONGEVITY_ROUTINE.antiSabotageRules.map((rule, idx) => (
                  <li key={idx}>{rule[locale]}</li>
                ))}
              </ol>
            </Card>
          </div>
        )}

        {/* SUB-TAB 4: TACTILE OFFLINE TIMERS */}
        {subTab === 'timers' && (
          <ProtocolTimers locale={locale} profile={profile} onUpdateProfile={onUpdateProfile} initialTimer={timerSelection} />
        )}
      </div>
    </>
  );
}
