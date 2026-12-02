import React, { useState } from 'react';
import { WORKFLOW_SCENARIOS, SKILLS_FA } from '../data/skillsFa.js';
import { toFaNum } from '../utils/fa.js';
import {
  IconCompass,
  IconFlask,
  IconShieldCheck,
  IconBook,
  IconDownload,
  IconArrowForward,
  IconSparkles,
  getSkillIconComponent,
} from './Icons.jsx';

export function RouterWizardView({ catalog, onNavigateTab, onOpenSkill }) {
  const [selectedScenarioId, setSelectedScenarioId] = useState(WORKFLOW_SCENARIOS[0].id);

  const activeScenario =
    WORKFLOW_SCENARIOS.find((s) => s.id === selectedScenarioId) || WORKFLOW_SCENARIOS[0];

  return (
    <div className="stack-lg">
      {/* Flagship Hero Card */}
      <section className="hero-banner surface-card">
        <div className="hero-banner-content">
          <div className="eyebrow-pill">
            <IconSparkles size={14} />
            <span>پلتفرم جامع مهندسی طراحی برای ایجنت‌های هوش مصنوعی</span>
          </div>
          <h1>جزئیات نامرئی را به استاندارد قطعی محصول تبدیل کنید</h1>
          <p>
            <strong>اسکیل‌پرو (Skill-pro)</strong> مجموعهٔ گسترش‌یافته، بومی‌سازی‌شده و اعتبارسنجی‌شدهٔ{' '}
            <bdi>۲۸ مهارت تخصصی مهندسی طراحی</bdi> است؛ از منحنی‌های حرکتی زیر ۳۰۰ میلی‌ثانیه و تراز بصری تا
            معماری رابط‌های راست‌به‌چپ فارسی، فرم‌های بدون پرش، تم تاریک اصولی و پشتیبانی از Web، Expo و SwiftUI.
          </p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn btn-primary btn-with-icon"
              onClick={() => onNavigateTab('labs')}
            >
              <IconFlask size={17} />
              <span>ورود به ۸ کارگاه زنده</span>
            </button>
            <button
              type="button"
              className="btn btn-with-icon"
              onClick={() => onNavigateTab('auditor')}
            >
              <IconShieldCheck size={17} />
              <span>ممیزی هوشمند کد CSS / JSX</span>
            </button>
            <button
              type="button"
              className="btn btn-with-icon"
              onClick={() => onNavigateTab('explorer')}
            >
              <IconBook size={17} />
              <span>دانشنامهٔ فارسی ۲۸ مهارت</span>
            </button>
          </div>
        </div>

        <div className="hero-emblem-box">
          <img
            src="/app-icon.png"
            alt="نشان هندسی اسکیل‌پرو — دوایر هم‌مرکز و منشور نوری"
            width="188"
            height="188"
            className="hero-emblem-img"
          />
          <div className="hero-emblem-caption">
            <strong>نماد هندسهٔ هم‌مرکز و حرکت سیال</strong>
            <span>طراحی‌شده بر پایهٔ اصول نوری اسکیل‌پرو</span>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="metrics-grid" aria-label="آمار کلیدی پلتفرم">
        {[
          { val: toFaNum(catalog.skillCount), label: 'مهارت تخصصی مهندسی طراحی', sub: 'شامل ۸ مهارت اختصاصی جدید' },
          { val: toFaNum(8), label: 'کارگاه تعاملی قبل و بعد', sub: 'شبیه‌سازی زنده در مرورگر' },
          { val: toFaNum(catalog.vocabularyCount), label: 'اصطلاح بومی‌شدهٔ حرکت', sub: 'فرهنگ معکوس پرامپت‌نویسی' },
          { val: toFaNum(5), label: 'خروجی خودکار چندایجنتی', sub: 'Claude · Cursor · Copilot · Windsurf' },
        ].map((m, idx) => (
          <div key={idx} className="surface-card metric-card">
            <div className="metric-num">{m.val}</div>
            <div className="metric-label">{m.label}</div>
            <div className="metric-sub">{m.sub}</div>
          </div>
        ))}
      </section>

      {/* Interactive Workflow Router (/ask-emil) */}
      <section className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <span className="icon-badge">
              <IconCompass size={18} />
            </span>
            <div>
              <h2>مسیریاب هوشمند جریان کار (Ask Skill-pro)</h2>
              <p>هدف فعلی خود را انتخاب کنید تا دقیق‌ترین توالی مهارت‌ها از طراحی تا تحویل نهایی ترسیم شود.</p>
            </div>
          </div>
          <span className="skill-tag" dir="ltr">/ask-emil</span>
        </div>

        <div className="scenario-grid">
          {WORKFLOW_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              className="scenario-card"
              data-active={sc.id === selectedScenarioId}
              onClick={() => setSelectedScenarioId(sc.id)}
            >
              <strong>{sc.title}</strong>
              <span>{sc.subtitle}</span>
            </button>
          ))}
        </div>

        <div className="pipeline-box">
          <div className="pipeline-title">
            مسیر پیشنهادی برای: <strong>{activeScenario.title}</strong>
          </div>
          <div className="pipeline-steps">
            {activeScenario.steps.map((st, idx) => {
              const IconComp = getSkillIconComponent(st.skill);
              const faInfo = SKILLS_FA[st.skill] || {};
              return (
                <React.Fragment key={st.skill}>
                  <button
                    type="button"
                    className="pipeline-step-card"
                    onClick={() => onOpenSkill(st.skill)}
                  >
                    <div className="pipeline-step-top">
                      <span className="step-num">گام {toFaNum(idx + 1)}</span>
                      <span className="step-slug" dir="ltr">/{st.skill}</span>
                    </div>
                    <div className="pipeline-step-name">
                      <IconComp size={16} />
                      <strong>{faInfo.titleFa || st.skill}</strong>
                    </div>
                    <p>{st.role}</p>
                  </button>
                  {idx < activeScenario.steps.length - 1 && (
                    <span className="pipeline-arrow" aria-hidden="true">
                      <IconArrowForward size={18} />
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Jump Banner to Custom Rule Builder */}
      <section className="surface-card cta-strip">
        <div>
          <h3>آمادهٔ اتصال اسکیل‌پرو به محیط کدنویسی خود هستید؟</h3>
          <p>
            بستهٔ قوانین اختصاصی پروژهٔ خود را برای <bdi>Claude Code</bdi>، <bdi>Cursor</bdi>،{' '}
            <bdi>GitHub Copilot</bdi> یا <bdi>AGENTS.md</bdi> بسازید و با یک کلیک دانلود کنید.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-with-icon"
          onClick={() => onNavigateTab('install')}
        >
          <IconDownload size={17} />
          <span>ساخت و دانلود بستهٔ قوانین</span>
        </button>
      </section>
    </div>
  );
}
