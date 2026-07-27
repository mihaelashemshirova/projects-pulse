"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { demoProject } from "@/lib/demo-data";
import type { BrainProposal, EntityType, ProjectData, ProjectEntity, WorkStatus } from "@/lib/domain";
import { proposeIdeaPlan, reviewBrainProposal } from "@/lib/workflows/project-lifecycle";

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
      setProject((current) => proposeIdeaPlan(current, id));
    },
    reviewProposal(id, action) {
      setProject((current) => reviewBrainProposal(current, id, action));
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
