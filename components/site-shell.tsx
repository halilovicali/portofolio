'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, useState} from 'react';
import {ThemeToggle} from './theme-toggle';

export function SiteShell({children}: {children: React.ReactNode}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentSection = pathname.startsWith('/projects') ? 'projects' : 'home';

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="site-frame">
      <header className="mobile-header">
        <Link className="monogram" href="/" aria-label="Ali Halilović — Home">AH</Link>
        <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen}>
          {menuOpen ? 'Close menu' : 'Menu'}
        </button>
      </header>

      <aside className={`sidebar${menuOpen ? ' is-open' : ''}`}>
        <div>
          <Link className="monogram desktop-monogram" href="/" aria-label="Ali Halilović — Home">AH</Link>
          <div className="identity">
            <strong>Ali Halilović</strong>
            <span>Full-stack developer</span>
          </div>
        </div>

        <nav className="primary-nav" aria-label="Primary navigation">
          <Link className={currentSection === 'home' ? 'active' : ''} href="/">
            <span>01</span>Home
          </Link>
          <Link className={currentSection === 'projects' ? 'active' : ''} href="/projects/">
            <span>02</span>Projects
          </Link>
          <Link href="/#about">
            <span>03</span>About
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="external-nav">
            <span className="mini-label">Elsewhere</span>
            <a href="https://github.com/halilovicali" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/alihalilovic/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
          <div className="preferences theme-only">
            <ThemeToggle />
          </div>
        </div>
      </aside>

      <div className="main-column">
        {children}
        <footer>
          <p>Designed and built by Ali Halilović.</p>
          <p>Next.js · Static export · No tracking</p>
        </footer>
      </div>
    </div>
  );
}
