import React, { useState, useRef, useEffect } from 'react';

const DEMO_MEMBERS = [
  { name: 'Sara Ahmadi', email: 'sara@acme.dev', role: 'Design Engineer', initials: 'SA' },
  { name: 'Liam Chen', email: 'liam@acme.dev', role: 'Frontend Lead', initials: 'LC' },
];

const WORST_MEMBERS = [
  {
    name: 'Aleksandra Wiśniewska-Kowalczyk',
    email: 'bartholomew.fitzgerald@northwind-industries-holdings.example.com',
    role: 'Senior Principal Product Design Engineer, Platform Core',
    initials: 'AW',
  },
  {
    name: 'نور الهدى عبد الرحمن',
    email: 'first.last+billing-notifications@sub.region.example.test',
    role: 'مهندس طراحی رابط کاربری و سیستم‌های چندزبانه',
    initials: 'ن',
  },
];

export function LabsView({ t, isFA }) {
  // Lab 1: Popover Curve & Origin
  const [popOpen, setPopOpen] = useState(false);
  const [slowMo, setSlowMo] = useState(false);

  // Lab 2: Concentric Radii & Optical Centering
  const [outerRadius, setOuterRadius] = useState(18);
  const [pad, setPad] = useState(8);
  const innerConcentric = Math.max(0, outerRadius - pad);

  // Lab 3: Break UI Adversarial Data
  const [dataMode, setDataMode] = useState('worst'); // demo | worst | one | empty
  const [hardenedCss, setHardenedCss] = useState(true);

  // Lab 4: Zero-Shift Async Button & Hold-to-Confirm
  const [loadingBad, setLoadingBad] = useState(false);
  const [loadingGood, setLoadingGood] = useState(false);
  const [holding, setHolding] = useState(false);
  const [deletedCount, setDeletedCount] = useState(0);
  const holdTimerRef = useRef(null);

  // Lab 5: RTL Bidirectional & Mirroring
  const [rtlFixed, setRtlFixed] = useState(true);

  // Lab 6: Prototype Picker
  const [variantIdx, setVariantIdx] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const pickerRef = useRef(null);
  const [hlStyle, setHlStyle] = useState({ width: 58, x: 4 });

  useEffect(() => {
    if (!pickerRef.current) return;
    const btns = pickerRef.current.querySelectorAll('.proto-picker-item[data-variant]');
    const activeEl = btns[variantIdx];
    if (activeEl) {
      setHlStyle({ width: activeEl.offsetWidth, x: activeEl.offsetLeft });
    }
  }, [variantIdx, isFA]);

  const startHold = () => {
    setHolding(true);
    clearTimeout(holdTimerRef.current);
    holdTimerRef.current = setTimeout(() => {
      setHolding(false);
      setDeletedCount((c) => c + 1);
    }, 1600);
  };

  const cancelHold = () => {
    clearTimeout(holdTimerRef.current);
    setHolding(false);
  };

  const triggerLoading = () => {
    setLoadingBad(true);
    setLoadingGood(true);
    setTimeout(() => {
      setLoadingBad(false);
      setLoadingGood(false);
    }, 1300);
  };

  const activeRows =
    dataMode === 'demo'
      ? DEMO_MEMBERS
      : dataMode === 'worst'
      ? WORST_MEMBERS
      : dataMode === 'one'
      ? [DEMO_MEMBERS[0]]
      : [];

  const countLabel = hardenedCss
    ? isFA
      ? `${new Intl.NumberFormat('fa-IR').format(activeRows.length)} عضو فعال`
      : `${activeRows.length} ${new Intl.PluralRules('en-US').select(activeRows.length) === 'one' ? 'member' : 'members'}`
    : `${activeRows.length} members`;

  return (
    <div className="labs-grid">
      {/* LAB 1: Easing, scale(0) vs scale(0.95), and transform-origin */}
      <section className="surface-card">
        <div className="lab-header">
          <div>
            <h2>
              {isFA
                ? '۱. منحنی حرکت، scale(0.95) و مبدأ باز شدن پاپ‌اور'
                : '1. Easing Curve, scale(0.95) & Origin-Aware Popover'}
            </h2>
            <p>
              {isFA
                ? 'مقایسهٔ ease-in 420ms از مرکز با scale(0) در برابر منحنی سفارشی ease-out 180ms از دکمهٔ ماشه.'
                : 'Compare sluggish ease-in + scale(0) from center vs strong cubic-bezier(0.23, 1, 0.32, 1) + scale(0.95) anchored to the trigger.'}
            </p>
          </div>
          <span className="skill-tag">/animate</span>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={() => setPopOpen((o) => !o)}>
            {popOpen
              ? isFA
                ? 'بستن منو'
                : 'Close Popover'
              : isFA
              ? 'باز کردن هر دو منو هم‌زمان'
              : 'Toggle Both Popovers'}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setSlowMo((s) => !s)}
            aria-pressed={slowMo}
          >
            {slowMo ? '✓ ' : ''}
            {t.slowMo}
          </button>
        </div>

        <div
          className="compare-split"
          style={{
            '--bad-dur': slowMo ? '1680ms' : '420ms',
            '--good-dur': slowMo ? '720ms' : '180ms',
          }}
        >
          <div className="compare-pane">
            <span className="pane-badge" data-kind="bad">
              ✗ {t.badLabel}
            </span>
            <code style={{ fontSize: 11.5, color: 'var(--fg-muted)' }} dir="ltr">
              ease-in · 420ms · scale(0) · center
            </code>
            <div className="demo-popover demo-popover-bad" data-open={popOpen}>
              <strong>{isFA ? 'شروع کند و مصنوعی' : 'Sluggish & comes from nowhere'}</strong>
              <div style={{ color: 'var(--fg-secondary)', marginTop: 3 }}>
                {isFA
                  ? 'از وسط هوا ظاهر می‌شود و با مکث اولیه شروع به حرکت می‌کند.'
                  : 'Delays initial frames and grows from its middle instead of the button.'}
              </div>
            </div>
          </div>

          <div className="compare-pane">
            <span className="pane-badge" data-kind="good">
              ✓ {t.goodLabel}
            </span>
            <code style={{ fontSize: 11.5, color: 'var(--fg-muted)' }} dir="ltr">
              --ease-out · 180ms · scale(0.95) · trigger
            </code>
            <div className="demo-popover demo-popover-good" data-open={popOpen}>
              <strong>{isFA ? 'واکنش آنی و فیزیکی' : 'Instant response & anchored'}</strong>
              <div style={{ color: 'var(--fg-secondary)', marginTop: 3 }}>
                {isFA
                  ? 'بلافاصله از گوشهٔ دکمه باز می‌شود و نرم آرام می‌گیرد.'
                  : 'Starts fast in frame 1 and scales cleanly from the trigger corner.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LAB 2: Concentric Border Radii & Optical Play Triangle */}
      <section className="surface-card">
        <div className="lab-header">
          <div>
            <h2>
              {isFA
                ? '۲. شعاع هم‌مرکز گوشه‌ها و تراز بصری در برابر ریاضی'
                : '2. Concentric Radii & Optical vs Mathematical Centering'}
            </h2>
            <p>
              {isFA
                ? 'قانون طلایی R_inner = max(0, R_outer - padding) و اصلاح بصری +1.5px برای آیکون پخش مثلثی.'
                : 'Enforce R_inner = max(0, R_outer - padding) on nested frames and nudge asymmetric play glyphs toward their visual centroid.'}
            </p>
          </div>
          <span className="skill-tag">/layout-and-optical-alignment</span>
        </div>

        <div style={{ display: 'flex', gap: 16, marginBottom: 12, flexWrap: 'wrap', fontSize: 12.5 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>R_outer: <strong style={{ fontVariantNumeric: 'tabular-nums' }}>{outerRadius}px</strong></span>
            <input
              type="range"
              min="8"
              max="28"
              value={outerRadius}
              onChange={(e) => setOuterRadius(Number(e.target.value))}
            />
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>Padding: <strong style={{ fontVariantNumeric: 'tabular-nums' }}>{pad}px</strong></span>
            <input
              type="range"
              min="4"
              max="16"
              value={pad}
              onChange={(e) => setPad(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="compare-split">
          <div className="compare-pane">
            <span className="pane-badge" data-kind="bad">
              ✗ {isFA ? 'شعاع یکسان + مرکز ریاضی' : 'Same Radius + Math Center'}
            </span>
            <div
              style={{
                borderRadius: outerRadius,
                padding: pad,
                background: 'var(--bg-surface-2)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <div
                style={{
                  borderRadius: outerRadius,
                  padding: '12px',
                  background: 'var(--accent-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)' }} dir="ltr">
                  inner: {outerRadius}px (pinched)
                </span>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: 'var(--fg-primary)',
                    color: 'var(--bg-canvas)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                  title="0px offset (looks shifted left)"
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M3 2.5v11l10-5.5-10-5.5z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          <div className="compare-pane">
            <span className="pane-badge" data-kind="good">
              ✓ {isFA ? `هم‌مرکز (${innerConcentric}px) + مرکز بصری` : `Concentric (${innerConcentric}px) + Optical`}
            </span>
            <div
              style={{
                borderRadius: outerRadius,
                padding: pad,
                background: 'var(--bg-surface-2)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <div
                style={{
                  borderRadius: innerConcentric,
                  padding: '12px',
                  background: 'var(--accent-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)' }} dir="ltr">
                  inner: {innerConcentric}px
                </span>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: 'var(--fg-primary)',
                    color: 'var(--bg-canvas)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                  title="+1.5px optical nudge"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    style={{ transform: 'translateX(1.5px)' }}
                    aria-hidden="true"
                  >
                    <path d="M3 2.5v11l10-5.5-10-5.5z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LAB 3: Break UI Adversarial Worst-Case Toggle */}
      <section className="surface-card">
        <div className="lab-header">
          <div>
            <h2>
              {isFA
                ? '۳. تست مخرب دادهٔ واقعی (Demo در برابر Worst-Case)'
                : '3. Adversarial UI Stress Test (Demo vs Worst-Case Data)'}
            </h2>
            <p>
              {isFA
                ? 'سوییچر دادهٔ واقعی همراه با مقایسهٔ CSS شکننده (آواتار بیضی‌شده و دکمهٔ بیرون‌زده) در برابر CSS مقاوم.'
                : 'Flip realistic worst-case data while toggling between fragile flex defaults and hardened CSS.'}
            </p>
          </div>
          <span className="skill-tag">/break-ui</span>
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: 12 }}>
          <div className="nav-tabs" role="group" aria-label="Dataset mode">
            {[
              ['demo', 'Demo'],
              ['worst', 'Worst case'],
              ['one', 'One (1)'],
              ['empty', 'Empty (0)'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="pill-tab"
                data-active={dataMode === id}
                onClick={() => setDataMode(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <button type="button" className="btn" onClick={() => setHardenedCss((h) => !h)}>
            {hardenedCss
              ? isFA
                ? '✓ محافظ CSS فعال (کلیک برای شکستن)'
                : '✓ Hardened CSS On (Click to Break)'
              : isFA
              ? '✗ محافظ غیرفعال (آواتار و منو شکست!)'
              : '✗ Fragile CSS (Broken Layout!)'}
          </button>
        </div>

        <div
          style={{
            background: 'var(--bg-recessed)',
            borderRadius: 12,
            border: '1px solid var(--border-subtle)',
            padding: 12,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 12.5,
              color: 'var(--fg-secondary)',
              marginBottom: 8,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span>{isFA ? 'اعضای تیم' : 'Workspace Members'}</span>
            <strong>{countLabel}</strong>
          </div>

          {activeRows.length === 0 ? (
            <div style={{ padding: '18px 12px', textAlign: 'center', fontSize: 13, color: 'var(--fg-secondary)' }}>
              {hardenedCss
                ? isFA
                  ? 'هیچ عضوی یافت نشد — اولین همکار خود را دعوت کنید.'
                  : 'No members yet — Invite your first teammate to start collaborating.'
                : 'No data'}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {activeRows.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: hardenedCss ? 'flex-start' : 'center',
                    gap: 10,
                    padding: '9px 10px',
                    borderRadius: 9,
                    background: 'var(--bg-surface-1)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      background: 'var(--accent-soft)',
                      color: 'var(--accent)',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 700,
                      fontSize: 12,
                      flexShrink: hardenedCss ? 0 : 1,
                    }}
                  >
                    {m.initials}
                  </div>
                  <div style={{ minWidth: hardenedCss ? 0 : 'auto', flex: 1 }}>
                    <div dir="auto" style={{ fontWeight: 600, fontSize: 13 }}>
                      {m.name}
                    </div>
                    <div
                      dir="ltr"
                      style={{
                        fontSize: 12,
                        color: 'var(--fg-secondary)',
                        overflowWrap: hardenedCss ? 'anywhere' : 'normal',
                        whiteSpace: hardenedCss ? 'normal' : 'nowrap',
                      }}
                    >
                      {m.email}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn"
                    style={{
                      minHeight: 28,
                      paddingInline: 8,
                      fontSize: 12,
                      flexShrink: hardenedCss ? 0 : 1,
                    }}
                  >
                    {isFA ? 'مدیریت' : 'Manage'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* LAB 4: Forms & States — Zero-shift Grid Button + Asymmetric Hold-to-Delete */}
      <section className="surface-card">
        <div className="lab-header">
          <div>
            <h2>
              {isFA
                ? '۴. دکمهٔ بدون پرش عرض (Grid 1×1) و نگه‌داشتن نامتقارن برای حذف'
                : '4. Zero-Shift Async Button & Asymmetric Hold-to-Delete'}
            </h2>
            <p>
              {isFA
                ? 'حفظ دقیق عرض دکمه هنگام لودینگ + الگوی ۲ ثانیه linear در فشردن و بازگشت ۲۰۰ms ease-out در رهاسازی.'
                : 'Preserve intrinsic button width via grid-area: 1/1 + blur(2px), and guard destructive clicks with a linear clip-path hold.'}
            </p>
          </div>
          <span className="skill-tag">/forms-and-states</span>
        </div>

        <div className="compare-split">
          <div className="compare-pane">
            <span className="pane-badge" data-kind="bad">
              ✗ {isFA ? 'پرش عرض دکمه و عناصر کناری' : 'Width Jump on Loading'}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
              <button type="button" className="btn btn-primary" onClick={triggerLoading} disabled={loadingBad}>
                {loadingBad ? <span className="spinner-ring" /> : isFA ? 'ذخیرهٔ تغییرات' : 'Save changes'}
              </button>
              <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>
                {isFA ? '← دکمهٔ کناری تکان می‌خورد' : '← Neighbor shifts!'}
              </span>
            </div>
          </div>

          <div className="compare-pane">
            <span className="pane-badge" data-kind="good">
              ✓ {isFA ? 'ابعاد قفل‌شده + نگه‌داشتن امن' : 'Locked Width + Hold-to-Confirm'}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
              <button
                type="button"
                className="zero-shift-btn"
                onClick={triggerLoading}
                disabled={loadingGood}
                aria-busy={loadingGood}
              >
                <span className="zs-label" data-loading={loadingGood}>
                  {isFA ? 'ذخیرهٔ تغییرات' : 'Save changes'}
                </span>
                <span className="zs-spin" data-loading={loadingGood} aria-hidden="true">
                  <span className="spinner-ring" />
                </span>
              </button>

              <button
                type="button"
                className="hold-delete-btn"
                data-holding={holding}
                onPointerDown={startHold}
                onPointerUp={cancelHold}
                onPointerLeave={cancelHold}
                onPointerCancel={cancelHold}
              >
                <span>
                  {isFA ? 'نگه‌دارید تا حذف شود' : 'Hold to delete'} ({deletedCount})
                </span>
                <span className="hold-delete-overlay" aria-hidden="true">
                  {isFA ? 'در حال حذف...' : 'Deleting...'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LAB 5: RTL Bidirectional Isolation & Smart Mirroring */}
      <section className="surface-card">
        <div className="lab-header">
          <div>
            <h2>
              {isFA
                ? '۵. مهندسی RTL، ایزوله‌سازی دوجهته (<bdi>) و آینه‌سازی هوشمند'
                : '5. Native RTL, Bidirectional <bdi> Isolation & Smart Icon Mirroring'}
            </h2>
            <p>
              {isFA
                ? 'جلوگیری از به‌هم‌ریختگی ایمیل و تلفن داخل متن فارسی و معکوس نکردن تیک (✓) و آیکون پخش (▶).'
                : 'Prevent punctuation scrambling on LTR tokens inside Persian/Arabic prose and never mirror checkmarks or media play icons.'}
            </p>
          </div>
          <span className="skill-tag">/rtl-and-i18n</span>
        </div>

        <div style={{ marginBottom: 12 }}>
          <button type="button" className="btn" onClick={() => setRtlFixed((v) => !v)}>
            {rtlFixed
              ? isFA
                ? '✓ استاندارد Skill-pro فعال (کلیک برای مشاهدهٔ باگ رایج RTL)'
                : '✓ Skill-pro RTL Active (Click to see naive RTL bug)'
              : isFA
              ? '✗ حالت خام بدون <bdi> و با scaleX(-1) کورکورانه'
              : '✗ Naive RTL (Scrambled Bidi + Backwards Checkmark)'}
          </button>
        </div>

        <div
          dir="rtl"
          lang="fa"
          style={{
            background: 'var(--bg-recessed)',
            borderRadius: 12,
            border: '1px solid var(--border-subtle)',
            padding: 14,
            fontSize: 13.5,
            letterSpacing: rtlFixed ? 0 : '0.06em',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  display: 'inline-grid',
                  placeItems: 'center',
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: 'var(--badge-good-bg)',
                  color: 'var(--badge-good-fg)',
                  transform: rtlFixed ? 'none' : 'scaleX(-1)',
                }}
                title={rtlFixed ? 'Checkmark never mirrors' : 'Bug: Checkmark mirrored backward!'}
              >
                ✓
              </span>
              <strong>تایید تراکنش و ارسال رسید</strong>
            </div>
            <span
              style={{
                fontSize: 12,
                color: 'var(--fg-secondary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <span>ادامه</span>
              <span style={{ display: 'inline-block', transform: 'scaleX(-1)' }}>→</span>
            </span>
          </div>

          {rtlFixed ? (
            <p style={{ margin: 0, color: 'var(--fg-secondary)' }}>
              رسید نسخهٔ <bdi>v2.4.0-rc1</bdi> به آدرس <bdi>dev.team@skill-pro.io!</bdi> و شمارهٔ{' '}
              <span dir="ltr" style={{ fontFamily: 'var(--font-mono)' }}>
                +98 21 8877 6655
              </span>{' '}
              ارسال شد.
            </p>
          ) : (
            <p style={{ margin: 0, color: 'var(--fg-secondary)' }}>
              رسید نسخهٔ v2.4.0-rc1! به آدرس dev.team@skill-pro.io! و شمارهٔ +98 21 8877 6655 ارسال شد.
            </p>
          )}
        </div>
      </section>

      {/* LAB 6: Live Prototype Picker (PICKER.md spec) */}
      <section className="surface-card">
        <div className="lab-header">
          <div>
            <h2>
              {isFA
                ? '۶. نوار سوییچر شناور پروتوتایپ (مشخصات دقیق PICKER.md)'
                : '6. Live Divergent Prototype Switcher (PICKER.md Spec)'}
            </h2>
            <p>
              {isFA
                ? 'تعویض آنی بدون انیمیشن مزاحم روی محتوا (قانون تکرار بالا)، همراه با لغزش شیشه‌ای هایلایت فعال.'
                : 'Instant variant switching (100+/session frequency rule) paired with a 250ms sliding glass highlight pill.'}
            </p>
          </div>
          <span className="skill-tag">/prototype</span>
        </div>

        <div className="proto-stage-wrap">
          <div key={`${variantIdx}-${replayKey}`}>
            {variantIdx === 0 && (
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 8,
                  background: 'var(--bg-surface-1)',
                  boxShadow: 'var(--card-shadow)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: 13,
                }}
              >
                <span>
                  <strong>Quiet</strong> — {isFA ? 'مرز ۱px نیمه‌شفاف برای ابزارهای روزمره' : 'Crisp 1px alpha ring for daily-use tools'}
                </span>
                <span style={{ color: 'var(--fg-muted)', fontVariantNumeric: 'tabular-nums' }}>128ms</span>
              </div>
            )}
            {variantIdx === 1 && (
              <div
                style={{
                  padding: '18px 20px',
                  borderRadius: 14,
                  background: 'var(--bg-surface-1)',
                  boxShadow: 'var(--card-shadow)',
                }}
              >
                <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--fg-muted)' }}>
                  Release 2.0
                </div>
                <div style={{ fontSize: 19, fontWeight: 650, letterSpacing: '-0.02em', marginTop: 2 }}>
                  Editorial — {isFA ? 'تایپوگرافی درشت و فضای تنفس باز' : 'Generous whitespace & display hierarchy'}
                </div>
              </div>
            )}
            {variantIdx === 2 && (
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 999,
                  background: 'linear-gradient(135deg, oklch(0.32 0.09 265), oklch(0.26 0.08 300))',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)',
                }}
              >
                <span style={{ fontWeight: 600, fontSize: 13.5 }}>
                  ✦ Playful — {isFA ? 'کپسول زنده برای لحظات خاص و اول‌بار' : 'Expressive capsule for rare delight moments'}
                </span>
                <span style={{ fontSize: 12, opacity: 0.85 }}>Spring 0.5s</span>
              </div>
            )}
          </div>

          <nav className="proto-picker" aria-label="Prototype variants" ref={pickerRef}>
            <span
              className="proto-picker-highlight"
              aria-hidden="true"
              style={{
                width: `${hlStyle.width}px`,
                transform: `translateX(${hlStyle.x}px)`,
              }}
            />
            {['Quiet', 'Editorial', 'Playful'].map((label, idx) => (
              <button
                key={label}
                type="button"
                data-variant={idx}
                className="proto-picker-item"
                data-active={variantIdx === idx}
                aria-current={variantIdx === idx ? 'true' : undefined}
                onClick={() => setVariantIdx(idx)}
              >
                {label}
              </button>
            ))}
            <span className="proto-picker-divider" aria-hidden="true" />
            <button
              type="button"
              className="proto-picker-item"
              aria-label="Replay animation"
              onClick={() => setReplayKey((k) => k + 1)}
            >
              ↻
            </button>
          </nav>
        </div>
      </section>
    </div>
  );
}
