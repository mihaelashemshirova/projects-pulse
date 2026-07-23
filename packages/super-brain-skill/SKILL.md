---
name: super-brain
description: Create, load, and maintain persistent local project memory across Codex and Claude Code chats. Use when starting a meaningful new project, when the user says Super Brain or супер мозък, when resuming work in a project with a .superbrain directory, or when decisions, next steps, constraints, architecture, and open questions from a conversation should survive future chats.
---

# Super Brain

Treat `.superbrain/` as the project's durable, human-approved memory. Treat chat history as discussion, not canonical truth.

## Start

1. Resolve the project root from the Git root or current working directory.
2. If `.superbrain/manifest.json` exists, read:
   - `overview.md`
   - `decisions.md`
   - `next-steps.md`
   - `open-questions.md`
   - `architecture.md`
   - `inbox.md`
3. Briefly state that Super Brain is loaded and mention the current next step and unresolved questions when present.
4. If Super Brain is missing:
   - When explicitly invoked, initialize it.
   - When a normal conversation is clearly creating a durable project, ask once: `Искаш ли да създам Super Brain за този проект?`
   - Do not suggest it for temporary scripts, throwaway investigations, generated artifacts, or empty folders.

Initialize with:

```powershell
node "<skill-directory>\scripts\super-brain.mjs" init "<project-root>" "<project-name>"
```

Use the actual directory containing this `SKILL.md` for `<skill-directory>`.

## Maintain memory

- Keep `overview.md` concise: purpose, audience, value, scope, and current state.
- Record accepted choices in `decisions.md` with date, decision, reason, and consequences.
- Keep `next-steps.md` actionable and ordered. Maintain one clearly marked current next step.
- Put unresolved choices in `open-questions.md`.
- Put stable technical structure and integrations in `architecture.md`.
- Put conclusions from the current chat in `inbox.md` first unless the user explicitly approves them as canonical.
- Never copy secrets, tokens, passwords, `.env` values, or sensitive transcript content into Super Brain.
- Never replace a user-approved decision silently. Add a proposal to the Inbox when new information conflicts.
- Prefer short summaries and links to project files over copying large text.

## End meaningful work

When the conversation produces a decision, direction change, discovered constraint, or concrete next step:

1. Summarize the proposed memory update.
2. Append it to `inbox.md` with date, source (`Codex` or `Claude Code`), type, and status `pending`.
3. Tell the user what was captured.
4. Move content into canonical files only after explicit approval.

Do not create Inbox noise for routine edits, formatting, or facts already present.

## Context handoff

For a new or resumed chat, generate a compact handoff with:

```powershell
node "<skill-directory>\scripts\super-brain.mjs" context "<project-root>"
```

Use the output as grounding context, then inspect detailed Brain files only when needed.

## Status

Inspect without changing files:

```powershell
node "<skill-directory>\scripts\super-brain.mjs" status "<project-root>"
```
