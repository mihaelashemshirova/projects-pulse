import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const [, , command = 'status', rawRoot = process.cwd(), rawName] = process.argv;
const root = path.resolve(rawRoot);
const brain = path.join(root, '.superbrain');
const projectName = rawName || path.basename(root);

const files = {
  'manifest.json': JSON.stringify({
    schemaVersion: 1,
    projectName,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }, null, 2) + '\n',
  'overview.md': `# ${projectName}\n\n## Purpose\n\n_To be clarified._\n\n## Who it serves\n\n_To be clarified._\n\n## Value\n\n_To be clarified._\n\n## Scope\n\n_To be clarified._\n\n## Current state\n\nNew Super Brain created. Review and complete this overview.\n`,
  'decisions.md': '# Decisions\n\nCanonical, user-approved decisions live here.\n\n<!-- Template\n## YYYY-MM-DD — Decision title\n- Decision:\n- Reason:\n- Consequences:\n- Source:\n-->\n',
  'next-steps.md': '# Next Steps\n\n## Current\n\n- [ ] Clarify the project purpose and current state.\n\n## Later\n\n',
  'open-questions.md': '# Open Questions\n\n- What is the most important outcome for this project?\n',
  'architecture.md': '# Architecture\n\n## Components\n\n_To be documented._\n\n## Integrations\n\n_To be documented._\n\n## Constraints\n\n_To be documented._\n',
  'inbox.md': '# Brain Inbox\n\nNew conclusions wait here for human approval before becoming canonical.\n\n<!-- Template\n## YYYY-MM-DD — Title\n- Type: decision | next-step | constraint | architecture | question\n- Source: Codex | Claude Code | user\n- Status: pending\n- Proposal:\n- Evidence:\n-->\n',
};

async function exists(target) {
  try { await access(target); return true; } catch { return false; }
}

async function init() {
  await mkdir(brain, { recursive: true });
  const created = [];
  for (const [name, content] of Object.entries(files)) {
    const target = path.join(brain, name);
    if (await exists(target)) continue;
    await writeFile(target, content, 'utf8');
    created.push(name);
  }
  console.log(JSON.stringify({ ok: true, root, brain, created, alreadyExisted: created.length === 0 }, null, 2));
}

async function read(name) {
  try { return await readFile(path.join(brain, name), 'utf8'); } catch { return ''; }
}

async function status() {
  const present = await exists(path.join(brain, 'manifest.json'));
  const available = [];
  if (present) {
    for (const name of Object.keys(files)) if (await exists(path.join(brain, name))) available.push(name);
  }
  console.log(JSON.stringify({ present, root, brain, available }, null, 2));
  if (!present) process.exitCode = 2;
}

async function context() {
  if (!(await exists(path.join(brain, 'manifest.json')))) {
    console.error(`No Super Brain found at ${brain}`);
    process.exitCode = 2;
    return;
  }
  const sections = [
    ['OVERVIEW', await read('overview.md')],
    ['DECISIONS', await read('decisions.md')],
    ['NEXT STEPS', await read('next-steps.md')],
    ['OPEN QUESTIONS', await read('open-questions.md')],
    ['ARCHITECTURE', await read('architecture.md')],
    ['PENDING INBOX', await read('inbox.md')],
  ];
  console.log(`# SUPER BRAIN CONTEXT — ${projectName}\n`);
  for (const [title, content] of sections) {
    console.log(`## ${title}\n${content.trim().slice(0, 5000)}\n`);
  }
}

if (command === 'init') await init();
else if (command === 'status') await status();
else if (command === 'context') await context();
else {
  console.error('Usage: node super-brain.mjs <init|status|context> [project-root] [project-name]');
  process.exitCode = 1;
}
