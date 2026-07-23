# Projects Pulse

A local-first command center for people building many software projects with AI coding assistants.

Projects Pulse keeps the overview small and calm: **Overview**, **Focus**, and **Settings**. When a project has a Super Brain, its **Super Board** opens the deeper context: project memory, work board, architecture, and an interactive 3D knowledge graph.

> Early public alpha. The interaction model and storage format will evolve.

## Why it exists

Coding assistants are excellent inside one conversation, but decisions and context can fragment across projects and new chats. Projects Pulse makes each project easy to find; Super Brain gives it durable, human-approved memory that Codex and Claude Code can share.

## What is included

- **Projects Pulse** — Electron + React desktop app that scans folders locally.
- **Super Board** — Next.js project dashboard with Brain, Board, and Architecture views.
- **3D Brain** — interactive Three.js force graph with orbit, zoom, drag, labels, and camera flight.
- **Super Brain skill** — local project-memory workflow and helper scripts for Codex and Claude Code.
- **Fictional demo** — Nova Workspace, included only to demonstrate the interface.

## Privacy model

- Project scanning happens on your computer.
- Source files and personal project data are not included in this repository.
- Nothing is uploaded by default.
- AI suggestions are proposals; a human decides what becomes approved project truth.
- Secrets and environment files should never be copied into project memory.

See [docs/privacy.md](docs/privacy.md) for the current boundaries.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev:board
```

In a second terminal:

```bash
npm run dev:pulse
```

Use **Settings** in Projects Pulse to add one or more folders containing your projects. The public workspace layout lets Projects Pulse find Super Board automatically; a custom board path can also be stored in the app's local configuration.

## Verify

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Repository map

```text
apps/
  desktop/                 Projects Pulse
  super-board/             Super Board and 3D Brain
packages/
  super-brain-skill/       Persistent-memory workflow
docs/
  vision.md
  privacy.md
  roadmap.md
```

## Status

This repository publishes the concept early so other developers can inspect it, try it, and help shape it. It is not yet a polished end-user release. See the [roadmap](docs/roadmap.md) and [contribution guide](CONTRIBUTING.md).

## License

MIT
