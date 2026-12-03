# Protocol 0 — v1.0.0 (Final Release)

A 100% free, open-source, offline-first PWA that distills evidence-based health and longevity protocols for people with normal budgets and normal schedules. Zero accounts, zero servers, zero tracking, zero ads.

## Complete Feature Set
- **Plan & Today Pulse:** Contextual `Today` instrument card (today's movement/thermal routine, active FMD day, 7-day BP pill, 1-tap timer shortcuts), progressive 3-level habit framework (`5 → 9 → 13` weekly anchors) with inline biological `Why?` drawers, and an interactive 30-plant weekly checklist (48 everyday foods + custom entries).
- **Labs & Home Vitals:** 100% private blood work decoder (16 biomarkers including auto-calculated `HOMA-IR` & `TG/HDL`, `mg/dL ↔ mmol/L` boundary conversion, sample preview panel, native SVG trend chart, educational levers linked across tabs, edit mode, single-panel & **side-by-side comparative A4 PDF** reports), **Lab Reception Order Checklist** (Essential/Complete presets, auto-skip `Lp(a)`, fullscreen reception screen), **7-day Blood Pressure & Resting HR log**, and persisted **Waist-to-Height Ratio (WHtR) + daily protein/fiber targets**.
- **Supplements:** Searchable 3-tier human-evidence hype filter, **Daily Timing Matrix** (with Psyllium 2h medication buffer), and shelf label calculators (Omega-3, Magnesium, Vitamin D3+K2) with **real monthly shelf cost**.
- **Protocols, Science & Drift-Free Timers:** Complete `Why & Science` explainer of all 6 foundational protocols + TRE/ADF/FMD comparison, operational DIY FMD guide with **Active 6-Day Tracker** (auto-logs Plan anchor on completion) & A4 kitchen sheet, Weekly Longevity Routine (Standard + Busy Week Mode) with persisted **Tanaka / Karvonen Heart Rate Zones**, and 4 wall-clock drift-free offline timers (**Slow 4–6 Breathing**, **Norwegian 4×4**, **Cold Shower**, **Sauna**) with Web Audio chimes and Screen Wake Lock.
- **Data Sovereignty & PWA Polish:** Zero-FOUC CSP-safe dark mode (`theme-init.js`), `ErrorBoundary` crash recovery, hash-synced tabs, 1-tap PWA install + SW update banner, local storage stats, and atomic **Plain JSON** or **Password-Encrypted (AES-256-GCM / PBKDF2)** backup & restore.

## Quick Start & Verification

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
pnpm dev
```

## License
- Source code: [MIT License](./LICENSE)
- Educational content & protocols: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
