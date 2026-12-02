import React, { useState, useEffect } from 'react';
import { toFaNum } from '../utils/fa.js';
import {
  IconBadge,
  IconPlay,
  IconCheck,
  IconX,
  IconTrash,
  IconArrowForward,
  IconRefresh,
  IconMotion,
  IconLayers,
  IconBug,
  IconForm,
  IconRtl,
  IconPalette,
  IconZap,
  IconGrid,
} from './Icons.jsx';

const LAB_JUMP_ITEMS = [
  { id: 'lab-1', num: '۱', label: 'منحنی حرکت پاپ‌اور', tone: 'indigo', Icon: IconMotion },
  { id: 'lab-2', num: '۲', label: 'گوشهٔ هم‌مرکز و تراز نوری', tone: 'cyan', Icon: IconLayers },
  { id: 'lab-3', num: '۳', label: 'تست استرس چیدمان', tone: 'amber', Icon: IconBug },
  { id: 'lab-4', num: '۴', label: 'فرم هوشمند و حذف ایمن', tone: 'emerald', Icon: IconForm },
  { id: 'lab-5', num: '۵', label: 'ایزوله‌سازی فارسی BiDi', tone: 'violet', Icon: IconRtl },
  { id: 'lab-6', num: '۶', label: 'سلسله‌مراتب تم تاریک', tone: 'rose', Icon: IconPalette },
  { id: 'lab-7', num: '۷', label: 'تلهٔ المان شناور (#46)', tone: 'amber', Icon: IconZap },
  { id: 'lab-8', num: '۸', label: 'سوییچر نسخه‌های طراحی', tone: 'indigo', Icon: IconGrid },
];

export function LabsView({ onOpenSkill }) {
  // Lab 1: Easing curve + Popover Origin + Slow-Mo
  const [badOpen, setBadOpen] = useState(false);
  const [goodOpen, setGoodOpen] = useState(false);
  const [slowMo, setSlowMo] = useState(false);

  // Lab 2: Concentric radius & optical icon alignment
  const [outerRadius, setOuterRadius] = useState(20);
  const [padding, setPadding] = useState(8);
  const concentricInner = Math.max(0, outerRadius - padding);

  // Lab 3: Break-UI Stress Test
  const [stressMode, setStressMode] = useState('worst');
  const [resilientLayout, setResilientLayout] = useState(true);

  // Lab 4: Forms — Reward Early Punish Late + OTP + Grid-lock Button + Hold-to-Delete
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [otp, setOtp] = useState('۴۸۱۹');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deletedItem, setDeletedItem] = useState(false);
  const [holdTimer, setHoldTimer] = useState(null);

  // Lab 5: RTL BiDi & Icon Mirroring
  const [useBdi, setUseBdi] = useState(true);

  // Lab 6: Dark Mode Surfaces & Eased Gradients
  const [goodDarkCard, setGoodDarkCard] = useState(true);

  // Lab 7: Upstream Bug #46 — forwards vs backwards fixed containment
  const [replayKey, setReplayKey] = useState(0);

  // Lab 8: Prototype Variant Switcher (PICKER.md)
  const [variant, setVariant] = useState(0);
  const [pickerHidden, setPickerHidden] = useState(false);

  const validateEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleEmailBlur = () => {
    setEmailTouched(true);
    if (!email.trim()) {
      setEmailError('لطفاً نشانی ایمیل کاری خود را وارد نمایید.');
    } else if (!validateEmail(email)) {
      setEmailError('ساختار ایمیل معتبر نیست؛ مانند name@company.ir بنویسید.');
    } else {
      setEmailError('');
    }
  };

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    // Reward early: clear error immediately when valid!
    if (emailTouched && validateEmail(val)) {
      setEmailError('');
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setEmailTouched(true);
    if (!validateEmail(email)) {
      setEmailError('پیش از ارسال دعوت‌نامه، یک ایمیل معتبر وارد کنید.');
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    setSubmitted(false);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  const startHold = () => {
    if (deletedItem) return;
    const id = setTimeout(() => {
      setDeletedItem(true);
    }, 1000);
    setHoldTimer(id);
  };

  const cancelHold = () => {
    if (holdTimer) clearTimeout(holdTimer);
    setHoldTimer(null);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === '1') setVariant(0);
      if (e.key === '2') setVariant(1);
      if (e.key === '3') setVariant(2);
      if (e.key.toLowerCase() === 'r') setPickerHidden((h) => !h);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const stressRows =
    stressMode === 'ideal'
      ? [
          { name: 'سارا محمدی', role: 'طراح ارشد محصول', amount: '۱۲,۴۰۰,۰۰۰ تومان' },
          { name: 'امیرحسین رضایی', role: 'مهندس رابط کاربری', amount: '۸,۹۵۰,۰۰۰ تومان' },
        ]
      : stressMode === 'worst'
      ? [
          {
            name: 'عبدالرحمن بن محمدرضا طباطبایی بزرگ‌مهر اصفهانی',
            role: 'سرپرست ارشد زیرساخت بین‌المللی پرداخت‌های فرامرزی (EMEA/MENA-Enterprise-v2026)',
            amount: '۹۹۹,۸۴۵,۱۲۰,۰۰۰ تومان',
          },
          {
            name: 'آ. ک',
            role: 'https://checkout.enterprise-gateway.example.ir/webhooks/v4/settlement/9f8c7b6a5d4e3f2a1b0c9d8e7f6a5b4c',
            amount: '۰ تومان',
          },
        ]
      : stressMode === 'one'
      ? [{ name: 'نگار فرهادی', role: 'مالک فضای کاری', amount: '۴,۲۰۰,۰۰۰ تومان' }]
      : [];

  return (
    <div className="stack-lg">
      {/* Quick-Jump Glassmorphic Navigator Across All 8 Interactive Labs */}
      <section className="surface-card">
        <div className="mobile-swipe-hint" style={{ display: 'block', marginBottom: 10 }}>
          <span>فهرست سریع ۸ کارگاه تعاملی — برای پرش مستقیم به هر کارگاه کلیک یا لمس کنید:</span>
        </div>
        <div className="labs-jump-grid">
          {LAB_JUMP_ITEMS.map(({ id, num, label, tone, Icon }) => (
            <a key={id} href={`#${id}`} className="glass-option-card compact">
              <IconBadge tone={tone} size="xs">
                <Icon size={15} />
              </IconBadge>
              <div className="glass-option-body">
                <strong>
                  {num}. {label}
                </strong>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Lab 1: Motion Easing Curve + Trigger-Aware Origin */}
      <section id="lab-1" className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="indigo" size="md">
              <IconMotion size={19} />
            </IconBadge>
            <div>
              <h2>۱. منحنی حرکت و مبدأ باز شدن پاپ‌اور (Easing & Trigger Origin)</h2>
              <p>
                مقایسهٔ مستقیم پاپ‌اور استاندارد اسکیل‌پرو (<bdi>180ms --ease-out</bdi> از گوشهٔ دکمه، شروع از{' '}
                <bdi>scale(0.95)</bdi>) با ضدالگوی رایج (<bdi>420ms ease-in</bdi> از مرکز و <bdi>scale(0)</bdi>).
              </p>
            </div>
          </div>
          <button
            type="button"
            className="skill-tag skill-tag-btn"
            dir="ltr"
            onClick={() => onOpenSkill('animate')}
          >
            /animate
          </button>
        </div>

        <div className="controls-bar">
          <button
            type="button"
            className="btn"
            data-active={slowMo}
            onClick={() => setSlowMo((s) => !s)}
          >
            {slowMo
              ? 'حالت صحنه‌آهسته (۴ برابر کندتر): فعال'
              : 'فعال‌سازی صحنه‌آهسته برای کالبدشکافی فریم‌ها'}
          </button>
        </div>

        <div className="compare-grid">
          <div className="compare-pane pane-bad">
            <div className="pane-badge bad">
              <IconX size={14} />
              <span>ضدالگو: ease-in کند + scale(0) + مبدأ وسط</span>
            </div>
            <div className="curve-mini-row">
              <svg viewBox="0 0 100 60" className="bezier-svg" aria-hidden="true">
                <path d="M8 52 L92 8" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 3" fill="none" />
                <path d="M8 52 C 48 52, 82 32, 92 8" stroke="var(--danger)" strokeWidth="2.5" fill="none" />
              </svg>
              <span>شروع مردد و شتاب ناگهانی در انتها؛ حس تأخیر در کلیک.</span>
            </div>
            <div className="popover-stage">
              <button type="button" className="btn" onClick={() => setBadOpen((o) => !o)}>
                {badOpen ? 'بستن منو' : 'باز کردن منوی غیراستاندارد'}
              </button>
              <div
                className="demo-popover bad-popover"
                data-open={badOpen}
                style={{ '--demo-mult': slowMo ? 4 : 1 }}
              >
                <div className="popover-item">ویرایش تنظیمات پروژه</div>
                <div className="popover-item">کپی شناسهٔ یکتا</div>
                <div className="popover-item danger">بایگانی فضای کاری</div>
              </div>
            </div>
          </div>

          <div className="compare-pane pane-good">
            <div className="pane-badge good">
              <IconCheck size={14} />
              <span>استاندارد اسکیل‌پرو: cubic-bezier(0.23, 1, 0.32, 1)</span>
            </div>
            <div className="curve-mini-row">
              <svg viewBox="0 0 100 60" className="bezier-svg" aria-hidden="true">
                <path d="M8 52 L92 8" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 3" fill="none" />
                <path d="M8 52 C 26 8, 36 8, 92 8" stroke="var(--success)" strokeWidth="2.5" fill="none" />
              </svg>
              <span>پاسخ آنی در فریم اول و فرود نرم در انتها؛ مبدأ دقیقاً روی دکمه.</span>
            </div>
            <div className="popover-stage">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setGoodOpen((o) => !o)}
              >
                {goodOpen ? 'بستن منو' : 'باز کردن منوی استاندارد'}
              </button>
              <div
                className="demo-popover good-popover"
                data-open={goodOpen}
                style={{ '--demo-mult': slowMo ? 4 : 1 }}
              >
                <div className="popover-item">ویرایش تنظیمات پروژه</div>
                <div className="popover-item">کپی شناسهٔ یکتا</div>
                <div className="popover-item danger">بایگانی فضای کاری</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lab 2: Concentric Border Radius & Optical Alignment */}
      <section id="lab-2" className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="cyan" size="md">
              <IconLayers size={19} />
            </IconBadge>
            <div>
              <h2>۲. شعاع هم‌مرکز گوشه‌ها و تراز بصری آیکون (Optical Precision)</h2>
              <p>
                فرمول طلایی گوشه‌های تودرتو: <bdi>R_outer = R_inner + padding</bdi>. در کنار آن، جبران گرانیگاه
                بصری آیکون مثلثی پخش نسبت به مرکز ریاضی دایره.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="skill-tag skill-tag-btn"
            dir="ltr"
            onClick={() => onOpenSkill('layout-and-optical-alignment')}
          >
            /layout-and-optical-alignment
          </button>
        </div>

        <div className="controls-bar">
          <label className="slider-control">
            <span>شعاع بیرونی: {toFaNum(outerRadius)}px</span>
            <input
              type="range"
              min="12"
              max="34"
              value={outerRadius}
              onChange={(e) => setOuterRadius(Number(e.target.value))}
            />
          </label>
          <label className="slider-control">
            <span>فاصلهٔ داخلی (Padding): {toFaNum(padding)}px</span>
            <input
              type="range"
              min="4"
              max="18"
              value={padding}
              onChange={(e) => setPadding(Number(e.target.value))}
            />
          </label>
          <span className="formula-chip">
            شعاع داخلی هم‌مرکز = {toFaNum(outerRadius)} − {toFaNum(padding)} ={' '}
            <strong>{toFaNum(concentricInner)}px</strong>
          </span>
        </div>

        <div className="compare-grid">
          <div className="compare-pane pane-bad">
            <div className="pane-badge bad">
              <IconX size={14} />
              <span>ضدالگو: شعاع یکسان ({toFaNum(outerRadius)}px داخل و خارج) + مرکز ریاضی</span>
            </div>
            <div className="concentric-row">
              <div
                className="outer-shell"
                style={{ borderRadius: `${outerRadius}px`, padding: `${padding}px` }}
              >
                <div className="inner-shell" style={{ borderRadius: `${outerRadius}px` }}>
                  ضخامت ناهماهنگ در کنج‌ها
                </div>
              </div>
              <button
                type="button"
                className="play-circle"
                aria-label="پخش با مرکز ریاضی"
                title="مرکز ریاضی (متمایل به چپ دیده می‌شود)"
              >
                <IconPlay size={18} />
              </button>
            </div>
          </div>

          <div className="compare-pane pane-good">
            <div className="pane-badge good">
              <IconCheck size={14} />
              <span>استاندارد: شعاع داخلی هم‌مرکز ({toFaNum(concentricInner)}px) + جبران نوری +۲px</span>
            </div>
            <div className="concentric-row">
              <div
                className="outer-shell"
                style={{ borderRadius: `${outerRadius}px`, padding: `${padding}px` }}
              >
                <div className="inner-shell" style={{ borderRadius: `${concentricInner}px` }}>
                  انحنای کاملاً موازی و چشم‌نواز
                </div>
              </div>
              <button
                type="button"
                className="play-circle optical"
                aria-label="پخش با تراز بصری"
                title="جبران بصری ۲ پیکسل به راست برای تعادل مثلث"
              >
                <IconPlay size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lab 3: Adversarial Break-UI Stress Simulator */}
      <section id="lab-3" className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="amber" size="md">
              <IconBug size={19} />
            </IconBadge>
            <div>
              <h2>۳. شبیه‌ساز تهاجمی لبه‌های شکنندهٔ چیدمان (Break-UI Stress Test)</h2>
              <p>
                تزریق نام‌های طولانی فارسی، URLهای بدون فاصله، مبالغ میلیاردی، حالت تک‌آیتم و وضعیت خالی؛ همراه با
                اعمال قانون طلایی <bdi>min-width: 0</bdi> و <bdi>tabular-nums</bdi>.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="skill-tag skill-tag-btn"
            dir="ltr"
            onClick={() => onOpenSkill('break-ui')}
          >
            /break-ui
          </button>
        </div>

        <div className="controls-bar">
          <div className="segmented">
            {[
              { id: 'ideal', label: 'دادهٔ نمایشی تمیز' },
              { id: 'worst', label: 'بدترین حالت واقعی' },
              { id: 'one', label: 'تک‌آیتم (۱)' },
              { id: 'zero', label: 'وضعیت خالی (۰)' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                className="seg-btn"
                data-active={stressMode === m.id}
                onClick={() => setStressMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn"
            data-active={resilientLayout}
            onClick={() => setResilientLayout((r) => !r)}
          >
            {resilientLayout
              ? 'حالت فعلی: مقاوم‌شده با min-width: 0 و اعداد هم‌عرض'
              : 'حالت فعلی: چیدمان شکنندهٔ معمولی (مشاهدهٔ بیرون‌زدگی)'}
          </button>
        </div>

        <div className="stress-card" data-resilient={resilientLayout}>
          {stressRows.length === 0 ? (
            <div className="empty-state-box">
              <strong>هنوز هیچ تراکنشی در این دوره ثبت نشده است</strong>
              <p>با ایجاد اولین صورت‌حساب، گزارش تسویه‌ها در این بخش نمایش داده می‌شود.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setStressMode('ideal')}
              >
                ایجاد نمونهٔ آزمایشی
              </button>
            </div>
          ) : (
            stressRows.map((r, idx) => (
              <div key={idx} className="stress-row">
                <div className="stress-avatar">{r.name.slice(0, 1)}</div>
                <div className="stress-meta">
                  <div className="stress-name">{r.name}</div>
                  <div className="stress-role">{r.role}</div>
                </div>
                <div className="stress-amount">{r.amount}</div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Lab 4: Forms, OTP, Grid-Locked Submit & Hold-to-Confirm */}
      <section id="lab-4" className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="emerald" size="md">
              <IconForm size={19} />
            </IconBadge>
            <div>
              <h2>۴. فرم هوشمند، کد تایید چپ‌به‌راست، دکمهٔ قفل‌شده و حذف ایمن</h2>
              <p>
                الگوی <em>پاداش زودهنگام، خطای دیرهنگام</em> (نمایش خطا فقط در خروج از فیلد، پاک شدن آنی به محض
                اصلاح)، قفل ابعاد دکمه با <bdi>grid-area: 1/1</bdi> و الگوی نگه‌داشتن برای حذف.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="skill-tag skill-tag-btn"
            dir="ltr"
            onClick={() => onOpenSkill('forms-and-states')}
          >
            /forms-and-states
          </button>
        </div>

        <div className="compare-grid">
          <form className="compare-pane form-lab" onSubmit={handleFormSubmit} noValidate>
            <div className="form-row-grid">
              <div>
                <label htmlFor="demo-email" className="field-label">
                  نشانی ایمیل همکار
                </label>
                <input
                  id="demo-email"
                  type="email"
                  dir="ltr"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="sara@company.ir…"
                  value={email}
                  onChange={handleEmailChange}
                  onBlur={handleEmailBlur}
                  aria-invalid={Boolean(emailError)}
                  className="text-input"
                />
              </div>

              <div>
                <label htmlFor="demo-otp" className="field-label">
                  کد تایید ۴ رقمی (همیشه چپ‌به‌راست)
                </label>
                <input
                  id="demo-otp"
                  type="text"
                  dir="ltr"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="text-input otp-input"
                />
              </div>
            </div>

            <div className="field-feedback" aria-live="polite">
              {emailError ? (
                <span className="err-text">{emailError}</span>
              ) : submitted ? (
                <span className="ok-text">دعوت‌نامه با موفقیت برای {email} ارسال شد.</span>
              ) : (
                <span className="hint-text">
                  یک ایمیل ناقص بنویسید و از فیلد خارج شوید؛ سپس آن را کامل کنید تا خطا بلافاصله محو شود.
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-primary grid-lock-btn" aria-busy={submitting}>
              <span className="btn-label" data-hidden={submitting}>
                ارسال دعوت‌نامهٔ همکاری
              </span>
              <span className="btn-spinner" data-visible={submitting} aria-hidden={!submitting}>
                <span className="spinner-ring" />
              </span>
            </button>
          </form>

          <div className="compare-pane hold-lab">
            <div className="field-label">الگوی جایگزین مودال تایید خسته‌کننده (Hold-to-Confirm)</div>
            <p className="hint-text">
              دکمهٔ زیر را به مدت ۱ ثانیه نگه دارید. با رها کردن زودتر، نوار با سرعت بالا به عقب برمی‌گردد تا
              هیچ حذف تصادفی رخ ندهد.
            </p>
            {deletedItem ? (
              <div className="deleted-notice">
                <span>توکن دسترسی با موفقیت باطل شد.</span>
                <button type="button" className="btn" onClick={() => setDeletedItem(false)}>
                  بازگردانی آزمایشی
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="hold-delete-btn"
                data-holding={Boolean(holdTimer)}
                onPointerDown={startHold}
                onPointerUp={cancelHold}
                onPointerLeave={cancelHold}
                onPointerCancel={cancelHold}
              >
                <span className="hold-fill" aria-hidden="true" />
                <span className="hold-label">
                  <IconTrash size={16} />
                  <span>برای ابطال توکن تولیدی نگه دارید</span>
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Lab 5: RTL BiDi Isolation & Selective Icon Mirroring */}
      <section id="lab-5" className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="violet" size="md">
              <IconRtl size={19} />
            </IconBadge>
            <div>
              <h2>۵. مهندسی راست‌به‌چپ: ایزوله‌سازی متن دوزبانه و آینه‌سازی هوشمند آیکون‌ها</h2>
              <p>
                جلوگیری از به‌هم‌ریختگی علائم نگارشی در ترکیب متن فارسی با ایمیل، شماره تلفن و مسیر فایل با تگ{' '}
                <bdi>&lt;bdi&gt;</bdi> و تفکیک آیکون‌های جهتی از نمادهای جهانی.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="skill-tag skill-tag-btn"
            dir="ltr"
            onClick={() => onOpenSkill('rtl-and-i18n')}
          >
            /rtl-and-i18n
          </button>
        </div>

        <div className="controls-bar">
          <button
            type="button"
            className="btn"
            data-active={useBdi}
            onClick={() => setUseBdi((b) => !b)}
          >
            {useBdi
              ? 'حالت فعلی: ایزوله‌شده با <bdi> و dir="ltr" (استاندارد)'
              : 'حالت فعلی: بدون ایزوله‌سازی (مشاهدهٔ پرش پرانتز و علامت مثبت تلفن)'}
          </button>
        </div>

        <div className="compare-grid">
          <div className={`compare-pane ${useBdi ? 'pane-good' : 'pane-bad'}`}>
            <div className={`pane-badge ${useBdi ? 'good' : 'bad'}`}>
              {useBdi ? <IconCheck size={14} /> : <IconX size={14} />}
              <span>{useBdi ? 'رندر صحیح متن‌های ترکیبی در فارسی' : 'شکست الگوریتم BiDi مرورگر بدون <bdi>'}</span>
            </div>
            <div className="bidi-sample-list">
              {useBdi ? (
                <>
                  <p>
                    فاکتور به نشانی <bdi dir="ltr">billing@skill-pro.ir</bdi> و شمارهٔ{' '}
                    <bdi dir="ltr">+98 21 8877 6655</bdi> ارسال شد.
                  </p>
                  <p>
                    فایل پیکربندی در مسیر <bdi dir="ltr">skills/rtl-and-i18n/SKILL.md (v2.0)</bdi> ذخیره گردید.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    فاکتور به نشانی billing@skill-pro.ir و شمارهٔ +98 21 8877 6655 ارسال شد.
                  </p>
                  <p>
                    فایل پیکربندی در مسیر skills/rtl-and-i18n/SKILL.md (v2.0) ذخیره گردید.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="compare-pane">
            <div className="field-label">قانون آینه‌سازی آیکون‌ها در رابط فارسی:</div>
            <div className="rtl-icon-rules">
              <div className="rtl-rule-box">
                <span className="icon-pill">
                  <IconArrowForward size={17} />
                </span>
                <div>
                  <strong>فلش ادامه / بعد (آینه می‌شود)</strong>
                  <span>در فارسی جریان حرکت به سمت چپ است.</span>
                </div>
              </div>
              <div className="rtl-rule-box">
                <span className="icon-pill ok">
                  <IconCheck size={17} />
                </span>
                <div>
                  <strong>تیک تایید و دکمهٔ پخش (هرگز آینه نمی‌شود!)</strong>
                  <span>تیک برعکس و مثلث پخش معکوس خطای رایج آماتوری در RTL است.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lab 6: Dark Mode Surface Elevation & Eased Gradients */}
      <section id="lab-6" className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="rose" size="md">
              <IconPalette size={19} />
            </IconBadge>
            <div>
              <h2>۶. سلسله‌مراتب ۴ سطحی تم تاریک و گرادیان منحنی‌دار (Dark Mode & Color Craft)</h2>
              <p>
                در تم تاریک، سایه‌های روشن شبیه مه‌گرفتگی مصنوعی دیده می‌شوند؛ عمق واقعی با پله‌های ظریف روشنایی
                پس‌زمینه و حاشیهٔ نیمه‌شفاف <bdi>1px</bdi> ساخته می‌شود.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="skill-tag skill-tag-btn"
            dir="ltr"
            onClick={() => onOpenSkill('surfaces-and-dark-mode')}
          >
            /surfaces-and-dark-mode
          </button>
        </div>

        <div className="controls-bar">
          <button
            type="button"
            className="btn"
            data-active={goodDarkCard}
            onClick={() => setGoodDarkCard((g) => !g)}
          >
            {goodDarkCard
              ? 'نمایش فعلی: سیستم ۴ سطحی روشنایی + گرادیان Eased (استاندارد)'
              : 'نمایش فعلی: مشکی مطلق #000 + سایهٔ سفید + گرادیان خطی دو نقطه‌ای (ضدالگو)'}
          </button>
        </div>

        <div className="dark-lab-canvas" data-good={goodDarkCard}>
          <div className="dark-lab-card">
            <div className="dark-lab-badge">سطح ۲ — کارت مرتفع</div>
            <h3>تفکیک نوری تمیز در محیط تاریک</h3>
            <p>
              {goodDarkCard
                ? 'پس‌زمینهٔ خاکستری عمیق (#151821) با حاشیهٔ داخلی rgba(255,255,255,0.08) بدون هیچ هالهٔ سفید مصنوعی.'
                : 'مشکی خالص (#000000) همراه با box-shadow روشن که باعث پخش‌شدگی کدر و خستگی چشم در OLED می‌شود.'}
            </p>
            <div className="dark-lab-elevated">سطح ۳ — المان شناور روی کارت</div>
          </div>

          <div className="gradient-compare-box" data-good={goodDarkCard}>
            <div className="gradient-scrim" />
            <div className="gradient-caption">
              <strong>{goodDarkCard ? 'گرادیان ۷ ایستگاهی منحنی‌دار (Scrim نرم)' : 'گرادیان خطی ساده (خط شکست محسوس)'}</strong>
              <span>تضمین خوانایی متن روی تصاویر پس‌زمینه</span>
            </div>
          </div>
        </div>
      </section>

      {/* Lab 7: Upstream Bug #46 Fix — position: fixed Trap */}
      <section id="lab-7" className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="amber" size="md">
              <IconZap size={19} />
            </IconBadge>
            <div>
              <h2>۷. رفع باگ تلهٔ المان‌های شناور در انیمیشن ورود (Upstream Fix #46)</h2>
              <p>
                استفاده از <bdi>animation-fill-mode: forwards</bdi> همراه با <bdi>transform</bdi> پس از اتمام
                انیمیشن، ماتریس همانی را نگه می‌دارد و دکمه‌های <bdi>position: fixed</bdi> داخل آن را هنگام اسکرول
                گیر می‌اندازد! هر دو کادر زیر را اسکرول کنید:
              </p>
            </div>
          </div>
          <button
            type="button"
            className="skill-tag skill-tag-btn"
            dir="ltr"
            onClick={() => onOpenSkill('animation-performance')}
          >
            /animation-performance
          </button>
        </div>

        <div className="controls-bar">
          <button
            type="button"
            className="btn btn-with-icon"
            onClick={() => setReplayKey((k) => k + 1)}
          >
            <IconRefresh size={15} />
            <span>پخش مجدد انیمیشن ورود هر دو کادر</span>
          </button>
        </div>

        <div className="compare-grid" key={replayKey}>
          <div className="compare-pane pane-bad">
            <div className="pane-badge bad">
              <IconX size={14} />
              <span>باگ forwards: دکمهٔ شناور همراه متن اسکرول و ناپدید می‌شود!</span>
            </div>
            {/* Simulates how transform on an ancestor traps fixed children */}
            <div className="scroll-trap-viewport">
              <div className="scroll-trap-content trapped-transform">
                <p>این کادر را به پایین اسکرول کنید تا ببینید دکمهٔ شناور پایین به دام افتاده است.</p>
                <p>خط آزمایشی ۲ — ماتریس همانی transform یک Containing Block جدید ساخته است.</p>
                <p>خط آزمایشی ۳ — در نتیجه position: fixed دیگر نسبت به پنجرهٔ اصلی سنجیده نمی‌شود.</p>
                <p>خط آزمایشی ۴ — این دقیقاً باگ گزارش‌شده در مخزن اصلی بود که در اسکیل‌پرو اصلاح شد.</p>
                <button type="button" className="simulated-fab bad-fab">
                  دکمهٔ شناور به‌دام‌افتاده
                </button>
              </div>
            </div>
          </div>

          <div className="compare-pane pane-good">
            <div className="pane-badge good">
              <IconCheck size={14} />
              <span>استاندارد backwards: دکمهٔ شناور هنگام اسکرول کاملاً ثابت می‌ماند</span>
            </div>
            <div className="scroll-trap-viewport fixed-anchor-host">
              <div className="scroll-trap-content clean-backwards">
                <p>این کادر را به پایین اسکرول کنید؛ دکمهٔ شناور در گوشهٔ کادر کاملاً میخکوب است.</p>
                <p>خط آزمایشی ۲ — با fill-mode: backwards، پس از پایان انیمیشن مقدار transform برابر none است.</p>
                <p>خط آزمایشی ۳ — هیچ بلوک مهارکنندهٔ ناخواسته‌ای برای مودال‌ها و نوارهای پایین شکل نمی‌گیرد.</p>
                <p>خط آزمایشی ۴ — اسکریپت اعتبارسنج اسکیل‌پرو این باگ را به صورت خودکار مسدود می‌کند.</p>
              </div>
              <button type="button" className="simulated-fab good-fab">
                دکمهٔ شناور پایدار ✓
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lab 8: Prototype Variant Switcher (PICKER.md) */}
      <section id="lab-8" className="surface-card">
        <div className="section-head">
          <div className="section-head-title">
            <IconBadge tone="indigo" size="md">
              <IconGrid size={19} />
            </IconBadge>
            <div>
              <h2>۸. نوار سوییچر شناور اکتشاف طراحی (Prototype Variant Switcher)</h2>
              <p>
                پیاده‌سازی زندهٔ الگوی <bdi>/prototype</bdi>: مقایسهٔ ۳ جهت‌گیری کاملاً متمایز طراحی بدون رفرش صفحه
                (با کلیدهای میانبر کیبورد <kbd>1</kbd>، <kbd>2</kbd>، <kbd>3</kbd> و <kbd>R</kbd>).
              </p>
            </div>
          </div>
          <button
            type="button"
            className="skill-tag skill-tag-btn"
            dir="ltr"
            onClick={() => onOpenSkill('prototype')}
          >
            /prototype
          </button>
        </div>

        <div className="proto-stage">
          <div className={`proto-card variant-${variant}`}>
            <div className="proto-eyebrow">
              {variant === 0
                ? 'نسخهٔ اول · ابزاری، فشرده و مهندسی'
                : variant === 1
                ? 'نسخهٔ دوم · تحریریه، خلوت و تایپوگرافیک'
                : 'نسخهٔ سوم · جسورانه، گرم و داستان‌محور'}
            </div>
            <h3>گزارش سلامت استقرار نسخهٔ ۴.۲</h3>
            <p>
              تمامی ۲۸ بستهٔ مهارت و ۶۱ خروجی چندایجنتی بدون هیچ خطایی از ممیزی خودکار عبور کردند و آمادهٔ
              انتشار در محیط تولید هستند.
            </p>
            <div className="proto-stats">
              <span>تأخیر میانه: ۴۲ میلی‌ثانیه</span>
              <span>نرخ پایداری: ۹۹.۹۸٪</span>
            </div>
          </div>

          {!pickerHidden ? (
            <div className="floating-picker" role="toolbar" aria-label="سوییچر نسخه‌های طراحی">
              {[
                { idx: 0, label: '۱. ابزاری' },
                { idx: 1, label: '۲. تحریریه' },
                { idx: 2, label: '۳. جسورانه' },
              ].map((v) => (
                <button
                  key={v.idx}
                  type="button"
                  className="picker-pill"
                  data-active={variant === v.idx}
                  onClick={() => setVariant(v.idx)}
                >
                  {v.label}
                </button>
              ))}
              <button
                type="button"
                className="picker-hide-btn"
                onClick={() => setPickerHidden(true)}
                title="پنهان‌سازی نوار (کلید R)"
              >
                پنهان (R)
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn"
              onClick={() => setPickerHidden(false)}
            >
              نمایش مجدد نوار سوییچر (یا فشردن کلید R)
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
