import type { DiscussionSummary } from "./schemas";

export function summarizeDiscussion(title: string, messages: string[], area: string): DiscussionSummary {
  const detail = messages.join(" ").trim() || title;
  return {
    finalSummary: `The discussion clarified the intended outcome for “${title}” and separated the initial delivery from later enhancements. The next step is a small validated implementation plan with explicit success criteria.`,
    decisions: [{ type: "decision", title: `Scope ${title} to the first user outcome`, summary: `Deliver the smallest end-to-end version first; defer optional automation until usage validates it.`, area, rationale: detail.slice(0, 240) }],
    ideas: [],
    tasks: [{ type: "task", title: `Create implementation plan for ${title}`, summary: `Document the workflow, dependencies, acceptance criteria, required tests and rollout risks.`, area }],
    openQuestions: [{ type: "question", title: `How will we measure ${title}?`, summary: "Choose one behavioral success metric before implementation starts.", area }],
    risks: [{ type: "risk", title: `Unvalidated assumptions in ${title}`, summary: "The initial proposal may encode assumptions that have not yet been tested with users.", area }],
    rejectedAlternatives: [{ title: "Build the fully automated version first", reason: "It increases scope before the core user outcome is validated." }],
  };
}
