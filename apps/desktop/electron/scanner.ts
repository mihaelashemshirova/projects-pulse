import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ignored = new Set(['node_modules', '.git', '.superbrain', 'dist', 'build', 'output', '.next', '.venv', 'vendor', 'target']);
const projectMarkers = new Set(['.superbrain', 'package.json', 'pyproject.toml', 'requirements.txt', 'Cargo.toml', 'go.mod', 'pubspec.yaml', 'composer.json', 'CLAUDE.md', 'AGENTS.md']);

export interface ScannedProject {
  id: string;
  name: string;
  path: string;
  branch: string;
  changedFiles: number;
  lastCommit: string;
  lastCommitAt: string;
  language: string;
  state: 'active' | 'waiting' | 'paused' | 'done';
  nextStep: string;
  favorite: boolean;
  hasBrain: boolean;
}

async function git(cwd: string, args: string[]): Promise<string> {
  try {
    const { stdout } = await execFileAsync('git', ['-C', cwd, ...args], {
      windowsHide: true,
      timeout: 5000,
      maxBuffer: 1024 * 1024,
    });
    return stdout.trim();
  } catch {
    return '';
  }
}

async function detectLanguage(projectPath: string): Promise<string> {
  const indicators: Array<[string, string]> = [
    ['package.json', 'TypeScript'], ['pyproject.toml', 'Python'], ['requirements.txt', 'Python'],
    ['Cargo.toml', 'Rust'], ['go.mod', 'Go'], ['pubspec.yaml', 'Dart'], ['composer.json', 'PHP'],
  ];
  for (const [file, language] of indicators) {
    try { await fs.access(path.join(projectPath, file)); return language; } catch { /* continue */ }
  }
  return 'Project';
}

async function findRepos(root: string, depth = 0): Promise<string[]> {
  if (depth > 4) return [];
  try {
    const entries = await fs.readdir(root, { withFileTypes: true });
    const names = new Set(entries.map((entry) => entry.name));
    let isGit = false;
    if (entries.some((entry) => entry.name === '.git')) {
      try {
        await fs.access(path.join(root, '.git', 'HEAD'));
        isGit = true;
      } catch { /* Ignore empty or incomplete .git directories. */ }
    }
    if (isGit) return [root];
    const isProject = isGit || [...projectMarkers].some((marker) => names.has(marker));
    const current = isProject ? [root] : [];
    const nested = entries
      .filter((entry) => entry.isDirectory() && !ignored.has(entry.name) && !entry.name.startsWith('.'))
      .map((entry) => findRepos(path.join(root, entry.name), depth + 1));
    return [...current, ...(await Promise.all(nested)).flat()];
  } catch {
    return [];
  }
}

export async function scanRoots(roots: string[]): Promise<ScannedProject[]> {
  const repoPaths = [...new Set((await Promise.all(roots.map((root) => findRepos(root)))).flat())];
  const projects = await Promise.all(repoPaths.map(async (repoPath) => {
    const [branch, status, log, language, hasBrain] = await Promise.all([
      git(repoPath, ['branch', '--show-current']),
      git(repoPath, ['status', '--porcelain']),
      git(repoPath, ['log', '-1', '--format=%s%x1f%cI']),
      detectLanguage(repoPath),
      fs.access(path.join(repoPath, '.superbrain', 'manifest.json')).then(() => true).catch(() => false),
    ]);
    const [lastCommit = 'No commits yet', lastCommitAt = ''] = log.split('\u001f');
    const age = lastCommitAt ? Date.now() - new Date(lastCommitAt).getTime() : Number.POSITIVE_INFINITY;
    const state = age < 1000 * 60 * 60 * 24 * 14 ? 'active' : age < 1000 * 60 * 60 * 24 * 60 ? 'waiting' : 'paused';
    return {
      id: Buffer.from(repoPath).toString('base64url'),
      name: path.basename(repoPath), path: repoPath, branch: branch || 'local',
      changedFiles: status ? status.split(/\r?\n/).length : 0,
      lastCommit: log ? lastCommit : 'Local project', lastCommitAt, language, state,
      nextStep: '', favorite: false, hasBrain,
    } satisfies ScannedProject;
  }));
  return projects.sort((a, b) => (b.lastCommitAt || '').localeCompare(a.lastCommitAt || ''));
}
