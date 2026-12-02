import React, { useState, useEffect, useRef } from 'react';
import catalog from '../../integrations/catalog.json';
import { getJalaliToday, toFaNum } from './utils/fa.js';
import {
  BrandLogoMark,
  IconCompass,
  IconFlask,
  IconBook,
  IconShieldCheck,
  IconVocabulary,
  IconDownload,
  IconSearch,
  IconSun,
  IconMoon,
  IconGlobe,
} from './components/Icons.jsx';
import { RouterWizardView } from './components/RouterWizardView.jsx';
import { LabsView } from './components/LabsView.jsx';
import { ExplorerView } from './components/ExplorerView.jsx';
import { AuditorView } from './components/AuditorView.jsx';
import { VocabularyView } from './components/VocabularyView.jsx';
import { InstallView } from './components/InstallView.jsx';
import { CommandPalette } from './components/CommandPalette.jsx';

const TABS = [
  { id: 'home', label: 'داشبورد و مسیریاب', Icon: IconCompass },
  { id: 'labs', label: `کارگاه‌های زنده (${toFaNum(8)})`, Icon: IconFlask },
  { id: 'explorer', label: `دانشنامهٔ مهارت‌ها (${toFaNum(catalog.skillCount)})`, Icon: IconBook },
  { id: 'auditor', label: 'ممیز هوشمند کد', Icon: IconShieldCheck },
  { id: 'vocab', label: 'واژه‌نامه و تقلب‌نامه', Icon: IconVocabulary },
  { id: 'install', label: 'نصب و ساخت پکیج', Icon: IconDownload },
];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [dir, setDir] = useState('rtl');
  const [activeTab, setActiveTab] = useState('home');
  const [focusedSkill, setFocusedSkill] = useState('emil-design-eng');
  const [focusedVocab, setFocusedVocab] = useState('');
  const [cmdOpen, setCmdOpen] = useState(false);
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
    setActiveTab('explorer');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenVocab = (term) => {
    setFocusedVocab(term);
    setActiveTab('vocab');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeCmd = () => {
    setCmdOpen(false);
    requestAnimationFrame(() => searchBtnRef.current?.focus());
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        پرش مستقیم به محتوای اصلی
      </a>

      <header className="top-bar">
        <div className="top-bar-inner">
          <button
            type="button"
            className="brand-lockup"
            onClick={() => setActiveTab('home')}
            aria-label="بازگشت به داشبورد اصلی اسکیل‌پرو"
          >
            <BrandLogoMark size={38} />
            <div className="brand-text">
              <div className="brand-title-row">
                <span className="brand-fa">اسکیل‌پرو</span>
                <span className="brand-en" dir="ltr">
                  Skill-pro
                </span>
              </div>
              <span className="brand-sub">مرجع فارسی مهندسی طراحی و حرکت رابط کاربری</span>
            </div>
          </button>

          <div className="header-actions">
            <span className="jalali-badge" title="تاریخ امروز خورشیدی">
              {getJalaliToday()}
            </span>

            <button
              ref={searchBtnRef}
              type="button"
              className="cmd-trigger-btn"
              onClick={() => setCmdOpen(true)}
              aria-label="باز کردن جستجوی سریع فرمان‌ها"
            >
              <IconSearch size={15} />
              <span>جستجوی فوری...</span>
              <kbd dir="ltr">⌘K</kbd>
            </button>

            <button
              type="button"
              className="btn btn-icon-label"
              onClick={() => setDir((d) => (d === 'rtl' ? 'ltr' : 'rtl'))}
              title="تغییر جهت چیدمان برای تست دوزبانه (RTL / LTR)"
            >
              <IconGlobe size={16} />
              <span>{dir === 'rtl' ? 'چیدمان: راست‌به‌چپ' : 'چیدمان: چپ‌به‌راست'}</span>
            </button>

            <button
              type="button"
              className="btn btn-icon-label"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="تغییر تم نوری"
            >
              {theme === 'dark' ? <IconSun size={16} /> : <IconMoon size={16} />}
              <span>{theme === 'dark' ? 'تم روشن' : 'تم تاریک'}</span>
            </button>
          </div>
        </div>

        <div className="nav-strip-wrap">
          <nav className="main-nav" aria-label="بخش‌های اصلی اپلیکیشن">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                className="nav-tab"
                data-active={activeTab === id}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={16} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content" className="main-container">
        {activeTab === 'home' && (
          <RouterWizardView
            catalog={catalog}
            onNavigateTab={setActiveTab}
            onOpenSkill={handleOpenSkill}
          />
        )}
        {activeTab === 'labs' && <LabsView onOpenSkill={handleOpenSkill} />}
        {activeTab === 'explorer' && (
          <ExplorerView skills={catalog.skills} initialSkillName={focusedSkill} />
        )}
        {activeTab === 'auditor' && <AuditorView onOpenSkill={handleOpenSkill} />}
        {activeTab === 'vocab' && (
          <VocabularyView
            vocabulary={catalog.vocabulary}
            initialTerm={focusedVocab}
            onOpenSkill={handleOpenSkill}
          />
        )}
        {activeTab === 'install' && <InstallView catalog={catalog} />}
      </main>

      <footer className="app-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <BrandLogoMark size={28} />
            <div>
              <strong>پلتفرم اسکیل‌پرو (Skill-pro v2.0)</strong>
              <span>
                بومی‌سازی کامل فارسی · {toFaNum(catalog.skillCount)} مهارت تخصصی ·{' '}
                {toFaNum(catalog.vocabularyCount)} اصطلاح حرکتی · مجوز آزاد MIT
              </span>
            </div>
          </div>
          <div className="footer-tokens" dir="ltr">
            <code>--ease-out: cubic-bezier(0.23, 1, 0.32, 1)</code>
            <code>100dvh · tabular-nums · RTL Logical CSS</code>
          </div>
        </div>
      </footer>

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
