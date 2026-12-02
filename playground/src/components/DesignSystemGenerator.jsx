import React, { useState } from 'react';
import { BRAND_PALETTES, RADIUS_PRESETS } from '../data/liveTemplates.js';
import { toFaNum } from '../utils/fa.js';
import {
  IconBadge,
  IconFileText,
  IconCopy,
  IconCheck,
  IconDownload,
  IconPrism,
  IconType,
  IconMotion,
} from './Icons.jsx';

const AESTHETIC_DIRECTIONS = [
  {
    id: 'glass',
    label: 'شیشه‌ای فضایی (Glassmorphism)',
    sub: 'کارت‌های مات با شکست نور، لبهٔ بازتابی ۱px و عمق چندلایه',
    blur: 20,
    sat: 170,
  },
  {
    id: 'linear',
    label: 'ابزاری مهندسی (Linear / Vercel)',
    sub: 'تاریک دقیق، کنتراست بالا، مرزهای مویی و تراکم اطلاعاتی بالا',
    blur: 10,
    sat: 120,
  },
  {
    id: 'editorial',
    label: 'مینیمال و تایپوگرافیک',
    sub: 'فضای سفید سخاوتمندانه، سلسله‌مراتب وزنی و آرامش بصری',
    blur: 0,
    sat: 100,
  },
  {
    id: 'fintech',
    label: 'فین‌تک و سازمانی مطمئن',
    sub: 'اعداد هم‌عرض، وضوح حداکثری جداول و وضعیت‌های رنگی معنادار',
    blur: 12,
    sat: 140,
  },
];

const FONT_PAIRS = [
  { id: 'vazir-inter', label: 'وزیرمتن + Inter (آزاد و استاندارد وب)', fa: 'Vazirmatn', en: 'Inter' },
  { id: 'iransans-geist', label: 'ایران‌سنس X + Geist (مدرن و ابزاری)', fa: 'IRANSansX', en: 'Geist' },
  { id: 'yekan-jakarta', label: 'یکان‌بخ + Plus Jakarta (استارتاپی و گرم)', fa: 'YekanBakh', en: 'Plus Jakarta Sans' },
];

export function DesignSystemGenerator({ onNotify }) {
  const [productName, setProductName] = useState('پلتفرم نوا');
  const [directionId, setDirectionId] = useState('glass');
  const [fontId, setFontId] = useState('vazir-inter');
  const [accentHex, setAccentHex] = useState(BRAND_PALETTES[0].hex);
  const [radiusId, setRadiusId] = useState('balanced');
  const [motionStyle, setMotionStyle] = useState('snappy'); // 'snappy' | 'minimal'
  const [activeDoc, setActiveDoc] = useState('design-md'); // 'design-md' | 'tokens-css'
  const [copiedKey, setCopiedKey] = useState('');

  const dirObj = AESTHETIC_DIRECTIONS.find((d) => d.id === directionId) || AESTHETIC_DIRECTIONS[0];
  const fontObj = FONT_PAIRS.find((f) => f.id === fontId) || FONT_PAIRS[0];
  const radObj = RADIUS_PRESETS.find((r) => r.id === radiusId) || RADIUS_PRESETS[1];
  const cleanName = productName.trim() || 'پلتفرم نوا';

  const designMd = `# DESIGN.md — سند رسمی مهندسی طراحی «${cleanName}»

> تولیدشده بر پایهٔ استاندارد مهارت \`/learn-taste\` در استودیو اسکیل‌پرو (همراه با چرایی فنی هر تصمیم).

## ۱. هویت بصری و سطوح (${dirObj.label})
- **جهت‌گیری بصری:** ${dirObj.sub}.
- **رنگ اصلی برند (\`--brand-accent\`):** \`${accentHex}\`
- **قانون طلایی سطوح تیره:** هرگز از مشکی مطلق (\`#000000\`) یا سایه‌های سفید کدر در تم تاریک استفاده نکنید؛ ارتقای ارتفاع کارت‌ها با ۴ پله روشنایی پس‌زمینه (\`#090d16\` ← \`#111726\` ← \`#182033\`) و مرز \`1px solid rgba(255,255,255,0.14)\` انجام می‌شود.
${
  dirObj.blur > 0
    ? `- **استاندارد شیشهٔ مات (Glassmorphism):** استفاده از \`backdrop-filter: blur(${dirObj.blur}px) saturate(${dirObj.sat}%)\` همراه با پیشوند \`-webkit-backdrop-filter\` و جایگزین مات در مدیاکوئری \`prefers-reduced-transparency: reduce\`.`
    : `- **سطوح مات بدون بلور:** تمرکز بر مرزهای دقیق ۱ پیکسلی و تفکیک نوری تمیز.`
}

## ۲. هندسهٔ فضایی و گوشه‌های هم‌مرکز (\`/layout-and-optical-alignment\`)
- **شعاع بیرونی کارت‌ها (\`--radius-outer\`):** \`${radObj.outer}px\`
- **شعاع داخلی المان‌ها (\`--radius-inner\`):** \`${radObj.inner}px\` (محاسبه‌شده با فرمول هم‌مرکز \`R_outer - padding\` برای حذف شکستگی کنج‌ها).
- **ابعاد لمسی موبایل:** حداقل \`44x44px\` برای تمامی دکمه‌ها، تب‌ها و کنترل‌های تعاملی.

## ۳. تایپوگرافی دوزبانه و راست‌به‌چپ (\`/typography-craft\` & \`/rtl-and-i18n\`)
- **فونت فارسی:** \`${fontObj.fa}\` (با \`letter-spacing: 0\` قطعی جهت جلوگیری از گسست حروف فارسی).
- **فونت لاتین و کد:** \`${fontObj.en}\` و \`JetBrains Mono\`.
- **اعداد هم‌عرض:** اعمال \`font-variant-numeric: tabular-nums\` روی تمام قیمت‌ها، شمارنده‌ها، تایمرها و جداول.
- **ایزوله‌سازی دوجهته:** قرارگیری کلیهٔ ایمیل‌ها، URLها، کدها و شماره‌تلفن‌ها درون \`<bdi dir="ltr">\`.

## ۴. سیاست حرکت و تعامل (\`/animate\` & \`/remove-animations\`)
- **منحنی پیش‌فرض ورود و تعامل:** \`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)\`
- **مدت‌زمان مجاز رابط کاربری:** \`${motionStyle === 'snappy' ? '160ms تا 220ms' : '120ms تا 160ms (فوق‌سریع و مینیمال)'}\` (حداکثر مطلق ۳۰۰ میلی‌ثانیه).
- **خط قرمزهای حرکت:** ممنوعیت کامل \`transition: all\`، ممنوعیت \`scale(0)\` (شروع همیشه از \`scale(0.95)\`)، ممنوعیت انیمیشن روی پالت فرمان کیبوردی (\`⌘K\`) و استفاده از \`fill-mode: backwards\`.
`;

  const tokensCss = `/* tokens.css — توکن‌های مهندسی طراحی «${cleanName}» (Skill-pro v6) */
:root {
  /* 1. Brand & Semantic Colors */
  --brand-accent: ${accentHex};
  --brand-accent-soft: color-mix(in srgb, ${accentHex} 16%, transparent);

  /* 2. 4-Tier Dark Mode Elevation Surfaces */
  --bg-canvas: #080c15;
  --bg-surface-1: #101624;
  --bg-surface-2: #172033;
  --bg-surface-3: #1f2b44;
  --glass-surface: rgba(16, 22, 36, ${dirObj.blur > 0 ? '0.64' : '0.98'});
  --glass-border: rgba(255, 255, 255, 0.14);
  --glass-specular: rgba(255, 255, 255, 0.24);

  /* 3. Typography Stack */
  --font-sans: '${fontObj.fa}', '${fontObj.en}', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  /* 4. Concentric Geometry */
  --radius-outer: ${radObj.outer}px;
  --radius-inner: ${radObj.inner}px;

  /* 5. Compositor-Safe Motion */
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --dur-fast: ${motionStyle === 'snappy' ? '180ms' : '130ms'};
}

@media (prefers-reduced-transparency: reduce) {
  :root {
    --glass-surface: #101624;
    --glass-border: rgba(255, 255, 255, 0.24);
  }
}
`;

  const currentOutput = activeDoc === 'design-md' ? designMd : tokensCss;
  const currentFilename = activeDoc === 'design-md' ? 'DESIGN.md' : 'tokens.css';

  const handleCopy = () => {
    navigator.clipboard?.writeText(currentOutput);
    setCopiedKey(activeDoc);
    onNotify?.(`متن کامل ${currentFilename} در کلیپ‌بورد کپی شد`);
    setTimeout(() => setCopiedKey(''), 1600);
  };

  const handleDownload = () => {
    const blob = new Blob([currentOutput], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFilename;
    a.click();
    URL.revokeObjectURL(url);
    onNotify?.(`فایل ${currentFilename} دانلود شد`);
  };

  return (
    <div className="stack-lg">
      <section className="surface-card stack-md">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="cyan" size="md">
              <IconFileText size={19} />
            </IconBadge>
            <div>
              <h2>طراح تعاملی سیستم دیزاین پروژه (DESIGN.md + tokens.css)</h2>
              <p>
                بر پایهٔ مهارت <bdi dir="ltr">/learn-taste</bdi>: هویت بصری، فونت، رنگ و هندسهٔ محصول خود را تنظیم کنید تا سند استاندارد{' '}
                <bdi dir="ltr">DESIGN.md</bdi> و متغیرهای CSS تولید شود.
              </p>
            </div>
          </div>
        </div>

        {/* Option 1: Product Name & Brand Color */}
        <div className="studio-top-intro">
          <div className="brand-inline-editor">
            <label htmlFor="ds-product-name">نام محصول یا سامانهٔ شما:</label>
            <input
              id="ds-product-name"
              type="text"
              className="text-input brand-mini-input"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          <div className="palette-picker-bar">
            <span className="option-micro-lbl">رنگ اصلی برند:</span>
            <div className="swatch-group">
              {BRAND_PALETTES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="color-swatch"
                  style={{ '--swatch': p.hex }}
                  data-active={accentHex.toLowerCase() === p.hex.toLowerCase()}
                  onClick={() => setAccentHex(p.hex)}
                  title={p.label}
                />
              ))}
            </div>
            <input
              type="color"
              value={accentHex}
              onChange={(e) => setAccentHex(e.target.value)}
              className="native-color-input"
              title="انتخاب رنگ دلخواه"
            />
          </div>
        </div>

        {/* Option 2: Aesthetic Direction Cards */}
        <div>
          <span className="field-label" style={{ display: 'block', marginBottom: 8 }}>
            جهت‌گیری بصری سیستم طراحی:
          </span>
          <div className="glass-options-grid four-col">
            {AESTHETIC_DIRECTIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                className="glass-option-card"
                data-active={directionId === d.id}
                onClick={() => setDirectionId(d.id)}
              >
                <IconBadge tone="cyan" size="xs">
                  <IconPrism size={14} />
                </IconBadge>
                <div className="glass-option-body">
                  <strong>{d.label}</strong>
                  <span>{d.sub}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Option 3: Font Pair, Concentric Radius & Motion */}
        <div className="controls-bar">
          <div className="option-pill-group">
            <IconType size={15} />
            <span className="option-micro-lbl">زوج فونت:</span>
            <div className="segmented">
              {FONT_PAIRS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className="seg-btn"
                  data-active={fontId === f.id}
                  onClick={() => setFontId(f.id)}
                >
                  {f.fa} + {f.en}
                </button>
              ))}
            </div>
          </div>

          <div className="option-pill-group">
            <span className="option-micro-lbl">مقیاس گوشه‌ها:</span>
            <div className="segmented">
              {RADIUS_PRESETS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className="seg-btn"
                  data-active={radiusId === r.id}
                  onClick={() => setRadiusId(r.id)}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="option-pill-group">
            <IconMotion size={15} />
            <div className="segmented">
              <button
                type="button"
                className="seg-btn"
                data-active={motionStyle === 'snappy'}
                onClick={() => setMotionStyle('snappy')}
              >
                حرکت سیال (۱۸۰ms)
              </button>
              <button
                type="button"
                className="seg-btn"
                data-active={motionStyle === 'minimal'}
                onClick={() => setMotionStyle('minimal')}
              >
                فوق‌سریع (۱۳۰ms)
              </button>
            </div>
          </div>
        </div>

        {/* Live Design System Sample Token Card */}
        <div
          className="ds-live-preview-banner"
          style={{
            '--ds-accent': accentHex,
            borderRadius: `${radObj.outer}px`,
            backdropFilter: dirObj.blur ? `blur(${dirObj.blur}px) saturate(${dirObj.sat}%)` : 'none',
          }}
        >
          <div>
            <span className="cat-pill" style={{ color: accentHex }}>
              پیش‌نمایش زندهٔ هویت بصری {cleanName}
            </span>
            <h3 style={{ margin: '6px 0 4px' }}>
              {dirObj.label} · فونت {fontObj.fa} · گوشهٔ هم‌مرکز {toFaNum(radObj.outer)}px / {toFaNum(radObj.inner)}px
            </h3>
            <p className="hint-text" style={{ margin: 0 }}>
              تمامی کامپوننت‌های آیندهٔ تیم و هوش مصنوعی دقیقاً از همین توکن‌ها پیروی خواهند کرد.
            </p>
          </div>
          <button
            type="button"
            className="btn"
            style={{
              background: accentHex,
              color: '#fff',
              borderColor: 'transparent',
              borderRadius: `${radObj.inner}px`,
            }}
          >
            دکمهٔ نمونهٔ برند
          </button>
        </div>

        {/* Output Switcher: DESIGN.md vs tokens.css */}
        <div className="bundle-preview-head">
          <div className="segmented">
            <button
              type="button"
              className="seg-btn"
              data-active={activeDoc === 'design-md'}
              onClick={() => setActiveDoc('design-md')}
            >
              سند کامل DESIGN.md
            </button>
            <button
              type="button"
              className="seg-btn"
              data-active={activeDoc === 'tokens-css'}
              onClick={() => setActiveDoc('tokens-css')}
            >
              متغیرهای استایل tokens.css
            </button>
          </div>

          <div className="detail-actions">
            <button type="button" className="btn btn-with-icon" onClick={handleCopy}>
              {copiedKey === activeDoc ? <IconCheck size={15} /> : <IconCopy size={15} />}
              <span>{copiedKey === activeDoc ? 'کپی شد ✓' : `کپی ${currentFilename}`}</span>
            </button>
            <button type="button" className="btn btn-primary btn-with-icon" onClick={handleDownload}>
              <IconDownload size={15} />
              <span>دانلود {currentFilename}</span>
            </button>
          </div>
        </div>

        <pre
          className="code-block bundle-preview"
          dir={activeDoc === 'tokens-css' ? 'ltr' : 'rtl'}
          style={{ textAlign: activeDoc === 'tokens-css' ? 'left' : 'right' }}
        >
          <code>{currentOutput}</code>
        </pre>
      </section>
    </div>
  );
}
