import type { ProjectData, ProjectEntity } from "@/lib/domain";

export type AgentRole = "product-manager" | "architect" | "developer" | "reviewer" | "researcher";
export type ModelTarget = "generic" | "codex" | "claude";

export interface ContextPackage {
  project: { name: string; description: string; milestone: string };
  objective: string;
  goals: ProjectEntity[];
  decisions: ProjectEntity[];
  architecture: ProjectEntity[];
  constraints: ProjectEntity[];
  relatedWork: ProjectEntity[];
  risks: ProjectEntity[];
  openQuestions: ProjectEntity[];
  relevantFiles: string[];
}

export function compileContext(project: ProjectData, objective: string, knowledge: ProjectEntity[], task?: ProjectEntity): ContextPackage {
  const all = task ? [task, ...knowledge.filter((item) => item.id !== task.id)] : knowledge;
  return {
    project: { name: project.name, description: project.description, milestone: project.milestone }, objective,
    goals: all.filter((item) => item.type === "goal"),
    decisions: all.filter((item) => item.type === "decision"),
    architecture: all.filter((item) => item.type === "architecture"),
    constraints: all.filter((item) => item.type === "knowledge"),
    relatedWork: all.filter((item) => ["task", "feature", "idea"].includes(item.type)),
    risks: all.filter((item) => item.type === "risk"),
    openQuestions: all.filter((item) => item.type === "question"),
    relevantFiles: [...new Set(all.flatMap((item) => item.files ?? []))],
  };
}

export function adaptForRole(context: ContextPackage, role: AgentRole): ContextPackage {
  if (role === "developer") return { ...context, goals: context.goals.slice(0, 1), openQuestions: context.openQuestions.slice(0, 2) };
  if (role === "architect") return { ...context, relatedWork: context.relatedWork.slice(0, 5) };
  if (role === "reviewer") return { ...context, goals: [], openQuestions: context.openQuestions.slice(0, 3) };
  if (role === "researcher") return { ...context, relevantFiles: [], architecture: context.architecture.slice(0, 2) };
  return { ...context, relevantFiles: context.relevantFiles.slice(0, 4) };
}
