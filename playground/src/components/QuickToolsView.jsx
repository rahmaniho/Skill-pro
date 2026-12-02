import React, { useState } from 'react';
import { BRAND_PALETTES } from '../data/liveTemplates.js';
import { toFaNum } from '../utils/fa.js';
import { AuditorView } from './AuditorView.jsx';
import {
  IconSliders,
  IconPalette,
  IconMotion,
  IconCopy,
  IconCheck,
  IconPlay,
} from './Icons.jsx';

const MOTION_RECIPES = [
  {
    id: 'popover',
    label: 'منو، دراپ‌داون و تولتیپ',
    duration: '180ms',
    curve: 'cubic-bezier(0.23, 1, 0.32, 1)',
    css: `.popover {\n  transform-origin: var(--transform-origin);\n  transition:\n    opacity 180ms cubic-bezier(0.23, 1, 0.32, 1),\n    transform 180ms cubic-bezier(0.23, 1, 0.32, 1);\n}\n.popover[data-closed] {\n  opacity: 0;\n  transform: scale(0.95);\n}`,
    tailwind: 'transition-[transform,opacity] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] data-[closed]:opacity-0 data-[closed]:scale-95',
  },
  {
    id: 'modal',
    label: 'مودال و پنجرهٔ دیالوگ',
    duration: '220ms',
    curve: 'cubic-bezier(0.23, 1, 0.32, 1)',
    css: `.dialog {\n  transition:\n    opacity 220ms cubic-bezier(0.23, 1, 0.32, 1),\n    transform 220ms cubic-bezier(0.23, 1, 0.32, 1);\n}\n.dialog[data-starting-style] {\n  opacity: 0;\n  transform: scale(0.95) translateY(6px);\n}`,
    tailwind: 'transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] starting:opacity-0 starting:scale-95',
  },
  {
    id: 'drawer',
    label: 'دراور و شیت کشویی موبایل',
    duration: '280ms',
    curve: 'cubic-bezier(0.32, 0.72, 0, 1)',
    css: `.sheet {\n  transition: transform 280ms cubic-bezier(0.32, 0.72, 0, 1);\n}\n.sheet[data-closed] {\n  transform: translateY(100%);\n}`,
    tailwind: 'transition-transform duration-[280ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[closed]:translate-y-full',
  },
  {
    id: 'button',
    label: 'بازخورد فشاری دکمه‌ها',
    duration: '140ms',
    curve: 'cubic-bezier(0.23, 1, 0.32, 1)',
    css: `.btn {\n  touch-action: manipulation;\n  transition: transform 140ms cubic-bezier(0.23, 1, 0.32, 1);\n}\n.btn:active {\n  transform: scale(0.97);\n}`,
    tailwind: 'touch-manipulation transition-transform duration-[140ms] active:scale-[0.97]',
  },
];

export function QuickToolsView({ onOpenSkill }) {
  // Tool 1: Concentric Radius Calculator
  const [outerR, setOuterR] = useState(20);
  const [pad, setPad] = useState(8);
  const innerR = Math.max(0, outerR - pad);
  const [copiedRadius, setCopiedRadius] = useState(false);

  // Tool 2: Motion Generator
  const [recipeId, setRecipeId] = useState('popover');
  const [playPulse, setPlayPulse] = useState(false);
  const [copiedMotion, setCopiedMotion] = useState('');

  // Tool 3: 4-Step Theme Token Generator
  const [brandHex, setBrandHex] = useState(BRAND_PALETTES[0].hex);
  const [copiedTokens, setCopiedTokens] = useState(false);

  const activeRecipe = MOTION_RECIPES.find((r) => r.id === recipeId) || MOTION_RECIPES[0];

  const radiusCss = `.card-outer {\n  border-radius: ${outerR}px;\n  padding: ${pad}px;\n}\n.card-inner {\n  border-radius: ${innerR}px; /* ${outerR}px - ${pad}px */\n}`;

  const themeTokensCss = `:root {
  --brand-accent: ${brandHex};
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  /* سیستم ۴ سطحی تم تاریک اسکیل‌پرو */
  --bg-canvas: #0b0e14;
  --bg-surface-1: #111620;
  --bg-surface-2: #171e2b;
  --bg-surface-3: #1f2839;
  --border-subtle: rgba(255, 255, 255, 0.08);
  --text-primary: #f1f5f9;
  --text-secondary: #a3b1c6;
}`;

  const copyText = (txt, setter, val = true) => {
    navigator.clipboard?.writeText(txt);
    setter(val);
    setTimeout(() => setter(typeof val === 'string' ? '' : false), 1500);
  };

  return (
    <div className="stack-lg">
      <div className="tools-two-col">
        {/* Tool 1: Visual Concentric Radius Generator */}
        <section className="surface-card stack-md">
          <div className="section-head-title">
            <span className="icon-badge">
              <IconSliders size={18} />
            </span>
            <div>
              <h2>۱. محاسبه‌گر فوری گوشه‌های هم‌مرکز</h2>
              <p className="hint-text">اسلایدر را حرکت دهید و کد آمادهٔ CSS را با یک کلیک کپی کنید.</p>
            </div>
          </div>

          <div className="tool-sliders">
            <label className="slider-control">
              <span>شعاع کارت بیرونی: {toFaNum(outerR)}px</span>
              <input
                type="range"
                min="8"
                max="36"
                value={outerR}
                onChange={(e) => setOuterR(Number(e.target.value))}
              />
            </label>
            <label className="slider-control">
              <span>فاصلهٔ داخلی (Padding): {toFaNum(pad)}px</span>
              <input
                type="range"
                min="4"
                max="20"
                value={pad}
                onChange={(e) => setPad(Number(e.target.value))}
              />
            </label>
          </div>

          <div
            className="outer-shell"
            style={{ borderRadius: `${outerR}px`, padding: `${pad}px` }}
          >
            <div className="inner-shell" style={{ borderRadius: `${innerR}px` }}>
              شعاع داخلی دقیق: <strong>{toFaNum(innerR)}px</strong>
            </div>
          </div>

          <pre className="code-block" dir="ltr">
            <code>{radiusCss}</code>
          </pre>

          <button
            type="button"
            className="btn btn-primary btn-with-icon"
            onClick={() => copyText(radiusCss, setCopiedRadius)}
          >
            {copiedRadius ? <IconCheck size={15} /> : <IconCopy size={15} />}
            <span>{copiedRadius ? 'کد CSS کپی شد ✓' : 'کپی کد گوشهٔ هم‌مرکز'}</span>
          </button>
        </section>

        {/* Tool 2: 1-Click Motion Curve & Transition Generator */}
        <section className="surface-card stack-md">
          <div className="section-head-title">
            <span className="icon-badge">
              <IconMotion size={18} />
            </span>
            <div>
              <h2>۲. سازندهٔ انیمیشن استاندارد اسکیل‌پرو</h2>
              <p className="hint-text">نوع کامپوننت را انتخاب کنید و کد CSS یا Tailwind آن را بردارید.</p>
            </div>
          </div>

          <div className="filter-chips">
            {MOTION_RECIPES.map((r) => (
              <button
                key={r.id}
                type="button"
                className="chip-btn"
                data-active={recipeId === r.id}
                onClick={() => {
                  setRecipeId(r.id);
                  setPlayPulse((p) => !p);
                }}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="motion-preview-stage">
            <div
              key={`${recipeId}-${playPulse}`}
              className="motion-demo-box"
              style={{
                '--m-dur': activeRecipe.duration,
                '--m-curve': activeRecipe.curve,
              }}
            >
              <strong>پیش‌نمایش زنده: {activeRecipe.label}</strong>
              <span dir="ltr">
                {activeRecipe.duration} · {activeRecipe.curve}
              </span>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-with-icon"
              onClick={() => setPlayPulse((p) => !p)}
            >
              <IconPlay size={14} />
              <span>پخش مجدد</span>
            </button>
          </div>

          <pre className="code-block" dir="ltr">
            <code>{activeRecipe.css}</code>
          </pre>

          <div className="detail-actions">
            <button
              type="button"
              className="btn btn-primary btn-with-icon"
              onClick={() => copyText(activeRecipe.css, setCopiedMotion, 'css')}
            >
              {copiedMotion === 'css' ? <IconCheck size={15} /> : <IconCopy size={15} />}
              <span>{copiedMotion === 'css' ? 'کپی شد ✓' : 'کپی کد CSS'}</span>
            </button>
            <button
              type="button"
              className="btn btn-with-icon"
              onClick={() => copyText(activeRecipe.tailwind, setCopiedMotion, 'tw')}
            >
              {copiedMotion === 'tw' ? <IconCheck size={15} /> : <IconCopy size={15} />}
              <span>{copiedMotion === 'tw' ? 'کپی شد ✓' : 'کپی کلاس Tailwind'}</span>
            </button>
          </div>
        </section>
      </div>

      {/* Tool 3: 4-Step Dark Surface Token Generator */}
      <section className="surface-card stack-md">
        <div className="section-head">
          <div className="section-head-title">
            <span className="icon-badge">
              <IconPalette size={18} />
            </span>
            <div>
              <h2>۳. سازندهٔ متغیرهای تم تاریک ۴ سطحی و رنگ برند</h2>
              <p className="hint-text">
                رنگ برند دلخواه خود را انتخاب کنید تا توکن‌های آمادهٔ پس‌زمینه، سطوح و حاشیه‌های استاندارد تولید شود.
              </p>
            </div>
          </div>

          <div className="swatch-group">
            {BRAND_PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                className="color-swatch"
                style={{ '--swatch': p.hex }}
                data-active={brandHex === p.hex}
                onClick={() => setBrandHex(p.hex)}
                title={p.label}
              />
            ))}
          </div>
        </div>

        <div className="surface-steps-preview" style={{ '--preview-brand': brandHex }}>
          <div className="step-swatch" style={{ background: '#0b0e14' }}>
            <strong>سطح ۰ (بوم اصلی)</strong>
            <span dir="ltr">#0b0e14</span>
          </div>
          <div className="step-swatch" style={{ background: '#111620' }}>
            <strong>سطح ۱ (کارت پایه)</strong>
            <span dir="ltr">#111620</span>
          </div>
          <div className="step-swatch" style={{ background: '#171e2b' }}>
            <strong>سطح ۲ (کارت داخلی)</strong>
            <span dir="ltr">#171e2b</span>
          </div>
          <div className="step-swatch" style={{ background: brandHex, color: '#fff' }}>
            <strong>رنگ برند انتخابی</strong>
            <span dir="ltr">{brandHex}</span>
          </div>
        </div>

        <div className="cmd-copy-bar">
          <code dir="ltr">متغیرهای کامل :root آمادهٔ قرارگیری در فایل CSS پروژهٔ شما</code>
          <button
            type="button"
            className="btn btn-primary btn-with-icon"
            onClick={() => copyText(themeTokensCss, setCopiedTokens)}
          >
            {copiedTokens ? <IconCheck size={15} /> : <IconCopy size={15} />}
            <span>{copiedTokens ? 'توکن‌ها کپی شد ✓' : 'کپی متغیرهای CSS'}</span>
          </button>
        </div>
      </section>

      {/* Tool 4: Integrated Live Code Auditor */}
      <AuditorView onOpenSkill={onOpenSkill} />
    </div>
  );
}
