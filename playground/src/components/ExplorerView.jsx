import React, { useState, useMemo, useEffect } from 'react';
import { SKILLS_FA } from '../data/skillsFa.js';
import { CATEGORY_FA, toFaNum } from '../utils/fa.js';
import {
  IconSearch,
  IconCopy,
  IconCheck,
  IconDownload,
  IconCode,
  getSkillIconComponent,
} from './Icons.jsx';

const CATEGORIES = ['all', 'new', 'motion', 'craft', 'workflow', 'platform'];

export function ExplorerView({ skills, initialSkillName }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedName, setSelectedName] = useState(initialSkillName || skills[0]?.name);
  const [viewMode, setViewMode] = useState('fa'); // 'fa' | 'raw'
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    if (initialSkillName) {
      setSelectedName(initialSkillName);
      setCategory('all');
      setQuery('');
    }
  }, [initialSkillName]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skills.filter((s) => {
      const fa = SKILLS_FA[s.name] || {};
      const catMatch =
        category === 'all' ||
        (category === 'new' ? s.isSkillProAddition : s.category === category);
      const qMatch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        (fa.titleFa || '').toLowerCase().includes(q) ||
        (fa.summaryFa || '').toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [skills, query, category]);

  const selected =
    filtered.find((s) => s.name === selectedName) ||
    skills.find((s) => s.name === selectedName) ||
    filtered[0] ||
    skills[0];

  const selectedFa = (selected && SKILLS_FA[selected.name]) || null;
  const SelectedIcon = selected ? getSkillIconComponent(selected.name) : null;

  const copyPrompt = () => {
    if (!selected) return;
    navigator.clipboard?.writeText(selected.body);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1600);
  };

  const installCmd = selected
    ? `npx skills add https://github.com/rahmaniho/Skill-pro --skill ${selected.name}`
    : '';

  const copyCmd = () => {
    navigator.clipboard?.writeText(installCmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1600);
  };

  const downloadSkillMd = () => {
    if (!selected) return;
    const blob = new Blob([selected.body], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selected.name}-SKILL.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="explorer-layout">
      <aside className="surface-card explorer-sidebar">
        <div className="search-input-wrap">
          <IconSearch size={16} className="muted-icon" />
          <input
            type="search"
            className="text-input search-with-icon"
            placeholder="جستجو در ۲۸ مهارت (مثلاً فرم، تاریک، انیمیشن)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="filter-chips">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className="chip-btn"
              data-active={category === c}
              onClick={() => setCategory(c)}
            >
              {c === 'new' ? 'افزودهٔ اسکیل‌پرو (۸)' : CATEGORY_FA[c]}
            </button>
          ))}
        </div>

        <div className="sidebar-count">
          نمایش {toFaNum(filtered.length)} از {toFaNum(skills.length)} مهارت تخصصی
        </div>

        <div className="skill-list" role="listbox" aria-label="فهرست مهارت‌ها">
          {filtered.map((s) => {
            const fa = SKILLS_FA[s.name] || {};
            const IconComp = getSkillIconComponent(s.name);
            return (
              <button
                key={s.name}
                type="button"
                className="skill-list-item"
                data-active={selected?.name === s.name}
                onClick={() => setSelectedName(s.name)}
              >
                <div className="skill-item-top">
                  <span className="skill-item-title-row">
                    <IconComp size={16} />
                    <strong>{fa.titleFa || s.title}</strong>
                  </span>
                  {s.isSkillProAddition && <span className="pro-pill">جدید</span>}
                </div>
                <div className="skill-item-slug" dir="ltr">
                  /{s.name}
                </div>
                <span className="skill-item-desc">{fa.summaryFa || s.description}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {selected && (
        <article className="surface-card explorer-detail">
          <div className="detail-header">
            <div className="detail-title-group">
              <div className="detail-badges">
                <span className="skill-tag" dir="ltr">
                  /{selected.name}
                </span>
                <span className="cat-pill">{CATEGORY_FA[selected.category]}</span>
                {selected.isSkillProAddition && (
                  <span className="pro-pill">مهارت اختصاصی اسکیل‌پرو</span>
                )}
              </div>
              <h2 className="detail-h2">
                {SelectedIcon && <SelectedIcon size={22} />}
                <span>{selectedFa?.titleFa || selected.title}</span>
              </h2>
              <p className="detail-summary">{selectedFa?.summaryFa || selected.description}</p>
            </div>

            <div className="detail-actions">
              <button type="button" className="btn btn-with-icon" onClick={copyPrompt}>
                {copiedPrompt ? <IconCheck size={15} /> : <IconCopy size={15} />}
                <span>{copiedPrompt ? 'پرامپت کپی شد' : 'کپی پرامپت SKILL.md'}</span>
              </button>
              <button type="button" className="btn btn-with-icon" onClick={downloadSkillMd}>
                <IconDownload size={15} />
                <span>دانلود فایل</span>
              </button>
            </div>
          </div>

          <div className="cmd-copy-bar">
            <code dir="ltr">{installCmd}</code>
            <button type="button" className="btn" onClick={copyCmd}>
              {copiedCmd ? 'کپی شد ✓' : 'کپی دستور نصب'}
            </button>
          </div>

          <div className="segmented mode-switch">
            <button
              type="button"
              className="seg-btn"
              data-active={viewMode === 'fa'}
              onClick={() => setViewMode('fa')}
            >
              راهنمای جامع فارسی و قوانین اجرایی
            </button>
            <button
              type="button"
              className="seg-btn"
              data-active={viewMode === 'raw'}
              onClick={() => setViewMode('raw')}
            >
              <IconCode size={14} />
              <span>متن کامل پرامپت اصلی ایجنت (SKILL.md)</span>
            </button>
          </div>

          {viewMode === 'fa' && selectedFa ? (
            <div className="fa-guide-body stack-md">
              <div className="info-callout">
                <strong>چه زمانی از این مهارت استفاده کنیم؟</strong>
                <p>{selectedFa.whenToUseFa}</p>
              </div>

              <div>
                <h3 className="sub-heading">اصول و قوانین طلایی در اسکیل‌پرو</h3>
                <ul className="fa-rules-list">
                  {selectedFa.keyRulesFa.map((rule, idx) => (
                    <li key={idx}>
                      <span className="rule-bullet">{toFaNum(idx + 1)}</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedFa.neverShipFa && selectedFa.neverShipFa.length > 0 && (
                <div>
                  <h3 className="sub-heading">جدول خط قرمزها (هرگز منتشر نکنید!)</h3>
                  <div className="md-table-wrap">
                    <table className="md-table">
                      <thead>
                        <tr>
                          <th>ضدالگوی ممنوع</th>
                          <th>استاندارد جایگزین در اسکیل‌پرو</th>
                          <th>چرایی فنی و تجربهٔ کاربری</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedFa.neverShipFa.map((row, idx) => (
                          <tr key={idx}>
                            <td>
                              <code>{row[0]}</code>
                            </td>
                            <td>
                              <code>{row[1]}</code>
                            </td>
                            <td>{row[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {selected.references.length > 0 && (
                <div className="refs-strip">
                  <span>فایل‌های مرجع همراه در مخزن:</span>
                  {selected.references.map((r) => (
                    <code key={r} dir="ltr">
                      {r}
                    </code>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="raw-prompt-box" dir="ltr">
              <pre>{selected.body}</pre>
            </div>
          )}
        </article>
      )}
    </div>
  );
}
