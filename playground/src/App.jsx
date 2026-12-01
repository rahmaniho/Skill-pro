import React, { useState, useEffect } from 'react';
import catalog from '@catalog';
import { DICT } from './i18n.js';
import { LabsView } from './components/LabsView.jsx';
import { ExplorerView } from './components/ExplorerView.jsx';
import { VocabularyView } from './components/VocabularyView.jsx';
import { InstallView } from './components/InstallView.jsx';

export function App() {
  const [locale, setLocale] = useState('fa'); // Default to Persian RTL with 1-click toggle to English LTR
  const [theme, setTheme] = useState('dark');
  const [activeTab, setActiveTab] = useState('labs');

  const t = DICT[locale];
  const isFA = locale === 'fa';

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('dir', t.dir);
    html.setAttribute('lang', t.lang);
  }, [t]);

  const toggleTheme = () => {
    const html = document.documentElement;
    html.setAttribute('data-switching-theme', '');
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    html.setAttribute('data-theme', next);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        html.removeAttribute('data-switching-theme');
      });
    });
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand-row">
            <div className="brand-mark" aria-hidden="true">
              SP
            </div>
            <span className="brand-title" dir="ltr">
              Skill-pro
            </span>
            <span className="brand-badge">
              {catalog.skillCount} Skills
            </span>
          </div>

          <nav className="nav-tabs" aria-label="Main sections">
            {[
              ['labs', t.tabLabs],
              ['explorer', t.tabExplorer],
              ['vocab', t.tabVocab],
              ['install', t.tabInstall],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="pill-tab"
                data-active={activeTab === id}
                onClick={() => setActiveTab(id)}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="controls-row">
            <button
              type="button"
              className="btn"
              onClick={() => setLocale((l) => (l === 'fa' ? 'en' : 'fa'))}
            >
              {t.langToggle}
            </button>
            <button type="button" className="btn" onClick={toggleTheme}>
              {theme === 'dark' ? `☀ ${t.themeLight}` : `☾ ${t.themeDark}`}
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <h1>{t.heroTitle}</h1>
          <p>{t.heroSub}</p>
          <div className="stats-strip">
            <span className="stat-pill">
              <strong>{catalog.skillCount}</strong> {t.statSkills}
            </span>
            <span className="stat-pill">
              <strong>+8</strong> {t.statNew}
            </span>
            <span className="stat-pill">
              <strong>{catalog.vocabularyCount}</strong> {t.statVocab}
            </span>
            <span className="stat-pill">
              <strong>5</strong> {t.statTargets}
            </span>
          </div>
        </section>

        {activeTab === 'labs' && <LabsView t={t} isFA={isFA} />}
        {activeTab === 'explorer' && <ExplorerView catalog={catalog} t={t} />}
        {activeTab === 'vocab' && <VocabularyView catalog={catalog} t={t} />}
        {activeTab === 'install' && <InstallView t={t} isFA={isFA} />}
      </main>
    </>
  );
}
