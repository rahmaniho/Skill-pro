import React, { useState, useEffect, useMemo, useRef } from 'react';
import { SKILLS_FA } from '../data/skillsFa.js';
import { VOCAB_FA_MAP } from '../data/vocabularyFa.js';
import { IconSearch, IconX, getSkillIconComponent, IconVocabulary } from './Icons.jsx';

export function CommandPalette({ open, onClose, catalog, onSelectSkill, onSelectVocab }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const skillItems = catalog.skills.map((s) => {
      const fa = SKILLS_FA[s.name] || {};
      return {
        type: 'skill',
        id: s.name,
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
        title: `${vfa.faTitle || v.term} (${v.term})`,
        subtitle: vfa.faDef || v.definition,
        searchBlob: `${v.term} ${v.definition} ${vfa.faTitle || ''} ${vfa.faDef || ''}`.toLowerCase(),
      };
    });

    const all = [...skillItems, ...vocabItems];
    if (!q) return skillItems.slice(0, 10);
    return all.filter((item) => item.searchBlob.includes(q)).slice(0, 14);
  }, [catalog, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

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
      const item = results[activeIndex];
      if (item.type === 'skill') onSelectSkill(item.id);
      else onSelectVocab(item.id);
      onClose();
    }
  };

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی سریع اسکیل‌پرو"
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
            placeholder="جستجوی فوری در ۲۸ مهارت و ۶۰+ اصطلاح (مثلاً راست‌به‌چپ، فنر، مودال، SwiftUI)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-ghost-btn" onClick={onClose} aria-label="بستن جستجو">
            <IconX size={16} />
          </button>
        </div>

        <div className="cmd-results">
          {results.length === 0 ? (
            <div className="cmd-empty">موردی با عبارت «{query}» یافت نشد.</div>
          ) : (
            results.map((item, idx) => {
              const IconComp =
                item.type === 'skill' ? getSkillIconComponent(item.id) : IconVocabulary;
              return (
                <button
                  key={`${item.type}-${item.id}`}
                  type="button"
                  className="cmd-item"
                  data-active={idx === activeIndex}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    if (item.type === 'skill') onSelectSkill(item.id);
                    else onSelectVocab(item.id);
                    onClose();
                  }}
                >
                  <span className="cmd-item-icon">
                    <IconComp size={17} />
                  </span>
                  <span className="cmd-item-body">
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </span>
                  <span className="cmd-item-tag">
                    {item.type === 'skill' ? 'مهارت' : 'واژه‌نامه'}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ جابه‌جایی</span>
          <span>↵ باز کردن</span>
          <span>Esc بستن (بدون انیمیشن مزاحم طبق قانون ۱۰۰+ بار در روز)</span>
        </div>
      </div>
    </div>
  );
}
