# Projects Pulse

An adaptive, local-first workspace where people and AI build and maintain projects together.

Projects Pulse starts as a calm command center for solo builders working across many projects. Its larger vision is an **AI-native project environment** for individuals and teams: one place where ideas, discussions, decisions, delivery, rules, roles, and durable project knowledge remain connected throughout the project lifecycle.

> Early public alpha. The repository contains a working prototype and a broader product vision. Features described as vision or roadmap are not all implemented yet.

## The problem

AI already participates in real work, but usually through disconnected chats and tools. Important context is scattered across conversations, task trackers, documentation, repositories, and individual team members. When a new chat begins—or a project changes hands—the reasoning behind previous decisions is easily lost.

Traditional team environments use combinations of Jira, Confluence, source control, and meetings. These remain useful, but they were not designed around AI as a continuous project participant. Projects Pulse explores what the working environment could become when AI is integrated openly, safely, and deliberately.

## The idea

A project moves through a connected lifecycle:

```text
Idea → Discussion → Decision → Planning → Development
→ Testing → Release → Maintenance → Further evolution
```

For a solo builder, AI can act as a thinking partner, organizer, explainer, and implementation assistant.

For a team, AI can help synthesize perspectives, detect missing context, explain consequences, prepare work, and route relevant information. It supports decisions; it does not own them. A named person remains responsible for every consequential decision and action.

## The connected system

### Projects Pulse

The portfolio-level view. It answers:

- What projects exist?
- Which projects need attention?
- What changed recently?
- What is blocked?
- What is the next useful action?

The desktop interface deliberately stays small: **Overview**, **Focus**, and **Settings**.

### Super Brain

Durable project memory that connects:

- the original idea and evolving goals;
- discussions and proposals;
- approved decisions and their reasoning;
- architecture and constraints;
- tasks, code, tests, bugs, and releases;
- current phase and project state;
- people, roles, responsibilities, and ownership;
- organizational and project-specific rules.

AI conclusions enter an Inbox as proposals. People decide what becomes approved project truth.

### Super Board

The deeper project workspace. It brings together the project dashboard, Brain, delivery Board, Architecture, review queue, and an interactive 3D knowledge graph.

## Adaptive organizations—not fixed templates

Projects Pulse does not prescribe one company structure. It provides building blocks that each person, team, or organization can configure.

Teams can create their own:

- roles and responsibilities;
- approval rights and permissions;
- security, coding, design, marketing, and communication rules;
- working protocols and definitions of done;
- project phases and workflows;
- shared knowledge;
- AI instructions and boundaries.

A role can be anything the organization needs: Developer, UX Researcher, Medical Reviewer, Founder, Game Designer, AI Agent Supervisor, or a role unique to that team.

Templates may help teams start, but they never become mandatory structure.

## Role-aware and person-aware assistance

The same approved project truth can be presented differently according to the work being done:

- managers receive risks, dependencies, ownership, and decision context;
- junior contributors receive more explanation and onboarding context;
- experienced specialists receive concise domain-specific information;
- UX, engineering, marketing, and operations receive only what is relevant to their work.

The workspace can also support different attention and learning preferences—for example, one clear next action, smaller task steps, interruption recovery, or reduced information density. These adaptations must be voluntary and private, not tools for employers to diagnose or monitor people.

## Rules and context engine

Rules can be scoped to an organization, team, role, project, phase, or task. Each rule can carry an owner, priority, version, approval state, and whether it is mandatory or advisory.

Super Brain may know the whole project, but an AI session should receive only the context required for the current person and task:

```text
person + role + task + project phase
+ applicable rules + approved decisions + required files
= focused AI context
```

This reduces noise, protects sensitive information, lowers token usage, and keeps AI output aligned with the way the team actually works.

## What exists in this alpha

- **Projects Pulse** — Electron + React desktop app that scans folders locally.
- **Super Board** — Next.js project dashboard with Brain, Board, and Architecture views.
- **3D Brain** — interactive Three.js force graph with orbit, zoom, drag, labels, and camera flight.
- **Super Brain skill** — local project-memory workflow and helper scripts for Codex and Claude Code.
- **Fictional demo** — Nova Workspace, included only to demonstrate the interface.

See the [full vision](docs/vision.md) and [roadmap](docs/roadmap.md) for the distinction between the current prototype and the planned platform.

## Privacy model

- Project scanning happens on your computer.
- Source files and personal project data are not included in this repository.
- Nothing is uploaded by default.
- AI suggestions are proposals; a human decides what becomes approved project truth.
- Secrets and environment files should never be copied into project memory.
- Personal adaptation settings should remain private and controlled by the individual.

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

Use **Settings** in Projects Pulse to add one or more folders containing your projects.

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

This repository publishes the concept early so developers, designers, managers, and teams can inspect it, challenge it, and help shape it. It is not yet a polished end-user release.

## License

MIT
