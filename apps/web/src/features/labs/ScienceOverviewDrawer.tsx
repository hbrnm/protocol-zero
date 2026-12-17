import { useState } from 'react';
import { AlertTriangle, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { CORE_PROTOCOLS, FASTING_COMPARISON, type Locale } from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { WEB_UI_COPY } from '@/lib/uiCopy';

interface ScienceOverviewDrawerProps {
  locale: Locale;
}

export function ScienceOverviewDrawer({ locale }: ScienceOverviewDrawerProps) {
  const title = WEB_UI_COPY[locale].labs.scienceDrawerTitle;
  const ov = WEB_UI_COPY[locale].protocols.overview;
  const [open, setOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>('circadian_sleep');

  return (
    <Card className="p-0 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold cursor-pointer hover:bg-[var(--surface-subtle)]"
      >
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 shrink-0 text-[var(--fg)]" />
          <span>{title}</span>
        </div>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {open && (
        <div className="space-y-4 border-t border-[var(--border)] p-4 text-xs">
          <div className="space-y-1 rounded-lg bg-[var(--surface-subtle)]/60 p-3">
            <div className="font-semibold text-[var(--fg)]">{ov.principleTitle}</div>
            <p className="leading-relaxed text-[var(--muted)]">{ov.principleBody}</p>
          </div>

          <div className="space-y-2">
            {CORE_PROTOCOLS.map((pillar) => {
              const isOpen = expandedId === pillar.id;
              return (
                <div
                  key={pillar.id}
                  className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)]"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : pillar.id)}
                    className="flex w-full items-start justify-between gap-2 p-3 text-left cursor-pointer hover:bg-[var(--surface-subtle)]/50"
                  >
                    <div className="space-y-1">
                      <div className="font-semibold text-[var(--fg)]">{pillar.title[locale]}</div>
                      <div className="text-[11px] text-[var(--muted)]">
                        {pillar.subtitle[locale]}
                      </div>
                      <div className="flex flex-wrap gap-1 pt-0.5">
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
                    <div className="space-y-2.5 border-t border-[var(--border)] p-3 leading-relaxed">
                      <div>
                        <span className="font-semibold text-[var(--fg)]">{ov.whatItIsLabel}: </span>
                        <span className="text-[var(--muted)]">{pillar.whatItIs[locale]}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[var(--fg)]">{ov.whatItDoesLabel}: </span>
                        <span className="text-[var(--muted)]">{pillar.whatItDoes[locale]}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[var(--fg)]">{ov.whyChosenLabel}: </span>
                        <span className="text-[var(--muted)]">{pillar.whyChosen[locale]}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[var(--fg)]">
                          {ov.replacesHypeLabel}:{' '}
                        </span>
                        <span className="text-[var(--muted)]">{pillar.replacesHype[locale]}</span>
                      </div>
                      {pillar.precautions && (
                        <div className="flex items-start gap-1.5 rounded bg-[var(--standard-bg)] p-2 text-[var(--standard)]">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{pillar.precautions[locale]}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-2 border-t border-[var(--border)] pt-3">
            <div className="font-semibold text-[var(--fg)]">{ov.fastingCompareTitle}</div>
            {FASTING_COMPARISON.map((row) => (
              <div
                key={row.id}
                className="space-y-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5"
              >
                <div className="font-semibold text-[var(--fg)]">{row.method[locale]}</div>
                <div className="text-[var(--muted)]">
                  <strong>{ov.structureLabel}:</strong> {row.structure[locale]} ·{' '}
                  <strong>{ov.autophagyLabel}:</strong> {row.autophagyLevel[locale]}
                </div>
                <div className="text-[var(--muted)]">
                  <strong>{ov.goalLabel}:</strong> {row.primaryGoal[locale]}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
