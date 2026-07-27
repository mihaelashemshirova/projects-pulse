import type { BrainProposal, ProjectData, ProjectEntity, WorkStatus } from "@/lib/domain";

type ReviewAction = "approved" | "rejected" | "deferred";

const createId = (prefix: string, now: Date, index = 0) =>
  `${prefix}-${now.getTime()}${index ? `-${index}` : ""}`;

export function proposeIdeaPlan(project: ProjectData, ideaId: string, now = new Date()): ProjectData {
  const idea = project.entities.find((item) => item.id === ideaId && item.type === "idea");
  if (!idea) return project;

  const alreadyPending = project.proposals.some(
    (proposal) => proposal.sourceEntityId === ideaId && proposal.status === "pending",
  );
  if (alreadyPending) return project;

  const proposal: BrainProposal = {
    id: createId("proposal", now),
    type: "feature",
    title: `Plan: ${idea.title}`,
    summary: "AI prepared a feature and an implementation-planning task. Nothing becomes project truth before approval.",
    source: `AI plan from idea: ${idea.title}`,
    sourceEntityId: idea.id,
    area: idea.area,
    createdAt: now.toISOString(),
    status: "pending",
    proposedEntities: [
      {
        type: "feature",
        title: idea.title,
        summary: idea.summary,
        area: idea.area,
        workStatus: "Planned",
        priority: idea.priority,
      },
      {
        type: "task",
        title: `Plan ${idea.title}`,
        summary: `Validate scope, dependencies, risks, and delivery for ${idea.title}.`,
        area: idea.area,
        workStatus: "Ready",
        priority: idea.priority,
        objective: `Create an implementation-ready plan for ${idea.title}.`,
        acceptanceCriteria: [
          "Scope is explicit",
          "Dependencies are identified",
          "Risks and tests are documented",
        ],
        tests: ["Define the verification strategy during technical planning"],
        dependencies: [],
      },
    ],
  };

  return {
    ...project,
    entities: project.entities.map((item) =>
      item.id === ideaId ? { ...item, workStatus: "Planned" as WorkStatus, updatedAt: now.toISOString() } : item,
    ),
    proposals: [proposal, ...project.proposals],
  };
}

export function reviewBrainProposal(
  project: ProjectData,
  proposalId: string,
  action: ReviewAction,
  now = new Date(),
): ProjectData {
  const proposal = project.proposals.find((item) => item.id === proposalId);
  if (!proposal || proposal.status !== "pending") return project;

  const proposals = project.proposals.map((item) =>
    item.id === proposalId ? { ...item, status: action } : item,
  );
  if (action !== "approved") return { ...project, proposals };

  const candidates = proposal.proposedEntities?.length
    ? proposal.proposedEntities
    : [{ type: proposal.type, title: proposal.title, summary: proposal.summary, area: proposal.area }];

  const newEntities: ProjectEntity[] = candidates
    .filter((candidate) =>
      !project.entities.some(
        (entity) => entity.type === candidate.type && entity.title.toLowerCase() === candidate.title.toLowerCase(),
      ),
    )
    .map((candidate, index) => ({
      id: createId(candidate.type, now, index),
      type: candidate.type,
      title: candidate.title,
      summary: candidate.summary,
      area: candidate.area,
      truthStatus: "approved",
      workStatus: candidate.workStatus,
      priority: candidate.priority,
      source: proposal.source,
      updatedAt: now.toISOString(),
      objective: candidate.objective,
      acceptanceCriteria: candidate.acceptanceCriteria,
      tests: candidate.tests,
      dependencies: candidate.dependencies,
    }));

  return { ...project, proposals, entities: [...newEntities, ...project.entities] };
}
