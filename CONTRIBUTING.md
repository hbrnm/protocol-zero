# Contributing to Protocol 0

Protocol 0 is a free, open-source, offline-first public utility. Contributions that improve scientific accuracy, add new languages, or strengthen accessibility are welcome.

## Non-Negotiable Principles
1. **Zero tracking, zero servers, zero ads.** Do not submit PRs introducing analytics, third-party CDNs, remote fonts, or external runtime API calls.
2. **Human clinical evidence only.** Any proposal to change a biomarker threshold, supplement tier, or protocol must cite peer-reviewed human clinical studies or meta-analyses (mouse/in-vitro-only studies belong in Tier 3 or stay excluded).
3. **Platform-agnostic `@protocol0/core`.** Never import React, DOM APIs, or Dexie inside `packages/core`.
4. **Educational framing.** Keep all copy non-diagnostic and non-prescriptive.

## Adding a New Language (e.g., `es`, `de`, `fr`)
1. Copy `packages/core/src/i18n/en.json` to `packages/core/src/i18n/<lang>.json` and translate every key.
2. Add `<lang>` to `LocaleSchema` in `packages/core/src/types/storage.ts` and register the dictionary in `packages/core/src/i18n/index.ts`.
3. Add localized strings to `packages/core/src/data/` entries (`LocalizedText`) and `apps/web/src/lib/uiCopy.ts`.
4. Run `pnpm test` to verify 100% key parity across dictionaries.

## Local Development & Verification

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
```

All PRs must pass GitHub Actions CI (`typecheck`, `test`, and `build`) before merge.
