import { useState } from 'react';
import { nav, projects, resumeUrl } from '../../data/site.js';
import useTheme from '../../hooks/useTheme.js';
import Button from '../atoms/Button.jsx';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [dark, toggleTheme] = useTheme();
  const themeLabel = dark ? nav.switchToLight : nav.switchToDark;

  return (
    <header className="nav">
      <div className="container nav__inner">
        <nav id="nav-menu" className={`nav__menu${open ? ' is-open' : ''}`}>
          {nav.links.filter(l => projects.show !== false || l.id !== 'work').map(l => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <Button size="small" href={resumeUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>{nav.resumeButton}</Button>
        </nav>
        <button type="button" className="themepick" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
          <svg className="icon-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" /></svg>
          <svg className="icon-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" /></svg>
        </button>
        <button className="nav__toggle" aria-label={nav.menuLabel} aria-expanded={open} aria-controls="nav-menu" onClick={() => setOpen(o => !o)}>
          <span></span><span></span>
        </button>
      </div>
    </header>
  );
}
