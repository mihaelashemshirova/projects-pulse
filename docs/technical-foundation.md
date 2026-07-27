# Technical foundation

This document translates the product vision into an implementation model. It describes target architecture; the public alpha currently implements only part of it.

## Invariants

1. AI output is a proposal until a person approves it.
2. Every approved decision has an owner, source, timestamp, and history.
3. Rules are configurable data, not hard-coded job titles or workflows.
4. Context is compiled for a specific actor and task.
5. Permission filtering happens before relevance ranking.
6. Secrets and private artifacts are excluded before context leaves the device.
7. Personal working preferences belong to the individual.
8. Local operation does not require cloud sync.

## Core model

```mermaid
erDiagram
    ORGANIZATION ||--o{ TEAM : contains
    ORGANIZATION ||--o{ ROLE : defines
    ORGANIZATION ||--o{ RULE : governs
    ORGANIZATION ||--o{ PROJECT : owns
    PERSON ||--o{ MEMBERSHIP : has
    TEAM ||--o{ MEMBERSHIP : includes
    ROLE ||--o{ MEMBERSHIP : grants
    PROJECT ||--o{ PROJECT_MEMBER : includes
    PROJECT ||--o{ PHASE : progresses_through
    PROJECT ||--o{ ENTITY : remembers
    PROJECT ||--o{ PROPOSAL : reviews
    PROJECT ||--o{ RULE : specializes
    ENTITY ||--o{ RELATION : connects
    PROPOSAL ||--o| ENTITY : becomes
```

### Organization primitives

- **Organization** — security and working boundary.
- **Team** — configurable group; teams may be nested later.
- **Person** — identity plus privately controlled working preferences.
- **Role** — custom bundle of responsibilities and capabilities.
- **Membership** — assigns a role in an organization or team.

No role name has built-in behavior. `Developer`, `Founder`, and `Medical Reviewer` are data created by the organization.

### Project intelligence

- **Project** — lifecycle, milestone, state, and visibility boundary.
- **Phase** — custom ordered stage with entry and exit criteria.
- **Entity** — idea, decision, task, risk, knowledge, goal, architecture item, or extension type.
- **Relation** — typed connection with provenance.
- **Proposal** — suggested change waiting for review.
- **Approval** — reviewer action, rationale, and resulting version.
- **Artifact reference** — file, conversation, commit, test, document, or external record.

### Rules

A rule carries:

- scope: organization, team, role, project, phase, task, or person;
- strength: mandatory or advisory;
- priority and conflict strategy;
- owner and approvers;
- version and effective dates;
- content safe to compile into AI context.

Mandatory parent rules cannot be weakened by a child scope. More specific advisory rules may override broader advisory rules when the organization allows it.

## First vertical workflow

```mermaid
stateDiagram-v2
    [*] --> IdeaDraft
    IdeaDraft --> ProposalPending: ask AI to plan
    ProposalPending --> ProposalRejected: reject
    ProposalPending --> ProposalDeferred: defer
    ProposalPending --> ApprovedTruth: approve
    ApprovedTruth --> Decision
    ApprovedTruth --> PlannedTask
    Decision --> [*]
    PlannedTask --> Ready
    Ready --> InProgress
    InProgress --> Review
    Review --> Done
```

The alpha must never create an approved decision or executable task merely because AI generated it.

## Context compilation pipeline

```text
request
→ actor and role resolution
→ permission filter
→ applicable mandatory rules
→ applicable advisory rules
→ approved project truth
→ task and phase relevance
→ sensitive-data filter
→ token-budget selection
→ human-readable preview
→ model adapter
```

The compiled package stores source identifiers and a hash so an agent result can be traced back to the exact context it received.

## Storage strategy

The prototype uses browser storage for UI experimentation. The target design separates:

- a local portable memory representation;
- an indexed application database;
- optional encrypted synchronization;
- model-provider adapters that never own canonical truth.

PostgreSQL in the current Prisma schema expresses the relational target. A local SQLite or embedded store can implement the same domain contracts for solo use.

## Delivery sequence

1. Trustworthy solo workflow.
2. Rule and role-aware context compiler.
3. Local persistence and migration.
4. Organization and team workspace.
5. Permissions, approvals, and audit history.
6. Tool integrations and optional sync.
7. Semantic graph layers and advanced navigation.
