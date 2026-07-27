import { describe, expect, it } from "vitest";
import {
  compileAdaptiveContext,
  type ContextActor,
  type ContextItem,
  type ContextRule,
} from "./adaptive-context";

const actor: ContextActor = {
  personId: "person-1",
  organizationId: "org-1",
  teamIds: ["team-product"],
  roleIds: ["role-developer"],
  capabilities: ["code:read"],
  preferences: { detailLevel: "guided", oneNextAction: true },
};

const rules: ContextRule[] = [
  { id: "security", title: "Never expose secrets", content: "Do not include secrets.", strength: "mandatory", priority: 100, status: "approved", scope: { organizationId: "org-1" } },
  { id: "developer", title: "Code review", content: "Every change requires review.", strength: "advisory", priority: 20, status: "approved", scope: { organizationId: "org-1", roleId: "role-developer" } },
  { id: "marketing", title: "Brand voice", content: "Use the brand voice.", strength: "advisory", priority: 20, status: "approved", scope: { organizationId: "org-1", roleId: "role-marketing" } },
];

const items: ContextItem[] = [
  { id: "decision", kind: "decision", title: "Local-first", content: "Keep project data local.", projectId: "project-1", truthStatus: "approved", sensitivity: "internal", relevance: 10, tokenEstimate: 30 },
  { id: "draft", kind: "knowledge", title: "Unverified claim", content: "Draft content.", projectId: "project-1", truthStatus: "draft", sensitivity: "internal", relevance: 20, tokenEstimate: 10 },
  { id: "secret", kind: "file", title: "Restricted file", content: "Sensitive content.", projectId: "project-1", truthStatus: "approved", sensitivity: "restricted", relevance: 30, tokenEstimate: 20 },
  { id: "large", kind: "knowledge", title: "Large appendix", content: "Long content.", projectId: "project-1", truthStatus: "approved", sensitivity: "internal", relevance: 1, tokenEstimate: 500 },
];

describe("adaptive context compiler", () => {
  it("applies only rules matching the actor and scope", () => {
    const result = compileAdaptiveContext({ actor, projectId: "project-1", objective: "Implement a feature", tokenBudget: 300 }, rules, items);

    expect(result.mandatoryRules.map((rule) => rule.id)).toEqual(["security"]);
    expect(result.advisoryRules.map((rule) => rule.id)).toEqual(["developer"]);
    expect(result.advisoryRules.some((rule) => rule.id === "marketing")).toBe(false);
  });

  it("filters unapproved and restricted context before ranking", () => {
    const result = compileAdaptiveContext({ actor, projectId: "project-1", objective: "Implement a feature", tokenBudget: 300 }, rules, items);

    expect(result.items.map((item) => item.id)).toEqual(["decision"]);
    expect(result.excluded).toContainEqual({ id: "draft", reason: "unapproved" });
    expect(result.excluded).toContainEqual({ id: "secret", reason: "permission" });
  });

  it("respects the token budget and carries private presentation preferences", () => {
    const result = compileAdaptiveContext({ actor, projectId: "project-1", objective: "Implement a feature", tokenBudget: 90 }, rules, items);

    expect(result.items.some((item) => item.id === "large")).toBe(false);
    expect(result.excluded).toContainEqual({ id: "large", reason: "budget" });
    expect(result.audience).toEqual({ roleIds: ["role-developer"], detailLevel: "guided", oneNextAction: true });
    expect(result.estimatedTokens).toBeLessThanOrEqual(90);
  });
});
