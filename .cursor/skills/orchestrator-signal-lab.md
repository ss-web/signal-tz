---
name: orchestrator-signal-lab
description: Decompose large tasks into atomic sub-tasks with context economy and resume support.
when_to_use:
  - You need to implement a multi-file change (frontend+backend+infra) without blowing context.
  - You want to delegate most work to small/fast models with tight scopes.
artifacts:
  - context file: .cursor/skills/orchestrator/context.json
---

## Contract

You must maintain a **context file** at `.cursor/skills/orchestrator/context.json` that contains:

- goal
- constraints (stack guardrails)
- current progress
- task list with statuses
- last decisions and “why”

If a session restarts, read the context file and resume from the next pending task.

## Process

### Phase 0 — Load context (fast)

- Read `.cursor/skills/orchestrator/context.json` if it exists.
- If missing, create it from the current user request and repo state.

### Phase 1 — Atomic decomposition (fast)

Break the goal into tasks that each:

- touches \(\le\) 2-3 files
- has an objective “done” check
- can be executed without reading the whole repo

Mark tasks as:

- **fast**: mechanical edits, scaffolding, config wiring
- **default**: architectural decisions, tricky logic, non-obvious debugging

### Phase 2 — Execute (mix)

Execute tasks in priority order:

- keep changes small
- re-run lints/tests only for touched parts
- update context.json after each task

### Phase 3 — Verification + handoff (fast)

- Produce a final verification walkthrough.
- Include exact ports/URLs and one-click reproduction steps.
