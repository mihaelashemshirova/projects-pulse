"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { demoProject } from "@/lib/demo-data";
import type { BrainProposal, EntityType, ProjectData, ProjectEntity, WorkStatus } from "@/lib/domain";

interface ProjectContextValue {
  project: ProjectData;
  addIdea: (text: string) => ProjectEntity;
  addCapture: (input: { type: EntityType; title: string; summary: string; area: string }) => void;
  moveEntity: (id: string, status: WorkStatus) => void;
  convertIdea: (id: string) => void;
  reviewProposal: (id: string, action: "approved" | "rejected" | "deferred") => void;
  addProposals: (items: BrainProposal[]) => void;
  createProject: (name: string, description: string) => void;
  resetDemo: () => void;
}

const ProjectContext = createContext<ProjectContextValue | null>(null);
const storageKey = "project-brain-demo-v1";

function cloneDemo(): ProjectData {
  return JSON.parse(JSON.stringify(demoProject)) as ProjectData;
}

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [project, setProject] = useState<ProjectData>(cloneDemo);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (saved) {
      try { setProject(JSON.parse(saved) as ProjectData); } catch { window.localStorage.removeItem(storageKey); }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(storageKey, JSON.stringify(project));
  }, [project, hydrated]);

  const value = useMemo<ProjectContextValue>(() => ({
    project,
    addIdea(text) {
      const clean = text.trim();
      const title = clean.split(/[.!?]/)[0].slice(0, 64) || "Untitled idea";
      const lowered = clean.toLowerCase();
      const area = lowered.includes("food") || lowered.includes("meal") ? "Nutrition" : lowered.includes("workout") || lowered.includes("health") ? "Fitness" : lowered.includes("login") ? "Authentication" : "Product";
      const idea: ProjectEntity = { id: `idea-${Date.now()}`, type: "idea", title, summary: clean, area, truthStatus: "draft", workStatus: "Ideas", priority: "Medium", source: "Quick capture", updatedAt: new Date().toISOString(), tags: ["new"] };
      setProject((current) => ({ ...current, entities: [idea, ...current.entities] }));
      return idea;
    },
    addCapture(input) {
      const entity: ProjectEntity = {
        id: `${input.type}-${Date.now()}`,
        type: input.type,
        title: input.title.trim(),
        summary: input.summary.trim() || input.title.trim(),
        area: input.area.trim() || "Product",
        truthStatus: "draft",
        workStatus: input.type === "task" ? "Planned" : input.type === "idea" ? "Ideas" : undefined,
        priority: input.type === "task" || input.type === "idea" ? "Medium" : undefined,
        source: "Human capture",
        updatedAt: new Date().toISOString(),
        tags: ["captured"],
      };
      setProject((current) => ({ ...current, entities: [entity, ...current.entities] }));
    },
    moveEntity(id, status) {
      setProject((current) => ({ ...current, entities: current.entities.map((item) => item.id === id ? { ...item, workStatus: status, updatedAt: new Date().toISOString() } : item) }));
    },
    convertIdea(id) {
      setProject((current) => {
        const source = current.entities.find((item) => item.id === id);
        if (!source) return current;
        const feature: ProjectEntity = { ...source, id: `feature-${Date.now()}`, type: "feature", title: source.title, summary: source.summary, truthStatus: "suggested", workStatus: "Planned", source: `Converted from ${source.title}` };
        const task: ProjectEntity = { id: `task-${Date.now()}`, type: "task", title: `Plan ${source.title}`, summary: `Validate scope, dependencies and delivery plan for ${source.title}.`, area: source.area, truthStatus: "suggested", workStatus: "Ready", priority: source.priority, source: `AI plan for ${source.title}`, updatedAt: new Date().toISOString(), objective: `Create an implementation-ready plan for ${source.title}.`, acceptanceCriteria: ["Scope is explicit", "Dependencies are identified", "Risks and tests are documented"], tests: ["Define during technical planning"], dependencies: [] };
        return { ...current, entities: [feature, task, ...current.entities.map((item) => item.id === id ? { ...item, workStatus: "Planned" as WorkStatus } : item)], proposals: [{ id: `proposal-${Date.now()}`, type: "feature", title: `Approve feature: ${source.title}`, summary: "AI converted this idea into a feature and initial planning task.", source: source.title, area: source.area, createdAt: new Date().toISOString(), status: "pending" }, ...current.proposals] };
      });
    },
    reviewProposal(id, action) {
      setProject((current) => {
        const proposal = current.proposals.find((item) => item.id === id);
        const proposals = current.proposals.map((item) => item.id === id ? { ...item, status: action } : item);
        if (!proposal || action !== "approved") return { ...current, proposals };
        const exists = current.entities.some((item) => item.title === proposal.title);
        const entity: ProjectEntity = { id: `brain-${Date.now()}`, type: proposal.type, title: proposal.title, summary: proposal.summary, area: proposal.area, truthStatus: "approved", source: proposal.source, updatedAt: new Date().toISOString() };
        return { ...current, proposals, entities: exists ? current.entities : [entity, ...current.entities] };
      });
    },
    addProposals(items) { setProject((current) => ({ ...current, proposals: [...items, ...current.proposals] })); },
    createProject(name, description) { setProject({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""), name, description, milestone: "Define your first milestone", entities: [], proposals: [], activity: [] }); },
    resetDemo() { setProject(cloneDemo()); }
  }), [project]);

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (!context) throw new Error("useProject must be used within ProjectProvider");
  return context;
}
