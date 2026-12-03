# Protocol 0 - Core Domain Capabilities (`@protocol0/core`)

## Metabolic Calculations (`calculators/metabolic.ts`)
- `calculateHomaIr(glucoseMgDl, insulinUuMl)`: Returns HOMA-IR score `(glucose * insulin) / 405` rounded to 2 decimals.
- `calculateTgHdlRatio(tgMgDl, hdlMgDl)`: Returns TG/HDL ratio in `mg/dL` rounded to 2 decimals.
- `evaluateBiomarker(key, value)`: Classifies values into `'optimal' | 'standard' | 'out_of_range'`.
- `convertToConventional` / `convertFromConventional`: Handles `mmol/L <-> mg/dL` and `nmol/L <-> ng/mL` boundaries.

## Label Parsing (`calculators/labels.ts`)
- `parseOmega3Label(totalOilMg, epaMg, dhaMg, form)`: Calculates active EPA+DHA concentration %, quality rating, daily capsules needed for 2,000 mg target, and flags ethyl ester (`EE`) forms.
- `parseMagnesiumLabel(elementalMgPerCap, form, hasOxideInIngredients)`: Calculates daily capsules for 300 mg elemental target and flags buffered-oxide formulas.
- `convertVitaminD(value, fromUnit)`: Converts `UI <-> mcg` (`1 mcg = 40 UI`) and surfaces K2 (`all-trans MK-7`, 90–100 mcg) note at `>= 2000 UI`.

## Datasets (`data/`)
- 15 core biomarkers with distinct optimal preventive vs. standard laboratory ranges and pre-draw guidelines.
- Tiered supplement database (Tier 1 Solid Human Evidence / Tier 2 Promising / Tier 3 Marketing) with scientific references.
- 5-day FMD DIY nutritional protocol + Day 6 transition + interactive shopping list + Sunday batch-cooking timeline + deload workout plan.
- Progressive 3-level weekly anchor framework + standard & busy-week longevity training routines.
