import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('projectsPulse', {
  scan: () => ipcRenderer.invoke('projects:scan'),
  chooseFolder: () => ipcRenderer.invoke('projects:choose-folder'),
  openProject: (path: string) => ipcRenderer.invoke('project:open', path),
  openInEditor: (path: string) => ipcRenderer.invoke('project:editor', path),
  createBrain: (path: string, name: string) => ipcRenderer.invoke('project:create-brain', path, name),
  openBrainDashboard: (path: string) => ipcRenderer.invoke('project:open-brain-dashboard', path),
  setCompact: (compact: boolean) => ipcRenderer.invoke('window:compact', compact),
  minimize: () => ipcRenderer.invoke('window:minimize'),
  close: () => ipcRenderer.invoke('window:close'),
});
