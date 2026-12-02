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
  IconPrism,
  IconCompass,
  IconVocabulary,
  IconAccessibility,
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

const GLASS_AURAS = [
  { id: 'aurora', label: 'شفق کهکشانی', swatch: '#6366f1' },
  { id: 'arctic', label: 'کریستال اقیانوس', swatch: '#06b6d4' },
  { id: 'amethyst', label: 'یاقوت بنفش', swatch: '#a855f7' },
  { id: 'emerald', label: 'زمرد نوری', swatch: '#10b981' },
];

const NAV_ITEMS = [
  {
    id: 'studio',
    tone: 'indigo',
    label: 'قالب‌های زنده',
    mobileLabel: 'قالب‌ها',
    sub: `${toFaNum(12)} اپ شیشه‌ای در مرورگر`,
    Icon: IconTemplate,
  },
  {
    id: 'tools',
    tone: 'cyan',
    label: 'جعبه ابزار و شیشه',
    mobileLabel: 'ابزارها',
    sub: `${toFaNum(10)} کدساز + گلس‌مورفیسم`,
    Icon: IconPrism,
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
    label: 'نصب و DESIGN.md',
    mobileLabel: 'نصب',
    sub: 'قوانین ایجنت + سیستم دیزاین',
    Icon: IconDownload,
  },
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('sp_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [aura, setAura] = useState(() => {
    try {
      return localStorage.getItem('sp_aura') || 'aurora';
    } catch {
      return 'aurora';
    }
  });
  const [reducedTransparency, setReducedTransparency] = useState(() => {
    try {
      return localStorage.getItem('sp_reduced_transparency') === 'true';
    } catch {
      return false;
    }
  });
  const [dir, setDir] = useState(() => {
    try {
      return localStorage.getItem('sp_dir') || 'rtl';
    } catch {
      return 'rtl';
    }
  });
  const [activeNav, setActiveNav] = useState('studio');
  const [labsSubTab, setLabsSubTab] = useState('labs');
  const [knowledgeSubTab, setKnowledgeSubTab] = useState('skills');
  const [installSubTab, setInstallSubTab] = useState('rules');
  const [focusedTemplateId, setFocusedTemplateId] = useState('');
  const [focusedSkill, setFocusedSkill] = useState('emil-design-eng');
  const [focusedVocab, setFocusedVocab] = useState('');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);
  const searchBtnRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2400);
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.aura = aura;
    document.documentElement.dataset.reducedTransparency = reducedTransparency ? 'true' : 'false';
    document.documentElement.dir = dir;
    document.documentElement.lang = dir === 'rtl' ? 'fa' : 'en';
    try {
      localStorage.setItem('sp_theme', theme);
      localStorage.setItem('sp_aura', aura);
      localStorage.setItem('sp_reduced_transparency', reducedTransparency ? 'true' : 'false');
      localStorage.setItem('sp_dir', dir);
    } catch {
      // ignore storage errors
    }
  }, [theme, aura, reducedTransparency, dir]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
        return;
      }
      if (e.altKey && !e.ctrlKey && !e.metaKey && /^[1-6]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (NAV_ITEMS[idx]) {
          e.preventDefault();
          setActiveNav(NAV_ITEMS[idx].id);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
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

  const handleOpenTemplate = (templateId) => {
    setFocusedTemplateId(templateId);
    setActiveNav('studio');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenWorkspace = (workspaceKey) => {
    if (workspaceKey === 'design-md') {
      setInstallSubTab('design-md');
      setActiveNav('install');
    } else if (workspaceKey === 'tools' || workspaceKey === 'auditor') {
      setActiveNav(workspaceKey);
    }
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
    showToast('دستور نصب npx skills در کلیپ‌بورد کپی شد');
    setTimeout(() => setCopiedCli(false), 1800);
  };

  const cycleAura = () => {
    const idx = GLASS_AURAS.findIndex((a) => a.id === aura);
    const next = GLASS_AURAS[(idx + 1) % GLASS_AURAS.length];
    setAura(next.id);
    showToast(`فضای نوری شیشه: ${next.label}`);
  };

  const activeAuraObj = GLASS_AURAS.find((a) => a.id === aura) || GLASS_AURAS[0];

  const closeCmd = () => {
    setCmdOpen(false);
    requestAnimationFrame(() => searchBtnRef.current?.focus());
  };

  return (
    <div className="software-shell" data-aura={aura}>
      {/* Ambient Glassmorphism Luminous Aurora Mesh Backdrop */}
      <div className="glass-aurora-canvas" aria-hidden="true">
        <span className="aurora-orb orb-primary" />
        <span className="aurora-orb orb-secondary" />
        <span className="aurora-orb orb-tertiary" />
      </div>

      <a href="#main-content" className="skip-link">
        پرش مستقیم به محتوای اصلی
      </a>

      {/* Frosted Crystal Top Bar */}
      <header className="software-topbar">
        <button
          type="button"
          className="brand-lockup"
          onClick={() => switchSection('studio')}
          aria-label="صفحهٔ اصلی استودیو اسکیل‌پرو"
        >
          <BrandLogoMark size={38} />
          <div className="brand-text">
            <div className="brand-title-row">
              <span className="brand-fa">استودیو اسکیل‌پرو</span>
              <span className="brand-en" dir="ltr">
                Glass v6
              </span>
            </div>
            <span className="brand-sub">پلتفرم شیشه‌ای قالب‌های زنده، ابزارها و مهندسی رابط کاربری</span>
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
            type="button"
            className="btn btn-sm aura-cycle-btn"
            onClick={cycleAura}
            title={`تغییر هالهٔ نوری شیشه: ${activeAuraObj.label}`}
          >
            <span className="aura-dot" style={{ background: activeAuraObj.swatch }} />
            <span className="hide-on-xs">{activeAuraObj.label}</span>
          </button>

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
            aria-label="تغییر تم شیشه‌ای روشن و تاریک"
          >
            {theme === 'dark' ? <IconSun size={16} /> : <IconMoon size={16} />}
            <span className="hide-on-xs">{theme === 'dark' ? 'یخی روشن' : 'کریستال تیره'}</span>
          </button>
        </div>
      </header>

      {/* Main Software Body: Frosted Glass Sidebar + Active Workspace */}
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
                  <div className="sidebar-item-text">
                    <strong>{label}</strong>
                    <span>{sub}</span>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Sidebar Live Glass Atmosphere Picker */}
          <div className="sidebar-mini-card">
            <div className="sidebar-mini-top">
              <IconBadge tone="cyan" size="xs">
                <IconPrism size={14} />
              </IconBadge>
              <div>
                <strong>فضای نوری گلس‌مورفیسم</strong>
                <span>انتخاب رنگ شکست نور پس‌زمینه</span>
              </div>
            </div>
            <div className="sidebar-aura-grid">
              {GLASS_AURAS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="aura-chip-btn"
                  data-active={aura === item.id}
                  onClick={() => {
                    setAura(item.id);
                    showToast(`فضای نوری شیشه: ${item.label}`);
                  }}
                >
                  <span className="aura-dot" style={{ background: item.swatch }} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-sm btn-with-icon"
              data-active={reducedTransparency}
              onClick={() => {
                setReducedTransparency((r) => {
                  const next = !r;
                  showToast(next ? 'حالت کاهش شفافیت (دسترس‌پذیری) فعال شد' : 'حالت شیشهٔ مات استاندارد فعال شد');
                  return next;
                });
              }}
              title="شبیه‌ساز prefers-reduced-transparency مطابق مهارت /accessibility-craft"
            >
              <IconAccessibility size={14} />
              <span>{reducedTransparency ? 'شفافیت کاهش‌یافته: فعال ✓' : 'تست کاهش شفافیت (A11y)'}</span>
            </button>
          </div>

          <div className="sidebar-mini-card">
            <div className="sidebar-mini-top">
              <img
                src="/app-icon-192.png"
                alt="نشان اسکیل‌پرو"
                width="38"
                height="38"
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
          {activeNav === 'studio' && (
            <TemplateStudioView
              onOpenSkill={handleOpenSkill}
              initialTemplateId={focusedTemplateId}
              onNotify={showToast}
            />
          )}

          {activeNav === 'tools' && <QuickToolsView onNotify={showToast} />}

          {activeNav === 'auditor' && <AuditorView onOpenSkill={handleOpenSkill} />}

          {activeNav === 'labs' && (
            <div className="stack-lg">
              <SectionGuide sectionKey="labs" />
              <div className="glass-options-grid two-col" role="tablist" aria-label="زیربخش‌های کارگاه">
                <button
                  type="button"
                  role="tab"
                  aria-selected={labsSubTab === 'labs'}
                  className="glass-option-card"
                  data-active={labsSubTab === 'labs'}
                  onClick={() => setLabsSubTab('labs')}
                >
                  <IconBadge tone="violet" size="sm">
                    <IconFlask size={18} />
                  </IconBadge>
                  <div className="glass-option-body">
                    <strong>۸ کارگاه عملی مقایسهٔ قبل و بعد</strong>
                    <span>آزمایش زندهٔ منحنی حرکت، چیدمان شکننده، فرم‌ها و باگ‌های واقعی</span>
                  </div>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={labsSubTab === 'wizard'}
                  className="glass-option-card"
                  data-active={labsSubTab === 'wizard'}
                  onClick={() => setLabsSubTab('wizard')}
                >
                  <IconBadge tone="indigo" size="sm">
                    <IconCompass size={18} />
                  </IconBadge>
                  <div className="glass-option-body">
                    <strong>مسیریاب هوشمند جریان کار (/ask-emil)</strong>
                    <span>پیشنهاد گام‌به‌گام مهارت‌ها بر اساس نوع پروژهٔ فعلی شما</span>
                  </div>
                </button>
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
              <div className="glass-options-grid two-col" role="tablist" aria-label="زیربخش‌های دانشنامه">
                <button
                  type="button"
                  role="tab"
                  aria-selected={knowledgeSubTab === 'skills'}
                  className="glass-option-card"
                  data-active={knowledgeSubTab === 'skills'}
                  onClick={() => setKnowledgeSubTab('skills')}
                >
                  <IconBadge tone="amber" size="sm">
                    <IconBook size={18} />
                  </IconBadge>
                  <div className="glass-option-body">
                    <strong>دانشنامهٔ کامل ۲۸ مهارت تخصصی</strong>
                    <span>قوانین طلایی، خط قرمزهای انتشار و کپی پرامپت هر مهارت</span>
                  </div>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={knowledgeSubTab === 'vocab'}
                  className="glass-option-card"
                  data-active={knowledgeSubTab === 'vocab'}
                  onClick={() => setKnowledgeSubTab('vocab')}
                >
                  <IconBadge tone="cyan" size="sm">
                    <IconVocabulary size={18} />
                  </IconBadge>
                  <div className="glass-option-body">
                    <strong>واژه‌نامهٔ حرکت ({toFaNum(catalog.vocabularyCount)} اصطلاح) و تقلب‌نامه‌ها</strong>
                    <span>فرهنگ معکوس پرامپت‌نویسی انیمیشن + ۲ تقلب‌نامهٔ سریع UI و کارایی</span>
                  </div>
                </button>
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
              <InstallView
                catalog={catalog}
                onNotify={showToast}
                initialSubTab={installSubTab}
              />
            </div>
          )}
        </main>
      </div>

      {/* Sonner-Inspired Tactile Frosted Glass Toast (/ask-sonner) */}
      <div
        className="glass-sonner-toast"
        role="status"
        aria-live="polite"
        data-open={Boolean(toastMsg)}
      >
        <IconCheck size={15} />
        <span>{toastMsg}</span>
      </div>

      {/* Floating Frosted Glass Mobile Bottom Dock */}
      <nav className="mobile-bottom-nav" aria-label="ناوبری موبایل">
        {NAV_ITEMS.map(({ id, tone, mobileLabel, Icon }) => (
          <button
            key={id}
            type="button"
            className="mobile-tab-btn"
            data-active={activeNav === id}
            onClick={() => switchSection(id)}
          >
            <span className={`mobile-tab-icon-pill tone-${tone}`}>
              <Icon size={18} />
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
        onSelectTemplate={handleOpenTemplate}
        onSelectWorkspace={handleOpenWorkspace}
      />
    </div>
  );
}
