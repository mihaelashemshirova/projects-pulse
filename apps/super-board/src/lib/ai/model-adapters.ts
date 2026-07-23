import type { ContextPackage, ModelTarget } from "./context-compiler";

const bullets = (items: { title: string; summary: string }[]) => items.length ? items.map((item) => `- ${item.title}: ${item.summary}`).join("\n") : "- None retrieved";

function canonical(context: ContextPackage) {
  return `PROJECT\n${context.project.name} — ${context.project.description}\nMilestone: ${context.project.milestone}\n\nOBJECTIVE\n${context.objective}\n\nAPPROVED DECISIONS\n${bullets(context.decisions)}\n\nARCHITECTURE & CONSTRAINTS\n${bullets([...context.architecture, ...context.constraints])}\n\nKNOWN RISKS\n${bullets(context.risks)}\n\nRELEVANT FILES\n${context.relevantFiles.length ? context.relevantFiles.map((file) => `- ${file}`).join("\n") : "- None known"}`;
}

export function renderForModel(context: ContextPackage, model: ModelTarget): string {
  const body = canonical(context);
  if (model === "codex") return `${body}\n\nCODEX WORKING RULES\n- Inspect the repository before editing.\n- Make the smallest cohesive change that satisfies the objective.\n- Do not change unrelated functionality.\n- Run relevant type checks, linting, and tests.\n- Finish with files changed, tests run, results, risks, and proposed Project Brain updates.`;
  if (model === "claude") return `<project_context>\n${body}\n</project_context>\n\nThink through architecture and tradeoffs explicitly. Separate observations, recommendations, and assumptions. Return proposed canonical updates as structured JSON.`;
  return `${body}\n\nReturn a concise result and clearly label assumptions, unresolved questions, and proposed knowledge updates.`;
}
