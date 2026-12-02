import React, { useState } from 'react';
import { SKILLS_FA } from '../data/skillsFa.js';
import { toFaNum } from '../utils/fa.js';
import { IconDownload, IconCopy, IconCheck, IconTerminal } from './Icons.jsx';

const AGENT_TARGETS = [
  {
    id: 'claude',
    title: 'Claude Code و Skills CLI',
    badge: 'پلاگین بومی ۲۸ مهارت',
    desc: 'نصب مستقیم تمام ۲۸ مهارت به‌صورت اسلش‌کامند (مانند /animate، /polish و /rtl-and-i18n).',
    code: `# نصب کامل بستهٔ اسکیل‌پرو
npx skills add https://github.com/rahmaniho/Skill-pro

# یا نصب تکی یک مهارت خاص
npx skills add https://github.com/rahmaniho/Skill-pro --skill rtl-and-i18n`,
  },
  {
    id: 'cursor',
    title: 'Cursor IDE (.cursor/rules/*.mdc)',
    badge: '۲۹ فایل قانون هوشمند با تشخیص پسوند فایل',
    desc: 'فایل‌های آمادهٔ .mdc که به صورت خودکار بر اساس نوع فایل‌های پروژه (*.tsx، *.css، *.swift) فعال می‌شوند.',
    code: `# کپی قوانین آماده به پوشهٔ پروژهٔ شما
mkdir -p .cursor/rules
cp integrations/cursor/rules/*.mdc .cursor/rules/`,
  },
  {
    id: 'agents-md',
    title: 'استاندارد جهانی AGENTS.md (Codex / OpenCode / Zed)',
    badge: 'تک‌فایل جامع در ریشهٔ مخزن',
    desc: 'فایل استاندارد AGENTS.md که توسط اکثر ایجنت‌های مدرن کدنویسی به محض باز شدن پروژه خوانده می‌شود.',
    code: `cp AGENTS.md /path/to/your-project/AGENTS.md`,
  },
  {
    id: 'copilot-windsurf',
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

export function InstallView({ catalog }) {
  const [copiedId, setCopiedId] = useState(null);
  const [selectedSkills, setSelectedSkills] = useState(() => [
    'emil-design-eng',
    'animate',
    'polish',
    'rtl-and-i18n',
    'dark-mode-and-theming',
    'forms-and-inputs',
    'accessibility-craft',
    'mobile-native',
  ]);
  const [exportFormat, setExportFormat] = useState('agents-md');
  const [copiedCustom, setCopiedCustom] = useState(false);

  const copySnippet = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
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
      '> Generated via Skill-pro Interactive Workbench (`rahmaniho/Skill-pro`).',
      '',
      '## Core Tokens',
      '- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (150–250ms, max 300ms for UI)',
      '- `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`',
      '- Compositor-only motion (`transform`, `opacity`), `scale(0.95)` floor, `animation-fill-mode: backwards`, logical RTL properties, and `prefers-reduced-motion` support.',
      '',
      '## Selected Skills & Rules',
      '',
    ];

    for (const s of chosen) {
      const fa = SKILLS_FA[s.name];
      lines.push(`### /${s.name} — ${s.title}`);
      lines.push(s.description);
      if (fa?.keyRulesFa) {
        lines.push('');
        for (const r of fa.keyRulesFa) {
          lines.push(`- ${r}`);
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
  };

  const copyCustomBundle = () => {
    navigator.clipboard?.writeText(bundleText);
    setCopiedCustom(true);
    setTimeout(() => setCopiedCustom(false), 1600);
  };

  return (
    <div className="stack-lg">
      {/* Interactive Custom Rule-Pack Builder */}
      <section className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <span className="icon-badge">
              <IconDownload size={18} />
            </span>
            <div>
              <h2>سازندهٔ هوشمند بستهٔ سفارشی قوانین (Custom Rule-Pack Builder)</h2>
              <p>
                مهارت‌های موردنیاز پروژهٔ خود را تیک بزنید و خروجی آمادهٔ ایجنت محبوب خود را بلافاصله کپی یا
                دانلود کنید ({toFaNum(selectedSkills.length)} مهارت انتخاب شده).
              </p>
            </div>
          </div>
        </div>

        <div className="controls-bar">
          <div className="segmented">
            {[
              { id: 'agents-md', label: 'فایل AGENTS.md' },
              { id: 'copilot', label: 'GitHub Copilot' },
              { id: 'windsurf', label: 'Windsurf Rules' },
              { id: 'cli', label: 'اسکریپت نصب CLI' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                className="seg-btn"
                data-active={exportFormat === f.id}
                onClick={() => setExportFormat(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <button type="button" className="btn" onClick={selectAll}>
            انتخاب هر ۲۸ مهارت
          </button>
          <button type="button" className="btn" onClick={selectNewOnly}>
            فقط ۸ مهارت جدید اسکیل‌پرو
          </button>
        </div>

        <div className="builder-skills-grid">
          {catalog.skills.map((s) => {
            const checked = selectedSkills.includes(s.name);
            const fa = SKILLS_FA[s.name] || {};
            return (
              <label key={s.name} className="builder-check-card" data-checked={checked}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleSkill(s.name)}
                />
                <div className="builder-check-text">
                  <strong>{fa.titleFa || s.title}</strong>
                  <span dir="ltr">/{s.name}</span>
                </div>
              </label>
            );
          })}
        </div>

        <div className="bundle-preview-head">
          <span>پیش‌نمایش بستهٔ خروجی تولیدشده:</span>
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
        {AGENT_TARGETS.map((item) => (
          <section key={item.id} className="surface-card install-card">
            <div className="install-top">
              <div>
                <h3 className="install-card-title">
                  <IconTerminal size={17} />
                  <span>{item.title}</span>
                </h3>
                <span className="cat-pill">{item.badge}</span>
              </div>
              <button
                type="button"
                className="btn btn-with-icon"
                onClick={() => copySnippet(item.id, item.code)}
              >
                {copiedId === item.id ? <IconCheck size={14} /> : <IconCopy size={14} />}
                <span>{copiedId === item.id ? 'کپی شد ✓' : 'کپی دستور'}</span>
              </button>
            </div>
            <p>{item.desc}</p>
            <pre className="code-block" dir="ltr">
              <code>{item.code}</code>
            </pre>
          </section>
        ))}
      </div>
    </div>
  );
}
