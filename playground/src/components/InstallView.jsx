import React, { useState } from 'react';

const TARGETS = [
  {
    id: 'skills-cli',
    title: 'Skills CLI (Claude Code, Codex, Cursor, Arena)',
    badge: 'Universal CLI',
    cmd: 'npx skills@latest add rahmaniho/Skill-pro',
    noteEn: 'Installs all 28 skills directly from the repository root skills/ directory.',
    noteFa: 'نصب مستقیم تمام ۲۸ مهارت از پوشهٔ استاندارد skills/ در ابزارهای ایجنتی.',
  },
  {
    id: 'claude-plugin',
    title: 'Claude Code Marketplace Plugin',
    badge: '/skill-pro:*',
    cmd: '/plugin marketplace add rahmaniho/Skill-pro\n/plugin install skill-pro@skill-pro',
    noteEn: 'Registers namespaced commands like /skill-pro:animate, /skill-pro:rtl-and-i18n, and /skill-pro:ask-emil.',
    noteFa: 'نصب به‌عنوان پلاگین رسمی Claude Code با دستوراتی مثل /skill-pro:rtl-and-i18n و /skill-pro:animate.',
  },
  {
    id: 'cursor',
    title: 'Cursor IDE Rules (.cursor/rules/*.mdc)',
    badge: '28 Glob-Scoped .mdc Rules',
    cmd: 'node scripts/export-agents.mjs --install cursor --dest /path/to/your-app',
    noteEn: 'Writes 28 file-glob-scoped .mdc rules (e.g. *.swift for SwiftUI/Swift, *.css/*.tsx for UI & motion).',
    noteFa: 'تولید و نصب ۲۸ فایل قانون .mdc با فیلتر پسوند هوشمند در پوشهٔ .cursor/rules پروژهٔ مقصد.',
  },
  {
    id: 'copilot',
    title: 'GitHub Copilot (.github/copilot-instructions.md)',
    badge: 'Root + Scoped applyTo',
    cmd: 'node scripts/export-agents.mjs --install copilot --dest /path/to/your-app',
    noteEn: 'Installs global Copilot instructions plus 28 path-scoped .instructions.md files.',
    noteFa: 'نصب دستورالعمل سراسری Copilot به‌همراه ۲۸ فایل راهنمای تفکیک‌شده بر اساس مسیر فایل‌ها.',
  },
  {
    id: 'windsurf',
    title: 'Windsurf & Universal AGENTS.md',
    badge: 'AGENTS.md + .windsurfrules',
    cmd: 'node scripts/export-agents.mjs --install agents --dest /path/to/your-app\nnode scripts/export-agents.mjs --install windsurf --dest /path/to/your-app',
    noteEn: 'Exports universal AGENTS.md and .windsurfrules from the single source of truth in skills/.',
    noteFa: 'خروجی استاندارد AGENTS.md و .windsurfrules هماهنگ با آخرین نسخهٔ اسکیل‌ها.',
  },
];

export function InstallView({ t, isFA }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, cmd) => {
    navigator.clipboard?.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {TARGETS.map((item) => (
        <section key={item.id} className="surface-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h2 style={{ margin: 0, fontSize: 16 }} dir="ltr">
                {item.title}
              </h2>
              <span className="brand-badge">{item.badge}</span>
            </div>
            <button type="button" className="btn" onClick={() => handleCopy(item.id, item.cmd)}>
              {copiedId === item.id ? t.copiedBtn : t.copyBtn}
            </button>
          </div>
          <p style={{ margin: '0 0 10px', fontSize: 13.5, color: 'var(--fg-secondary)' }}>
            {isFA ? item.noteFa : item.noteEn}
          </p>
          <pre className="code-box" style={{ margin: 0 }}>
            <code>{item.cmd}</code>
          </pre>
        </section>
      ))}
    </div>
  );
}
