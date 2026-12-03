# AGENTS.md — Protocol 0

## Project Overview
Protocol 0 is a 100% free, open-source, offline-first PWA delivering evidence-based longevity and health protocols (Plans, Lab Biomarker Decoder, Supplement Hype Filter & Label Calculators, FMD DIY & Weekly Routine).
Zero backend, zero accounts, zero tracking, zero ads.

## Monorepo Architecture & Hard Boundaries
- `packages/core` (`@protocol0/core`): Pure TypeScript domain logic, calculators, Zod schemas, scientific datasets, and `ro`/`en` i18n dictionaries.
  - **HARD RULE:** NEVER import React, DOM APIs, `window`, `localStorage`, or Dexie inside `packages/core`. It must remain platform-agnostic so a future `apps/mobile` (Expo) can import it directly.
- `apps/web`: React + Vite + Tailwind CSS + shadcn/ui + Dexie.js PWA.
  - Imports all formulas, thresholds, types, and copy from `@protocol0/core`. Never duplicate calculation logic inside UI components.

## Tech Stack (V1)
- Package Manager: `pnpm` workspaces
- Language: TypeScript (strict, `noUncheckedIndexedAccess: true`)
- Core Validation & Tests: Zod, Vitest
- Web UI: React 19, Vite, Tailwind CSS v4, shadcn/ui (Radix), Lucide icons
- Local Persistence: Dexie.js (IndexedDB) + JSON backup/restore
- PWA: `vite-plugin-pwa` (Workbox precache for full offline usage)

## Essential Commands
- `pnpm dev` — start web dev server
- `pnpm build` — production static build (`apps/web/dist`)
- `pnpm typecheck` — run TypeScript checks across all workspaces
- `pnpm test` — run unit tests in `@protocol0/core`

## Domain, Data & Privacy Rules
1. **Local-Only Privacy:** Never add third-party analytics, telemetry, external font CDNs, or network calls. All user data stays in IndexedDB.
2. **Unit Normalization:** Store all lab biomarkers internally in conventional units (`mg/dL`, `ng/mL`, `mg/L`, `uU/mL`). Convert to/from SI (`mmol/L`) exclusively at the input/display boundary using helpers from `@protocol0/core`.
3. **Medical Safety:** Never use diagnostic or prescriptive language. Preserve the educational disclaimer on the Labs module and cite evidence tiers accurately.
4. **Bilingual Parity:** Any UI string or dataset entry added to `packages/core/src/i18n/ro.json` MUST be added simultaneously to `en.json` with identical keys.
5. **Backup Integrity:** Any schema change to IndexedDB tables requires updating `BackupPayloadV1` and its Zod validator in `packages/core/src/types/storage.ts`.

## Design System & UX Rules
- **Aesthetic:** Editorial tactile minimalism (Braun / Apple HIG). High contrast, generous whitespace, calm hierarchy.
- **BANNED:** Neon gradients, glassmorphism, translucent pill clutter, promotional marketing fluff, emoji spam, aggressive streak/gamification mechanics.
- **Colors:** Warm paper light mode (`#FAF9F6` bg, `#FFFFFF` surface, `#E5E2DC` border) and true OLED dark mode (`#09090B` bg, `#121215` surface, `#27272A` border). Semantic colors (sage green, warm amber, muted terracotta) are strictly reserved for lab zones and evidence tiers.
- **Typography:** System font stack or local Inter. ALWAYS apply `tabular-nums` (`font-variant-numeric: tabular-nums`) on lab values, ratios, dosages, weights, and timers.
- **Mobile-First Layout:** 4-tab fixed bottom navigation on mobile (`min-h-[48px]` touch targets, `env(safe-area-inset-bottom)` padding for iOS PWA), switching to a clean top bar on desktop (`md:`).

## Project Skills
Before working on domain logic, persistence, or UI, load the relevant local skill:
- `.agents/skills/protocol0-domain/SKILL.md` — formulas, unit normalization, biomarker thresholds, RO/EN parity
- `.agents/skills/dexie-offline-pwa/SKILL.md` — Dexie.js schema, atomic JSON backup/restore, offline PWA rules
- External curated skills and setup instructions are documented in `.agents/README.md`.

## Verification Before Finishing Any Task
1. Run `pnpm typecheck` and ensure zero errors.
2. Run `pnpm test` and ensure all calculator/edge-case tests pass (add tests for any new formula or threshold).
3. Verify offline compatibility — do not introduce runtime external dependencies.
