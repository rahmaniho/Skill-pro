import React, { useState, useMemo, useEffect } from 'react';
import {
  VOCAB_CATEGORY_FA,
  VOCAB_FA_MAP,
  UI_CHEATSHEET_FA,
  PERF_CHEATSHEET_FA,
} from '../data/vocabularyFa.js';
import { toFaNum } from '../utils/fa.js';
import {
  IconBadge,
  IconSearch,
  IconCopy,
  IconCheck,
  IconVocabulary,
  IconLayers,
  IconGauge,
  IconMotion,
} from './Icons.jsx';

export function VocabularyView({ vocabulary, initialTerm, onOpenSkill }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSheet, setActiveSheet] = useState('vocab');
  const [copiedTerm, setCopiedTerm] = useState(null);

  useEffect(() => {
    if (initialTerm) {
      setActiveSheet('vocab');
      setQuery(initialTerm);
    }
  }, [initialTerm]);

  const categories = useMemo(() => {
    const set = new Set(vocabulary.map((v) => v.category));
    return ['all', ...Array.from(set)];
  }, [vocabulary]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vocabulary.filter((v) => {
      const fa = VOCAB_FA_MAP[v.term] || {};
      const catOk = selectedCategory === 'all' || v.category === selectedCategory;
      const qOk =
        !q ||
        v.term.toLowerCase().includes(q) ||
        v.definition.toLowerCase().includes(q) ||
        (fa.faTitle || '').toLowerCase().includes(q) ||
        (fa.faDef || '').toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [vocabulary, query, selectedCategory]);

  const copyPrompt = (v, lang = 'fa') => {
    const fa = VOCAB_FA_MAP[v.term] || {};
    const text =
      lang === 'fa'
        ? `لطفاً الگوی حرکتی «${fa.faTitle || v.term}» (${v.term}) را طبق استاندارد اسکیل‌پرو پیاده‌سازی کن: ${fa.faDef || v.definition} (صرفاً با transform و opacity، زیر ۳۰۰ میلی‌ثانیه و با رعایت prefers-reduced-motion).`
        : `Implement a ${v.term.toLowerCase()} following Skill-pro standards: ${v.definition} Keep motion compositor-only (transform/opacity), under 300ms where interactive, and honor prefers-reduced-motion.`;
    navigator.clipboard?.writeText(text);
    setCopiedTerm(`${v.term}-${lang}`);
    setTimeout(() => setCopiedTerm(null), 1500);
  };

  const sheetOptions = [
    {
      id: 'vocab',
      tone: 'amber',
      Icon: IconVocabulary,
      title: `واژه‌نامهٔ معکوس حرکت (${toFaNum(vocabulary.length)})`,
      sub: 'جستجوی توصیف فارسی و کپی پرامپت دقیق انیمیشن',
    },
    {
      id: 'ui',
      tone: 'indigo',
      Icon: IconLayers,
      title: 'تقلب‌نامهٔ طلایی جزئیات رابط کاربری',
      sub: 'قوانین یک‌خطی تایپوگرافی، فرم، موبایل و فارسی‌سازی',
    },
    {
      id: 'perf',
      tone: 'emerald',
      Icon: IconGauge,
      title: 'تقلب‌نامهٔ کارایی ۶۰ و ۱۲۰ فریم',
      sub: 'خط لولهٔ رندرینگ مرورگر، GPU و پرهیز از پرش چیدمان',
    },
  ];

  return (
    <div className="stack-lg">
      {/* Option-by-Option Glassmorphic Reference Switcher */}
      <div className="glass-options-grid three-col" role="tablist" aria-label="بخش‌های مرجع و واژه‌نامه">
        {sheetOptions.map(({ id, tone, Icon, title, sub }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeSheet === id}
            className="glass-option-card"
            data-active={activeSheet === id}
            onClick={() => setActiveSheet(id)}
          >
            <IconBadge tone={tone} size="sm">
              <Icon size={18} />
            </IconBadge>
            <div className="glass-option-body">
              <strong>{title}</strong>
              <span>{sub}</span>
            </div>
          </button>
        ))}
      </div>

      {activeSheet === 'vocab' && (
        <section className="surface-card">
          <div className="section-head">
            <div className="section-head-title">
              <IconBadge tone="amber" size="md">
                <IconVocabulary size={19} />
              </IconBadge>
              <div>
                <h2>فرهنگ جامع اصطلاحات حرکتی برای پرامپت‌نویسی دقیق</h2>
                <p>
                  وقتی انیمیشنی را در ذهن دارید اما نام فنی آن را نمی‌دانید، توصیف فارسی آن را جستجو کنید تا
                  پرامپت آمادهٔ ایجنت را دریافت نمایید ({toFaNum(filtered.length)} مورد نمایش داده شده).
                </p>
              </div>
            </div>
            <button
              type="button"
              className="skill-tag skill-tag-btn"
              dir="ltr"
              onClick={() => onOpenSkill('animation-vocabulary')}
            >
              /animation-vocabulary
            </button>
          </div>

          <div className="vocab-toolbar">
            <div className="search-input-wrap">
              <IconSearch size={16} className="muted-icon" />
              <input
                type="search"
                className="text-input search-with-icon"
                placeholder="جستجو بر اساس توصیف فارسی یا نام فنی (مثلاً فنر، کشویی، اسکلت، شیشه‌ای، morph)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="filter-chips">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="chip-btn"
                  data-active={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat === 'all' ? 'همهٔ دسته‌ها' : VOCAB_CATEGORY_FA[cat] || cat}
                </button>
              ))}
            </div>
          </div>

          <div className="vocab-grid">
            {filtered.map((v) => {
              const fa = VOCAB_FA_MAP[v.term] || {};
              return (
                <div key={v.term} className="vocab-card">
                  <div className="vocab-top">
                    <div className="skill-item-title-row">
                      <IconBadge tone="amber" size="xs">
                        <IconMotion size={14} />
                      </IconBadge>
                      <div>
                        <strong>{fa.faTitle || v.term}</strong>
                        <div className="vocab-en-term" dir="ltr">
                          {v.term}
                        </div>
                      </div>
                    </div>
                    <span className="cat-pill">
                      {VOCAB_CATEGORY_FA[v.category] || v.category}
                    </span>
                  </div>
                  <p>{fa.faDef || v.definition}</p>
                  <div className="vocab-actions">
                    <button
                      type="button"
                      className="btn btn-sm btn-primary btn-with-icon"
                      onClick={() => copyPrompt(v, 'fa')}
                    >
                      {copiedTerm === `${v.term}-fa` ? <IconCheck size={14} /> : <IconCopy size={14} />}
                      <span>
                        {copiedTerm === `${v.term}-fa` ? 'کپی شد ✓' : 'کپی پرامپت فارسی'}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => copyPrompt(v, 'en')}
                    >
                      {copiedTerm === `${v.term}-en` ? 'Copied ✓' : 'پرامپت انگلیسی'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {activeSheet === 'ui' && (
        <section className="surface-card stack-md">
          <div className="section-head">
            <div className="section-head-title">
              <IconBadge tone="indigo" size="md">
                <IconLayers size={19} />
              </IconBadge>
              <div>
                <h2>تقلب‌نامهٔ طلایی جزئیات رابط کاربری (UI Details Cheatsheet)</h2>
                <p>مجموعهٔ یکپارچهٔ قوانین تایپوگرافی، چیدمان، تعامل، موبایل، تم تاریک و فارسی‌سازی در کارت‌های خوانا.</p>
              </div>
            </div>
          </div>

          {UI_CHEATSHEET_FA.map((sec, idx) => (
            <div key={idx} className="cheatsheet-block">
              <h3 className="sub-heading">{sec.section}</h3>
              <div className="cheatsheet-cards-grid">
                {sec.rows.map((r, rIdx) => (
                  <div key={rIdx} className="cheatsheet-rule-card">
                    <div className="cheatsheet-rule-top">
                      <strong>{r[0]}</strong>
                      <button
                        type="button"
                        className="inline-skill-link"
                        dir="ltr"
                        onClick={() => onOpenSkill(r[2])}
                      >
                        /{r[2]} ←
                      </button>
                    </div>
                    <p>{r[1]}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {activeSheet === 'perf' && (
        <section className="surface-card stack-md">
          <div className="section-head">
            <div className="section-head-title">
              <IconBadge tone="emerald" size="md">
                <IconGauge size={19} />
              </IconBadge>
              <div>
                <h2>تقلب‌نامهٔ کارایی و خط لولهٔ رندرینگ مرورگر (60/120fps Performance)</h2>
                <p>تضمین اجرای کاملاً روان انیمیشن‌ها و سطوح شیشه‌ای روی ترد Compositor بدون افت فریم.</p>
              </div>
            </div>
          </div>

          {PERF_CHEATSHEET_FA.map((sec, idx) => (
            <div key={idx} className="cheatsheet-block">
              <h3 className="sub-heading">{sec.section}</h3>
              <div className="cheatsheet-cards-grid">
                {sec.rows.map((r, rIdx) => (
                  <div key={rIdx} className="cheatsheet-rule-card">
                    <div className="cheatsheet-rule-top">
                      <strong>{r[0]}</strong>
                      <button
                        type="button"
                        className="inline-skill-link"
                        dir="ltr"
                        onClick={() => onOpenSkill(r[2])}
                      >
                        /{r[2]} ←
                      </button>
                    </div>
                    <p>{r[1]}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
