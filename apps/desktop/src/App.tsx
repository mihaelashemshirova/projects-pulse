import { useEffect, useState } from 'react';
import { FolderPlus, LayoutDashboard, Maximize2, PanelTop, RefreshCw, Search, Settings2, Star } from 'lucide-react';
import { EmptyState } from './components/EmptyState';
import { ProjectCard } from './components/ProjectCard';
import { WindowBar } from './components/WindowBar';
import type { Project, ScanResult } from './types';

const emptyResult: ScanResult = { projects: [], roots: [], scannedAt: '' };

export function App() {
  const [data, setData] = useState<ScanResult>(emptyResult);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [compact, setCompact] = useState(false);
  const [activeView, setActiveView] = useState<'overview' | 'focus'>('overview');
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try { return new Set(JSON.parse(localStorage.getItem('projects-pulse:favorites') ?? '[]') as string[]); }
    catch { return new Set(); }
  });

  const refresh = async () => {
    setLoading(true);
    try { if (window.projectsPulse) setData(await window.projectsPulse.scan()); }
    finally { setLoading(false); }
  };

  const addFolder = async () => {
    setLoading(true);
    try { if (window.projectsPulse) setData(await window.projectsPulse.chooseFolder()); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    const api = window.projectsPulse;
    if (!api) return;
    void api.scan().then(setData).finally(() => setLoading(false));
  }, []);

  const toggleCompact = async () => {
    const next = !compact;
    setCompact(next);
    await window.projectsPulse?.setCompact(next);
  };
  const toggleFavorite = (projectId: string) => {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(projectId)) next.delete(projectId); else next.add(projectId);
      localStorage.setItem('projects-pulse:favorites', JSON.stringify([...next]));
      return next;
    });
  };
  const createBrain = async (project: Project) => {
    if (!window.projectsPulse) return;
    setLoading(true);
    try {
      setData(await window.projectsPulse.createBrain(project.path, project.name));
      await window.projectsPulse.openBrainDashboard(project.path);
    }
    finally { setLoading(false); }
  };
  const visibleProjects = activeView === 'focus'
    ? data.projects.filter((project) => favorites.has(project.id))
    : data.projects;
  const filtered = visibleProjects.filter((project) => project.name.toLowerCase().includes(query.toLowerCase()));
  const activeCount = data.projects.filter((project) => project.state === 'active').length;

  return (
    <div className={`app-shell ${compact ? 'compact-mode' : ''}`}>
      <WindowBar />
      {compact ? (
        <main className="widget-view">
          <div className="widget-heading">
            <div><p className="eyebrow">Today’s focus</p><h1>Projects <em>Pulse</em></h1></div>
            <button className="icon-button" onClick={toggleCompact} aria-label="Expand dashboard"><Maximize2 size={18} /></button>
          </div>
          <div className="widget-summary"><strong>{activeCount}</strong> active <span /> {data.projects.length} projects</div>
          <div className="widget-list">{data.projects.filter((project) => favorites.has(project.id)).slice(0, 5).map((project) => <ProjectCard key={project.id} project={project} compact favorite />)}</div>
          <button className="widget-refresh" onClick={refresh}><RefreshCw size={15} className={loading ? 'spin' : ''} />Refresh pulse</button>
        </main>
      ) : (
        <div className="dashboard-layout">
          <aside className="sidebar">
            <div className="logo"><div className="logo-pulse"><span /><span /><span /></div><div>Projects<strong>Pulse</strong></div></div>
            <nav aria-label="Main navigation">
              <button className={`nav-item ${activeView === 'overview' ? 'active' : ''}`} onClick={() => setActiveView('overview')}><LayoutDashboard size={18} />Overview</button>
              <button className={`nav-item ${activeView === 'focus' ? 'active' : ''}`} onClick={() => setActiveView('focus')}><PanelTop size={18} />Focus<span className="nav-count">{favorites.size}</span></button>
              <button className="nav-item"><Settings2 size={18} />Settings</button>
            </nav>
            <div className="privacy-note"><span className="privacy-dot" />Everything stays local</div>
          </aside>
          <main className="main-content">
            <section className="hero-row">
              <div><p className="eyebrow">Your workspace, at a glance</p><h1>Good evening.<br /><em>Everything’s in view.</em></h1></div>
              <div className="hero-actions">
                <button className="icon-button" onClick={toggleCompact} aria-label="Open widget mode"><PanelTop size={18} /></button>
                <button className="secondary-action" onClick={addFolder}><FolderPlus size={17} />Add folder</button>
                <button className="primary-action refresh" onClick={refresh}><RefreshCw size={17} className={loading ? 'spin' : ''} />Refresh</button>
              </div>
            </section>
            {data.projects.length === 0 && !loading ? <EmptyState onAddFolder={addFolder} /> : (
              <>
                <section className="stats-row">
                  <div><strong>{data.projects.length}</strong><span>Total projects</span></div>
                  <div><strong className="green">{activeCount}</strong><span>Active lately</span></div>
                  <div><strong>{data.projects.reduce((sum, p) => sum + p.changedFiles, 0)}</strong><span>Local changes</span></div>
                  <div><strong>{data.projects.filter((p) => p.state === 'paused').length}</strong><span>Resting</span></div>
                </section>
                <section className="projects-section">
                  <div className="section-heading"><div><p className="eyebrow">{activeView === 'focus' ? 'Your current attention' : 'Project landscape'}</p><h2>{activeView === 'focus' ? 'Focus projects' : 'Your projects'}</h2></div><label className="search-box"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a project…" /></label></div>
                  {activeView === 'focus' && filtered.length === 0 ? (
                    <div className="focus-empty"><Star size={24} /><h3>No focus projects yet</h3><p>Return to Overview and select the star on the projects you want to keep close.</p><button className="secondary-action" onClick={() => setActiveView('overview')}>Go to Overview</button></div>
                  ) : (
                    <div className="project-grid">{filtered.map((project) => <ProjectCard key={project.id} project={project} favorite={favorites.has(project.id)} onToggleFavorite={toggleFavorite} onCreateBrain={createBrain} />)}</div>
                  )}
                </section>
              </>
            )}
          </main>
        </div>
      )}
    </div>
  );
}
