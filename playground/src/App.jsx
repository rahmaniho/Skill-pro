import React, { useState, useEffect, useRef } from 'react';
import catalog from '../../integrations/catalog.json';
import { getJalaliToday, toFaNum } from './utils/fa.js';
import {
  BrandLogoMark,
  IconBadge,
  IconTemplate,
  IconSliders,
  IconShieldCheck,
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
import { SectionGuide } from './components/SectionGuide.jsx';
import { TemplateStudioView } from './components/TemplateStudioView.jsx';
import { QuickToolsView } from './components/QuickToolsView.jsx';
import { AuditorView } from './components/AuditorView.jsx';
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
    tone: 'indigo',
    label: 'قالب‌های زنده',
    mobileLabel: 'قالب‌ها',
    sub: `${toFaNum(8)} اپ آماده در مرورگر`,
    Icon: IconTemplate,
  },
  {
    id: 'tools',
    tone: 'cyan',
    label: 'جعبه ابزار',
    mobileLabel: 'ابزارها',
    sub: `${toFaNum(6)} تولیدکنندهٔ کد و چک‌لیست`,
    Icon: IconSliders,
  },
  {
    id: 'auditor',
    tone: 'emerald',
    label: 'ممیز هوشمند کد',
    mobileLabel: 'ممیز کد',
    sub: 'بررسی و اصلاح خودکار ✨',
    Icon: IconShieldCheck,
  },
  {
    id: 'labs',
    tone: 'violet',
    label: 'کارگاه قبل و بعد',
    mobileLabel: 'کارگاه‌ها',
    sub: `${toFaNum(8)} شبیه‌ساز + مسیریاب`,
    Icon: IconFlask,
  },
  {
    id: 'knowledge',
    tone: 'amber',
    label: 'دانشنامهٔ فارسی',
    mobileLabel: 'دانشنامه',
    sub: `${toFaNum(catalog.skillCount)} مهارت و واژه‌نامه`,
    Icon: IconBook,
  },
  {
    id: 'install',
    tone: 'rose',
    label: 'نصب در ایجنت',
    mobileLabel: 'نصب',
    sub: 'ساخت فایل قوانین پروژه',
    Icon: IconDownload,
  },
];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [dir, setDir] = useState('rtl');
  const [activeNav, setActiveNav] = useState('studio');
  const [labsSubTab, setLabsSubTab] = useState('labs');
  const [knowledgeSubTab, setKnowledgeSubTab] = useState('skills');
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

  const switchSection = (id) => {
    setActiveNav(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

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
      switchSection('labs');
      setLabsSubTab('labs');
    } else if (tabId === 'auditor') {
      switchSection('auditor');
    } else if (tabId === 'explorer') {
      switchSection('knowledge');
      setKnowledgeSubTab('skills');
    } else if (tabId === 'install') {
      switchSection('install');
    } else {
      switchSection('studio');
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

      {/* Crisp Mobile-Friendly Top Bar */}
      <header className="software-topbar">
        <button
          type="button"
          className="brand-lockup"
          onClick={() => switchSection('studio')}
          aria-label="صفحهٔ اصلی استودیو اسکیل‌پرو"
        >
          <BrandLogoMark size={36} />
          <div className="brand-text">
            <div className="brand-title-row">
              <span className="brand-fa">استودیو اسکیل‌پرو</span>
              <span className="brand-en" dir="ltr">
                Pro v4
              </span>
            </div>
            <span className="brand-sub">پلتفرم جامع قالب‌های زنده و مهندسی رابط کاربری</span>
          </div>
        </button>

        {/* Desktop One-Click CLI Install Pill */}
        <div className="quick-cli-pill" title="نصب کامل بستهٔ اسکیل‌پرو با یک کلیک">
          <IconTerminal size={15} />
          <code dir="ltr">{INSTALL_CLI}</code>
          <button type="button" className="cli-copy-chip" onClick={copyInstallCli}>
            {copiedCli ? <IconCheck size={13} /> : <IconCopy size={13} />}
            <span>{copiedCli ? 'کپی شد ✓' : 'کپی نصب'}</span>
          </button>
        </div>

        <div className="header-actions">
          <span className="jalali-badge hide-on-mobile">{getJalaliToday()}</span>

          <button
            ref={searchBtnRef}
            type="button"
            className="cmd-trigger-btn"
            onClick={() => setCmdOpen(true)}
            aria-label="جستجوی سریع"
          >
            <IconSearch size={16} />
            <span className="hide-on-xs">جستجو...</span>
            <kbd className="hide-on-mobile" dir="ltr">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setDir((d) => (d === 'rtl' ? 'ltr' : 'rtl'))}
            title="تغییر جهت چیدمان (RTL / LTR)"
          >
            <IconGlobe size={16} />
            <span className="hide-on-xs">{dir === 'rtl' ? 'RTL' : 'LTR'}</span>
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label="تغییر تم روشن و تاریک"
          >
            {theme === 'dark' ? <IconSun size={16} /> : <IconMoon size={16} />}
            <span className="hide-on-xs">{theme === 'dark' ? 'روشن' : 'تاریک'}</span>
          </button>
        </div>
      </header>

      {/* Main Software Body: Jewel-Icon Sidebar + Active Workspace */}
      <div className="software-body">
        <aside className="software-sidebar" aria-label="منوی اصلی نرم‌افزار">
          <nav className="sidebar-nav">
            {NAV_ITEMS.map(({ id, tone, label, sub, Icon }) => {
              const active = activeNav === id;
              return (
                <button
                  key={id}
                  type="button"
                  className="sidebar-item"
                  data-active={active}
                  onClick={() => switchSection(id)}
                >
                  <IconBadge tone={tone} size="sm">
                    <Icon size={18} />
                  </IconBadge>
                  <span className="sidebar-item-text">
                    <strong>{label}</strong>
                    <small>{sub}</small>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="sidebar-mini-card">
            <div className="sidebar-mini-top">
              <img
                src="/app-icon-192.png"
                alt="نشان اسکیل‌پرو"
                width="42"
                height="42"
                className="sidebar-emblem"
              />
              <div>
                <strong>نصب سریع در ترمینال</strong>
                <span>هر ۲۸ مهارت با یک دستور</span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-primary btn-with-icon"
              onClick={copyInstallCli}
            >
              {copiedCli ? <IconCheck size={14} /> : <IconCopy size={14} />}
              <span>{copiedCli ? 'دستور نصب کپی شد ✓' : 'کپی دستور npx skills'}</span>
            </button>
          </div>
        </aside>

        <main id="main-content" className="software-workspace">
          {activeNav === 'studio' && <TemplateStudioView onOpenSkill={handleOpenSkill} />}

          {activeNav === 'tools' && <QuickToolsView />}

          {activeNav === 'auditor' && <AuditorView onOpenSkill={handleOpenSkill} />}

          {activeNav === 'labs' && (
            <div className="stack-lg">
              <SectionGuide sectionKey="labs" />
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
              <SectionGuide sectionKey="knowledge" />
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

          {activeNav === 'install' && (
            <div className="stack-lg">
              <SectionGuide sectionKey="install" />
              <InstallView catalog={catalog} />
            </div>
          )}
        </main>
      </div>

      {/* Native-Feeling Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="ناوبری موبایل">
        {NAV_ITEMS.map(({ id, mobileLabel, Icon }) => (
          <button
            key={id}
            type="button"
            className="mobile-tab-btn"
            data-active={activeNav === id}
            onClick={() => switchSection(id)}
          >
            <span className="mobile-tab-icon-pill">
              <Icon size={19} />
            </span>
            <span>{mobileLabel}</span>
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
