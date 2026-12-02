import React, { useState, useEffect, useRef } from 'react';
import catalog from '../../integrations/catalog.json';
import { getJalaliToday, toFaNum } from './utils/fa.js';
import {
  BrandLogoMark,
  IconTemplate,
  IconSliders,
  IconFlask,
  IconBook,
  IconDownload,
  IconSearch,
  IconSun,
  IconMoon,
  IconGlobe,
  IconTerminal,
  IconCopy,
  IconCheck,
} from './components/Icons.jsx';
import { TemplateStudioView } from './components/TemplateStudioView.jsx';
import { QuickToolsView } from './components/QuickToolsView.jsx';
import { RouterWizardView } from './components/RouterWizardView.jsx';
import { LabsView } from './components/LabsView.jsx';
import { ExplorerView } from './components/ExplorerView.jsx';
import { VocabularyView } from './components/VocabularyView.jsx';
import { InstallView } from './components/InstallView.jsx';
import { CommandPalette } from './components/CommandPalette.jsx';

const INSTALL_CLI = 'npx skills add https://github.com/rahmaniho/Skill-pro';

const NAV_ITEMS = [
  {
    id: 'studio',
    label: 'قالب‌های زنده',
    sub: `${toFaNum(6)} اپ اجرایی آماده`,
    Icon: IconTemplate,
  },
  {
    id: 'tools',
    label: 'ابزارهای کاربردی',
    sub: 'محاسبه‌گر و ممیز کد',
    Icon: IconSliders,
  },
  {
    id: 'labs',
    label: 'کارگاه و مسیریاب',
    sub: `${toFaNum(8)} شبیه‌ساز قبل و بعد`,
    Icon: IconFlask,
  },
  {
    id: 'knowledge',
    label: 'مهارت‌ها و واژه‌نامه',
    sub: `${toFaNum(catalog.skillCount)} مهارت فارسی`,
    Icon: IconBook,
  },
  {
    id: 'install',
    label: 'نصب و خروجی ایجنت',
    sub: 'ساخت فایل قوانین',
    Icon: IconDownload,
  },
];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [dir, setDir] = useState('rtl');
  const [activeNav, setActiveNav] = useState('studio');
  const [labsSubTab, setLabsSubTab] = useState('labs'); // 'labs' | 'wizard'
  const [knowledgeSubTab, setKnowledgeSubTab] = useState('skills'); // 'skills' | 'vocab'
  const [focusedSkill, setFocusedSkill] = useState('emil-design-eng');
  const [focusedVocab, setFocusedVocab] = useState('');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const searchBtnRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dir = dir;
    document.documentElement.lang = dir === 'rtl' ? 'fa' : 'en';
  }, [theme, dir]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenSkill = (skillName) => {
    setFocusedSkill(skillName);
    setActiveNav('knowledge');
    setKnowledgeSubTab('skills');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenVocab = (term) => {
    setFocusedVocab(term);
    setActiveNav('knowledge');
    setKnowledgeSubTab('vocab');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateLegacyTab = (tabId) => {
    if (tabId === 'labs') {
      setActiveNav('labs');
      setLabsSubTab('labs');
    } else if (tabId === 'auditor') {
      setActiveNav('tools');
    } else if (tabId === 'explorer') {
      setActiveNav('knowledge');
      setKnowledgeSubTab('skills');
    } else if (tabId === 'install') {
      setActiveNav('install');
    } else {
      setActiveNav('studio');
    }
  };

  const copyInstallCli = () => {
    navigator.clipboard?.writeText(INSTALL_CLI);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
  };

  const closeCmd = () => {
    setCmdOpen(false);
    requestAnimationFrame(() => searchBtnRef.current?.focus());
  };

  return (
    <div className="software-shell">
      <a href="#main-content" className="skip-link">
        پرش مستقیم به محتوای اصلی
      </a>

      {/* Top Software Header */}
      <header className="software-topbar">
        <div className="software-topbar-start">
          <button
            type="button"
            className="brand-lockup"
            onClick={() => setActiveNav('studio')}
            aria-label="صفحهٔ اصلی استودیو اسکیل‌پرو"
          >
            <BrandLogoMark size={36} />
            <div className="brand-text">
              <div className="brand-title-row">
                <span className="brand-fa">استودیو اسکیل‌پرو</span>
                <span className="brand-en" dir="ltr">
                  Skill-pro Studio
                </span>
              </div>
              <span className="brand-sub">اجرای زندهٔ قالب‌ها و ابزار مهندسی طراحی</span>
            </div>
          </button>
        </div>

        {/* One-Click Quick CLI Install Pill */}
        <div className="quick-cli-pill" title="نصب کامل بستهٔ اسکیل‌پرو با یک کلیک">
          <IconTerminal size={15} />
          <code dir="ltr">{INSTALL_CLI}</code>
          <button type="button" className="cli-copy-chip" onClick={copyInstallCli}>
            {copiedCli ? <IconCheck size={13} /> : <IconCopy size={13} />}
            <span>{copiedCli ? 'کپی شد ✓' : 'کپی نصب'}</span>
          </button>
        </div>

        <div className="header-actions">
          <span className="jalali-badge">{getJalaliToday()}</span>

          <button
            ref={searchBtnRef}
            type="button"
            className="cmd-trigger-btn"
            onClick={() => setCmdOpen(true)}
            aria-label="جستجوی سریع"
          >
            <IconSearch size={15} />
            <span>جستجو...</span>
            <kbd dir="ltr">⌘K</kbd>
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setDir((d) => (d === 'rtl' ? 'ltr' : 'rtl'))}
            title="تغییر جهت چیدمان"
          >
            <IconGlobe size={15} />
            <span>{dir === 'rtl' ? 'RTL' : 'LTR'}</span>
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label="تغییر تم روشن و تاریک"
          >
            {theme === 'dark' ? <IconSun size={15} /> : <IconMoon size={15} />}
            <span>{theme === 'dark' ? 'روشن' : 'تاریک'}</span>
          </button>
        </div>
      </header>

      {/* Main Desktop-Grade Software Body: Sidebar + Active Workspace */}
      <div className="software-body">
        <aside className="software-sidebar" aria-label="منوی اصلی نرم‌افزار">
          <nav className="sidebar-nav">
            {NAV_ITEMS.map(({ id, label, sub, Icon }) => (
              <button
                key={id}
                type="button"
                className="sidebar-item"
                data-active={activeNav === id}
                onClick={() => setActiveNav(id)}
              >
                <span className="sidebar-item-icon">
                  <Icon size={18} />
                </span>
                <span className="sidebar-item-text">
                  <strong>{label}</strong>
                  <small>{sub}</small>
                </span>
              </button>
            ))}
          </nav>

          <div className="sidebar-mini-card">
            <img
              src="/app-icon-192.png"
              alt="نشان اسکیل‌پرو"
              width="44"
              height="44"
              className="sidebar-emblem"
            />
            <div>
              <strong>بستهٔ کامل ۲۸ مهارت</strong>
              <p>سازگار با Claude Code، Cursor، Copilot و Windsurf</p>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => setActiveNav('install')}
            >
              دریافت برای پروژهٔ من
            </button>
          </div>
        </aside>

        <main id="main-content" className="software-workspace">
          {activeNav === 'studio' && <TemplateStudioView onOpenSkill={handleOpenSkill} />}

          {activeNav === 'tools' && <QuickToolsView onOpenSkill={handleOpenSkill} />}

          {activeNav === 'labs' && (
            <div className="stack-lg">
              <div className="surface-card sheet-switcher-bar">
                <div className="segmented">
                  <button
                    type="button"
                    className="seg-btn"
                    data-active={labsSubTab === 'labs'}
                    onClick={() => setLabsSubTab('labs')}
                  >
                    ۸ کارگاه عملی قبل و بعد
                  </button>
                  <button
                    type="button"
                    className="seg-btn"
                    data-active={labsSubTab === 'wizard'}
                    onClick={() => setLabsSubTab('wizard')}
                  >
                    مسیریاب هوشمند جریان کار (/ask-emil)
                  </button>
                </div>
              </div>
              {labsSubTab === 'labs' ? (
                <LabsView onOpenSkill={handleOpenSkill} />
              ) : (
                <RouterWizardView
                  catalog={catalog}
                  onNavigateTab={handleNavigateLegacyTab}
                  onOpenSkill={handleOpenSkill}
                />
              )}
            </div>
          )}

          {activeNav === 'knowledge' && (
            <div className="stack-lg">
              <div className="surface-card sheet-switcher-bar">
                <div className="segmented">
                  <button
                    type="button"
                    className="seg-btn"
                    data-active={knowledgeSubTab === 'skills'}
                    onClick={() => setKnowledgeSubTab('skills')}
                  >
                    دانشنامهٔ ۲۸ مهارت تخصصی
                  </button>
                  <button
                    type="button"
                    className="seg-btn"
                    data-active={knowledgeSubTab === 'vocab'}
                    onClick={() => setKnowledgeSubTab('vocab')}
                  >
                    واژه‌نامهٔ حرکت ({toFaNum(catalog.vocabularyCount)} اصطلاح) و تقلب‌نامه‌ها
                  </button>
                </div>
              </div>
              {knowledgeSubTab === 'skills' ? (
                <ExplorerView skills={catalog.skills} initialSkillName={focusedSkill} />
              ) : (
                <VocabularyView
                  vocabulary={catalog.vocabulary}
                  initialTerm={focusedVocab}
                  onOpenSkill={handleOpenSkill}
                />
              )}
            </div>
          )}

          {activeNav === 'install' && <InstallView catalog={catalog} />}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar for Native App Feel on Phones */}
      <nav className="mobile-bottom-nav" aria-label="ناوبری موبایل">
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className="mobile-tab-btn"
            data-active={activeNav === id}
            onClick={() => setActiveNav(id)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <CommandPalette
        open={cmdOpen}
        onClose={closeCmd}
        catalog={catalog}
        onSelectSkill={handleOpenSkill}
        onSelectVocab={handleOpenVocab}
      />
    </div>
  );
}
