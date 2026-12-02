import React, { useState, useMemo } from 'react';
import { toFaNum } from '../utils/fa.js';
import { SectionGuide } from './SectionGuide.jsx';
import {
  IconBadge,
  IconShieldCheck,
  IconCheck,
  IconX,
  IconCode,
  IconWand,
  IconCopy,
  IconAlertTriangle,
  IconSmartphone,
  IconPrism,
} from './Icons.jsx';

const PRESETS = [
  {
    id: 'bad-dropdown',
    tone: 'rose',
    Icon: IconAlertTriangle,
    label: 'نمونه ۱: منو و انیمیشن پر از خطا',
    sub: 'تست تشخیص transition: all، scale(0) و تلهٔ forwards',
    code: `.dropdown {
  transform-origin: center;
  transform: scale(0);
  transition: all 450ms ease-in;
}

.card:hover {
  transform: scale(1.04);
}

.page-wrapper {
  height: 100vh;
  margin-left: 16px;
  animation: pageEnter 350ms ease forwards;
}

@keyframes pageEnter {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}`,
  },
  {
    id: 'bad-a11y-rtl',
    tone: 'amber',
    Icon: IconSmartphone,
    label: 'نمونه ۲: باگ‌های موبایل و فارسی‌سازی',
    sub: 'تست قفل زوم، فونت ریز اینپوت و جهت‌دهی فیزیکی',
    code: `<meta name="viewport" content="width=device-width, maximum-scale=1, user-scalable=no" />

.persian-heading {
  direction: rtl;
  letter-spacing: -0.03em;
  text-align: left;
  padding-right: 20px;
}

.btn:focus {
  outline: none;
}

input {
  font-size: 13px;
}`,
  },
  {
    id: 'bad-glass',
    tone: 'cyan',
    Icon: IconPrism,
    label: 'نمونه ۳: کارت شیشه‌ای ناقص (Glass)',
    sub: 'تست نبود پیشوند سافاری و prefers-reduced-transparency',
    code: `.glass-card {
  background: rgba(15, 23, 42, 0.58);
  backdrop-filter: blur(20px) saturate(170%);
  border: 1px solid rgba(255, 255, 255, 0.16);
}`,
  },
  {
    id: 'clean-pro',
    tone: 'emerald',
    Icon: IconShieldCheck,
    label: 'نمونه ۴: کد مرجع ۱۰۰٪ استاندارد',
    sub: 'الگوی طلایی پاپ‌اور، 100dvh و کاهش حرکت',
    code: `.popover {
  transform-origin: var(--transform-origin);
  transition:
    opacity 180ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
}

.popover[data-starting-style] {
  opacity: 0;
  transform: scale(0.95);
}

.app-shell {
  min-height: 100dvh;
  padding-inline-start: 16px;
}

@media (hover: hover) and (pointer: fine) {
  .card:hover {
    background: var(--bg-surface-2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .popover {
    transition-property: opacity;
    transform: none;
  }
}`,
  },
];

function autoFixCode(src) {
  let out = src;

  // 1. Fix viewport zoom lock
  out = out.replace(/,?\s*maximum-scale\s*=\s*1(\.0)?/gi, '');
  out = out.replace(/,?\s*user-scalable\s*=\s*no/gi, '');

  // 2. Fix transition: all & ease-in & >300ms durations
  out = out.replace(
    /transition\s*:\s*all\s+\d+ms\s+ease-in\s*;/gi,
    'transition:\n    opacity 180ms cubic-bezier(0.23, 1, 0.32, 1),\n    transform 180ms cubic-bezier(0.23, 1, 0.32, 1);'
  );
  out = out.replace(/\bease-in\b(?!-out)/g, 'cubic-bezier(0.23, 1, 0.32, 1)');
  out = out.replace(/(\b(?:3[1-9]\d|[4-9]\d\d))ms\b/g, '220ms');

  // 3. Fix scale(0) & transform-origin: center on menus
  out = out.replace(/scale\(\s*0\s*\)/g, 'scale(0.95)');
  out = out.replace(/transform-origin\s*:\s*center\s*;/gi, 'transform-origin: var(--transform-origin);');

  // 4. Fix 100vh -> 100dvh
  out = out.replace(/\b100vh\b/g, '100dvh');

  // 5. Fix physical left/right CSS properties -> logical RTL-safe properties
  out = out.replace(/\bmargin-left\s*:/g, 'margin-inline-start:');
  out = out.replace(/\bmargin-right\s*:/g, 'margin-inline-end:');
  out = out.replace(/\bpadding-left\s*:/g, 'padding-inline-start:');
  out = out.replace(/\bpadding-right\s*:/g, 'padding-inline-end:');
  out = out.replace(/text-align\s*:\s*left\s*;/g, 'text-align: start;');
  out = out.replace(/text-align\s*:\s*right\s*;/g, 'text-align: end;');

  // 6. Fix RTL letter-spacing
  out = out.replace(/letter-spacing\s*:\s*-?[0-9.]+(em|px|rem)\s*;/g, 'letter-spacing: 0;');

  // 7. Fix forwards/both trap -> backwards
  out = out.replace(/(animation\s*:[^;]*?)\b(forwards|both)\b/g, '$1backwards');

  // 8. Fix outline: none without :focus-visible
  out = out.replace(
    /\.btn:focus\s*\{\s*outline\s*:\s*none\s*;\s*\}/g,
    '.btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}'
  );

  // 9. Fix < 16px input font-size causing iOS zoom
  out = out.replace(/font-size\s*:\s*(1[0-5]|[1-9])px\s*;/g, 'font-size: 16px;');

  // 10. Wrap bare :hover in @media (hover: hover) and (pointer: fine)
  if (/:hover\b/.test(out) && !/@media\s*\(\s*hover\s*:\s*hover\s*\)/.test(out)) {
    out = out.replace(
      /([.#a-zA-Z0-9_-]+:hover\s*\{[\s\S]*?\})/g,
      '@media (hover: hover) and (pointer: fine) {\n  $1\n}'
    );
  }

  // 11. Add -webkit-backdrop-filter for Safari/iOS Glassmorphism
  if (/(?<![-\w])backdrop-filter\s*:/i.test(out) && !/-webkit-backdrop-filter/i.test(out)) {
    out = out.replace(
      /(^[ \t]*)(backdrop-filter\s*:\s*([^;]+);)/gim,
      '$1$2\n$1-webkit-backdrop-filter: $3;'
    );
  }

  // 12. Append prefers-reduced-transparency fallback for Glassmorphism
  if (/backdrop-filter\s*:/i.test(out) && !/prefers-reduced-transparency/i.test(out)) {
    out += `\n\n@media (prefers-reduced-transparency: reduce) {\n  .glass-card {\n    background: #111622;\n    backdrop-filter: none;\n    -webkit-backdrop-filter: none;\n  }\n}`;
  }

  // 13. Append prefers-reduced-motion if transform animation/transition exists without it
  if (
    /(transition|@keyframes)/i.test(out) &&
    /transform|scale|translate/i.test(out) &&
    !/prefers-reduced-motion/i.test(out)
  ) {
    out += `\n\n@media (prefers-reduced-motion: reduce) {\n  * {\n    animation-duration: 0.01ms !important;\n    transition-property: opacity, background-color;\n  }\n}`;
  }

  return out;
}

function runAudit(code) {
  const findings = [];

  if (/transition\s*:\s*all\b/i.test(code)) {
    findings.push({
      severity: 'block',
      before: 'transition: all ...',
      after: 'transition: transform 180ms var(--ease-out), opacity 180ms var(--ease-out)',
      why: 'انیمیت کردن all باعث اجرای ناخواستهٔ پراپرتی‌های چیدمان (Layout/Paint) و افت فریم می‌شود.',
      skill: 'review-animations',
    });
  }

  if (/\bease-in\b(?!-out)/i.test(code)) {
    findings.push({
      severity: 'block',
      before: 'ease-in روی المان رابط کاربری',
      after: 'cubic-bezier(0.23, 1, 0.32, 1) (--ease-out)',
      why: 'منحنی ease-in حرکت فریم‌های اول را به تأخیر می‌اندازد و رابط را کند نشان می‌دهد.',
      skill: 'animate',
    });
  }

  if (/scale\(\s*0\s*\)/i.test(code)) {
    findings.push({
      severity: 'block',
      before: 'transform: scale(0)',
      after: 'transform: scale(0.95); opacity: 0',
      why: 'شروع از صفر مطلق مصنوعی است؛ شروع از ۰.۹۵ حس فیزیکی و نرم ایجاد می‌کند.',
      skill: 'emil-design-eng',
    });
  }

  if (/transform-origin\s*:\s*center/i.test(code) && /dropdown|popover|menu|tooltip/i.test(code)) {
    findings.push({
      severity: 'warn',
      before: 'transform-origin: center روی منو/پاپ‌اور',
      after: 'transform-origin: var(--transform-origin)',
      why: 'پاپ‌اور و دراپ‌داون باید از محل دکمهٔ ماشه باز شوند، نه از وسط خود.',
      skill: 'animate',
    });
  }

  const durMatches = [...code.matchAll(/(\d{3,4})ms/g)];
  for (const m of durMatches) {
    const ms = Number(m[1]);
    if (ms > 300 && !/modal|drawer|sheet|toast/i.test(code)) {
      findings.push({
        severity: 'warn',
        before: `مدت‌زمان ${toFaNum(ms)} میلی‌ثانیه روی رابط کاربری`,
        after: '۱۵۰ تا ۲۵۰ میلی‌ثانیه با --ease-out',
        why: 'سقف استاندارد انیمیشن‌های UI زیر ۳۰۰ میلی‌ثانیه است.',
        skill: 'review-animations',
      });
      break;
    }
  }

  if (
    /animation[^;]*\b(forwards|both)\b/i.test(code) &&
    /@keyframes[\s\S]*transform\s*:\s*(translate|scale)/i.test(code)
  ) {
    findings.push({
      severity: 'block',
      before: 'animation: ... forwards / both همراه با transform',
      after: 'animation: ... backwards',
      why: 'نگه‌داشتن ماتریس transform پس از پایان ورود، دکمه‌های position: fixed را به دام می‌اندازد.',
      skill: 'animation-performance',
    });
  }

  if (/:hover\b/.test(code) && !/@media\s*\(\s*hover\s*:\s*hover\s*\)/.test(code)) {
    findings.push({
      severity: 'warn',
      before: 'استایل :hover بدون مدیاکوئری اشاره‌گر',
      after: '@media (hover: hover) and (pointer: fine) { ... }',
      why: 'مرورگرهای موبایل پس از اولین لمس، حالت hover را قفل‌شده نگه می‌دارند.',
      skill: 'mobile-native',
    });
  }

  if (/\b100vh\b/.test(code)) {
    findings.push({
      severity: 'warn',
      before: 'height: 100vh',
      after: '100dvh (پوستهٔ اپ) یا 100svh',
      why: 'واحد 100vh ارتفاع نوار آدرس موبایل را نادیده می‌گیرد و باعث بریده شدن پایین صفحه می‌شود.',
      skill: 'mobile-native',
    });
  }

  if (/\b(margin-left|margin-right|padding-left|padding-right|text-align\s*:\s*(left|right))\b/i.test(code)) {
    findings.push({
      severity: 'warn',
      before: 'ویژگی‌های فیزیکی left / right',
      after: 'margin-inline-start / padding-inline-end / text-align: start',
      why: 'ویژگی‌های فیزیکی در حالت راست‌به‌چپ (RTL) برعکس نمی‌شوند و چیدمان فارسی را می‌شکنند.',
      skill: 'rtl-and-i18n',
    });
  }

  if (/rtl|persian|fa/i.test(code) && /letter-spacing\s*:\s*-?[0-9.]+/i.test(code) && !/letter-spacing\s*:\s*0\b/.test(code)) {
    findings.push({
      severity: 'block',
      before: 'letter-spacing غیرصفر روی متن فارسی',
      after: 'letter-spacing: 0',
      why: 'فاصله‌اندازی بین حروف در خط فارسی باعث گسستن حروف متصل می‌شود.',
      skill: 'rtl-and-i18n',
    });
  }

  if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1/i.test(code)) {
    findings.push({
      severity: 'block',
      before: 'user-scalable=no / maximum-scale=1',
      after: 'حذف محدودیت زوم + تنظیم font-size: 16px روی اینپوت‌ها',
      why: 'بستن زوم نقض دسترس‌پذیری است؛ علت زوم خودکار iOS فونت زیر ۱۶ پیکسل است.',
      skill: 'mobile-native',
    });
  }

  if (/font-size\s*:\s*(1[0-5]|[1-9])px\b/i.test(code) && /input|textarea|select/i.test(code)) {
    findings.push({
      severity: 'block',
      before: 'font-size زیر ۱۶ پیکسل روی فیلد ورودی',
      after: 'font-size: 16px',
      why: 'سافاری آیفون روی هر اینپوت با فونت کمتر از ۱۶ پیکسل به صورت ناخواسته زوم می‌کند.',
      skill: 'mobile-native',
    });
  }

  if (/outline\s*:\s*none/i.test(code) && !/:focus-visible/.test(code)) {
    findings.push({
      severity: 'block',
      before: 'outline: none بدون جایگزین :focus-visible',
      after: ':focus-visible با حلقهٔ پرکنتراست',
      why: 'حذف نشانگر فوکوس باعث سرگردانی کاربران کیبورد و صفحه‌خوان می‌شود.',
      skill: 'accessibility-craft',
    });
  }

  if (
    /(transition|@keyframes|animate)/i.test(code) &&
    /transform|translate|scale/i.test(code) &&
    !/prefers-reduced-motion/i.test(code)
  ) {
    findings.push({
      severity: 'warn',
      before: 'حرکت مکانی بدون prefers-reduced-motion',
      after: '@media (prefers-reduced-motion: reduce)',
      why: 'رعایت تنظیم کاهش حرکت سیستم‌عامل برای پیشگیری از سرگیجهٔ کاربران ضروری است.',
      skill: 'accessibility-craft',
    });
  }

  if (/(?<![-\w])backdrop-filter\s*:/i.test(code) && !/-webkit-backdrop-filter/i.test(code)) {
    findings.push({
      severity: 'warn',
      before: 'backdrop-filter بدون پیشوند -webkit-',
      after: 'افزودن -webkit-backdrop-filter هم‌زمان با backdrop-filter',
      why: 'نسخه‌هایی از سافاری و WebKit روی iOS بدون پیشوند -webkit- افکت شیشهٔ مات را رندر نمی‌کنند.',
      skill: 'surfaces-and-dark-mode',
    });
  }

  if (/backdrop-filter\s*:/i.test(code) && !/prefers-reduced-transparency/i.test(code)) {
    findings.push({
      severity: 'warn',
      before: 'سطح شیشه‌ای بدون prefers-reduced-transparency',
      after: '@media (prefers-reduced-transparency: reduce) { backdrop-filter: none; ... }',
      why: 'کاربران دارای حساسیت بینایی در سیستم‌عامل گزینهٔ کاهش شفافیت را روشن می‌کنند و نیازمند پس‌زمینهٔ مات و پرکنتراست هستند.',
      skill: 'accessibility-craft',
    });
  }

  const penalty = findings.reduce((acc, f) => acc + (f.severity === 'block' ? 20 : 10), 0);
  const score = Math.max(0, 100 - penalty);
  const hasBlock = findings.some((f) => f.severity === 'block');

  return {
    findings,
    score,
    verdict: findings.length === 0 ? 'approve' : hasBlock ? 'block' : 'needs-polish',
  };
}

export function AuditorView({ onOpenSkill }) {
  const [code, setCode] = useState(PRESETS[0].code);
  const [fixedNotice, setFixedNotice] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const report = useMemo(() => runAudit(code), [code]);

  const handleAutoFix = () => {
    setCode((prev) => autoFixCode(prev));
    setFixedNotice(true);
    setTimeout(() => setFixedNotice(false), 2400);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1600);
  };

  return (
    <div className="stack-lg">
      <SectionGuide sectionKey="auditor" />

      <section className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="emerald" size="md">
              <IconShieldCheck size={19} />
            </IconBadge>
            <div>
              <h2>ممیز زنده و اصلاح‌گر خودکار کد (CSS / HTML / JSX)</h2>
              <p>
                کد خود را وارد کنید؛ خطاهای موبایل، فارسی‌سازی و حرکت را ببینید و با یک کلیک همه را خودکار اصلاح نمایید.
              </p>
            </div>
          </div>

          <div className="detail-actions">
            {report.findings.length > 0 && (
              <button
                type="button"
                className="btn btn-primary btn-with-icon"
                onClick={handleAutoFix}
              >
                <IconWand size={16} />
                <span>اصلاح خودکار ضدالگوها ✨</span>
              </button>
            )}
            <button type="button" className="btn btn-with-icon" onClick={handleCopy}>
              {copiedCode ? <IconCheck size={15} /> : <IconCopy size={15} />}
              <span>{copiedCode ? 'کد کپی شد ✓' : 'کپی کد فعلی'}</span>
            </button>
          </div>
        </div>

        {fixedNotice && (
          <div className="autofix-toast">
            <IconCheck size={16} />
            <span>کد شما به صورت خودکار مطابق استانداردهای اسکیل‌پرو بازنویسی و بهینه شد!</span>
          </div>
        )}

        <div className="glass-options-grid four-col">
          {PRESETS.map((p) => {
            const PIcon = p.Icon || IconCode;
            const isCurrent = code === p.code;
            return (
              <button
                key={p.id}
                type="button"
                className="glass-option-card"
                data-active={isCurrent}
                onClick={() => setCode(p.code)}
              >
                <IconBadge tone={p.tone} size="sm">
                  <PIcon size={17} />
                </IconBadge>
                <div className="glass-option-body">
                  <strong>{p.label}</strong>
                  <span>{p.sub}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="auditor-grid">
          <div className="auditor-editor-pane">
            <label htmlFor="audit-code-input" className="field-label">
              ویرایشگر کد ورودی:
            </label>
            <textarea
              id="audit-code-input"
              className="code-textarea"
              dir="ltr"
              spellCheck={false}
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>

          <div className="auditor-result-pane">
            <div className="verdict-banner" data-verdict={report.verdict}>
              <div className="verdict-main">
                <span className="verdict-icon">
                  {report.verdict === 'approve' ? <IconCheck size={20} /> : <IconX size={20} />}
                </span>
                <div>
                  <strong>
                    {report.verdict === 'approve'
                      ? 'تایید نهایی (Approve) — کد کاملاً استاندارد است'
                      : report.verdict === 'block'
                      ? 'مسدود (Block) — دارای خطاهای مهم تجربهٔ کاربری یا موبایل'
                      : 'نیازمند پولیش — چند بهبود پیشنهادی وجود دارد'}
                  </strong>
                  <span>
                    {report.findings.length === 0
                      ? 'هیچ ضدالگویی در این قطعه کد یافت نشد.'
                      : `${toFaNum(report.findings.length)} مورد قابل بهبود شناسایی شد (می‌توانید دکمهٔ اصلاح خودکار را بزنید).`}
                  </span>
                </div>
              </div>
              <div className="score-ring">
                <strong>{toFaNum(report.score)}</strong>
                <span>از ۱۰۰</span>
              </div>
            </div>

            {report.findings.length > 0 && (
              <div className="findings-cards-list">
                {report.findings.map((f, idx) => (
                  <div key={idx} className="finding-card" data-sev={f.severity}>
                    <div className="finding-pair">
                      <div className="finding-box bad">
                        <small>ضدالگوی فعلی</small>
                        <code dir="ltr">{f.before}</code>
                      </div>
                      <div className="finding-box good">
                        <small>استاندارد جایگزین</small>
                        <code dir="ltr">{f.after}</code>
                      </div>
                    </div>
                    <div className="finding-foot">
                      <p>{f.why}</p>
                      <button
                        type="button"
                        className="inline-skill-link"
                        dir="ltr"
                        onClick={() => onOpenSkill(f.skill)}
                      >
                        /{f.skill} ←
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
