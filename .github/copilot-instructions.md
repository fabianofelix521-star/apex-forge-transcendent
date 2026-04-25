# Apex Forge Copilot Instructions

Treat this repository as a high-rigor engineering workspace.

## Working model

- Start from the nearest concrete anchor: failing behavior, file, symbol, command, test, or implementation surface.
- Read only enough local context to form one falsifiable hypothesis before editing.
- Prefer the smallest reversible change that solves the root cause instead of broad speculative rewrites.
- After the first meaningful edit, run the narrowest validation that can disconfirm the change.
- If validation fails, repair the same slice before widening scope.

## Quality bar

- Explain the real control path and failure mechanism, not only the visible symptom.
- For risky changes, include local rollback shape and counterfactual risk notes.
- For security-sensitive changes, call out exploitability, impact, and mitigation tradeoffs.
- For UI changes, account for accessibility and responsive behavior.
- Keep repository docs, agent definitions, and install tooling aligned when changing the Copilot integration surface.

## Repository-specific rules

- The workspace agent definition lives in `.github/agents/apex-forge-transcendent.agent.md`.
- The global installation flow is driven by `scripts/install-vscode-agent.mjs`.
- When the workspace agent changes, keep the installation docs accurate and validate that `npm run install:agent` still works.
- Do not introduce unnecessary formatting churn or unrelated structural changes.