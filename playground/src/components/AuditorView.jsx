import React, { useState, useMemo } from 'react';
import { toFaNum } from '../utils/fa.js';
import { IconShieldCheck, IconCheck, IconX, IconCode } from './Icons.jsx';

const PRESETS = [
  {
    id: 'bad-dropdown',
    label: 'نمونه ۱: منو و کارت پر از ضدالگو',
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
    label: 'نمونه ۲: باگ‌های موبایل، فوکوس و فارسی‌سازی',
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
    id: 'clean-pro',
    label: 'نمونه ۳: کد استاندارد اسکیل‌پرو (۱۰۰ امتیاز)',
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
      why: 'منحنی ease-in حرکت فریم‌های اول را به تأخیر می‌اندازد و رابط را کند و بی‌رمق نشان می‌دهد.',
      skill: 'animate',
    });
  }

  if (/scale\(\s*0\s*\)/i.test(code)) {
    findings.push({
      severity: 'block',
      before: 'transform: scale(0)',
      after: 'transform: scale(0.95); opacity: 0',
      why: 'هیچ جسمی در دنیای فیزیکی از ابعاد صفر مطلق ظاهر نمی‌شود؛ شروع از ۰.۹۵ طبیعی‌تر است.',
      skill: 'emil-design-eng',
    });
  }

  if (/transform-origin\s*:\s*center/i.test(code) && /dropdown|popover|menu|tooltip/i.test(code)) {
    findings.push({
      severity: 'warn',
      before: 'transform-origin: center روی منو/پاپ‌اور',
      after: 'transform-origin: var(--transform-origin)',
      why: 'پاپ‌اور و دراپ‌داون باید از محل دکمهٔ ماشه رشد کنند، نه از مرکز خود (فقط مودال مرکز می‌ماند).',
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
        why: 'سقف استاندارد انیمیشن‌های UI زیر ۳۰۰ میلی‌ثانیه است (به‌جز مودال، دراور و تست).',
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
      after: 'animation: ... backwards (حذف استایل نهایی transform)',
      why: 'نگه‌داشتن ماتریس همانی transform پس از پایان ورود، فرزندان position: fixed را به دام می‌اندازد.',
      skill: 'animation-performance',
    });
  }

  if (/:hover\b/.test(code) && !/@media\s*\(\s*hover\s*:\s*hover\s*\)/.test(code)) {
    findings.push({
      severity: 'warn',
      before: 'استایل :hover بدون مدیاکوئری قابلیت اشاره‌گر',
      after: '@media (hover: hover) and (pointer: fine) { ... }',
      why: 'مرورگرهای موبایل پس از اولین لمس، حالت hover را قفل‌شده نگه می‌دارند.',
      skill: 'mobile-native',
    });
  }

  if (/\b100vh\b/.test(code)) {
    findings.push({
      severity: 'warn',
      before: 'height: 100vh',
      after: '100dvh (پوستهٔ اپ) یا 100svh (سکشن اول)',
      why: 'واحد 100vh ارتفاع نوار آدرس موبایل را نادیده می‌گیرد و باعث بریده شدن پایین صفحه می‌شود.',
      skill: 'mobile-native',
    });
  }

  if (/\b(margin-left|margin-right|padding-left|padding-right|text-align\s*:\s*(left|right))\b/i.test(code)) {
    findings.push({
      severity: 'warn',
      before: 'ویژگی‌های فیزیکی left / right در چیدمان',
      after: 'margin-inline-start / padding-inline-end / text-align: start',
      why: 'ویژگی‌های فیزیکی در حالت راست‌به‌چپ (RTL) برعکس نمی‌شوند و چیدمان فارسی را می‌شکنند.',
      skill: 'rtl-and-i18n',
    });
  }

  if (/rtl|persian|fa/i.test(code) && /letter-spacing\s*:\s*-?[0-9.]+/i.test(code) && !/letter-spacing\s*:\s*0\b/.test(code)) {
    findings.push({
      severity: 'block',
      before: 'letter-spacing غیرصفر روی متن فارسی/راست‌به‌چپ',
      after: 'letter-spacing: 0',
      why: 'فاصله‌اندازی بین حروف در خط متصل فارسی و عربی باعث گسستن حروف و تخریب خوانایی می‌شود.',
      skill: 'rtl-and-i18n',
    });
  }

  if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1/i.test(code)) {
    findings.push({
      severity: 'block',
      before: 'user-scalable=no / maximum-scale=1',
      after: 'حذف محدودیت زوم + تنظیم font-size: 16px روی اینپوت‌ها',
      why: 'بستن بزرگ‌نمایی نقض مستقیم دسترس‌پذیری است؛ علت اصلی زوم خودکار iOS فونت زیر ۱۶ پیکسل است.',
      skill: 'mobile-native',
    });
  }

  if (/outline\s*:\s*none/i.test(code) && !/:focus-visible/.test(code)) {
    findings.push({
      severity: 'block',
      before: 'outline: none بدون جایگزین :focus-visible',
      after: ':focus-visible با حلقهٔ دولایهٔ پرکنتراست',
      why: 'حذف نشانگر فوکوس باعث سرگردانی کامل کاربران کیبورد و صفحه‌خوان می‌شود.',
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
      before: 'حرکت مکانی بدون پشتیبانی از prefers-reduced-motion',
      after: '@media (prefers-reduced-motion: reduce) { /* حفظ opacity، حذف حرکت */ }',
      why: 'رعایت تنظیم کاهش حرکت سیستم‌عامل برای پیشگیری از سرگیجهٔ دهلیزی کاربران ضروری است.',
      skill: 'accessibility-craft',
    });
  }

  const penalty = findings.reduce((acc, f) => acc + (f.severity === 'block' ? 22 : 11), 0);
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

  const report = useMemo(() => runAudit(code), [code]);

  return (
    <div className="stack-lg">
      <section className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <span className="icon-badge">
              <IconShieldCheck size={18} />
            </span>
            <div>
              <h2>ممیز زندهٔ کدهای حرکتی، چیدمان و فارسی‌سازی (Live Craft Auditor)</h2>
              <p>
                کد CSS، HTML یا JSX خود را وارد کنید تا مطابق قوانین سخت‌گیرانهٔ{' '}
                <bdi>/review-animations</bdi>، <bdi>/rtl-and-i18n</bdi> و <bdi>/mobile-native</bdi> بررسی و
                جدول استاندارد «قبل | بعد | چرایی» صادر شود.
              </p>
            </div>
          </div>
          <span className="skill-tag" dir="ltr">/review-animations</span>
        </div>

        <div className="preset-bar">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="btn"
              onClick={() => setCode(p.code)}
            >
              <IconCode size={15} />
              <span>{p.label}</span>
            </button>
          ))}
        </div>

        <div className="auditor-grid">
          <div className="auditor-editor-pane">
            <label htmlFor="audit-code-input" className="field-label">
              کد ورودی جهت ممیزی (CSS / HTML / JSX):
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
                      ? 'حکم نهایی: تایید شده (Approve) — منطبق بر استاندارد اسکیل‌پرو'
                      : report.verdict === 'block'
                      ? 'حکم نهایی: مسدود (Block) — دارای خطای شکنندهٔ حس رابط'
                      : 'حکم نهایی: نیازمند پولیش پیش از انتشار'}
                  </strong>
                  <span>
                    {report.findings.length === 0
                      ? 'هیچ ضدالگوی حرکتی، چیدمانی یا بومی‌سازی در این قطعه کد شناسایی نشد.'
                      : `${toFaNum(report.findings.length)} مورد مغایرت با استانداردهای مهندسی طراحی کشف شد.`}
                  </span>
                </div>
              </div>
              <div className="score-ring">
                <strong>{toFaNum(report.score)}</strong>
                <span>از ۱۰۰</span>
              </div>
            </div>

            {report.findings.length > 0 && (
              <div className="md-table-wrap">
                <table className="md-table">
                  <thead>
                    <tr>
                      <th>قبل (ضدالگو)</th>
                      <th>بعد (استاندارد اسکیل‌پرو)</th>
                      <th>چرایی فنی و مهارت مرجع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.findings.map((f, idx) => (
                      <tr key={idx}>
                        <td>
                          <code dir="ltr">{f.before}</code>
                        </td>
                        <td>
                          <code dir="ltr">{f.after}</code>
                        </td>
                        <td>
                          <div>{f.why}</div>
                          <button
                            type="button"
                            className="inline-skill-link"
                            onClick={() => onOpenSkill(f.skill)}
                          >
                            مشاهدهٔ مهارت /{f.skill} ←
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
