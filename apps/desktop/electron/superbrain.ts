import { promises as fs } from 'node:fs';
import path from 'node:path';

function templates(projectName: string): Record<string, string> {
  return {
    'manifest.json': `${JSON.stringify({
      schemaVersion: 1,
      projectName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }, null, 2)}\n`,
    'overview.md': `# ${projectName}\n\n## Purpose\n\n_To be clarified._\n\n## Who it serves\n\n_To be clarified._\n\n## Value\n\n_To be clarified._\n\n## Scope\n\n_To be clarified._\n\n## Current state\n\nNew Super Brain created. Review and complete this overview.\n`,
    'decisions.md': '# Decisions\n\nCanonical, user-approved decisions live here.\n',
    'next-steps.md': '# Next Steps\n\n## Current\n\n- [ ] Clarify the project purpose and current state.\n\n## Later\n\n',
    'open-questions.md': '# Open Questions\n\n- What is the most important outcome for this project?\n',
    'architecture.md': '# Architecture\n\n## Components\n\n_To be documented._\n\n## Integrations\n\n_To be documented._\n\n## Constraints\n\n_To be documented._\n',
    'inbox.md': '# Brain Inbox\n\nNew conclusions wait here for human approval before becoming canonical.\n',
  };
}

export async function createSuperBrain(projectPath: string, projectName: string): Promise<void> {
  const resolvedProject = path.resolve(projectPath);
  const brainPath = path.join(resolvedProject, '.superbrain');
  await fs.mkdir(brainPath, { recursive: true });
  for (const [name, content] of Object.entries(templates(projectName))) {
    const target = path.join(brainPath, name);
    try {
      await fs.writeFile(target, content, { encoding: 'utf8', flag: 'wx' });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    }
  }
}
