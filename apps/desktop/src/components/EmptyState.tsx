import { FolderPlus, Orbit } from 'lucide-react';

interface EmptyStateProps { onAddFolder: () => void }

export function EmptyState({ onAddFolder }: EmptyStateProps) {
  return (
    <section className="empty-state">
      <div className="empty-orbit"><Orbit size={38} /></div>
      <p className="eyebrow">Your calm command center</p>
      <h2>Bring your projects<br />into one clear view.</h2>
      <p>Choose a parent folder. Projects Pulse finds Git repositories and reads their local status — nothing leaves your laptop.</p>
      <button className="primary-action" onClick={onAddFolder}><FolderPlus size={18} />Choose projects folder</button>
      <small>Local only · No account · Zero AI tokens</small>
    </section>
  );
}
