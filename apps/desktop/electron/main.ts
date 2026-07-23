import { app, BrowserWindow, dialog, ipcMain, Menu, nativeImage, shell, Tray } from 'electron';
import { spawn } from 'node:child_process';
import { promises as fs } from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { scanRoots } from './scanner';
import { createSuperBrain } from './superbrain';

let mainWindow: BrowserWindow | null = null;
let tray: Tray | null = null;
let quitting = false;
const configPath = () => path.join(app.getPath('userData'), 'config.json');

interface AppConfig {
  roots: string[];
  brainDashboardPath?: string;
}

async function getConfig(): Promise<AppConfig> {
  try { return JSON.parse(await fs.readFile(configPath(), 'utf8')) as AppConfig; }
  catch { return { roots: [] }; }
}

async function getRoots(): Promise<string[]> {
  return (await getConfig()).roots ?? [];
}

async function saveRoots(roots: string[]): Promise<void> {
  await fs.mkdir(path.dirname(configPath()), { recursive: true });
  await fs.writeFile(configPath(), JSON.stringify({ ...(await getConfig()), roots }, null, 2), 'utf8');
}

function isPortOpen(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host: '127.0.0.1', port });
    socket.setTimeout(500);
    socket.once('connect', () => { socket.destroy(); resolve(true); });
    socket.once('timeout', () => { socket.destroy(); resolve(false); });
    socket.once('error', () => resolve(false));
  });
}

async function waitForPort(port: number): Promise<void> {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    if (await isPortOpen(port)) return;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error('Super Brain dashboard did not start.');
}

async function openBrainDashboard(projectPath: string): Promise<void> {
  const port = 3000;
  if (!(await isPortOpen(port))) {
    const dashboardPath = (await getConfig()).brainDashboardPath
      ?? path.resolve(app.getAppPath(), '..', 'super-board');
    await fs.access(path.join(dashboardPath, 'package.json'));
    const commandProcessor = process.env.ComSpec ?? 'C:\\Windows\\System32\\cmd.exe';
    const child = spawn(commandProcessor, [
      '/d',
      '/s',
      '/c',
      `npm.cmd run dev -- --hostname 127.0.0.1 --port ${port}`,
    ], {
      cwd: dashboardPath,
      detached: true,
      windowsHide: true,
      stdio: 'ignore',
    });
    child.unref();
    await waitForPort(port);
  }
  await shell.openExternal(`http://localhost:${port}/?project=${encodeURIComponent(projectPath)}`);
}

async function result() {
  const roots = await getRoots();
  return { projects: await scanRoots(roots), roots, scannedAt: new Date().toISOString() };
}

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1180, height: 780, minWidth: 390, minHeight: 560,
    frame: false, transparent: false, backgroundColor: '#f5f4ef',
    titleBarStyle: 'hidden', show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false },
  });
  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) void mainWindow.loadURL(devUrl); else void mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  mainWindow.once('ready-to-show', () => mainWindow?.show());
  mainWindow.on('close', (event) => { if (!quitting) { event.preventDefault(); mainWindow?.hide(); } });
}

app.whenReady().then(() => {
  createWindow();
  tray = new Tray(nativeImage.createEmpty());
  tray.setToolTip('Projects Pulse');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Open Projects Pulse', click: () => mainWindow?.show() },
    { label: 'Quit', click: () => { quitting = true; app.quit(); } },
  ]));
  tray.on('double-click', () => mainWindow?.show());
});

ipcMain.handle('projects:scan', result);
ipcMain.handle('projects:choose-folder', async () => {
  const selection = await dialog.showOpenDialog({ properties: ['openDirectory'], title: 'Choose a folder with projects' });
  if (!selection.canceled && selection.filePaths[0]) {
    const roots = [...new Set([...(await getRoots()), selection.filePaths[0]])];
    await saveRoots(roots);
  }
  return result();
});
ipcMain.handle('project:open', (_event, projectPath: string) => shell.openPath(projectPath));
ipcMain.handle('project:editor', (_event, projectPath: string) => shell.openExternal(`vscode://file/${projectPath.replaceAll('\\', '/')}`));
ipcMain.handle('project:create-brain', async (_event, projectPath: string, projectName: string) => {
  await createSuperBrain(projectPath, projectName);
  return result();
});
ipcMain.handle('project:open-brain-dashboard', (_event, projectPath: string) => openBrainDashboard(projectPath));
ipcMain.handle('window:compact', (_event, compact: boolean) => {
  if (!mainWindow) return;
  mainWindow.setAlwaysOnTop(compact);
  mainWindow.setResizable(!compact);
  mainWindow.setSize(compact ? 420 : 1180, compact ? 680 : 780, true);
});
ipcMain.handle('window:minimize', () => mainWindow?.minimize());
ipcMain.handle('window:close', () => mainWindow?.hide());

app.on('window-all-closed', () => { /* Keep the tray application alive. */ });
