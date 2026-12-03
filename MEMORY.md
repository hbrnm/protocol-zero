# Protocol 0 - Architecture & Decision Log

## Decisions Made
- **Decision 1 (Local-First PWA over Full-Stack SaaS):** Dropped full-stack framework (TanStack Start / oRPC / Drizzle / PostgreSQL / Supabase) and premature native mobile (Expo) in favor of a Local-First PWA (Vite + Dexie.js) to guarantee 0€ hosting costs at scale (even at 100,000+ users), zero login friction, and absolute GDPR privacy for sensitive medical lab data.
- **Decision 2 (Hybrid Monorepo with `packages/core`):** Kept `pnpm` workspaces and isolated all pure domain logic, formulas, Zod schemas, datasets, and RO/EN translations inside `packages/core` (zero React/DOM/Dexie imports). This preserves a clean upgrade path to `apps/mobile` (Expo) in V2 if users request Apple Health / Health Connect integrations.
- **Decision 3 (Editorial Tactile Minimalism):** Adopted a strict design system inspired by Braun / Apple HIG (warm paper light mode `#FAF9F6` + OLED dark mode `#09090B`, `tabular-nums`, semantic colors reserved exclusively for lab ranges and evidence tiers). Explicitly banned neon gradients, glassmorphism, and aggressive streak gamification.
- **Decision 4 (Unit Normalization):** All lab markers are stored internally in conventional units (`mg/dL`, `ng/mL`, `mg/L`, `µU/mL`). SI (`mmol/L`, `nmol/L`) conversions happen exclusively at the input/display layer.
- **Decision 5 (Skills Strategy):** Adopted curated external skills via `npx skills` (`frontend-design`, `web-design-guidelines`, `shadcn`, `tailwind-design-system`, `vercel-react-best-practices`, `vitest`) supplemented by 2 project-local skills (`protocol0-domain` and `dexie-offline-pwa`) in `.agents/skills/`.

## State Management
- Local persistence handled via Dexie.js (`ProtocolZeroDB`, v1).
- Backup and restore implemented via strict JSON schema validation (`BackupPayloadV1`) using Zod and atomic IndexedDB transactions.
