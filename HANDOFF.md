# Protocol 0 — v1.0.0 Final Release

## Release Status
Production-ready, offline-first PWA (`@protocol0/core` + `@protocol0/web`), zero external runtime dependencies, strict zero-egress CSP (`_headers` + `vercel.json`), GitHub Actions CI (`.github/workflows/ci.yml`), full RO/EN parity, Dexie.js v2 persistence, and native Web Crypto AES-256-GCM encrypted backups.

## Final Release Verification
```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
pnpm preview
```
Verify in `pnpm preview`:
1. Zero requests to external domains in DevTools Network tab.
2. Full Airplane/Offline mode works across all 4 tabs, timers, and encrypted backup/restore.
3. Print / PDF produces clean A4 light-mode sheets for single lab panels, comparative lab reports, and FMD DIY kitchen sheet.
4. Deploy `apps/web/dist` to Cloudflare Pages or Vercel (0€ cost).
