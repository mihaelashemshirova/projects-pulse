export type EntityType = "idea" | "feature" | "task" | "decision" | "knowledge" | "architecture" | "risk" | "question" | "goal";
export type TruthStatus = "draft" | "suggested" | "approved" | "superseded" | "rejected" | "archived";
export type WorkStatus = "Ideas" | "Planned" | "Ready" | "In Progress" | "Review" | "Done" | "Future" | "Blocked";
export type Priority = "Low" | "Medium" | "High" | "Critical";

export interface ProjectEntity {
  id: string;
  type: EntityType;
  title: string;
  summary: string;
  area: string;
  truthStatus: TruthStatus;
  workStatus?: WorkStatus;
  priority?: Priority;
  agent?: string;
  dependencies?: string[];
  source: string;
  updatedAt: string;
  tags?: string[];
  objective?: string;
  acceptanceCriteria?: string[];
  tests?: string[];
  files?: string[];
}

export interface BrainProposal {
  id: string;
  type: EntityType;
  title: string;
  summary: string;
  source: string;
  area: string;
  createdAt: string;
  status: "pending" | "approved" | "rejected" | "deferred";
  sourceEntityId?: string;
  proposedEntities?: Array<{
    type: EntityType;
    title: string;
    summary: string;
    area: string;
    workStatus?: WorkStatus;
    priority?: Priority;
    objective?: string;
    acceptanceCriteria?: string[];
    tests?: string[];
    dependencies?: string[];
  }>;
}

export interface AgentActivity {
  id: string;
  agent: string;
  action: string;
  target: string;
  time: string;
  status: "completed" | "running" | "waiting";
}

export interface ProjectData {
  id: string;
  name: string;
  description: string;
  milestone: string;
  entities: ProjectEntity[];
  proposals: BrainProposal[];
  activity: AgentActivity[];
}
