import { useMemo, useState } from 'react';
import { Clock, Leaf, Utensils } from 'lucide-react';
import {
  DAILY_NUTRITION_PROTOCOL,
  calculateDailyNutritionTargets,
  type Locale,
  type MealTemplateSlot,
  type UserProfile,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn } from '@/lib/utils';

interface NutritionSectionProps {
  locale: Locale;
  profile: UserProfile;
}

type SlotFilter = 'all' | MealTemplateSlot;

export function NutritionSection({ locale, profile }: NutritionSectionProps) {
  const copy = WEB_UI_COPY[locale].protocols.nutrition;
  const [slotFilter, setSlotFilter] = useState<SlotFilter>('all');

  const targets = useMemo(
    () => calculateDailyNutritionTargets(profile.targetWeightKg),
    [profile.targetWeightKg],
  );

  const visibleTemplates = useMemo(
    () =>
      slotFilter === 'all'
        ? DAILY_NUTRITION_PROTOCOL.mealTemplates
        : DAILY_NUTRITION_PROTOCOL.mealTemplates.filter((m) => m.slot === slotFilter),
    [slotFilter],
  );

  return (
    <div className="space-y-4">
      {/* Overview + Personalized Targets if available */}
      <Card className="space-y-3 bg-[var(--surface-subtle)]/60">
        <div className="flex items-center gap-2">
          <Utensils className="h-4 w-4 text-[var(--fg)]" />
          <h2 className="text-sm font-semibold">{copy.introTitle}</h2>
        </div>
        <p className="text-xs leading-relaxed text-[var(--muted)]">
          {DAILY_NUTRITION_PROTOCOL.overview[locale]}
        </p>

        {targets && (
          <div className="space-y-1.5 border-t border-[var(--border)] pt-3">
            <div className="text-[11px] font-semibold text-[var(--fg)]">
              {copy.personalTargetsTitle} ({profile.targetWeightKg} kg)
            </div>
            <div className="grid grid-cols-3 gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5 text-center">
              <div>
                <div className="text-[10px] text-[var(--muted)]">{copy.proteinLabel}</div>
                <div className="mt-0.5 text-xs font-semibold tabular-nums">
                  {targets.proteinMinG}–{targets.proteinMaxG} g
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--muted)]">{copy.fiberLabel}</div>
                <div className="mt-0.5 text-xs font-semibold tabular-nums">
                  {targets.fiberMinG}–{targets.fiberMaxG} g
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--muted)]">{copy.waterLabel}</div>
                <div className="mt-0.5 text-xs font-semibold tabular-nums">
                  {targets.waterLiters} L
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Plate Formula */}
      <Card className="space-y-3">
        <h2 className="text-sm font-semibold">{copy.plateTitle}</h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {DAILY_NUTRITION_PROTOCOL.plateRules.map((rule) => (
            <div
              key={rule.id}
              className="space-y-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[var(--fg)]">{rule.title[locale]}</span>
                <Badge tone="neutral" className="shrink-0 tabular-nums">
                  {rule.portion[locale]}
                </Badge>
              </div>
              <p className="leading-relaxed text-[var(--muted)]">{rule.detail[locale]}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Food Sequencing & Circadian Timing */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Card className="space-y-1.5 text-xs">
          <h3 className="font-semibold text-[var(--fg)]">
            {DAILY_NUTRITION_PROTOCOL.mealOrderRule.title[locale]}
          </h3>
          <p className="font-medium text-[var(--optimal)]">
            {DAILY_NUTRITION_PROTOCOL.mealOrderRule.steps[locale]}
          </p>
          <p className="leading-relaxed text-[var(--muted)]">
            {DAILY_NUTRITION_PROTOCOL.mealOrderRule.rationale[locale]}
          </p>
        </Card>

        <Card className="space-y-1.5 text-xs">
          <h3 className="font-semibold text-[var(--fg)]">
            {DAILY_NUTRITION_PROTOCOL.circadianWindow.title[locale]}
          </h3>
          <p className="leading-relaxed text-[var(--muted)]">
            {DAILY_NUTRITION_PROTOCOL.circadianWindow.detail[locale]}
          </p>
        </Card>
      </div>

      {/* Modular 10-Min Meal Templates */}
      <Card className="space-y-3.5">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold">{copy.templatesTitle}</h2>
          <p className="text-xs text-[var(--muted)]">{copy.templatesSubtitle}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: copy.filterAll },
              { id: 'morning', label: copy.filterMorning },
              { id: 'main', label: copy.filterMain },
              { id: 'quick', label: copy.filterQuick },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSlotFilter(tab.id)}
              className={cn(
                'rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                slotFilter === tab.id
                  ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--fg)]',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {visibleTemplates.map((meal) => (
            <div
              key={meal.id}
              className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-[var(--fg)]">{meal.title[locale]}</h3>
                <div className="flex flex-wrap items-center gap-1 tabular-nums">
                  <Badge tone="neutral">
                    <Clock className="mr-1 h-3 w-3" />
                    {meal.prepMinutes}
                  </Badge>
                  <Badge tone="optimal">
                    {meal.proteinGrams} {copy.proteinTag}
                  </Badge>
                  <Badge tone="neutral">
                    <Leaf className="mr-1 h-3 w-3 text-[var(--optimal)]" />
                    {meal.plantsCount} {copy.plantsTag}
                  </Badge>
                </div>
              </div>
              <p className="leading-relaxed text-[var(--fg)]">{meal.formula[locale]}</p>
              <p className="text-[11px] leading-relaxed text-[var(--muted)]">
                {meal.swapNote[locale]}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Pantry Staples & Avoid List */}
      <Card className="space-y-3 text-xs">
        <h2 className="text-sm font-semibold">{copy.pantryTitle}</h2>
        <div className="space-y-2">
          {DAILY_NUTRITION_PROTOCOL.pantryStaples.map((group) => (
            <div key={group.id}>
              <span className="font-semibold text-[var(--fg)]">{group.title[locale]}: </span>
              <span className="text-[var(--muted)]">{group.items[locale]}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--border)] pt-3 space-y-1.5">
          <h3 className="font-semibold text-[var(--alert)]">{copy.avoidTitle}</h3>
          <ul className="list-disc space-y-1 pl-4 text-[var(--muted)]">
            {DAILY_NUTRITION_PROTOCOL.avoidList.map((item, idx) => (
              <li key={idx}>{item[locale]}</li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}
