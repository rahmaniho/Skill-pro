import React, { useState, useMemo, useEffect } from 'react';
import { SKILLS_FA } from '../data/skillsFa.js';
import { CATEGORY_FA, toFaNum } from '../utils/fa.js';
import {
  IconBadge,
  IconSearch,
  IconCopy,
  IconCheck,
  IconDownload,
  IconCode,
  IconArrowForward,
  getSkillIconComponent,
} from './Icons.jsx';

const CATEGORIES = ['all', 'new', 'motion', 'craft', 'workflow', 'platform'];

const CAT_TONE = {
  motion: 'violet',
  craft: 'indigo',
  workflow: 'amber',
  platform: 'cyan',
};

export function ExplorerView({ skills, initialSkillName }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedName, setSelectedName] = useState(initialSkillName || skills[0]?.name);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const [viewMode, setViewMode] = useState('fa');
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
    <div className="explorer-layout" data-mobile-detail={mobileShowDetail}>
      <aside className="surface-card explorer-sidebar">
        <div className="search-input-wrap">
          <IconSearch size={16} className="muted-icon" />
          <input
            type="search"
            className="text-input search-with-icon"
            placeholder="جستجو در ۲۸ مهارت (مثلاً فرم، تاریک، موبایل)..."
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
          نمایش {toFaNum(filtered.length)} از {toFaNum(skills.length)} مهارت (برای باز شدن لمس کنید)
        </div>

        <div className="skill-list" role="listbox" aria-label="فهرست مهارت‌ها">
          {filtered.map((s) => {
            const fa = SKILLS_FA[s.name] || {};
            const IconComp = getSkillIconComponent(s.name);
            const tone = CAT_TONE[s.category] || 'indigo';
            return (
              <button
                key={s.name}
                type="button"
                className="skill-list-item"
                data-active={selected?.name === s.name}
                onClick={() => {
                  setSelectedName(s.name);
                  setMobileShowDetail(true);
                }}
              >
                <div className="skill-item-top">
                  <span className="skill-item-title-row">
                    <IconBadge tone={tone} size="xs">
                      <IconComp size={15} />
                    </IconBadge>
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
          <button
            type="button"
            className="btn btn-sm mobile-back-to-list"
            onClick={() => setMobileShowDetail(false)}
          >
            <IconArrowForward size={15} />
            <span>بازگشت به فهرست ۲۸ مهارت</span>
          </button>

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
                {SelectedIcon && (
                  <IconBadge tone={CAT_TONE[selected.category] || 'indigo'} size="md">
                    <SelectedIcon size={20} />
                  </IconBadge>
                )}
                <span>{selectedFa?.titleFa || selected.title}</span>
              </h2>
              <p className="detail-summary">{selectedFa?.summaryFa || selected.description}</p>
            </div>

            <div className="detail-actions">
              <button type="button" className="btn btn-primary btn-with-icon" onClick={copyPrompt}>
                {copiedPrompt ? <IconCheck size={15} /> : <IconCopy size={15} />}
                <span>{copiedPrompt ? 'پرامپت کپی شد ✓' : 'کپی پرامپت SKILL.md'}</span>
              </button>
              <button type="button" className="btn btn-with-icon" onClick={downloadSkillMd}>
                <IconDownload size={15} />
                <span>دانلود فایل</span>
              </button>
            </div>
          </div>

          <div className="cmd-copy-bar">
            <code dir="ltr">{installCmd}</code>
            <button type="button" className="btn btn-sm" onClick={copyCmd}>
              {copiedCmd ? 'کپی شد ✓' : 'کپی دستور نصب تکی'}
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
                  <h3 className="sub-heading">خط قرمزها (هرگز منتشر نکنید!)</h3>
                  <div className="findings-cards-list">
                    {selectedFa.neverShipFa.map((row, idx) => (
                      <div key={idx} className="finding-card" data-sev="block">
                        <div className="finding-pair">
                          <div className="finding-box bad">
                            <small>ضدالگوی ممنوع</small>
                            <code>{row[0]}</code>
                          </div>
                          <div className="finding-box good">
                            <small>جایگزین استاندارد</small>
                            <code>{row[1]}</code>
                          </div>
                        </div>
                        <div className="finding-foot">
                          <p>{row[2]}</p>
                        </div>
                      </div>
                    ))}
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
