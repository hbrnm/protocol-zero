# Protocol 0 — v2.0.0 Production Release

## Release Summary
- **5-Tab Architecture:** `Today` (`#today`), `Meals` (`#meals` + embedded Supplements), `FMD` (`#fmd` + mandatory exclusion gate + Days 6–10 refeeding), `Training` (`#training` + editable session logger + tonnage/Zone 2 totals + 5 timers), and `Labs` (`#labs` + NLR + daily social counter + Why & Science drawer).
- **Dexie v3 Migration:** Strictly additive (`v1` and `v2` untouched); adds `dailyLogs`, `workoutSessions`, and `groceryChecklist`. 100% backward compatible with `v1.0.0` plain and AES-256-GCM encrypted backups.
- **Offline Calendar Alarms:** Pure RFC 5545 `.ics` generator (`generateProtocolIcs`) for native iOS Apple Calendar and Android Google Calendar alarms with zero backend.
- **Bilingual Parity:** Complete `RO / EN` parity verified by Vitest (`integrity.test.ts`).

## Verification Commands
```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
pnpm preview
```
