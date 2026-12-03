---
name: protocol0-domain
description: Domain rules, unit normalization, deterministic formulas, medical safety boundaries, and RO/EN bilingual parity for Protocol 0 (@protocol0/core). Use whenever editing calculators, biomarker thresholds, supplement tiers, protocols, or i18n dictionaries.
---

# Protocol 0 — Domain & Calculation Skill

## Scope & Hard Boundaries
- All domain logic lives exclusively in `packages/core` (`@protocol0/core`).
- **NEVER** import React, DOM APIs, `window`, `document`, `localStorage`, or `Dexie` inside `packages/core`.
- **NEVER** duplicate formulas, unit conversions, or biomarker thresholds inside `apps/web` components.

## Unit Normalization Contract
- Store all lab biomarker values internally in **conventional units**:
  - Glucose, Triglycerides, HDL, ApoB, Lp(a), Uric Acid: `mg/dL`
  - hs-CRP: `mg/L`
  - Fasting Insulin: `µU/mL`
  - HbA1c: `%`
  - Homocysteine: `µmol/L`
  - Ferritin, 25-OH Vitamin D: `ng/mL`
  - GGT, ALT (TGP): `U/L`
- Convert SI (`mmol/L` or `nmol/L`) to/from conventional units **strictly at the input/display boundary** using `@protocol0/core` helpers:
  - Glucose: `1 mmol/L = 18.0182 mg/dL`
  - Triglycerides: `1 mmol/L = 88.57 mg/dL`
  - HDL: `1 mmol/L = 38.67 mg/dL`
  - Uric Acid: `1 mmol/L = 16.81 mg/dL` (or `µmol/L / 59.48`)
  - 25-OH Vitamin D: `1 ng/mL = 2.496 nmol/L`

## Deterministic Formulas & Edge Cases
- Every calculator function must be pure, total, and return `null` on invalid inputs (`<= 0`, `NaN`, `Infinity`, `null`, `undefined`).
- **HOMA-IR:** `(glucoseMgDl * insulinUuMl) / 405`, rounded to 2 decimals.
- **TG/HDL Ratio:** `tgMgDl / hdlMgDl`, rounded to 2 decimals (computed in `mg/dL`).
- **Three-zone classification:** Every biomarker evaluates strictly to `'optimal' | 'standard' | 'out_of_range'` based on the single threshold registry in `packages/core/src/data/biomarkers.ts`.
- **Omega-3 Label Calculator:**
  - Active concentration: `((epaMg + dhaMg) / totalOilMg) * 100`.
  - Guard: return invalid/null if `epaMg + dhaMg > totalOilMg`.
  - Rating: `< 50%` weak, `50–64.9%` acceptable, `>= 65%` strong.
  - Capsules/day for 2,000 mg target: `Math.ceil(2000 / (epaMg + dhaMg))`.
  - Flag warning when chemical form is `EE` (ethyl ester).
- **Magnesium Label Calculator:**
  - Dosage always computed from **elemental** magnesium, never total compound weight.
  - Trigger buffered-oxide alert whenever oxide appears in the ingredient list alongside bisglycinate/malate/citrate.
- **Vitamin D3 Converter:** `1 mcg = 40 UI`. When daily dose `>= 2000 UI`, surface K2 (`all-trans MK-7`, 90–100 mcg) and fat-soluble absorption note.

## Medical Safety & Copy Rules
- Strictly educational tone. Never diagnose, prescribe, or claim treatment/cure.
- Preserve context notes on:
  - `ferritin` (sex-specific reference nuance + acute-phase reactant warning)
  - `lpA` (genetic risk factor, one-time-in-life test)
  - Pre-draw rules (no heavy resistance training 48h prior, no active/recent infection, 10–12h water-only fast)
- Keep evidence tiers honest: Tier 1 (solid human clinical evidence), Tier 2 (moderate/targeted), Tier 3 (marketing hype / weak human data).

## Bilingual Parity (RO / EN)
- Never hardcode user-facing strings in components.
- Every key added or renamed in `packages/core/src/i18n/ro.json` MUST be updated simultaneously in `packages/core/src/i18n/en.json`.
- Use natural medical terminology in both languages (e.g., `TGP (ALT)`, `Glicemie à jeun`, `Fasting Glucose`).

## Mandatory Verification
- Add or update Vitest unit tests in `packages/core/src/calculators/__tests__/` for every new formula, threshold, or conversion edge case.
- Run `pnpm typecheck && pnpm test` before finishing.
