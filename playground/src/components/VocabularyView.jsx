import React, { useState, useMemo, useEffect } from 'react';
import {
  VOCAB_CATEGORY_FA,
  VOCAB_FA_MAP,
  UI_CHEATSHEET_FA,
  PERF_CHEATSHEET_FA,
} from '../data/vocabularyFa.js';
import { toFaNum } from '../utils/fa.js';
import { IconSearch, IconCopy, IconCheck, IconVocabulary } from './Icons.jsx';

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

  return (
    <div className="stack-lg">
      <div className="surface-card sheet-switcher-bar">
        <div className="segmented">
          <button
            type="button"
            className="seg-btn"
            data-active={activeSheet === 'vocab'}
            onClick={() => setActiveSheet('vocab')}
          >
            واژه‌نامهٔ معکوس حرکت ({toFaNum(vocabulary.length)} اصطلاح)
          </button>
          <button
            type="button"
            className="seg-btn"
            data-active={activeSheet === 'ui'}
            onClick={() => setActiveSheet('ui')}
          >
            تقلب‌نامهٔ جزئیات رابط کاربری (UI Cheatsheet)
          </button>
          <button
            type="button"
            className="seg-btn"
            data-active={activeSheet === 'perf'}
            onClick={() => setActiveSheet('perf')}
          >
            تقلب‌نامهٔ کارایی ۶۰ و ۱۲۰ فریم (Performance)
          </button>
        </div>
      </div>

      {activeSheet === 'vocab' && (
        <section className="surface-card">
          <div className="section-head">
            <div className="section-head-title">
              <span className="icon-badge">
                <IconVocabulary size={18} />
              </span>
              <div>
                <h2>فرهنگ جامع اصطلاحات حرکتی برای پرامپت‌نویسی دقیق</h2>
                <p>
                  وقتی انیمیشنی را در ذهن دارید اما نام فنی آن را نمی‌دانید، توصیف فارسی آن را جستجو کنید تا
                  پرامپت آمادهٔ ایجنت را دریافت نمایید.
                </p>
              </div>
            </div>
            <span className="skill-tag" dir="ltr">/motion-vocabulary</span>
          </div>

          <div className="vocab-toolbar">
            <div className="search-input-wrap">
              <IconSearch size={16} className="muted-icon" />
              <input
                type="search"
                className="text-input search-with-icon"
                placeholder="جستجو بر اساس توصیف فارسی یا نام فنی (مثلاً فنر، کشویی، اسکلت، morph)..."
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
                    <div>
                      <strong>{fa.faTitle || v.term}</strong>
                      <div className="vocab-en-term" dir="ltr">
                        {v.term}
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
                      className="btn btn-sm btn-with-icon"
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
            <div>
              <h2>تقلب‌نامهٔ طلایی جزئیات رابط کاربری (UI Details Cheatsheet)</h2>
              <p>مجموعهٔ یکپارچهٔ قوانین تایپوگرافی، چیدمان، تعامل، موبایل، تم تاریک و فارسی‌سازی در یک نگاه.</p>
            </div>
          </div>

          {UI_CHEATSHEET_FA.map((sec, idx) => (
            <div key={idx} className="cheatsheet-block">
              <h3 className="sub-heading">{sec.section}</h3>
              <div className="md-table-wrap">
                <table className="md-table">
                  <thead>
                    <tr>
                      <th>الگو / موضوع</th>
                      <th>قانون استاندارد در اسکیل‌پرو</th>
                      <th>مهارت مرجع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sec.rows.map((r, rIdx) => (
                      <tr key={rIdx}>
                        <td>
                          <strong>{r[0]}</strong>
                        </td>
                        <td>{r[1]}</td>
                        <td>
                          <button
                            type="button"
                            className="inline-skill-link"
                            dir="ltr"
                            onClick={() => onOpenSkill(r[2])}
                          >
                            /{r[2]}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      )}

      {activeSheet === 'perf' && (
        <section className="surface-card stack-md">
          <div className="section-head">
            <div>
              <h2>تقلب‌نامهٔ کارایی و خط لولهٔ رندرینگ مرورگر (60/120fps Performance)</h2>
              <p>تضمین اجرای کاملاً روان انیمیشن‌ها روی ترد Compositor بدون افت فریم و گلچ.</p>
            </div>
          </div>

          {PERF_CHEATSHEET_FA.map((sec, idx) => (
            <div key={idx} className="cheatsheet-block">
              <h3 className="sub-heading">{sec.section}</h3>
              <div className="md-table-wrap">
                <table className="md-table">
                  <thead>
                    <tr>
                      <th>مبحث فنی</th>
                      <th>قانون طلایی کارایی</th>
                      <th>مهارت مرجع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sec.rows.map((r, rIdx) => (
                      <tr key={rIdx}>
                        <td>
                          <strong>{r[0]}</strong>
                        </td>
                        <td>{r[1]}</td>
                        <td>
                          <button
                            type="button"
                            className="inline-skill-link"
                            dir="ltr"
                            onClick={() => onOpenSkill(r[2])}
                          >
                            /{r[2]}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
