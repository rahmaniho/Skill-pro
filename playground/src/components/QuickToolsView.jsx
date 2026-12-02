import React, { useState, useEffect } from 'react';
import { BRAND_PALETTES } from '../data/liveTemplates.js';
import { toFaNum } from '../utils/fa.js';
import { SectionGuide } from './SectionGuide.jsx';
import {
  IconBadge,
  IconSliders,
  IconPalette,
  IconMotion,
  IconType,
  IconLayers,
  IconChecklist,
  IconCopy,
  IconCheck,
  IconPlay,
  IconRefresh,
  IconPrism,
  IconSun,
  IconMoon,
  IconSpring,
  IconRtl,
  IconPackage,
} from './Icons.jsx';

const SPRING_PRESETS = [
  { id: 'snappy', label: 'چابک و سریع (Snappy UI)', stiffness: 420, damping: 32, mass: 0.9, swiftDur: '0.28', swiftBounce: '0.08' },
  { id: 'fluid', label: 'سیال اپل (Apple Fluid)', stiffness: 300, damping: 28, mass: 1.0, swiftDur: '0.38', swiftBounce: '0.12' },
  { id: 'gentle', label: 'نرم و سنگین (Sheet / Modal)', stiffness: 220, damping: 26, mass: 1.1, swiftDur: '0.45', swiftBounce: '0.04' },
  { id: 'bouncy', label: 'فنری زنده (Micro-Feedback)', stiffness: 380, damping: 18, mass: 0.85, swiftDur: '0.36', swiftBounce: '0.28' },
];

const CURATED_LIBRARIES = [
  {
    id: 'primitives',
    task: 'پرایمیتیوها، مودال، پاپ‌اور و منو',
    lib: 'Base UI (@base-ui-components/react)',
    install: 'npm install @base-ui-components/react',
    why: 'مدیریت بی‌نقص تلهٔ فوکوس، مبدأ باز شدن (--transform-origin)، پشتیبانی بومی از RTL و استایل‌پذیری کامل با CSS/Tailwind.',
    gotcha: 'برای انیمیشن خروج از ویژگی‌های data-[starting-style] و data-[ending-style] استفاده کنید.',
  },
  {
    id: 'toast',
    task: 'اعلان‌های شناور و وضعیت (Toast)',
    lib: 'Sonner',
    install: 'npm install sonner',
    why: 'پشتیبانی پیش‌فرض از ژست کشیدن انگشت، پشته‌سازی سه‌بعدی نرم، حالت Promise و سازگاری عالی با راست‌به‌چپ.',
    gotcha: 'در رابط فارسی حتماً prop مربوط به dir="rtl" و position="bottom-left" را روی <Toaster /> تنظیم نمایید.',
  },
  {
    id: 'drawer',
    task: 'شیت و دراور لمسی موبایل (Bottom Sheet)',
    lib: 'Vaul',
    install: 'npm install vaul',
    why: 'ردیابی ۱:۱ انگشت، نقاط توقف (Snap Points)، پس‌زمینهٔ مقیاس‌شونده به سبک iOS و انتقال سرعت پرتاب.',
    gotcha: 'روی بدنهٔ اسکرول‌دار داخل دراور حتماً overscroll-behavior: contain بدهید.',
  },
  {
    id: 'command',
    task: 'پالت فرمان و جستجوی فوری (⌘K)',
    lib: 'cmdk',
    install: 'npm install cmdk',
    why: 'سریع‌ترین کامندمنوی React بدون لگ تایپ، مسیریابی کیبوردی کامل و دسته‌بندی هوشمند نتایج.',
    gotcha: 'طبق مهارت /remove-animations هرگز روی باز شدن دیالوگ cmdk انیمیشن نگذارید تا در ۰ میلی‌ثانیه باز شود.',
  },
  {
    id: 'otp',
    task: 'ورودی کد تایید دو مرحله‌ای (OTP)',
    lib: 'input-otp',
    install: 'npm install input-otp',
    why: 'تک‌اینپوت نامرئی با سلول‌های بصری؛ پشتیبانی کامل از Paste خودکار پیامک iOS/Android و کیبورد عددی.',
    gotcha: 'کانتینر اصلی OTP باید حتی در صفحات فارسی همیشه dir="ltr" داشته باشد.',
  },
  {
    id: 'motion',
    task: 'انیمیشن‌های تعاملی و Layout در React',
    lib: 'Motion (motion/react)',
    install: 'npm install motion',
    why: 'بهترین موتور انیمیشن ترکیبی وب و فیزیک فنر با پشتیبانی از layoutId، ژست‌ها و AnimatePresence.',
    gotcha: 'فقط زمانی سراغ Motion بروید که ترنزیشن CSS ساده کافی نباشد (مثل فنر یا تغییر چیدمان).',
  },
  {
    id: 'virtual',
    task: 'لیست‌ها و جداول سنگین (+۱۰۰۰ ردیف)',
    lib: 'TanStack Virtual (@tanstack/react-virtual)',
    install: 'npm install @tanstack/react-virtual',
    why: 'بدون تحمیل مارکاپ اضافی، هزاران ردیف را با حفظ ۶۰/۱۲۰ فریم بر ثانیه روی موبایل مجازی‌سازی می‌کند.',
    gotcha: 'همراه با مجازی‌سازی از font-variant-numeric: tabular-nums استفاده کنید تا عرض ستون‌ها نلرزد.',
  },
];

const MOTION_RECIPES = [
  {
    id: 'popover',
    label: 'منو، دراپ‌داون و تولتیپ',
    duration: '180ms',
    curve: 'cubic-bezier(0.23, 1, 0.32, 1)',
    guide: 'پاپ‌اور باید سریع (۱۸۰ms) و از مبدأ دکمه باز شود تا کاربر منتظر نماند.',
    css: `.popover {\n  transform-origin: var(--transform-origin);\n  transition:\n    opacity 180ms cubic-bezier(0.23, 1, 0.32, 1),\n    transform 180ms cubic-bezier(0.23, 1, 0.32, 1);\n}\n.popover[data-closed] {\n  opacity: 0;\n  transform: scale(0.95);\n}`,
    tailwind:
      'transition-[transform,opacity] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] data-[closed]:opacity-0 data-[closed]:scale-95',
    framer: `{ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] } }`,
  },
  {
    id: 'modal',
    label: 'مودال و دیالوگ وسط صفحه',
    duration: '220ms',
    curve: 'cubic-bezier(0.23, 1, 0.32, 1)',
    guide: 'هرگز از scale(0) شروع نکنید؛ شروع از ۰.۹۵ حس فیزیکی و نرم ایجاد می‌کند.',
    css: `.dialog {\n  transition:\n    opacity 220ms cubic-bezier(0.23, 1, 0.32, 1),\n    transform 220ms cubic-bezier(0.23, 1, 0.32, 1);\n}\n.dialog[data-starting-style] {\n  opacity: 0;\n  transform: scale(0.95) translateY(6px);\n}`,
    tailwind:
      'transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] starting:opacity-0 starting:scale-95',
    framer: `{ initial: { opacity: 0, scale: 0.95, y: 6 }, animate: { opacity: 1, scale: 1, y: 0 }, transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] } }`,
  },
  {
    id: 'drawer',
    label: 'شیت کشویی پایین موبایل',
    duration: '280ms',
    curve: 'cubic-bezier(0.32, 0.72, 0, 1)',
    guide: 'منحنی اختصاصی شیت iOS حرکت اولیهٔ سریع و توقف بسیار نرم در بالا دارد.',
    css: `.bottom-sheet {\n  transition: transform 280ms cubic-bezier(0.32, 0.72, 0, 1);\n}\n.bottom-sheet[data-closed] {\n  transform: translateY(100%);\n}`,
    tailwind:
      'transition-transform duration-[280ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[closed]:translate-y-full',
    framer: `{ initial: { y: '100%' }, animate: { y: 0 }, transition: { duration: 0.28, ease: [0.32, 0.72, 0, 1] } }`,
  },
  {
    id: 'button',
    label: 'بازخورد لمسی دکمه (Active)',
    duration: '140ms',
    curve: 'cubic-bezier(0.23, 1, 0.32, 1)',
    guide: 'فشرده شدن ظریف ۰.۹۷ به همراه touch-action: manipulation حس اپ بومی موبایل می‌دهد.',
    css: `.btn {\n  touch-action: manipulation;\n  transition: transform 140ms cubic-bezier(0.23, 1, 0.32, 1);\n}\n.btn:active {\n  transform: scale(0.97);\n}`,
    tailwind: 'touch-manipulation transition-transform duration-[140ms] active:scale-[0.97]',
    framer: `whileTap={{ scale: 0.97 }} transition={{ duration: 0.14 }}`,
  },
];

const SHADOW_PRESETS = [
  {
    id: 'soft',
    label: 'سایهٔ ملایم کارت روزمره',
    css: `box-shadow:\n  0 1px 2px rgba(15, 23, 42, 0.05),\n  0 4px 12px rgba(15, 23, 42, 0.06),\n  0 0 0 1px rgba(15, 23, 42, 0.06);`,
  },
  {
    id: 'elevated',
    label: 'سایهٔ مرتفع منو و پاپ‌اور',
    css: `box-shadow:\n  0 4px 8px -2px rgba(15, 23, 42, 0.08),\n  0 16px 32px -4px rgba(15, 23, 42, 0.14),\n  0 0 0 1px rgba(15, 23, 42, 0.08);`,
  },
  {
    id: 'scrim',
    label: 'گرادیان ۷ ایستگاهی محافظ متن روی تصویر',
    css: `background: linear-gradient(\n  to top,\n  rgba(11, 14, 20, 0.94) 0%,\n  rgba(11, 14, 20, 0.74) 26%,\n  rgba(11, 14, 20, 0.42) 54%,\n  rgba(11, 14, 20, 0.12) 80%,\n  rgba(11, 14, 20, 0) 100%\n);`,
  },
];

const SHIP_CHECKLIST = [
  { id: 'c1', cat: 'موبایل', text: 'سایز فونت تمام اینپوت‌ها حداقل ۱۶ پیکسل است (جلوگیری از زوم ناخواستهٔ آیفون).' },
  { id: 'c2', cat: 'موبایل', text: 'ابعاد لمسی تمام دکمه‌ها و لینک‌ها حداقل ۴۴×۴۴ پیکسل تنظیم شده است.' },
  { id: 'c3', cat: 'موبایل', text: 'به‌جای 100vh از واحد دینامیک 100dvh برای پوستهٔ اصلی استفاده شده است.' },
  { id: 'c4', cat: 'موبایل', text: 'افکت‌های :hover داخل @media (hover: hover) قرار گرفته‌اند تا روی تاچ گیر نکنند.' },
  { id: 'c5', cat: 'فارسی‌سازی', text: 'در تیترها و متون فارسی مقدار letter-spacing دقیقاً برابر ۰ است.' },
  { id: 'c6', cat: 'فارسی‌سازی', text: 'ایمیل‌ها، شماره‌تلفن‌ها و URLها داخل تگ <bdi dir="ltr"> ایزوله شده‌اند.' },
  { id: 'c7', cat: 'فارسی‌سازی', text: 'فیلد کد تایید OTP دارای dir="ltr" و inputMode="numeric" است.' },
  { id: 'c8', cat: 'فارسی‌سازی', text: 'تیک تایید و آیکون پخش (Play) در حالت راست‌به‌چپ برعکس نشده‌اند.' },
  { id: 'c9', cat: 'حرکت', text: 'انیمیشن‌های رابط کاربری زیر ۳۰۰ میلی‌ثانیه و فقط روی transform و opacity هستند.' },
  { id: 'c10', cat: 'حرکت', text: 'در انیمیشن‌های ورود از fill-mode: backwards استفاده شده (رفع تلهٔ position: fixed).' },
  { id: 'c11', cat: 'حرکت', text: 'پشتیبانی از prefers-reduced-motion برای کاربران حساس به حرکت پیاده‌سازی شده است.' },
  { id: 'c12', cat: 'چیدمان و فرم', text: 'گوشه‌های کارت‌های تودرتو از فرمول هم‌مرکز (R_outer = R_inner + padding) پیروی می‌کنند.' },
  { id: 'c13', cat: 'چیدمان و فرم', text: 'اعداد قیمت، شمارنده و جدول دارای font-variant-numeric: tabular-nums هستند.' },
  { id: 'c14', cat: 'چیدمان و فرم', text: 'فرزندان فلکس و گرید دارای min-width: 0 هستند تا متون طولانی چیدمان را نشکنند.' },
  { id: 'c15', cat: 'چیدمان و فرم', text: 'دکمهٔ ارسال فرم هنگام نمایش اسپینر تغییر عرض نمی‌دهد (قفل با grid-area: 1/1).' },
  { id: 'c16', cat: 'دسترس‌پذیری', text: 'حلقه‌های فوکوس کیبورد (:focus-visible) واضح و پرکنتراست هستند.' },
];

// WCAG relative luminance & contrast helper
function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}
function luminance([r, g, b]) {
  const a = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}
function contrastRatio(hex1, hex2) {
  const l1 = luminance(hexToRgb(hex1));
  const l2 = luminance(hexToRgb(hex2));
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

export function QuickToolsView({ onNotify }) {
  // Tool 0 (Flagship): Live Glassmorphism Generator
  const [glassBlur, setGlassBlur] = useState(20);
  const [glassAlpha, setGlassAlpha] = useState(8); // 8% -> 0.08
  const [glassSat, setGlassSat] = useState(170);
  const [glassBorderAlpha, setGlassBorderAlpha] = useState(22); // 22% -> 0.22
  const [glassLightMode, setGlassLightMode] = useState(false);

  // Tool 1: Concentric Radius
  const [outerR, setOuterR] = useState(20);
  const [pad, setPad] = useState(8);
  const innerR = Math.max(0, outerR - pad);

  // Tool 2: Motion Generator
  const [recipeId, setRecipeId] = useState('popover');
  const [playPulse, setPlayPulse] = useState(false);

  // Tool 3: Palette + WCAG Contrast Checker
  const [brandHex, setBrandHex] = useState(BRAND_PALETTES[0].hex);

  // Tool 4: Fluid Persian Typography clamp() Generator
  const [minPx, setMinPx] = useState(20);
  const [maxPx, setMaxPx] = useState(34);

  // Tool 5: Shadow & Scrim Generator
  const [shadowId, setShadowId] = useState('elevated');

  // Tool 6 (NEW): Multi-Platform Spring Physics Studio
  const [springId, setSpringId] = useState('fluid');
  const [springFlip, setSpringFlip] = useState(false);

  // Tool 7 (NEW): RTL BiDi & Persian Number Sanitizer
  const [rawBidiText, setRawBidiText] = useState(
    'فاکتور سفارش 48920 به مبلغ 12500000 تومان برای ایمیل support@skill-pro.ir و شماره +98 912 345 6789 صادر شد.'
  );

  // Tool 8 (NEW): Curated UI Library Picker (/pick-ui-library)
  const [selectedLibId, setSelectedLibId] = useState(CURATED_LIBRARIES[0].id);

  // Tool 9: Persistent Pre-Ship Checklist
  const [checkedMap, setCheckedMap] = useState(() => {
    try {
      const saved = localStorage.getItem('sp_ship_checklist_v4');
      return saved ? JSON.parse(saved) : { c1: true, c5: true, c9: true };
    } catch {
      return { c1: true, c5: true, c9: true };
    }
  });

  const [copiedKey, setCopiedKey] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('sp_ship_checklist_v4', JSON.stringify(checkedMap));
    } catch {
      // ignore storage errors
    }
  }, [checkedMap]);

  const activeRecipe = MOTION_RECIPES.find((r) => r.id === recipeId) || MOTION_RECIPES[0];
  const activeShadow = SHADOW_PRESETS.find((s) => s.id === shadowId) || SHADOW_PRESETS[1];

  const radiusCss = `.card-outer {\n  border-radius: ${outerR}px;\n  padding: ${pad}px;\n}\n.card-inner {\n  border-radius: ${innerR}px; /* ${outerR}px - ${pad}px */\n}`;

  // Fluid clamp between 360px and 1200px viewport
  const slope = ((maxPx - minPx) / (1200 - 360)) * 100;
  const intercept = minPx - (slope * 360) / 100;
  const clampFormula = `clamp(${(minPx / 16).toFixed(2)}rem, ${(intercept / 16).toFixed(2)}rem + ${slope.toFixed(2)}vw, ${(maxPx / 16).toFixed(2)}rem)`;
  const fluidCss = `.heading-fa {\n  font-size: ${clampFormula};\n  line-height: ${maxPx >= 28 ? '1.42' : '1.65'};\n  letter-spacing: 0;\n  text-wrap: balance;\n}`;

  const whiteOnBrand = contrastRatio('#ffffff', brandHex);
  const darkOnBrand = contrastRatio('#0b0e14', brandHex);
  const bestTextOnBrand = whiteOnBrand >= darkOnBrand ? '#ffffff' : '#0b0e14';
  const bestRatio = Math.max(whiteOnBrand, darkOnBrand);

  const themeTokensCss = `:root {\n  --brand-accent: ${brandHex};\n  --brand-contrast-text: ${bestTextOnBrand};\n  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);\n  --bg-canvas: #0b0e14;\n  --bg-surface-1: #111620;\n  --bg-surface-2: #171e2b;\n  --bg-surface-3: #1f2839;\n  --border-subtle: rgba(255, 255, 255, 0.08);\n}`;

  const checkedCount = SHIP_CHECKLIST.filter((i) => checkedMap[i.id]).length;
  const progressPct = Math.round((checkedCount / SHIP_CHECKLIST.length) * 100);

  const glassBaseRgb = glassLightMode ? '255, 255, 255' : '15, 23, 42';
  const glassEffectiveAlpha = glassLightMode
    ? Math.min(0.85, (glassAlpha + 52) / 100).toFixed(2)
    : (glassAlpha / 100).toFixed(2);
  const glassBorderDec = (glassBorderAlpha / 100).toFixed(2);

  const glassCssCode = `.glass-surface {\n  background: rgba(${glassBaseRgb}, ${glassEffectiveAlpha});\n  backdrop-filter: blur(${glassBlur}px) saturate(${glassSat}%);\n  -webkit-backdrop-filter: blur(${glassBlur}px) saturate(${glassSat}%);\n  border: 1px solid rgba(255, 255, 255, ${glassBorderDec});\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, ${(Math.min(55, glassBorderAlpha + 8) / 100).toFixed(2)}),\n    0 18px 40px -12px rgba(2, 6, 23, 0.36);\n  border-radius: 20px;\n}`;
  const glassTailwindCode = `backdrop-blur-[${glassBlur}px] backdrop-saturate-[${glassSat}%] ${glassLightMode ? `bg-white/[${glassEffectiveAlpha}]` : `bg-slate-900/[${glassEffectiveAlpha}]`} border border-white/[${glassBorderDec}] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_18px_40px_-12px_rgba(2,6,23,0.36)] rounded-[20px]`;

  const activeSpring = SPRING_PRESETS.find((s) => s.id === springId) || SPRING_PRESETS[1];
  const activeLib = CURATED_LIBRARIES.find((l) => l.id === selectedLibId) || CURATED_LIBRARIES[0];

  const springWebCode = `// Motion (React / Web)\ntransition={{ type: 'spring', stiffness: ${activeSpring.stiffness}, damping: ${activeSpring.damping}, mass: ${activeSpring.mass} }}`;
  const springExpoCode = `// Expo / React Native Reanimated 4\nwithSpring(targetValue, { stiffness: ${activeSpring.stiffness}, damping: ${activeSpring.damping}, mass: ${activeSpring.mass} })`;
  const springSwiftCode = `// SwiftUI (iOS 17+ / Swift 6)\n.animation(.spring(duration: ${activeSpring.swiftDur}, bounce: ${activeSpring.swiftBounce}), value: state)`;

  // Automatic BiDi Isolation + Persian Numeral Formatter (/rtl-and-i18n)
  const sanitizeBidiHtml = (src) => {
    const tokenRegex =
      /(https?:\/\/[^\s]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\+\d[\d\s-]{7,}\d|@[a-zA-Z0-9_]+)/g;
    const parts = src.split(tokenRegex);
    return parts
      .map((part) => {
        if (tokenRegex.test(part)) {
          tokenRegex.lastIndex = 0;
          return `<bdi dir="ltr">${part}</bdi>`;
        }
        return part.replace(/\b\d{4,}\b/g, (num) => Number(num).toLocaleString('fa-IR')).replace(/\d/g, (d) => toFaNum(d));
      })
      .join('');
  };
  const sanitizedBidiHtml = sanitizeBidiHtml(rawBidiText);

  const copySnippet = (txt, key) => {
    navigator.clipboard?.writeText(txt);
    setCopiedKey(key);
    onNotify?.('قطعه کد استاندارد در کلیپ‌بورد کپی شد');
    setTimeout(() => setCopiedKey(''), 1500);
  };

  return (
    <div className="stack-lg">
      <SectionGuide sectionKey="tools" />

      {/* Flagship Tool: Live Glassmorphism CSS & Tailwind Studio */}
      <section className="surface-card stack-md">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="cyan" size="md">
              <IconPrism size={20} />
            </IconBadge>
            <div>
              <h2>آزمایشگاه و کدساز زندهٔ گلس‌مورفیسم (Glassmorphism Studio)</h2>
              <p className="hint-text">
                هر ۴ لایهٔ فیزیکی شیشهٔ مات (ماتی، شفافیت، اشباع رنگ و لبهٔ بازتابی) را تنظیم کنید و کد استاندارد CSS یا Tailwind را کپی نمایید.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-sm btn-with-icon"
            onClick={() => setGlassLightMode((m) => !m)}
          >
            {glassLightMode ? <IconMoon size={15} /> : <IconSun size={15} />}
            <span>{glassLightMode ? 'تست شیشهٔ کریستالی تیره' : 'تست شیشهٔ یخی روشن'}</span>
          </button>
        </div>

        <div className="glass-lab-grid">
          <div className="stack-md">
            <div className="tool-sliders">
              <label className="slider-control">
                <span>۱. ماتی شیشه (Blur): {toFaNum(glassBlur)}px</span>
                <input
                  type="range"
                  min="4"
                  max="36"
                  value={glassBlur}
                  onChange={(e) => setGlassBlur(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <span>۲. غلظت رنگ شیشه (Surface Alpha): {toFaNum(glassAlpha)}٪</span>
                <input
                  type="range"
                  min="4"
                  max="42"
                  value={glassAlpha}
                  onChange={(e) => setGlassAlpha(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <span>۳. اشباع نوری پشت شیشه (Saturate): {toFaNum(glassSat)}٪</span>
                <input
                  type="range"
                  min="100"
                  max="220"
                  step="5"
                  value={glassSat}
                  onChange={(e) => setGlassSat(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <span>۴. درخشش لبهٔ بازتابی (Specular Rim): {toFaNum(glassBorderAlpha)}٪</span>
                <input
                  type="range"
                  min="8"
                  max="50"
                  value={glassBorderAlpha}
                  onChange={(e) => setGlassBorderAlpha(Number(e.target.value))}
                />
              </label>
            </div>

            <pre className="code-block" dir="ltr">
              <code>{glassCssCode}</code>
            </pre>

            <div className="code-copy-grid">
              <button
                type="button"
                className="btn btn-primary btn-with-icon"
                onClick={() => copySnippet(glassCssCode, 'glass-css')}
              >
                {copiedKey === 'glass-css' ? <IconCheck size={14} /> : <IconCopy size={14} />}
                <span>{copiedKey === 'glass-css' ? 'کد CSS کپی شد ✓' : 'کپی کد CSS گلس‌مورفیسم'}</span>
              </button>
              <button
                type="button"
                className="btn btn-with-icon"
                onClick={() => copySnippet(glassTailwindCode, 'glass-tw')}
              >
                {copiedKey === 'glass-tw' ? <IconCheck size={14} /> : <IconCopy size={14} />}
                <span>{copiedKey === 'glass-tw' ? 'کپی شد ✓' : 'کپی کلاس‌های Tailwind'}</span>
              </button>
            </div>
          </div>

          <div className="glass-generator-stage" data-light={glassLightMode}>
            <div className="glass-demo-orb orb-indigo" aria-hidden="true" />
            <div className="glass-demo-orb orb-cyan" aria-hidden="true" />
            <div className="glass-demo-orb orb-rose" aria-hidden="true" />

            <div
              className="glass-demo-live-card"
              style={{
                background: `rgba(${glassBaseRgb}, ${glassEffectiveAlpha})`,
                backdropFilter: `blur(${glassBlur}px) saturate(${glassSat}%)`,
                WebkitBackdropFilter: `blur(${glassBlur}px) saturate(${glassSat}%)`,
                border: `1px solid rgba(255, 255, 255, ${glassBorderDec})`,
                boxShadow: `inset 0 1px 0 rgba(255, 255, 255, ${(Math.min(55, glassBorderAlpha + 8) / 100).toFixed(2)}), 0 18px 40px -12px rgba(2, 6, 23, 0.36)`,
                color: glassLightMode ? '#0f172a' : '#f8fafc',
              }}
            >
              <div className="glass-demo-card-top">
                <IconBadge tone="cyan" size="sm">
                  <IconPrism size={18} />
                </IconBadge>
                <span className="glass-demo-chip">پیش‌نمایش زندهٔ شیشه</span>
              </div>
              <strong>کارت کریستالی استاندارد اسکیل‌پرو</strong>
              <p>
                ترکیب شکست نور، اشباع {toFaNum(glassSat)} درصدی و هایلایت ۱ پیکسلی بالا، عمق واقعی بدون افت خوانایی متن ایجاد می‌کند.
              </p>
              <div className="glass-demo-metrics">
                <span>Blur: {toFaNum(glassBlur)}px</span>
                <span>Alpha: {glassEffectiveAlpha}</span>
                <span>کنتراست: استاندارد ✓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="tools-two-col">
        {/* Tool 1: Concentric Radius */}
        <section className="surface-card stack-md">
          <div className="section-head-title">
            <IconBadge tone="indigo" size="md">
              <IconSliders size={19} />
            </IconBadge>
            <div>
              <h2>۱. محاسبه‌گر گوشه‌های هم‌مرکز تودرتو</h2>
              <p className="hint-text">
                قانون طلایی: شعاع دکمه یا تصویر داخلی باید دقیقاً برابر شعاع کارت بیرونی منهای فاصلهٔ داخلی باشد.
              </p>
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

          <div className="outer-shell" style={{ borderRadius: `${outerR}px`, padding: `${pad}px` }}>
            <div className="inner-shell" style={{ borderRadius: `${innerR}px` }}>
              شعاع داخلی هم‌مرکز: <strong>{toFaNum(innerR)}px</strong>
            </div>
          </div>

          <pre className="code-block" dir="ltr">
            <code>{radiusCss}</code>
          </pre>

          <button
            type="button"
            className="btn btn-primary btn-with-icon"
            onClick={() => copySnippet(radiusCss, 'radius')}
          >
            {copiedKey === 'radius' ? <IconCheck size={15} /> : <IconCopy size={15} />}
            <span>{copiedKey === 'radius' ? 'کد CSS کپی شد ✓' : 'کپی کد گوشهٔ هم‌مرکز'}</span>
          </button>
        </section>

        {/* Tool 2: Motion Generator */}
        <section className="surface-card stack-md">
          <div className="section-head-title">
            <IconBadge tone="violet" size="md">
              <IconMotion size={19} />
            </IconBadge>
            <div>
              <h2>۲. سازندهٔ انیمیشن استاندارد (CSS / Tailwind / Framer)</h2>
              <p className="hint-text">{activeRecipe.guide}</p>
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
              <strong>{activeRecipe.label}</strong>
              <span dir="ltr">{activeRecipe.duration}</span>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-with-icon"
              onClick={() => setPlayPulse((p) => !p)}
            >
              <IconPlay size={14} />
              <span>تست حرکت</span>
            </button>
          </div>

          <pre className="code-block" dir="ltr">
            <code>{activeRecipe.css}</code>
          </pre>

          <div className="detail-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm btn-with-icon"
              onClick={() => copySnippet(activeRecipe.css, 'm-css')}
            >
              {copiedKey === 'm-css' ? <IconCheck size={14} /> : <IconCopy size={14} />}
              <span>{copiedKey === 'm-css' ? 'کپی شد ✓' : 'کپی CSS'}</span>
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => copySnippet(activeRecipe.tailwind, 'm-tw')}
            >
              {copiedKey === 'm-tw' ? 'کپی شد ✓' : 'کلاس Tailwind'}
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => copySnippet(activeRecipe.framer, 'm-fm')}
            >
              {copiedKey === 'm-fm' ? 'کپی شد ✓' : 'Framer Motion'}
            </button>
          </div>
        </section>

        {/* Tool 3: Fluid Persian Typography Generator */}
        <section className="surface-card stack-md">
          <div className="section-head-title">
            <IconBadge tone="amber" size="md">
              <IconType size={19} />
            </IconBadge>
            <div>
              <h2>۳. سازندهٔ تایپوگرافی واکنش‌گرای موبایل به دسکتاپ</h2>
              <p className="hint-text">
                تولید خودکار فرمول <bdi>clamp()</bdi> برای فونت فارسی تا تیترها روی موبایل نه بشکنند و نه ریز شوند.
              </p>
            </div>
          </div>

          <div className="tool-sliders">
            <label className="slider-control">
              <span>اندازه روی موبایل: {toFaNum(minPx)}px</span>
              <input
                type="range"
                min="15"
                max="26"
                value={minPx}
                onChange={(e) => setMinPx(Math.min(Number(e.target.value), maxPx))}
              />
            </label>
            <label className="slider-control">
              <span>اندازه روی دسکتاپ: {toFaNum(maxPx)}px</span>
              <input
                type="range"
                min="20"
                max="52"
                value={maxPx}
                onChange={(e) => setMaxPx(Math.max(Number(e.target.value), minPx))}
              />
            </label>
          </div>

          <div
            className="fluid-type-preview"
            style={{ fontSize: clampFormula, lineHeight: maxPx >= 28 ? 1.42 : 1.65 }}
          >
            طراحی دقیق و خوانا در هر اندازهٔ صفحه
          </div>

          <pre className="code-block" dir="ltr">
            <code>{fluidCss}</code>
          </pre>

          <button
            type="button"
            className="btn btn-primary btn-with-icon"
            onClick={() => copySnippet(fluidCss, 'fluid')}
          >
            {copiedKey === 'fluid' ? <IconCheck size={15} /> : <IconCopy size={15} />}
            <span>{copiedKey === 'fluid' ? 'فرمول کپی شد ✓' : 'کپی کد تایپوگرافی واکنش‌گرا'}</span>
          </button>
        </section>

        {/* Tool 4: Multi-Layer Shadow & Scrim Generator */}
        <section className="surface-card stack-md">
          <div className="section-head-title">
            <IconBadge tone="cyan" size="md">
              <IconLayers size={19} />
            </IconBadge>
            <div>
              <h2>۴. سازندهٔ سایهٔ چندلایه و گرادیان محافظ متن</h2>
              <p className="hint-text">
                سایه‌های تک‌لایه مصنوعی به نظر می‌رسند؛ ترکیب ۳ لایه سایهٔ ظریف به همراه حلقهٔ 1px عمق طبیعی می‌سازد.
              </p>
            </div>
          </div>

          <div className="filter-chips">
            {SHADOW_PRESETS.map((s) => (
              <button
                key={s.id}
                type="button"
                className="chip-btn"
                data-active={shadowId === s.id}
                onClick={() => setShadowId(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="shadow-preview-stage" data-mode={shadowId}>
            <div className="shadow-sample-card">
              <strong>پیش‌نمایش زنده: {activeShadow.label}</strong>
              <span>تفکیک تمیز لبه بدون کدورت مصنوعی</span>
            </div>
          </div>

          <pre className="code-block" dir="ltr">
            <code>{activeShadow.css}</code>
          </pre>

          <button
            type="button"
            className="btn btn-primary btn-with-icon"
            onClick={() => copySnippet(activeShadow.css, 'shadow')}
          >
            {copiedKey === 'shadow' ? <IconCheck size={15} /> : <IconCopy size={15} />}
            <span>{copiedKey === 'shadow' ? 'کد کپی شد ✓' : 'کپی استایل آماده'}</span>
          </button>
        </section>
      </div>

      {/* Tool 5: 4-Step Dark Surface + Live WCAG Contrast Checker */}
      <section className="surface-card stack-md">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="emerald" size="md">
              <IconPalette size={19} />
            </IconBadge>
            <div>
              <h2>۵. سازندهٔ پالت ۴ سطحی و سنجشگر زندهٔ کنتراست خوانایی (WCAG)</h2>
              <p className="hint-text">
                رنگ برند را انتخاب کنید یا کد HEX دلخواه بدهید؛ بهترین رنگ متن روی دکمه به صورت خودکار محاسبه می‌شود.
              </p>
            </div>
          </div>

          <div className="palette-picker-bar">
            <div className="swatch-group">
              {BRAND_PALETTES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="color-swatch"
                  style={{ '--swatch': p.hex }}
                  data-active={brandHex.toLowerCase() === p.hex.toLowerCase()}
                  onClick={() => setBrandHex(p.hex)}
                  title={p.label}
                />
              ))}
            </div>
            <input
              type="color"
              value={brandHex}
              onChange={(e) => setBrandHex(e.target.value)}
              className="native-color-input"
              title="انتخاب رنگ سفارشی"
            />
          </div>
        </div>

        <div className="surface-steps-preview">
          <div className="step-swatch" style={{ background: '#0b0e14' }}>
            <strong>سطح ۰ (بوم اصلی)</strong>
            <span dir="ltr">#0b0e14</span>
          </div>
          <div className="step-swatch" style={{ background: '#111620' }}>
            <strong>سطح ۱ (کارت پایه)</strong>
            <span dir="ltr">#111620</span>
          </div>
          <div className="step-swatch" style={{ background: '#171e2b' }}>
            <strong>سطح ۲ (المان داخلی)</strong>
            <span dir="ltr">#171e2b</span>
          </div>
          <div
            className="step-swatch"
            style={{ background: brandHex, color: bestTextOnBrand }}
          >
            <strong>دکمهٔ برند (کنتراست {toFaNum(bestRatio.toFixed(1))}:۱)</strong>
            <span>
              {bestRatio >= 7
                ? 'استاندارد عالی AAA ✓'
                : bestRatio >= 4.5
                ? 'استاندارد خوانا AA ✓'
                : 'بهتر است متن پررنگ استفاده شود'}
            </span>
          </div>
        </div>

        <div className="cmd-copy-bar">
          <code dir="ltr">{themeTokensCss.replace(/\n/g, ' ')}</code>
          <button
            type="button"
            className="btn btn-primary btn-with-icon"
            onClick={() => copySnippet(themeTokensCss, 'tokens')}
          >
            {copiedKey === 'tokens' ? <IconCheck size={15} /> : <IconCopy size={15} />}
            <span>{copiedKey === 'tokens' ? 'کپی شد ✓' : 'کپی متغیرهای :root'}</span>
          </button>
        </div>
      </section>

      {/* Tools 6 & 7: Multi-Platform Spring Physics Studio + RTL BiDi & Persian Number Sanitizer */}
      <div className="tools-two-col">
        <section className="surface-card stack-md">
          <div className="section-head-title">
            <IconBadge tone="violet" size="md">
              <IconSpring size={19} />
            </IconBadge>
            <div>
              <h2>۶. آزمایشگاه فیزیک فنر چندپلتفرمی (Web · Expo · SwiftUI)</h2>
              <p className="hint-text">
                حس حرکت موردنظر را انتخاب کنید؛ کد دقیق فنر برای React Motion، اپ موبایل Expo و SwiftUI آماده است.
              </p>
            </div>
          </div>

          <div className="filter-chips">
            {SPRING_PRESETS.map((sp) => (
              <button
                key={sp.id}
                type="button"
                className="chip-btn"
                data-active={springId === sp.id}
                onClick={() => {
                  setSpringId(sp.id);
                  setSpringFlip((f) => !f);
                }}
              >
                {sp.label}
              </button>
            ))}
          </div>

          <div className="spring-preview-track" onClick={() => setSpringFlip((f) => !f)}>
            <div
              className="spring-puck"
              data-flipped={springFlip}
              style={{
                transition:
                  springId === 'bouncy'
                    ? 'transform 460ms cubic-bezier(0.34, 1.56, 0.64, 1)'
                    : springId === 'snappy'
                    ? 'transform 220ms cubic-bezier(0.23, 1, 0.32, 1)'
                    : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <span>لمس برای جهش فنر ✨</span>
            </div>
          </div>

          <pre className="code-block" dir="ltr">
            <code>{`${springWebCode}\n\n${springExpoCode}\n\n${springSwiftCode}`}</code>
          </pre>

          <div className="code-copy-grid">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => copySnippet(springWebCode, 'sp-web')}
            >
              {copiedKey === 'sp-web' ? 'کپی شد ✓' : 'کپی Motion وب'}
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => copySnippet(springExpoCode, 'sp-expo')}
            >
              {copiedKey === 'sp-expo' ? 'کپی شد ✓' : 'کپی Expo'}
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => copySnippet(springSwiftCode, 'sp-swift')}
            >
              {copiedKey === 'sp-swift' ? 'کپی شد ✓' : 'کپی SwiftUI'}
            </button>
          </div>
        </section>

        <section className="surface-card stack-md">
          <div className="section-head-title">
            <IconBadge tone="emerald" size="md">
              <IconRtl size={19} />
            </IconBadge>
            <div>
              <h2>۷. مبدل هوشمند متن دوزبانه و اعداد فارسی (&lt;bdi&gt; Sanitizer)</h2>
              <p className="hint-text">
                متن ترکیبی خود را وارد کنید؛ ایمیل‌ها، لینک‌ها و شماره‌تلفن‌ها خودکار داخل تگ استاندارد{' '}
                <bdi dir="ltr">&lt;bdi dir="ltr"&gt;</bdi> ایزوله شده و مبالغ فارسی‌سازی می‌شوند.
              </p>
            </div>
          </div>

          <textarea
            className="text-input"
            rows={3}
            value={rawBidiText}
            onChange={(e) => setRawBidiText(e.target.value)}
            placeholder="متن فارسی همراه با ایمیل، لینک یا مبلغ انگلیسی را اینجا بنویسید..."
          />

          <div className="bidi-live-preview" dangerouslySetInnerHTML={{ __html: sanitizedBidiHtml }} />

          <pre className="code-block" dir="ltr">
            <code>{sanitizedBidiHtml}</code>
          </pre>

          <button
            type="button"
            className="btn btn-primary btn-with-icon"
            onClick={() => copySnippet(sanitizedBidiHtml, 'bidi-html')}
          >
            {copiedKey === 'bidi-html' ? <IconCheck size={15} /> : <IconCopy size={15} />}
            <span>{copiedKey === 'bidi-html' ? 'کد HTML ایزوله‌شده کپی شد ✓' : 'کپی خروجی HTML استاندارد'}</span>
          </button>
        </section>
      </div>

      {/* Tool 8: Curated Frontend UI Library Advisor (/pick-ui-library) */}
      <section className="surface-card stack-md">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="indigo" size="md">
              <IconPackage size={19} />
            </IconBadge>
            <div>
              <h2>۸. مشاور هوشمند انتخاب کتابخانهٔ رابط کاربری (/pick-ui-library)</h2>
              <p className="hint-text">
                نیاز فنی خود را انتخاب کنید تا بهترین کتابخانهٔ امتحان‌پس‌داده با دستور نصب و نکتهٔ فارسی‌سازی نمایش داده شود.
              </p>
            </div>
          </div>
        </div>

        <div className="filter-chips">
          {CURATED_LIBRARIES.map((item) => (
            <button
              key={item.id}
              type="button"
              className="chip-btn"
              data-active={selectedLibId === item.id}
              onClick={() => setSelectedLibId(item.id)}
            >
              {item.task}
            </button>
          ))}
        </div>

        <div className="library-recommendation-card">
          <div className="library-rec-head">
            <div>
              <span className="cat-pill">پیشنهاد اول اسکیل‌پرو</span>
              <h3 dir="ltr" style={{ margin: '6px 0 0' }}>
                {activeLib.lib}
              </h3>
            </div>
            <div className="cmd-copy-bar" style={{ margin: 0 }}>
              <code dir="ltr">{activeLib.install}</code>
              <button
                type="button"
                className="btn btn-sm btn-primary btn-with-icon"
                onClick={() => copySnippet(activeLib.install, 'lib-npm')}
              >
                {copiedKey === 'lib-npm' ? <IconCheck size={14} /> : <IconCopy size={14} />}
                <span>{copiedKey === 'lib-npm' ? 'کپی شد ✓' : 'کپی نصب'}</span>
              </button>
            </div>
          </div>
          <p style={{ margin: '10px 0 6px' }}>
            <strong>چرا این کتابخانه؟ </strong>
            {activeLib.why}
          </p>
          <div className="section-guide-tip">
            <strong>نکتهٔ طلایی فارسی‌سازی و موبایل: </strong>
            <span>{activeLib.gotcha}</span>
          </div>
        </div>
      </section>

      {/* Tool 9: Interactive Pre-Ship Readiness Checklist */}
      <section className="surface-card stack-md">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="rose" size="md">
              <IconChecklist size={19} />
            </IconBadge>
            <div>
              <h2>۹. چک‌لیست تعاملی ۱۶گانهٔ آمادگی انتشار محصول</h2>
              <p className="hint-text">
                پیش از تحویل هر وب‌اپلیکیشن، موارد زیر را بررسی و تیک بزنید (پیشرفت شما در مرورگر ذخیره می‌شود).
              </p>
            </div>
          </div>

          <div className="checklist-progress-pill">
            <strong>{toFaNum(progressPct)}٪ آمادهٔ انتشار</strong>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setCheckedMap({})}
              title="پاک کردن تیک‌ها برای پروژهٔ جدید"
            >
              <IconRefresh size={14} />
              <span>شروع مجدد</span>
            </button>
          </div>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="checklist-grid">
          {SHIP_CHECKLIST.map((item) => {
            const checked = Boolean(checkedMap[item.id]);
            return (
              <label key={item.id} className="checklist-card" data-checked={checked}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    setCheckedMap((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                />
                <div className="checklist-body">
                  <span className="checklist-cat">{item.cat}</span>
                  <p>{item.text}</p>
                </div>
              </label>
            );
          })}
        </div>
      </section>
    </div>
  );
}
