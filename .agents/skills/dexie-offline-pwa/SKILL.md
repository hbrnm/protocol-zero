---
name: dexie-offline-pwa
description: Local-first IndexedDB persistence with Dexie.js, Zod-validated atomic JSON backup/restore, and full offline PWA ergonomics for Protocol 0 (apps/web). Use whenever modifying database schemas, persistence hooks, backup/import flows, Vite PWA config, or mobile shell layouts.
---

# Protocol 0 — Local-First Dexie & Offline PWA Skill

## Core Privacy & Offline Invariants
- **Zero Server / Zero Network:** Never introduce analytics, telemetry, external font CDNs, external icon URLs, or runtime API requests.
- Every route, calculator, dataset, and saved lab panel must work identically with the device in Airplane Mode after initial load.

## Dexie.js Schema & Migration Discipline
- Database name: `ProtocolZeroDB` in `apps/web/src/db/database.ts`.
- Never mutate an already-shipped schema version in place. Increment `db.version(N)` and provide an `.upgrade(tx => ...)` handler when altering stores or field shapes.
- Keep `UserPreferences` as a single deterministic record (`id: 'singleton'`) initialized safely on first read.
- Use `useLiveQuery` from `dexie-react-hooks` for reactive UI reads, and ALWAYS handle the initial `undefined` loading state cleanly without flashing empty-state errors.
- Avoid writing unnecessary transient UI state (such as open tabs or partial form keystrokes) into IndexedDB.

## Atomic Backup, Import & Wipe Rules
- Export format: `BackupPayloadV1` (`protocol0-backup-YYYY-MM-DD.json`) defined and validated by a Zod schema inside `@protocol0/core`.
- **Import order (strictly atomic):**
  1. Parse JSON inside `try/catch`.
  2. Validate payload with `BackupPayloadV1Schema.safeParse(parsed)` BEFORE touching IndexedDB.
  3. Require explicit user confirmation showing what will be overwritten.
  4. Execute `clear()` + `bulkPut()` across all tables inside a single `db.transaction('rw', [...tables], async () => { ... })` so any error rolls back completely.
- **Wipe action:** Require double confirmation and reset preferences cleanly to defaults.

## PWA & Mobile Shell Ergonomics (iOS + Android)
- Configure `vite-plugin-pwa` with `registerType: 'autoUpdate'` and precache all static assets (`js`, `css`, `html`, `svg`, `png`, `woff2`, `json`).
- Include `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />` and dynamic `<meta name="theme-color" />` synced to light (`#FAF9F6`) and dark (`#09090B`) themes.
- Respect `env(safe-area-inset-bottom)` on the fixed 4-tab bottom navigation bar so iOS standalone PWA mode never overlaps the Home Indicator.
- Enforce minimum `48px x 48px` touch targets on navigation tabs and weekly anchor steppers.
- Apply `tabular-nums` (`font-variant-numeric: tabular-nums`) on all numbers, ratios, lab bars, and dosages.

## Verification Checklist
- Confirm `pnpm build` generates a valid service worker and web manifest in `apps/web/dist`.
- Verify zero external requests in DevTools Network tab.
- Test the full persistence round-trip: Create data -> Export JSON -> Wipe -> Import JSON -> Verify identical state.
