'use client';

import {useTranslations} from 'next-intl';
import {useEffect, useState} from 'react';

type Theme = 'light' | 'dark';

export function ThemeToggle() {
  const t = useTranslations('Theme');
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  }, []);

  function toggleTheme() {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    localStorage.setItem('theme', nextTheme);
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? t('light') : t('dark')}>
      <span aria-hidden="true" className="theme-icon">{theme === 'dark' ? '☼' : '●'}</span>
    </button>
  );
}
