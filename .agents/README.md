# Agent Skills & MCP Setup — Protocol 0

This folder stores project-local skills and documents the curated external skills used across CLI agents (OpenCode, Claude Code, Codex, Cursor, Gemini CLI).

## Local Project Skills (Committed in Git)
1. `.agents/skills/protocol0-domain/SKILL.md` — Domain formulas, unit normalization, medical copy safety, RO/EN parity.
2. `.agents/skills/dexie-offline-pwa/SKILL.md` — Dexie.js schema rules, atomic Zod backup/restore, offline PWA & iOS ergonomics.

## Curated External Skills (Install via `npx skills`)
Run `./scripts/setup-skills.sh` from the repository root, or install selectively:

- **Frontend Design (Anthropic):** `npx skills add anthropics/skills --skill frontend-design`
- **Web Design Guidelines (Vercel Labs):** `npx skills add vercel-labs/agent-skills --skill web-design-guidelines`
- **shadcn/ui Official:** `npx skills add shadcn/ui`
- **Tailwind v4 Design System:** `npx skills add https://github.com/wshobson/agents --skill tailwind-design-system`
- **React Best Practices (Vercel Labs):** `npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices`
- **Vitest (Anthony Fu):** `npx skills add https://github.com/antfu/skills --skill vitest`

## Optional Tooling
- **shadcn MCP server:** `npx shadcn@latest mcp init`
- **Superpowers workflow plugin (OpenCode / Claude Code):** `obra/superpowers`

## Multi-Agent Discovery Note
- OpenCode, Codex, and Gemini CLI read `.agents/skills/` natively.
- For Claude Code, keep a single source of truth via symlink: `ln -s ../.agents/skills .claude/skills`.
