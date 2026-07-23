export type ProjectState = 'active' | 'waiting' | 'paused' | 'done';

export interface Project {
  id: string;
  name: string;
  path: string;
  branch: string;
  changedFiles: number;
  lastCommit: string;
  lastCommitAt: string;
  language: string;
  state: ProjectState;
  nextStep: string;
  favorite: boolean;
  hasBrain: boolean;
}

export interface ScanResult {
  projects: Project[];
  roots: string[];
  scannedAt: string;
}

export interface ProjectsPulseApi {
  scan: () => Promise<ScanResult>;
  chooseFolder: () => Promise<ScanResult>;
  openProject: (path: string) => Promise<void>;
  openInEditor: (path: string) => Promise<void>;
  createBrain: (path: string, name: string) => Promise<ScanResult>;
  openBrainDashboard: (path: string) => Promise<void>;
  setCompact: (compact: boolean) => Promise<void>;
  minimize: () => Promise<void>;
  close: () => Promise<void>;
}
