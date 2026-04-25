# APEX FORGE TRANSCENDENT

APEX FORGE TRANSCENDENT is a TypeScript prototype for an extreme multi-agent analysis pipeline focused on bug hunting, automated fixes, visual diagnosis, security auditing, and refactor planning.

## What is included

- Multi-provider LLM router with retry and fallback
- Multi-strategy reasoning engine
- Bug hunter and bug fixer agents
- Visual, security, and agent-audit specialists
- Refactor architect and pipeline orchestrator

## Quick start

```bash
npm install
npm run build
```

## Project structure

- `src/apex-forge-transcendent.ts`: main implementation
- `src/index.ts`: package entrypoint
- `.github/agents/apex-forge-transcendent.agent.md`: workspace-local VS Code custom agent

## VS Code agent picker

This repository includes a workspace-local custom agent for GitHub Copilot Chat in VS Code. After opening the folder in VS Code, the `Apex Forge Transcendent` agent can appear in the agent picker for this workspace.

## Global Copilot availability

To make the same agent available across workspaces in your local VS Code profile, install the agent file in your user prompts folder. On macOS, this is typically `~/Library/Application Support/Code/User/prompts/apex-forge-transcendent.agent.md`.

The workspace copy in `.github/agents/` keeps the agent versioned with the repository. The user-level copy makes it available in your local Copilot agent picker across projects.

## Notes

This repository is intentionally packaged as a minimal TypeScript library so it can be extended into a runnable CLI or integrated into other orchestration layers.