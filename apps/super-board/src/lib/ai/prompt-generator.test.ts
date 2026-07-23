import { describe, expect, it } from "vitest";
import { demoProject } from "@/lib/demo-data";
import { retrieveKnowledge } from "./knowledge-retrieval";
import { generateTaskPrompt } from "./prompt-generator";

describe("Project Brain context", () => {
  it("retrieves only approved relevant knowledge", () => {
    const items = retrieveKnowledge(demoProject, { entityId: "task-context", area: "Agents" });
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => item.truthStatus === "approved")).toBe(true);
  });

  it("generates a focused Codex prompt", () => {
    const prompt = generateTaskPrompt(demoProject, "task-context");
    expect(prompt).toContain("ACCEPTANCE CRITERIA");
    expect(prompt).toContain("Do not change unrelated functionality");
    expect(prompt).toContain("Generate agent context");
  });
});
