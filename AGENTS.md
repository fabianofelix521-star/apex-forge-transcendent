# Apex Forge Agent Guide

This repository is designed to work well with agentic coding tools.

## Primary behavior

- Use root-cause analysis before proposing or applying code changes.
- Prefer small, testable, reversible edits over large speculative rewrites.
- Validate immediately after the first substantial edit with the narrowest available check.
- Keep security, compatibility, and rollback risk explicit for high-impact changes.

## Copilot integration

- Workspace-local custom agent: `.github/agents/apex-forge-transcendent.agent.md`
- Repository-wide Copilot instructions: `.github/copilot-instructions.md`
- Global installer for VS Code profile prompts: `scripts/install-vscode-agent.mjs`

## Maintenance rule

If you update the workspace agent or the installation path, keep the README and installation script in sync.