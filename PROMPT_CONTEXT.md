# Protocol 0 - Multi-Agent Context & System Prompt

## Project Summary
Protocol 0 is a 100% free, open-source, offline-first PWA delivering evidence-based longevity protocols. It bridges the gap between expensive biohacking and accessible health optimization.

## Core Modules & Tech Stack
1. **Plan**: Progressive 3-level framework with minimalist weekly anchor logging.
2. **Labs**: Offline biomarker decoder converting lab results into three zones (Optimal Preventiv, Standard Laborator, În afara limitelor). Calculates HOMA-IR and TG/HDL ratio.
3. **Supplements**: Tiered evidence catalog and interactive tag-along label calculators (Omega-3 concentration, elemental magnesium, Vit D3).
4. **Protocols**: Operational guides including FMD DIY (5 days + transition) and weekly training routines.

## Tech Stack
- Monorepo: `pnpm` workspaces
- Core: TypeScript, Zod, Vitest
- Web: React 19, Vite 6, Tailwind CSS v4, shadcn/ui, Dexie.js (IndexedDB)
- PWA: `vite-plugin-pwa` (offline caching)

## Knowledge Base Location
All foundational protocols, blood work thresholds, supplement guides, and product decisions are stored in `docs/research/`.

## Interaction Guidelines for Agents
- Always prioritize data integrity and medical disclaimer compliance.
- Maintain bilingual parity (RO/EN) when modifying UI copy or datasets.
- Ensure any new UI component retrieves logic from `@protocol0/core`.
