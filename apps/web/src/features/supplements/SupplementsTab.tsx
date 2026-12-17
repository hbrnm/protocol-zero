import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronUp, Clock, Search, X } from 'lucide-react';
import {
  SUPPLEMENTS,
  SUPPLEMENT_TIMING_SLOTS,
  convertVitaminD,
  getDictionary,
  parseMagnesiumLabel,
  parseOmega3Label,
  type EvidenceTier,
  type Locale,
  type MagnesiumForm,
  type Omega3Form,
  type VitaminDUnit,
} from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn } from '@/lib/utils';

export type SupplementsSubTab = 'catalog' | 'calculators' | 'timing';

interface SupplementsTabProps {
  locale: Locale;
  initialSubTab?: SupplementsSubTab;
  embedded?: boolean;
}

type TierFilter = 'all' | EvidenceTier;

function tierTone(tier: EvidenceTier): 'optimal' | 'standard' | 'alert' {
  if (tier === 1) return 'optimal';
  if (tier === 2) return 'standard';
  return 'alert';
}

function parseOptionalPositive(val: string): number | undefined {
  if (!val.trim()) return undefined;
  const n = Number(val.replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

export function SupplementsTab({ locale, initialSubTab, embedded = false }: SupplementsTabProps) {
  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].supplements;

  const [subTab, setSubTab] = useState<SupplementsSubTab>(initialSubTab ?? 'catalog');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('omega3');

  const [o3Oil, setO3Oil] = useState('1000');
  const [o3Epa, setO3Epa] = useState('500');
  const [o3Dha, setO3Dha] = useState('250');
  const [o3Form, setO3Form] = useState<Omega3Form>('rTG');
  const [o3Price, setO3Price] = useState('');
  const [o3CapsBottle, setO3CapsBottle] = useState('90');

  const [mgElem, setMgElem] = useState('100');
  const [mgForm, setMgForm] = useState<MagnesiumForm>('bisglycinate');
  const [mgHasOxide, setMgHasOxide] = useState(false);
  const [mgPrice, setMgPrice] = useState('');
  const [mgCapsBottle, setMgCapsBottle] = useState('90');

  const [vitDVal, setVitDVal] = useState('2000');
  const [vitDUnit, setVitDUnit] = useState<VitaminDUnit>('ui');

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  const filteredSupplements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUPPLEMENTS.filter((item) => {
      if (tierFilter !== 'all' && item.tier !== tierFilter) return false;
      if (!q) return true;
      const haystack = [
        item.name[locale],
        item.verdict[locale],
        item.preferredForm[locale],
        item.avoid[locale],
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [locale, searchQuery, tierFilter]);

  const omega3Result = parseOmega3Label({
    totalOilMg: Number(o3Oil),
    epaMg: Number(o3Epa),
    dhaMg: Number(o3Dha),
    form: o3Form,
    bottlePrice: parseOptionalPositive(o3Price),
    capsulesPerBottle: parseOptionalPositive(o3CapsBottle),
  });

  const magResult = parseMagnesiumLabel({
    elementalMgPerCapsule: Number(mgElem),
    form: mgForm,
    hasOxideInIngredients: mgHasOxide,
    bottlePrice: parseOptionalPositive(mgPrice),
    capsulesPerBottle: parseOptionalPositive(mgCapsBottle),
  });

  const vitDResult = convertVitaminD(Number(vitDVal), vitDUnit);

  return (
    <div className="space-y-5">
      {/* Header (hidden when embedded in MealsTab) */}
      {!embedded && (
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">{dict.supplements.title}</h1>
          <p className="text-sm text-[var(--muted)]">{dict.supplements.subtitle}</p>
        </div>
      )}

      {/* 3 Sub-tabs */}
      <div className="grid grid-cols-3 gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
        {(['catalog', 'calculators', 'timing'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSubTab(t)}
            className={cn(
              'min-h-[38px] rounded-lg px-2 py-1 text-xs font-semibold transition-colors cursor-pointer',
              subTab === t
                ? 'bg-[var(--surface)] text-[var(--fg)] border border-[var(--border)] shadow-2xs'
                : 'text-[var(--muted)] hover:text-[var(--fg)] border border-transparent',
            )}
          >
            {t === 'catalog'
              ? copy.catalogTab
              : t === 'calculators'
                ? copy.calculatorsTab
                : copy.timingTab}
          </button>
        ))}
      </div>

      {subTab === 'catalog' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="pl-9 pr-9"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['all', 1, 2, 3] as const).map((tier) => {
              const active = tierFilter === tier;
              const label = dict.supplements.tiers[String(tier) as 'all' | '1' | '2' | '3'];
              return (
                <button
                  key={String(tier)}
                  type="button"
                  onClick={() => setTierFilter(tier)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    active
                      ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--fg)]',
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {filteredSupplements.length === 0 ? (
            <Card>
              <p className="text-xs text-[var(--muted)]">{copy.noResults}</p>
            </Card>
          ) : (
            <div className="space-y-2.5">
              {filteredSupplements.map((item) => {
                const isOpen = expandedId === item.id;
                return (
                  <Card key={item.id} className="p-0 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      className="flex w-full items-start justify-between gap-3 p-4 text-left cursor-pointer hover:bg-[var(--surface-subtle)]/50"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold">{item.name[locale]}</h3>
                          <Badge tone={tierTone(item.tier)}>
                            {dict.supplements.tiers[String(item.tier) as '1' | '2' | '3']}
                          </Badge>
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--muted)]">
                          {item.verdict[locale]}
                        </p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" />
                      ) : (
                        <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="space-y-2 border-t border-[var(--border)] bg-[var(--bg)]/60 p-4 text-xs">
                        <div>
                          <span className="font-semibold text-[var(--fg)]">{copy.dosageLabel}: </span>
                          <span className="text-[var(--muted)] tabular-nums">{item.dosage[locale]}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[var(--fg)]">{copy.preferredLabel}: </span>
                          <span className="text-[var(--muted)]">{item.preferredForm[locale]}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[var(--alert)]">{copy.avoidLabel}: </span>
                          <span className="text-[var(--muted)]">{item.avoid[locale]}</span>
                        </div>
                        <div className="pt-1 text-[11px] text-[var(--muted)]">
                          <span className="font-medium">{copy.evidenceLabel}:</span> {item.evidenceNote[locale]}
                        </div>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {subTab === 'calculators' && (
        <div className="space-y-4">
          {/* 1. Omega-3 Label Calculator */}
          <Card className="space-y-4">
            <h2 className="text-sm font-semibold">{dict.supplements.calculators.omega3}</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">{copy.omega3.totalOil}</span>
                <Input type="number" inputMode="decimal" value={o3Oil} onChange={(e) => setO3Oil(e.target.value)} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">{copy.omega3.epa}</span>
                <Input type="number" inputMode="decimal" value={o3Epa} onChange={(e) => setO3Epa(e.target.value)} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">{copy.omega3.dha}</span>
                <Input type="number" inputMode="decimal" value={o3Dha} onChange={(e) => setO3Dha(e.target.value)} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">{copy.omega3.form}</span>
                <select
                  value={o3Form}
                  onChange={(e) => setO3Form(e.target.value as Omega3Form)}
                  className="h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 text-sm text-[var(--fg)]"
                >
                  <option value="rTG">rTG</option>
                  <option value="TG">TG</option>
                  <option value="EE">EE</option>
                  <option value="unknown">{copy.omega3.formUnknown}</option>
                </select>
              </label>
            </div>

            <div className="space-y-2 border-t border-[var(--border)] pt-3">
              <div className="text-[11px] font-semibold text-[var(--muted)]">
                {copy.shelfEconomicsTitle}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="text-[var(--muted)]">{copy.bottlePriceLabel}</span>
                  <Input
                    type="number"
                    inputMode="decimal"
                    placeholder="ex. 90"
                    value={o3Price}
                    onChange={(e) => setO3Price(e.target.value)}
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-[var(--muted)]">{copy.capsulesPerBottleLabel}</span>
                  <Input
                    type="number"
                    inputMode="numeric"
                    value={o3CapsBottle}
                    onChange={(e) => setO3CapsBottle(e.target.value)}
                  />
                </label>
              </div>
            </div>

            {omega3Result ? (
              <div className="space-y-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <div className="text-[11px] text-[var(--muted)]">{copy.omega3.concentration}</div>
                    <div className="mt-0.5 text-base font-semibold tabular-nums">
                      {omega3Result.concentrationPercent}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[var(--muted)]">{copy.omega3.activePerCap}</div>
                    <div className="mt-0.5 text-base font-semibold tabular-nums">
                      {omega3Result.activeMgPerCapsule} mg
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[var(--muted)]">{copy.omega3.capsPerDay}</div>
                    <div className="mt-0.5 text-base font-semibold tabular-nums">
                      {omega3Result.capsulesFor2000mg}
                    </div>
                  </div>
                </div>

                {omega3Result.daysPerBottle !== null && (
                  <div className="grid grid-cols-2 gap-2 border-t border-[var(--border)] pt-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--muted)]">{copy.daysPerBottleLabel}</span>
                      <span className="font-semibold tabular-nums">
                        {omega3Result.daysPerBottle} {dict.common.days}
                      </span>
                    </div>
                    {omega3Result.monthlyCost !== null && (
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--muted)]">{copy.monthlyCostLabel}</span>
                        <span className="font-semibold tabular-nums">
                          {omega3Result.monthlyCost.toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
                  <Badge
                    tone={
                      omega3Result.rating === 'strong'
                        ? 'optimal'
                        : omega3Result.rating === 'acceptable'
                          ? 'standard'
                          : 'alert'
                    }
                  >
                    {omega3Result.rating === 'strong'
                      ? copy.omega3.ratingStrong
                      : omega3Result.rating === 'acceptable'
                        ? copy.omega3.ratingAcceptable
                        : copy.omega3.ratingWeak}
                  </Badge>
                </div>
                {omega3Result.isEthylEsterWarning && (
                  <div className="flex items-start gap-2 rounded-lg bg-[var(--standard-bg)] p-2.5 text-xs text-[var(--standard)]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{copy.omega3.eeWarning}</span>
                  </div>
                )}
                <p className="text-[11px] text-[var(--muted)]">{copy.shelfCostHint}</p>
              </div>
            ) : (
              <p className="text-xs text-[var(--alert)]">{copy.omega3.invalidInput}</p>
            )}
          </Card>

          {/* 2. Magnesium Label Calculator */}
          <Card className="space-y-4">
            <h2 className="text-sm font-semibold">{dict.supplements.calculators.magnesium}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">{copy.magnesium.elemental}</span>
                <Input type="number" inputMode="decimal" value={mgElem} onChange={(e) => setMgElem(e.target.value)} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">{copy.magnesium.form}</span>
                <select
                  value={mgForm}
                  onChange={(e) => setMgForm(e.target.value as MagnesiumForm)}
                  className="h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 text-sm text-[var(--fg)]"
                >
                  <option value="bisglycinate">{copy.magnesium.forms.bisglycinate}</option>
                  <option value="malate">{copy.magnesium.forms.malate}</option>
                  <option value="citrate">{copy.magnesium.forms.citrate}</option>
                  <option value="oxide">{copy.magnesium.forms.oxide}</option>
                </select>
              </label>
            </div>

            <label className="flex items-center gap-2.5 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={mgHasOxide}
                onChange={(e) => setMgHasOxide(e.target.checked)}
                className="h-4 w-4 rounded border-[var(--border)]"
              />
              <span>{copy.magnesium.hasOxideToggle}</span>
            </label>

            <div className="space-y-2 border-t border-[var(--border)] pt-3">
              <div className="text-[11px] font-semibold text-[var(--muted)]">
                {copy.shelfEconomicsTitle}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="text-[var(--muted)]">{copy.bottlePriceLabel}</span>
                  <Input
                    type="number"
                    inputMode="decimal"
                    placeholder="ex. 60"
                    value={mgPrice}
                    onChange={(e) => setMgPrice(e.target.value)}
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-[var(--muted)]">{copy.capsulesPerBottleLabel}</span>
                  <Input
                    type="number"
                    inputMode="numeric"
                    value={mgCapsBottle}
                    onChange={(e) => setMgCapsBottle(e.target.value)}
                  />
                </label>
              </div>
            </div>

            {magResult && (
              <div className="space-y-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted)]">{copy.magnesium.capsPerDay}</span>
                  <span className="text-sm font-semibold tabular-nums">
                    {magResult.capsulesFor300mg} {dict.common.capsules}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted)]">{copy.magnesium.absorptionLabel}</span>
                  <Badge
                    tone={
                      magResult.absorption === 'high'
                        ? 'optimal'
                        : magResult.absorption === 'moderate'
                          ? 'standard'
                          : 'alert'
                    }
                  >
                    {magResult.absorption === 'high'
                      ? copy.magnesium.absorptionHigh
                      : magResult.absorption === 'moderate'
                        ? copy.magnesium.absorptionModerate
                        : copy.magnesium.absorptionVeryLow}
                  </Badge>
                </div>

                {magResult.daysPerBottle !== null && (
                  <div className="grid grid-cols-2 gap-2 border-t border-[var(--border)] pt-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--muted)]">{copy.daysPerBottleLabel}</span>
                      <span className="font-semibold tabular-nums">
                        {magResult.daysPerBottle} {dict.common.days}
                      </span>
                    </div>
                    {magResult.monthlyCost !== null && (
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--muted)]">{copy.monthlyCostLabel}</span>
                        <span className="font-semibold tabular-nums">
                          {magResult.monthlyCost.toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {magResult.isBufferedOxideAlert && (
                  <div className="flex items-start gap-2 rounded-lg bg-[var(--alert-bg)] p-2.5 text-[var(--alert)]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{copy.magnesium.bufferedAlert}</span>
                  </div>
                )}
                {magResult.isLowAbsorptionForm && (
                  <div className="flex items-start gap-2 rounded-lg bg-[var(--alert-bg)] p-2.5 text-[var(--alert)]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{copy.magnesium.oxideAlert}</span>
                  </div>
                )}
              </div>
            )}
          </Card>

          {/* 3. Vitamin D3 Converter */}
          <Card className="space-y-4">
            <h2 className="text-sm font-semibold">{dict.supplements.calculators.vitaminD}</h2>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">{copy.vitaminD.inputLabel}</span>
                <Input
                  type="number"
                  inputMode="decimal"
                  value={vitDVal}
                  onChange={(e) => setVitDVal(e.target.value)}
                />
              </label>
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">{copy.vitaminD.unitLabel}</span>
                <select
                  value={vitDUnit}
                  onChange={(e) => setVitDUnit(e.target.value as VitaminDUnit)}
                  className="h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 text-sm text-[var(--fg)]"
                >
                  <option value="ui">UI (IU)</option>
                  <option value="mcg">mcg (µg)</option>
                </select>
              </label>
            </div>

            {vitDResult && (
              <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted)]">{copy.vitaminD.resultLabel}</span>
                  <span className="text-sm font-semibold tabular-nums">
                    {vitDResult.ui.toLocaleString()} UI = {vitDResult.mcg} mcg
                  </span>
                </div>
                {vitDResult.recommendK2 && (
                  <div className="rounded-lg bg-[var(--optimal-bg)] p-2.5 text-[var(--optimal)]">
                    {copy.vitaminD.k2Notice}
                  </div>
                )}
                <p className="text-[11px] text-[var(--muted)]">{copy.vitaminD.fatNotice}</p>
              </div>
            )}
          </Card>
        </div>
      )}

      {subTab === 'timing' && (
        <div className="space-y-4">
          <Card className="bg-[var(--surface-subtle)]/60 py-3">
            <div className="flex items-start gap-2 text-xs text-[var(--muted)]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg)]" />
              <span>{copy.timingIntro}</span>
            </div>
          </Card>

          {SUPPLEMENT_TIMING_SLOTS.map((slot) => (
            <Card key={slot.id} className="space-y-3">
              <div className="space-y-0.5">
                <h2 className="text-sm font-semibold">{slot.title[locale]}</h2>
                <p className="text-xs text-[var(--muted)]">{slot.subtitle[locale]}</p>
              </div>

              {slot.caution && (
                <div className="flex items-start gap-2 rounded-lg bg-[var(--standard-bg)] p-2.5 text-xs text-[var(--standard)]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{slot.caution[locale]}</span>
                </div>
              )}

              <div className="divide-y divide-[var(--border)]">
                {slot.items.map((item, idx) => (
                  <div key={idx} className="py-2.5 text-xs space-y-0.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[var(--fg)]">{item.name[locale]}</span>
                      <Badge tone="neutral" className="tabular-nums">
                        {item.doseNote[locale]}
                      </Badge>
                    </div>
                    <p className="leading-relaxed text-[var(--muted)]">{item.rationale[locale]}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
