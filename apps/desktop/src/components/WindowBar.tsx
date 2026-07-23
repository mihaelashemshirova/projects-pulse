import { Minus, X } from 'lucide-react';

export function WindowBar() {
  return (
    <header className="window-bar">
      <div className="brand-mark" aria-hidden="true"><span /><span /><span /></div>
      <div className="window-drag">Projects Pulse</div>
      <button className="window-button" onClick={() => window.projectsPulse?.minimize()} aria-label="Minimize"><Minus size={16} /></button>
      <button className="window-button close" onClick={() => window.projectsPulse?.close()} aria-label="Close to tray"><X size={16} /></button>
    </header>
  );
}
