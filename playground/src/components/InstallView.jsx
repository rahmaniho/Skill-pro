import React, { useState, useEffect } from 'react';
import { SKILLS_FA } from '../data/skillsFa.js';
import { toFaNum } from '../utils/fa.js';
import {
  IconBadge,
  IconDownload,
  IconCopy,
  IconCheck,
  IconTerminal,
  IconLayers,
  IconSparkles,
  IconCode,
  IconSmartphone,
  IconMotion,
  IconFileText,
  getSkillIconComponent,
  getSkillTone,
} from './Icons.jsx';
import { DesignSystemGenerator } from './DesignSystemGenerator.jsx';

const AGENT_TARGETS = [
  {
    id: 'claude',
    tone: 'indigo',
    Icon: IconSparkles,
    title: 'Claude Code و Skills CLI',
    badge: 'پلاگین بومی ۲۸ مهارت',
    desc: 'نصب مستقیم تمام ۲۸ مهارت به‌صورت اسلش‌کامند (مانند /animate، /layout-and-optical-alignment و /rtl-and-i18n).',
    code: `# نصب کامل بستهٔ اسکیل‌پرو
npx skills add https://github.com/rahmaniho/Skill-pro

# یا نصب تکی یک مهارت خاص
npx skills add https://github.com/rahmaniho/Skill-pro --skill rtl-and-i18n`,
  },
  {
    id: 'cursor',
    tone: 'cyan',
    Icon: IconLayers,
    title: 'Cursor IDE (.cursor/rules/*.mdc)',
    badge: '۲۹ فایل قانون هوشمند با تشخیص پسوند فایل',
    desc: 'فایل‌های آمادهٔ .mdc که به صورت خودکار بر اساس نوع فایل‌های پروژه (*.tsx، *.css، *.swift) فعال می‌شوند.',
    code: `# کپی قوانین آماده به پوشهٔ پروژهٔ شما
mkdir -p .cursor/rules
cp integrations/cursor/rules/*.mdc .cursor/rules/`,
  },
  {
    id: 'agents-md',
    tone: 'emerald',
    Icon: IconCode,
    title: 'استاندارد جهانی AGENTS.md (Codex / OpenCode / Zed)',
    badge: 'تک‌فایل جامع در ریشهٔ مخزن',
    desc: 'فایل استاندارد AGENTS.md که توسط اکثر ایجنت‌های مدرن کدنویسی به محض باز شدن پروژه خوانده می‌شود.',
    code: `cp AGENTS.md /path/to/your-project/AGENTS.md`,
  },
  {
    id: 'copilot-windsurf',
    tone: 'violet',
    Icon: IconTerminal,
    title: 'GitHub Copilot و Windsurf',
    badge: 'فایل‌های دستورالعمل آماده',
    desc: 'پشتیبانی بومی از دستورالعمل‌های مخزن در VS Code، JetBrains و Windsurf.',
    code: `# برای GitHub Copilot
mkdir -p .github
cp integrations/github-copilot/copilot-instructions.md .github/copilot-instructions.md

# برای Windsurf
cp integrations/windsurf/.windsurfrules .windsurfrules`,
  },
];

const FORMAT_OPTIONS = [
  {
    id: 'agents-md',
    tone: 'emerald',
    Icon: IconCode,
    label: 'فایل استاندارد AGENTS.md',
    sub: 'سازگار با Codex، Claude و ایجنت‌های مدرن',
  },
  {
    id: 'copilot',
    tone: 'indigo',
    Icon: IconLayers,
    label: 'GitHub Copilot',
    sub: 'خروجی copilot-instructions.md برای VS Code',
  },
  {
    id: 'windsurf',
    tone: 'cyan',
    Icon: IconSparkles,
    label: 'قوانین Windsurf',
    sub: 'فایل آمادهٔ .windsurfrules در ریشهٔ پروژه',
  },
  {
    id: 'cli',
    tone: 'rose',
    Icon: IconTerminal,
    label: 'اسکریپت نصب CLI',
    sub: 'دستورات خط فرمان npx skills برای ترمینال',
  },
];

export function InstallView({ catalog, onNotify, initialSubTab = 'rules' }) {
  const [subTab, setSubTab] = useState(initialSubTab);

  useEffect(() => {
    if (initialSubTab) setSubTab(initialSubTab);
  }, [initialSubTab]);
  const [copiedId, setCopiedId] = useState(null);
  const [selectedSkills, setSelectedSkills] = useState(() => [
    'emil-design-eng',
    'animate',
    'layout-and-optical-alignment',
    'rtl-and-i18n',
    'surfaces-and-dark-mode',
    'forms-and-states',
    'typography-craft',
    'accessibility-craft',
    'mobile-native',
  ]);
  const [exportFormat, setExportFormat] = useState('agents-md');
  const [detailLevel, setDetailLevel] = useState('full'); // 'full' | 'concise'
  const [copiedCustom, setCopiedCustom] = useState(false);

  const copySnippet = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    onNotify?.('دستور نصب در کلیپ‌بورد کپی شد');
    setTimeout(() => setCopiedId(null), 1600);
  };

  const toggleSkill = (name) => {
    setSelectedSkills((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  };

  const selectAll = () => setSelectedSkills(catalog.skills.map((s) => s.name));
  const selectNewOnly = () =>
    setSelectedSkills(catalog.skills.filter((s) => s.isSkillProAddition).map((s) => s.name));
  const selectPersianWebPreset = () =>
    setSelectedSkills([
      'emil-design-eng',
      'animate',
      'layout-and-optical-alignment',
      'rtl-and-i18n',
      'surfaces-and-dark-mode',
      'forms-and-states',
      'typography-craft',
      'accessibility-craft',
      'mobile-native',
    ]);
  const selectMobileAppsPreset = () =>
    setSelectedSkills([
      'apple-design',
      'mobile-native',
      'gestures',
      'animate-expo',
      'animate-swiftui',
      'write-swift',
      'accessibility-craft',
    ]);
  const selectMotionPreset = () =>
    setSelectedSkills([
      'animate',
      'choreograph',
      'animation-performance',
      'modern-web-motion',
      'review-animations',
      'remove-animations',
      'improve-animations',
    ]);

  const buildCustomBundle = () => {
    const chosen = catalog.skills.filter((s) => selectedSkills.includes(s.name));
    if (exportFormat === 'cli') {
      return chosen
        .map((s) => `npx skills add https://github.com/rahmaniho/Skill-pro --skill ${s.name}`)
        .join('\n');
    }

    const lines = [
      `# Skill-pro Custom Design-Engineering Rules (${chosen.length} Skills)`,
      '',
      '> Generated via Skill-pro Studio Glassmorphism Workbench (`rahmaniho/Skill-pro`).',
      '',
      '## Core Tokens & Glassmorphism Standards',
      '- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (150–250ms, max 300ms for UI)',
      '- `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`',
      '- Frosted glass surfaces: `backdrop-filter: blur(20px) saturate(170%)`, `-webkit-backdrop-filter`, 1px specular border, WCAG AA contrast, and `@media (prefers-reduced-transparency: reduce)` opaque fallback.',
      '- Compositor-only motion (`transform`, `opacity`), `scale(0.95)` floor, `animation-fill-mode: backwards`, concentric radii (`R_outer = R_inner + padding`), `tabular-nums`, logical RTL properties, and `prefers-reduced-motion` support.',
      '',
      '## Selected Skills & Actionable Rules',
      '',
    ];

    for (const s of chosen) {
      const fa = SKILLS_FA[s.name];
      lines.push(`### /${s.name} — ${s.title}`);
      lines.push(s.description);

      if (detailLevel === 'full' && fa) {
        if (fa.goldenRulesFa?.length) {
          lines.push('');
          lines.push('**قوانین طلایی اجرایی (Golden Rules):**');
          for (const rule of fa.goldenRulesFa) {
            lines.push(`- ${rule}`);
          }
        }
        if (fa.neverShipFa?.length) {
          lines.push('');
          lines.push('**خط قرمزهای انتشار (Never Ship -> Ship Instead):**');
          for (const [bad, good, why] of fa.neverShipFa) {
            lines.push(`- ❌ هرگز: ${bad} ← ✅ استاندارد: ${good} (${why})`);
          }
        }
      }
      lines.push('');
    }
    return lines.join('\n');
  };

  const bundleText = buildCustomBundle();

  const downloadCustomBundle = () => {
    const filename =
      exportFormat === 'agents-md'
        ? 'AGENTS.md'
        : exportFormat === 'windsurf'
        ? '.windsurfrules'
        : exportFormat === 'copilot'
        ? 'copilot-instructions.md'
        : 'install-skill-pro.sh';
    const blob = new Blob([bundleText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    onNotify?.(`فایل ${filename} با ${toFaNum(selectedSkills.length)} مهارت دانلود شد`);
  };

  const copyCustomBundle = () => {
    navigator.clipboard?.writeText(bundleText);
    setCopiedCustom(true);
    onNotify?.(`بستهٔ کامل ${toFaNum(selectedSkills.length)} مهارت در کلیپ‌بورد کپی شد`);
    setTimeout(() => setCopiedCustom(false), 1600);
  };

  return (
    <div className="stack-lg">
      {/* Sub-workspace option cards: AI Rule-Pack vs DESIGN.md System Builder */}
      <div className="glass-options-grid two-col">
        <button
          type="button"
          className="glass-option-card"
          data-active={subTab === 'rules'}
          onClick={() => setSubTab('rules')}
        >
          <IconBadge tone="rose" size="sm">
            <IconDownload size={16} />
          </IconBadge>
          <div className="glass-option-body">
            <strong>سازندهٔ بستهٔ قوانین ایجنت‌ها (AGENTS.md / Cursor / CLI)</strong>
            <span>انتخاب از میان ۲۸ مهارت مهندسی رابط کاربری و دریافت خروجی آماده برای هوش مصنوعی</span>
          </div>
        </button>

        <button
          type="button"
          className="glass-option-card"
          data-active={subTab === 'design-md'}
          onClick={() => setSubTab('design-md')}
        >
          <IconBadge tone="cyan" size="sm">
            <IconFileText size={16} />
          </IconBadge>
          <div className="glass-option-body">
            <strong>طراح سیستم دیزاین پروژه (DESIGN.md + tokens.css)</strong>
            <span>تولید سند هویت بصری و متغیرهای CSS پروژه با رنگ برند، فونت و هندسهٔ دلخواه</span>
          </div>
        </button>
      </div>

      {subTab === 'design-md' ? (
        <DesignSystemGenerator onNotify={onNotify} />
      ) : (
        <>
      {/* Interactive Custom Rule-Pack Builder */}
      <section className="surface-card stack-md">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="rose" size="md">
              <IconDownload size={19} />
            </IconBadge>
            <div>
              <h2>سازندهٔ هوشمند بستهٔ سفارشی قوانین (Custom Rule-Pack Builder)</h2>
              <p>
                فرمت خروجی، سطح جزئیات و مهارت‌های موردنیاز پروژهٔ خود را انتخاب کنید تا فایل استاندارد همراه با قوانین طلایی و خط قرمزها تولید شود ({toFaNum(selectedSkills.length)} از {toFaNum(catalog.skills.length)} مهارت انتخاب شده).
              </p>
            </div>
          </div>

          <div className="segmented" aria-label="سطح جزئیات قوانین خروجی">
            <button
              type="button"
              className="seg-btn"
              data-active={detailLevel === 'full'}
              onClick={() => setDetailLevel('full')}
            >
              کامل (همراه با قوانین طلایی و خط قرمزها)
            </button>
            <button
              type="button"
              className="seg-btn"
              data-active={detailLevel === 'concise'}
              onClick={() => setDetailLevel('concise')}
            >
              فشرده (خلاصهٔ انگلیسی)
            </button>
          </div>
        </div>

        {/* Step 1: Option-by-Option Export Format Cards */}
        <div>
          <span className="field-label" style={{ display: 'block', marginBottom: 8 }}>
            گام ۱ — انتخاب فرمت خروجی متناسب با ابزار کدنویسی شما:
          </span>
          <div className="glass-options-grid four-col">
            {FORMAT_OPTIONS.map(({ id, tone, Icon, label, sub }) => (
              <button
                key={id}
                type="button"
                className="glass-option-card"
                data-active={exportFormat === id}
                onClick={() => setExportFormat(id)}
              >
                <IconBadge tone={tone} size="sm">
                  <Icon size={17} />
                </IconBadge>
                <div className="glass-option-body">
                  <strong>{label}</strong>
                  <span>{sub}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Quick Preset Bundles */}
        <div className="controls-bar">
          <span className="option-micro-lbl">گام ۲ — بسته‌های آمادهٔ انتخاب سریع:</span>
          <button type="button" className="btn btn-sm btn-with-icon" onClick={selectPersianWebPreset}>
            <IconSparkles size={14} />
            <span>وب فارسی و شیشه‌ای (۹ مهارت)</span>
          </button>
          <button type="button" className="btn btn-sm btn-with-icon" onClick={selectMotionPreset}>
            <IconMotion size={14} />
            <span>مهندسی انیمیشن (۷ مهارت)</span>
          </button>
          <button type="button" className="btn btn-sm btn-with-icon" onClick={selectMobileAppsPreset}>
            <IconSmartphone size={14} />
            <span>اپ بومی موبایل (۷ مهارت)</span>
          </button>
          <button type="button" className="btn btn-sm" onClick={selectAll}>
            انتخاب هر ۲۸ مهارت
          </button>
          <button type="button" className="btn btn-sm" onClick={selectNewOnly}>
            ۸ مهارت جدید اسکیل‌پرو
          </button>
        </div>

        {/* Step 3: Skill Checkboxes with Bespoke 3D Glass Icons */}
        <div className="builder-skills-grid">
          {catalog.skills.map((s) => {
            const checked = selectedSkills.includes(s.name);
            const fa = SKILLS_FA[s.name] || {};
            const SkillIcon = getSkillIconComponent(s.name);
            const tone = getSkillTone(s.name);
            return (
              <label key={s.name} className="builder-check-card" data-checked={checked}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleSkill(s.name)}
                />
                <IconBadge tone={tone} size="xs">
                  <SkillIcon size={14} />
                </IconBadge>
                <div className="builder-check-text">
                  <strong>{fa.titleFa || s.title}</strong>
                  <span dir="ltr">/{s.name}</span>
                </div>
              </label>
            );
          })}
        </div>

        <div className="bundle-preview-head">
          <strong>گام نهایی — پیش‌نمایش و دانلود فایل تولیدشده:</strong>
          <div className="detail-actions">
            <button type="button" className="btn btn-with-icon" onClick={copyCustomBundle}>
              {copiedCustom ? <IconCheck size={15} /> : <IconCopy size={15} />}
              <span>{copiedCustom ? 'در کلیپ‌بورد کپی شد ✓' : 'کپی متن خروجی'}</span>
            </button>
            <button
              type="button"
              className="btn btn-primary btn-with-icon"
              onClick={downloadCustomBundle}
            >
              <IconDownload size={15} />
              <span>دانلود مستقیم فایل</span>
            </button>
          </div>
        </div>

        <pre className="code-block bundle-preview" dir="ltr">
          <code>{bundleText}</code>
        </pre>
      </section>

      {/* Multi-Agent Ready-Made Targets */}
      <div className="install-grid">
        {AGENT_TARGETS.map((item) => {
          const TIcon = item.Icon;
          return (
            <section key={item.id} className="surface-card install-card">
              <div className="install-top">
                <div className="section-head-title">
                  <IconBadge tone={item.tone} size="sm">
                    <TIcon size={17} />
                  </IconBadge>
                  <div>
                    <h3 className="install-card-title">{item.title}</h3>
                    <span className="cat-pill">{item.badge}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-with-icon"
                  onClick={() => copySnippet(item.id, item.code)}
                >
                  {copiedId === item.id ? <IconCheck size={14} /> : <IconCopy size={14} />}
                  <span>{copiedId === item.id ? 'کپی شد ✓' : 'کپی دستور'}</span>
                </button>
              </div>
              <p className="install-desc">{item.desc}</p>
              <pre className="code-block" dir="ltr">
                <code>{item.code}</code>
              </pre>
            </section>
          );
        })}
      </div>
        </>
      )}
    </div>
  );
}
