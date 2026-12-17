import { FMD_PROTOCOL, getDictionary, type Locale } from '@protocol0/core';
import { WEB_UI_COPY } from '@/lib/uiCopy';

interface FmdPrintSheetProps {
  active: boolean;
  locale: Locale;
}

export function FmdPrintSheet({ active, locale }: FmdPrintSheetProps) {
  if (!active) return null;

  const dict = getDictionary(locale);
  const copy = WEB_UI_COPY[locale].protocols;

  return (
    <section className="print-only text-[#111111]">
      <div className="border-b border-[#d4d4d8] pb-2.5">
        <h1 className="text-lg font-bold tracking-tight">{copy.fmdPrintTitle}</h1>
        <p className="mt-0.5 text-xs text-[#52525b]">{copy.fmdPrintSubtitle}</p>
      </div>

      {/* Daily Menus */}
      <div className="mt-3 space-y-3">
        {FMD_PROTOCOL.phases.map((phase) => (
          <div key={phase.id} className="border border-[#d4d4d8] p-2.5">
            <div className="flex items-baseline justify-between gap-2 border-b border-[#e4e4e7] pb-1">
              <h2 className="text-xs font-bold">{phase.title[locale]}</h2>
              <span className="text-[11px] font-semibold tabular-nums">{phase.kcalTarget}</span>
            </div>
            <p className="mt-1 text-[10px] text-[#52525b] tabular-nums">
              {phase.macrosSummary[locale]}
            </p>
            <div className="mt-1.5 space-y-1 text-[11px]">
              {phase.meals.map((m, idx) => (
                <div key={idx}>
                  <strong>{m.meal[locale]}:</strong> {m.items[locale]}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Sunday Batch Cooking + Core Rules */}
      <div className="mt-3 grid grid-cols-2 gap-3 text-[11px]">
        <div className="border border-[#d4d4d8] p-2.5">
          <h2 className="text-xs font-bold">{copy.fmdBatchTitle}</h2>
          <div className="mt-1.5 space-y-1">
            {FMD_PROTOCOL.batchCooking.map((step, idx) => (
              <div key={idx}>
                <strong className="tabular-nums">{step.interval}</strong> — {step.action[locale]}:{' '}
                <span className="text-[#3f3f46]">{step.details[locale]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#d4d4d8] p-2.5">
          <h2 className="text-xs font-bold">{copy.fmdRulesTitle}</h2>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[#3f3f46]">
            {FMD_PROTOCOL.coreRules.map((rule, idx) => (
              <li key={idx}>{rule[locale]}</li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="mt-3 border-t border-[#d4d4d8] pt-2 text-[10px] text-[#52525b]">
        {dict.app.disclaimer}
      </footer>
    </section>
  );
}
