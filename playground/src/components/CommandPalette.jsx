import React, { useState, useEffect, useMemo, useRef } from 'react';
import { SKILLS_FA } from '../data/skillsFa.js';
import { VOCAB_FA_MAP } from '../data/vocabularyFa.js';
import { LIVE_TEMPLATES } from '../data/liveTemplates.js';
import {
  IconBadge,
  IconSearch,
  IconX,
  getSkillIconComponent,
  IconVocabulary,
  IconTemplate,
  IconSliders,
  IconShieldCheck,
  IconFileText,
} from './Icons.jsx';

const QUICK_WORKSPACES = [
  {
    type: 'workspace',
    id: 'tools',
    tone: 'cyan',
    Icon: IconSliders,
    title: 'جعبه ابزار مهندسی (Glassmorphism، فنر چندپلتفرمی، مبدل BiDi فارسی)',
    subtitle: '۹ ابزار کدساز زنده شامل محاسبه‌گر گوشهٔ هم‌مرکز، تست کنتراست WCAG و مشاور کتابخانه',
    searchBlob: 'tools glassmorphism شیشه فنر spring bidi فارسی کنتراست wcag ابزار کتابخانه',
  },
  {
    type: 'workspace',
    id: 'auditor',
    tone: 'amber',
    Icon: IconShieldCheck,
    title: 'ممیزی هوشمند کد CSS / JSX / Swift و آزمایشگاه فیزیک',
    subtitle: 'بررسی خودکار ۹ خطای رایج انیمیشن و استایل همراه با کد اصلاح‌شده',
    searchBlob: 'auditor labs ممیزی کد خطا تست انیمیشن آزمایشگاه',
  },
  {
    type: 'workspace',
    id: 'design-md',
    tone: 'rose',
    Icon: IconFileText,
    title: 'طراح سیستم دیزاین پروژه (DESIGN.md + tokens.css)',
    subtitle: 'ساخت سند هویت بصری، رنگ برند، زوج فونت فارسی و متغیرهای CSS',
    searchBlob: 'design.md tokens.css سیستم دیزاین فونت رنگ برند نصب rules agents.md',
  },
];

export function CommandPalette({
  open,
  onClose,
  catalog,
  onSelectSkill,
  onSelectVocab,
  onSelectTemplate,
  onSelectWorkspace,
}) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState('all'); // 'all' | 'template' | 'skill' | 'vocab'
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setScope('all');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const templateItems = LIVE_TEMPLATES.map((t) => ({
      type: 'template',
      id: t.id,
      tone: 'indigo',
      title: t.title,
      subtitle: `${t.category} — ${t.summary}`,
      searchBlob: `${t.id} ${t.title} ${t.category} ${t.summary} ${(t.highlights || []).join(' ')}`.toLowerCase(),
    }));

    const skillItems = catalog.skills.map((s) => {
      const fa = SKILLS_FA[s.name] || {};
      return {
        type: 'skill',
        id: s.name,
        tone: s.isSkillProAddition ? 'emerald' : 'indigo',
        title: fa.titleFa || s.title,
        subtitle: `/${s.name} — ${fa.summaryFa || s.description}`,
        searchBlob: `${s.name} ${s.title} ${s.description} ${fa.titleFa || ''} ${fa.summaryFa || ''}`.toLowerCase(),
      };
    });

    const vocabItems = catalog.vocabulary.map((v) => {
      const vfa = VOCAB_FA_MAP[v.term] || {};
      return {
        type: 'vocab',
        id: v.term,
        tone: 'amber',
        title: `${vfa.faTitle || v.term} (${v.term})`,
        subtitle: vfa.faDef || v.definition,
        searchBlob: `${v.term} ${v.definition} ${vfa.faTitle || ''} ${vfa.faDef || ''}`.toLowerCase(),
      };
    });

    const pool =
      scope === 'template'
        ? [...templateItems, ...QUICK_WORKSPACES]
        : scope === 'skill'
        ? skillItems
        : scope === 'vocab'
        ? vocabItems
        : [...QUICK_WORKSPACES, ...templateItems, ...skillItems, ...vocabItems];

    if (!q) return pool.slice(0, 14);
    return pool.filter((item) => item.searchBlob.includes(q)).slice(0, 18);
  }, [catalog, query, scope]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, scope]);

  if (!open) return null;

  const activateItem = (item) => {
    if (item.type === 'skill') onSelectSkill?.(item.id);
    else if (item.type === 'vocab') onSelectVocab?.(item.id);
    else if (item.type === 'template') onSelectTemplate?.(item.id);
    else if (item.type === 'workspace') onSelectWorkspace?.(item.id);
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      activateItem(results[activeIndex]);
    }
  };

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی شیشه‌ای جامع اسکیل‌پرو"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      {/* Zero animation on Command Palette per Skill-pro's 100+/day keyboard rule */}
      <div className="cmd-dialog">
        <div className="cmd-input-row">
          <IconSearch size={18} className="muted-icon" />
          <input
            ref={inputRef}
            type="search"
            className="cmd-input"
            placeholder="جستجو در ۱۲ قالب زنده، ۹ ابزار کدساز، ۲۸ مهارت و ۹۳ اصطلاح (مثلاً تیکت، آموزش، فنر، DESIGN.md)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-ghost-btn" onClick={onClose} aria-label="بستن جستجو">
            <IconX size={16} />
          </button>
        </div>

        <div className="cmd-scope-row">
          {[
            { id: 'all', label: 'همهٔ بخش‌ها' },
            { id: 'template', label: '۱۲ قالب زنده و ابزارها' },
            { id: 'skill', label: '۲۸ مهارت تخصصی' },
            { id: 'vocab', label: '۹۳ اصطلاح حرکت' },
          ].map((sc) => (
            <button
              key={sc.id}
              type="button"
              className="chip-btn"
              data-active={scope === sc.id}
              onClick={() => setScope(sc.id)}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div className="cmd-results">
          {results.length === 0 ? (
            <div className="cmd-empty">موردی با عبارت «{query}» یافت نشد.</div>
          ) : (
            results.map((item, idx) => {
              const IconComp =
                item.type === 'skill'
                  ? getSkillIconComponent(item.id)
                  : item.type === 'template'
                  ? IconTemplate
                  : item.type === 'workspace'
                  ? item.Icon || IconSliders
                  : IconVocabulary;
              const tagLabel =
                item.type === 'skill'
                  ? 'مهارت'
                  : item.type === 'template'
                  ? 'قالب زنده'
                  : item.type === 'workspace'
                  ? 'ابزار استودیو'
                  : 'واژه‌نامه';

              return (
                <button
                  key={`${item.type}-${item.id}`}
                  type="button"
                  className="cmd-item"
                  data-active={idx === activeIndex}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => activateItem(item)}
                >
                  <IconBadge tone={item.tone} size="xs">
                    <IconComp size={15} />
                  </IconBadge>
                  <span className="cmd-item-body">
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </span>
                  <span className="cmd-item-tag">{tagLabel}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ جابه‌جایی</span>
          <span>↵ پرش فوری</span>
          <span>Alt+1..6 جابه‌جایی صفحه</span>
          <span>Esc بستن بدون تأخیر</span>
        </div>
      </div>
    </div>
  );
}
