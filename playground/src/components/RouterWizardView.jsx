import React, { useState } from 'react';
import { WORKFLOW_SCENARIOS, SKILLS_FA } from '../data/skillsFa.js';
import { toFaNum } from '../utils/fa.js';
import {
  IconBadge,
  IconCompass,
  IconFlask,
  IconShieldCheck,
  IconBook,
  IconDownload,
  IconArrowForward,
  IconSparkles,
  IconVocabulary,
  IconLayers,
  IconSmartphone,
  IconRtl,
  IconZap,
  getSkillIconComponent,
} from './Icons.jsx';

const SCENARIO_TONES = ['indigo', 'cyan', 'emerald', 'violet', 'amber', 'rose'];
const SCENARIO_ICONS = [IconSparkles, IconRtl, IconSmartphone, IconShieldCheck, IconLayers, IconZap];

export function RouterWizardView({ catalog, onNavigateTab, onOpenSkill }) {
  const [selectedScenarioId, setSelectedScenarioId] = useState(WORKFLOW_SCENARIOS[0].id);

  const activeScenario =
    WORKFLOW_SCENARIOS.find((s) => s.id === selectedScenarioId) || WORKFLOW_SCENARIOS[0];

  const metrics = [
    {
      tone: 'indigo',
      Icon: IconSparkles,
      val: toFaNum(catalog.skillCount),
      label: 'مهارت تخصصی مهندسی طراحی',
      sub: 'شامل ۸ مهارت اختصاصی جدید',
    },
    {
      tone: 'violet',
      Icon: IconFlask,
      val: toFaNum(8),
      label: 'کارگاه تعاملی قبل و بعد',
      sub: 'شبیه‌سازی زنده در مرورگر',
    },
    {
      tone: 'cyan',
      Icon: IconVocabulary,
      val: toFaNum(catalog.vocabularyCount),
      label: 'اصطلاح بومی‌شدهٔ حرکت',
      sub: 'فرهنگ معکوس پرامپت‌نویسی',
    },
    {
      tone: 'emerald',
      Icon: IconLayers,
      val: toFaNum(5),
      label: 'خروجی خودکار چندایجنتی',
      sub: 'Claude · Cursor · Copilot · Windsurf',
    },
  ];

  return (
    <div className="stack-lg">
      {/* Flagship Glassmorphism Hero Card */}
      <section className="hero-banner surface-card">
        <div className="hero-banner-content">
          <div className="eyebrow-pill">
            <IconSparkles size={14} />
            <span>پلتفرم جامع مهندسی طراحی با معماری شیشه‌ای (Glassmorphism)</span>
          </div>
          <h1>جزئیات نامرئی را به استاندارد قطعی محصول تبدیل کنید</h1>
          <p>
            <strong>اسکیل‌پرو (Skill-pro)</strong> مجموعهٔ گسترش‌یافته، بومی‌سازی‌شده و اعتبارسنجی‌شدهٔ{' '}
            <bdi>۲۸ مهارت تخصصی مهندسی طراحی</bdi> است؛ از منحنی‌های حرکتی زیر ۳۰۰ میلی‌ثانیه و سطوح شیشه‌ای
            استاندارد تا معماری رابط‌های راست‌به‌چپ فارسی، فرم‌های بدون پرش و پشتیبانی از Web، Expo و SwiftUI.
          </p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn btn-primary btn-with-icon"
              onClick={() => onNavigateTab('labs')}
            >
              <IconFlask size={17} />
              <span>مشاهدهٔ ۸ کارگاه زنده</span>
            </button>
            <button
              type="button"
              className="btn btn-with-icon"
              onClick={() => onNavigateTab('auditor')}
            >
              <IconShieldCheck size={17} />
              <span>ممیزی و اصلاح خودکار کد</span>
            </button>
            <button
              type="button"
              className="btn btn-with-icon"
              onClick={() => onNavigateTab('explorer')}
            >
              <IconBook size={17} />
              <span>دانشنامهٔ ۲۸ مهارت</span>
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
            <strong>نماد هندسهٔ هم‌مرکز و شکست نور</strong>
            <span>طراحی‌شده بر پایهٔ اصول نوری اسکیل‌پرو</span>
          </div>
        </div>
      </section>

      {/* Glass Metrics Strip with Individual 3D Frosted Icon Badges */}
      <section className="metrics-grid" aria-label="آمار کلیدی پلتفرم">
        {metrics.map((m, idx) => {
          const MIcon = m.Icon;
          return (
            <div key={idx} className="surface-card metric-card">
              <div className="metric-head-row">
                <IconBadge tone={m.tone} size="sm">
                  <MIcon size={18} />
                </IconBadge>
                <div className="metric-num">{m.val}</div>
              </div>
              <div className="metric-label">{m.label}</div>
              <div className="metric-sub">{m.sub}</div>
            </div>
          );
        })}
      </section>

      {/* Interactive Workflow Router (/ask-emil) — Option-by-Option with Glass Icons */}
      <section className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="violet" size="md">
              <IconCompass size={19} />
            </IconBadge>
            <div>
              <h2>مسیریاب هوشمند جریان کار (Ask Skill-pro)</h2>
              <p>هدف فعلی پروژهٔ خود را از بین سناریوهای زیر انتخاب کنید تا توالی دقیق مهارت‌ها از صفر تا انتشار ترسیم شود.</p>
            </div>
          </div>
          <span className="skill-tag" dir="ltr">/ask-emil</span>
        </div>

        <div className="scenario-grid">
          {WORKFLOW_SCENARIOS.map((sc, idx) => {
            const ScIcon = SCENARIO_ICONS[idx % SCENARIO_ICONS.length];
            const tone = SCENARIO_TONES[idx % SCENARIO_TONES.length];
            return (
              <button
                key={sc.id}
                type="button"
                className="scenario-card"
                data-active={sc.id === selectedScenarioId}
                onClick={() => setSelectedScenarioId(sc.id)}
              >
                <div className="scenario-card-top">
                  <IconBadge tone={tone} size="sm">
                    <ScIcon size={17} />
                  </IconBadge>
                  <span className="cat-pill">{toFaNum(sc.steps.length)} گام</span>
                </div>
                <strong>{sc.title}</strong>
                <span>{sc.subtitle}</span>
              </button>
            );
          })}
        </div>

        <div className="pipeline-box">
          <div className="pipeline-title">
            مسیر گام‌به‌گام پیشنهادی برای: <strong>{activeScenario.title}</strong> (روی هر گام کلیک کنید تا راهنمای کامل آن باز شود)
          </div>
          <div className="pipeline-steps">
            {activeScenario.steps.map((st, idx) => {
              const IconComp = getSkillIconComponent(st.skill);
              const faInfo = SKILLS_FA[st.skill] || {};
              const tone = SCENARIO_TONES[idx % SCENARIO_TONES.length];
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
                      <IconBadge tone={tone} size="xs">
                        <IconComp size={14} />
                      </IconBadge>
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
        <div className="section-head-title">
          <IconBadge tone="rose" size="md">
            <IconDownload size={19} />
          </IconBadge>
          <div>
            <h3>آمادهٔ اتصال اسکیل‌پرو به محیط کدنویسی خود هستید؟</h3>
            <p>
              بستهٔ قوانین اختصاصی پروژهٔ خود را برای <bdi>Claude Code</bdi>، <bdi>Cursor</bdi>،{' '}
              <bdi>GitHub Copilot</bdi> یا <bdi>AGENTS.md</bdi> بسازید و با یک کلیک دانلود کنید.
            </p>
          </div>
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
