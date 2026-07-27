import { describe, expect, it } from "vitest";
import { demoProject } from "@/lib/demo-data";
import { proposeIdeaPlan, reviewBrainProposal } from "./project-lifecycle";

const clone = () => structuredClone(demoProject);
const now = new Date("2026-07-27T10:00:00Z");

describe("project lifecycle", () => {
  it("keeps AI output pending instead of creating project truth", () => {
    const project = clone();
    const next = proposeIdeaPlan(project, "idea-timeline", now);

    expect(next.proposals[0].status).toBe("pending");
    expect(next.proposals[0].proposedEntities).toHaveLength(2);
    expect(next.entities.filter((item) => item.source.startsWith("AI plan"))).toHaveLength(0);
  });

  it("creates approved entities only after human approval", () => {
    const proposed = proposeIdeaPlan(clone(), "idea-timeline", now);
    const approved = reviewBrainProposal(proposed, proposed.proposals[0].id, "approved", now);

    expect(approved.proposals[0].status).toBe("approved");
    expect(approved.entities.some((item) => item.type === "feature" && item.title === "Decision timeline")).toBe(true);
    expect(approved.entities.some((item) => item.type === "task" && item.title === "Plan Decision timeline")).toBe(true);
    expect(
      approved.entities
        .filter((item) => ["feature", "task"].includes(item.type) && item.title.includes("Decision timeline"))
        .every((item) => item.truthStatus === "approved"),
    ).toBe(true);
    expect(approved.entities.find((item) => item.id === "idea-timeline")?.truthStatus).toBe("draft");
  });

  it("does not materialize rejected proposals", () => {
    const proposed = proposeIdeaPlan(clone(), "idea-timeline", now);
    const rejected = reviewBrainProposal(proposed, proposed.proposals[0].id, "rejected", now);

    expect(rejected.proposals[0].status).toBe("rejected");
    expect(rejected.entities.some((item) => item.type === "task" && item.title === "Plan Decision timeline")).toBe(false);
  });

  it("does not create duplicate pending plans", () => {
    const first = proposeIdeaPlan(clone(), "idea-timeline", now);
    const second = proposeIdeaPlan(first, "idea-timeline", now);

    expect(second.proposals.filter((item) => item.sourceEntityId === "idea-timeline" && item.status === "pending")).toHaveLength(1);
  });
});
