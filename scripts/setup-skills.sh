#!/usr/bin/env bash
set -euo pipefail

echo "Installing curated external skills for Protocol 0..."

npx skills add anthropics/skills --skill frontend-design
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
npx skills add shadcn/ui
npx skills add https://github.com/wshobson/agents --skill tailwind-design-system
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices
npx skills add https://github.com/antfu/skills --skill vitest

# Optional: expose .agents/skills to Claude Code without duplicating files
if [ ! -e ".claude/skills" ]; then
  mkdir -p .claude
  ln -s ../.agents/skills .claude/skills
  echo "Created symlink .claude/skills -> ../.agents/skills"
fi

echo "Done. Optional next step: run 'npx shadcn@latest mcp init' after apps/web is created."
