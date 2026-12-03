'use client';

import Link from 'next/link';
import {useTranslations} from 'next-intl';
import {usePathname} from 'next/navigation';
import {useEffect, useState} from 'react';
import {ThemeToggle} from './theme-toggle';
import type {Locale} from '@/i18n/routing';

export function SiteShell({children, locale}: {children: React.ReactNode; locale: Locale}) {
  const t = useTranslations('Nav');
  const localeT = useTranslations('Locale');
  const footerT = useTranslations('Footer');
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentSection = pathname.includes('/projects') ? 'projects' : 'home';
  const otherLocale: Locale = locale === 'en' ? 'bs' : 'en';
  const localePath = pathname.replace(/^\/(en|bs)(?=\/|$)/, `/${otherLocale}`);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="site-frame">
      <header className="mobile-header">
        <Link className="monogram" href={`/${locale}/`} aria-label="Ali Halilović — Home">AH</Link>
        <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen}>
          {menuOpen ? t('close') : t('menu')}
        </button>
      </header>

      <aside className={`sidebar${menuOpen ? ' is-open' : ''}`}>
        <div>
          <Link className="monogram desktop-monogram" href={`/${locale}/`} aria-label="Ali Halilović — Home">AH</Link>
          <div className="identity">
            <strong>Ali Halilović</strong>
            <span>Full-stack developer</span>
          </div>
        </div>

        <nav className="primary-nav" aria-label="Primary navigation">
          <Link className={currentSection === 'home' ? 'active' : ''} href={`/${locale}/`}>
            <span>01</span>{t('home')}
          </Link>
          <Link className={currentSection === 'projects' ? 'active' : ''} href={`/${locale}/projects/`}>
            <span>02</span>{t('projects')}
          </Link>
          <Link href={`/${locale}/#about`}>
            <span>03</span>{t('about')}
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="external-nav">
            <span className="mini-label">{t('external')}</span>
            <a href="https://github.com/halilovicali" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/alihalilovic/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
          <div className="preferences">
            <Link className="locale-switch" href={localePath || `/${otherLocale}/`} aria-label={localeT('label')}>
              <span className={locale === 'en' ? 'active' : ''}>EN</span>
              <i>/</i>
              <span className={locale === 'bs' ? 'active' : ''}>BS</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      <div className="main-column">
        {children}
        <footer>
          <p>{footerT('built')}</p>
          <p>{footerT('note')}</p>
        </footer>
      </div>
    </div>
  );
}
