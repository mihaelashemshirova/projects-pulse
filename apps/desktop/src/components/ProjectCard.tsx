import { ArrowUpRight, BrainCircuit, Code2, FolderOpen, GitBranch, Star } from 'lucide-react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
  favorite?: boolean;
  onToggleFavorite?: (projectId: string) => void;
  onCreateBrain?: (project: Project) => void;
}

const labels = { active: 'Active', waiting: 'Waiting', paused: 'Paused', done: 'Done' } as const;

function relativeTime(value: string): string {
  if (!value) return 'No activity';
  const minutes = Math.floor((Date.now() - new Date(value).getTime()) / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function ProjectCard({ project, compact = false, favorite = false, onToggleFavorite, onCreateBrain }: ProjectCardProps) {
  return (
    <article className={`project-card ${compact ? 'is-compact' : ''}`}>
      <div className="card-top">
        <div className={`status-dot ${project.state}`} aria-label={labels[project.state]} />
        <div className="project-title-wrap">
          <h3>{project.name}</h3>
          <span className={`state-label ${project.state}`}>{labels[project.state]}</span>
          {project.hasBrain && <span className="brain-badge"><BrainCircuit size={10} />Brain</span>}
        </div>
        {!compact && (
          <button
            className={`icon-button subtle favorite-button ${favorite ? 'selected' : ''}`}
            onClick={() => onToggleFavorite?.(project.id)}
            aria-label={favorite ? `Remove ${project.name} from Focus` : `Add ${project.name} to Focus`}
            aria-pressed={favorite}
          >
            <Star size={17} fill={favorite ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>
      <p className="commit-message">{project.lastCommit}</p>
      <div className="project-meta">
        <span><GitBranch size={14} />{project.branch}</span>
        <span>{project.changedFiles ? `${project.changedFiles} changes` : 'Clean'}</span>
        <span>{relativeTime(project.lastCommitAt)}</span>
      </div>
      {!compact && (
        <div className="card-footer">
          <span className="language"><i />{project.language}</span>
          <div className="card-actions">
            <button
              className={`text-button brain-action ${project.hasBrain ? 'ready' : ''}`}
              onClick={() => project.hasBrain
                ? window.projectsPulse?.openBrainDashboard(project.path)
                : onCreateBrain?.(project)}
            >
              <BrainCircuit size={15} />{project.hasBrain ? 'Brain' : '+ Brain'}
            </button>
            <button className="text-button" onClick={() => window.projectsPulse?.openProject(project.path)}><FolderOpen size={15} />Folder</button>
            <button className="primary-small" onClick={() => window.projectsPulse?.openInEditor(project.path)}><Code2 size={15} />Open<ArrowUpRight size={14} /></button>
          </div>
        </div>
      )}
    </article>
  );
}
