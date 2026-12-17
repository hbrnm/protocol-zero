import { useEffect, useState } from 'react';
import { AlertTriangle, Check, Printer, RotateCcw } from 'lucide-react';
import {
  FMD_PROTOCOL,
  getDictionary,
  type FmdShoppingItem,
  type Locale,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useFmdChecklist } from '@/db/hooks';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn } from '@/lib/utils';
import { ActiveFmdTracker } from './ActiveFmdTracker';
import { FmdPrintSheet } from './FmdPrintSheet';

interface FmdTabProps {
  locale: Locale;
}

const SHOPPING_CATEGORIES: readonly FmdShoppingItem['category'][] = [
  'produce',
  'healthy_fats',
  'pantry',
  'beverages_spices',
];

export function FmdTab({ locale }: FmdTabProps) {
  const dict = getDictionary(locale);
  const fmdCopy = WEB_UI_COPY[locale].fmd;
  const copy = WEB_UI_COPY[locale].protocols;

  const [selectedPhaseId, setSelectedPhaseId] = useState<'day1' | 'days2_5' | 'day6_transition'>(
    'day1',
  );
  const [printingFmd, setPrintingFmd] = useState(false);
  const { itemsMap, toggleItem, resetChecklist } = useFmdChecklist();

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

  return (
    <>
      <FmdPrintSheet active={printingFmd} locale={locale} />

      <div className="no-print space-y-5">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">{fmdCopy.title}</h1>
          <p className="text-sm text-[var(--muted)]">{fmdCopy.subtitle}</p>
        </div>

        {/* Active 6-Day Companion (protected by mandatory exclusion gate) */}
        <ActiveFmdTracker locale={locale} />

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

        {/* FMD Overview + Print Button + 6-10 Day Timeline */}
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
                <Badge tone="neutral" className="tabular-nums">
                  {activePhase.kcalTarget}
                </Badge>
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

        {/* Days 7-10 Refeeding & Regeneration Guide */}
        <Card className="space-y-2.5">
          <h2 className="text-sm font-semibold">{fmdCopy.days7To10Title}</h2>
          <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--muted)]">
            {FMD_PROTOCOL.refeedingDays7To10.map((item, idx) => (
              <li key={idx}>{item[locale]}</li>
            ))}
          </ul>
          <div className="border-t border-[var(--border)] pt-3 space-y-1.5">
            <h3 className="text-xs font-semibold text-[var(--alert)]">{copy.fmdDay6AvoidTitle}</h3>
            <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--muted)]">
              {FMD_PROTOCOL.day6AvoidList.map((item, idx) => (
                <li key={idx}>{item[locale]}</li>
              ))}
            </ul>
          </div>
        </Card>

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
                  <Badge tone="neutral" className="tabular-nums">
                    {step.interval}
                  </Badge>
                  <span className="font-semibold">{step.action[locale]}</span>
                </div>
                <p className="leading-relaxed text-[var(--muted)]">{step.details[locale]}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Workout Deload */}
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
        </Card>
      </div>
    </>
  );
}
