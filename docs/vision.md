# Product vision

## An AI-native project environment

Projects Pulse explores how project work changes when AI becomes an explicit, continuous, and accountable participant.

The platform is not intended to hide AI use or treat it as an occasional shortcut. AI is already part of modern work. The useful question is how to integrate it so that knowledge survives conversations, people remain responsible, and teams can shape the system around their real way of working.

Projects Pulse is the quiet portfolio surface. Super Board is the deep project surface. Super Brain is the durable memory and context layer connecting them.

## One lifecycle, different scales

Solo builders and teams move through similar project stages:

```text
Idea → Exploration → Discussion → Decision → Planning
→ Development → Testing → Release → Maintenance → Evolution
```

The scale and distribution of responsibility differ, but the need for context, traceable decisions, and clear next actions remains.

### Solo work

A person can use AI to explore an idea, compare options, make decisions, build, test, release, and maintain a product. The system preserves continuity across new chats and multiple projects without forcing the person to reconstruct the entire history.

### Team work

Different people can explore parts of a problem with AI. The platform can summarize proposals, reveal conflicts, connect them to existing constraints, and prepare them for a team decision. AI assists with reasoning and execution; the responsible people approve decisions and own outcomes.

## Three connected surfaces

### Projects Pulse

The portfolio view answers:

1. What projects exist?
2. Which ones need attention?
3. What changed?
4. What is blocked?
5. Where is the durable context?

### Super Board

The project workspace connects:

- **Project** — current state, phase, milestone, and signals.
- **Brain** — approved knowledge, ideas, decisions, questions, and risks.
- **Board** — delivery work, ownership, and dependencies.
- **Architecture** — systems and the project knowledge linked to them.

### Super Brain

The memory layer understands project history, approved decisions, active work, participants, roles, rules, architecture, open questions, and current state.

Chat conclusions are not automatically canonical. AI-generated conclusions enter an Inbox as proposals. A person approves, rejects, changes, or defers them.

## Adaptable by design

The platform supplies structure primitives, not a universal company structure.

An organization can define:

- custom teams and roles;
- responsibilities and decision rights;
- permissions and approval paths;
- security and privacy requirements;
- coding, design, marketing, and communication standards;
- work protocols and definitions of done;
- project-specific rules and exceptions;
- AI instructions and boundaries.

Roles are not limited to a built-in list. A team may create any role its domain requires and attach relevant responsibilities, knowledge, permissions, rules, and presentation preferences.

Rules can apply at several levels:

```text
Organization
└── Team
    └── Role
        └── Project
            └── Phase
                └── Task
```

Each rule can have an owner, scope, priority, version, approval status, and mandatory or advisory strength. The system must make conflicts visible and enforce the organization's declared precedence model.

## Focused AI context

Super Brain can contain broad project knowledge, but no AI session should receive everything.

The context engine compiles the smallest useful package from:

```text
person + role + task + project phase
+ applicable rules + approved decisions + required artifacts
```

This makes assistance more relevant, reduces token use, and limits exposure of unrelated or sensitive information.

## Human and role awareness

The system can adapt information to a person's role, experience, and chosen working preferences:

- concise strategic summaries for a manager;
- detailed explanations and onboarding context for a junior contributor;
- focused domain information for specialists;
- one clear next action and interruption recovery for people who benefit from reduced cognitive load.

Personal adaptations must be voluntary, transparent, and privately controlled. They must not become covert employee diagnosis, ranking, or surveillance.

## Knowledge as a navigable space

The long-term Brain behaves like a map with levels of detail. Zooming inward can reveal projects, features, tasks, conversations, files, generated code, and commits.

The visual experience serves comprehension. A beautiful graph is valuable only when it helps people understand relationships, history, ownership, and consequences.

## Product principles

1. AI proposes; people approve and remain accountable.
2. Project truth is durable, inspectable, and traceable.
3. Organizations define their own roles, rules, and workflows.
4. Context is selected, not dumped.
5. Local-first and private by default.
6. Personal adaptation belongs to the individual.
7. Visual complexity must improve understanding.
8. The platform supports existing tools and can gradually connect or replace fragmented workflows.

The aim is not another task tracker. It is infrastructure for building an organization's own way of working with AI.
