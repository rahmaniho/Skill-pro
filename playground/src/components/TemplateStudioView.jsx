import React, { useState, useEffect } from 'react';
import {
  BRAND_PALETTES,
  RADIUS_PRESETS,
  LIVE_TEMPLATES,
  buildStandaloneTemplateHtml,
  buildReactComponentCode,
} from '../data/liveTemplates.js';
import { toFaNum } from '../utils/fa.js';
import { SectionGuide } from './SectionGuide.jsx';
import {
  IconBadge,
  IconDesktop,
  IconTablet,
  IconSmartphone,
  IconMaximize,
  IconDownload,
  IconCopy,
  IconCheck,
  IconCode,
  IconSparkles,
  IconCart,
  IconPlus,
  IconSend,
  IconTrash,
  IconGauge,
  IconMessage,
  IconKanban,
  IconLayers,
  IconLock,
  IconCalendar,
  IconUserCard,
  IconHeadphones,
  IconKeyboard,
  IconSun,
  IconMoon,
  IconRefresh,
  IconSliders,
  IconHelp,
  IconX,
  IconPrism,
  IconWand,
  IconTicket,
  IconGraduation,
  IconHeartPulse,
  IconClock,
  IconPlay,
} from './Icons.jsx';

function getTemplateIcon(id) {
  switch (id) {
    case 'glass-os-dashboard':
      return IconPrism;
    case 'fintech-dashboard':
      return IconGauge;
    case 'ecommerce-store':
      return IconCart;
    case 'booking-system':
      return IconCalendar;
    case 'smart-bio':
      return IconUserCard;
    case 'ai-workspace':
      return IconMessage;
    case 'kanban-board':
      return IconKanban;
    case 'saas-landing':
      return IconLayers;
    case 'auth-otp':
      return IconLock;
    case 'helpdesk-crm':
      return IconTicket;
    case 'lms-course-player':
      return IconGraduation;
    case 'wellness-tracker':
      return IconHeartPulse;
    default:
      return IconSparkles;
  }
}

/* ============================================================================
   0. NEW Flagship Template: Spatial Glassmorphism OS Dashboard (Glass OS)
   ============================================================================ */
function GlassOsLiveApp({ brand }) {
  const [scene, setScene] = useState('aurora');
  const [blurAmt, setBlurAmt] = useState(20);
  const [ambientLevel, setAmbientLevel] = useState(84);
  const [modules, setModules] = useState({
    focus: true,
    cloud: true,
    shield: true,
    spatialAudio: false,
  });

  const scenes = [
    { id: 'aurora', label: 'شفق قطبی', orbA: '#6366f1', orbB: '#06b6d4', temp: '۲۲°C · بهینه' },
    { id: 'cyber', label: 'کریستال نئون', orbA: '#8b5cf6', orbB: '#ec4899', temp: '۲۱°C · خلاق' },
    { id: 'emerald', label: 'مه زمردی', orbA: '#10b981', orbB: '#0ea5e9', temp: '۲۳°C · آرام' },
  ];
  const activeScene = scenes.find((s) => s.id === scene) || scenes[0];

  const toggleMod = (key) => setModules((m) => ({ ...m, [key]: !m[key] }));

  return (
    <div
      className="tpl-app tpl-glass-os-stage"
      style={{
        '--gos-orb-a': activeScene.orbA,
        '--gos-orb-b': activeScene.orbB,
        '--gos-blur': `${blurAmt}px`,
      }}
    >
      <div className="tpl-gos-orb orb-1" aria-hidden="true" />
      <div className="tpl-gos-orb orb-2" aria-hidden="true" />

      <div className="tpl-gos-header tpl-gos-panel">
        <div className="tpl-brand-row">
          <IconBadge tone="cyan" size="sm">
            <IconPrism size={18} />
          </IconBadge>
          <div>
            <strong>میزکار شیشه‌ای {brand}</strong>
            <span className="tpl-muted">معماری Glassmorphism با لبه‌های بازتابی ۱ پیکسلی</span>
          </div>
        </div>

        <div className="tpl-seg">
          {scenes.map((sc) => (
            <button
              key={sc.id}
              type="button"
              className="tpl-seg-btn"
              data-active={scene === sc.id}
              onClick={() => setScene(sc.id)}
            >
              {sc.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-kpi-grid">
        <div className="tpl-gos-panel tpl-stack-xs">
          <span className="tpl-muted">صحنهٔ نوری فعال</span>
          <strong className="tpl-kpi-val">{activeScene.label}</strong>
          <small className="up">{activeScene.temp}</small>
        </div>
        <div className="tpl-gos-panel tpl-stack-xs">
          <span className="tpl-muted">شدت ماتی شیشه (Blur)</span>
          <strong className="tpl-kpi-val">{toFaNum(blurAmt)}px</strong>
          <small className="up">اشباع نوری ۱۷۵٪</small>
        </div>
        <div className="tpl-gos-panel tpl-stack-xs">
          <span className="tpl-muted">ماژول‌های روشن</span>
          <strong className="tpl-kpi-val">
            {toFaNum(Object.values(modules).filter(Boolean).length)} از ۴
          </strong>
          <small className="up">پایداری ۱۲۰ فریم بر ثانیه</small>
        </div>
      </div>

      <div className="tpl-main-split">
        <div className="tpl-gos-panel tpl-stack">
          <strong>کنترل پنل ماژول‌های شیشه‌ای (برای تغییر لمس کنید)</strong>
          <div className="tpl-gos-toggles">
            {[
              { key: 'focus', title: 'حالت تمرکز عمیق', sub: 'مسدودسازی اعلان‌های غیرضروری' },
              { key: 'cloud', title: 'همگام‌سازی ابری آنی', sub: 'پشتیبان‌گیری رمزنگاری‌شده' },
              { key: 'shield', title: 'سپر امنیتی نشست', sub: 'محافظت دو مرحله‌ای فعال' },
              { key: 'spatialAudio', title: 'صدای فضایی سه‌بعدی', sub: 'تطبیق آکوستیک محیط کار' },
            ].map((item) => {
              const on = modules[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  className="tpl-gos-switch-card"
                  data-on={on}
                  onClick={() => toggleMod(item.key)}
                >
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.sub}</span>
                  </div>
                  <span className="tpl-gos-pill">{on ? 'روشن ●' : 'خاموش ○'}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="tpl-gos-panel tpl-stack">
          <strong>تنظیم زندهٔ پارامترهای شیشه</strong>
          <label className="slider-field">
            <span>ماتی پس‌زمینه (backdrop-filter blur): {toFaNum(blurAmt)}px</span>
            <input
              type="range"
              min="6"
              max="32"
              value={blurAmt}
              onChange={(e) => setBlurAmt(Number(e.target.value))}
            />
          </label>
          <label className="slider-field">
            <span>روشنایی هالهٔ نوری محیط: {toFaNum(ambientLevel)}٪</span>
            <input
              type="range"
              min="30"
              max="100"
              value={ambientLevel}
              onChange={(e) => setAmbientLevel(Number(e.target.value))}
            />
          </label>
          <div className="tpl-summary-line">
            <span>کنتراست متن روی شیشه:</span>
            <strong className="up">استاندارد AAA تاییدشده ✓</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   1. Fintech & SaaS Analytics Live App
   ============================================================================ */
function FintechLiveApp({ brand }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [activeMonth, setActiveMonth] = useState(5);
  const [newTitle, setNewTitle] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [txs, setTxs] = useState([
    { id: 1, title: 'اشتراک سالانهٔ هلدینگ پارس‌داده', date: '۱۲ آذر ۱۴۰۵', amount: 24500000, status: 'paid' },
    { id: 2, title: 'ارتقای سرور ابری استودیو نوا', date: '۱۱ آذر ۱۴۰۵', amount: 8900000, status: 'paid' },
    { id: 3, title: 'تسویهٔ درگاه پرداخت شاپرک', date: '۱۰ آذر ۱۴۰۵', amount: 14200000, status: 'pending' },
    { id: 4, title: 'بستهٔ سازمانی تیم سپهر', date: '۹ آذر ۱۴۰۵', amount: 19000000, status: 'paid' },
  ]);

  const months = [
    { name: 'تیر', val: 58 },
    { name: 'مرداد', val: 72 },
    { name: 'شهریور', val: 66 },
    { name: 'مهر', val: 84 },
    { name: 'آبان', val: 91 },
    { name: 'آذر', val: 100 },
  ];

  const totalPaid = txs
    .filter((t) => t.status === 'paid')
    .reduce((sum, t) => sum + t.amount, 0);

  const visibleTxs = txs.filter((t) => {
    const statusOk = filter === 'all' || t.status === filter;
    const qOk = !search.trim() || t.title.includes(search.trim());
    return statusOk && qOk;
  });

  const handleAddTx = (e) => {
    e.preventDefault();
    const cleanNum = Number(String(newAmount).replace(/[^0-9]/g, ''));
    if (!newTitle.trim() || !cleanNum) return;
    setTxs((prev) => [
      {
        id: Date.now(),
        title: newTitle.trim(),
        date: 'همین الان',
        amount: cleanNum,
        status: 'paid',
      },
      ...prev,
    ]);
    setNewTitle('');
    setNewAmount('');
  };

  return (
    <div className="tpl-app">
      <div className="tpl-header-row">
        <div>
          <span className="tpl-eyebrow">پنل مالی {brand}</span>
          <h3>داشبورد درآمد و رشد محصول</h3>
        </div>
        <div className="tpl-pill-ok">به‌روزرسانی زنده ●</div>
      </div>

      <div className="tpl-kpi-grid">
        <div className="tpl-kpi-card">
          <span>درآمد تاییدشده</span>
          <strong>{totalPaid.toLocaleString('fa-IR')} ت</strong>
          <small className="up">+۱۸.۴٪ نسبت به ماه قبل</small>
        </div>
        <div className="tpl-kpi-card">
          <span>مشتریان فعال</span>
          <strong>{toFaNum(1284)}</strong>
          <small className="up">+۴۲ مشتری جدید این هفته</small>
        </div>
        <div className="tpl-kpi-card">
          <span>نرخ ماندگاری ماهانه</span>
          <strong>۹۸.۶٪</strong>
          <small>پایداری عالی سرویس</small>
        </div>
      </div>

      <div className="tpl-two-col">
        <div className="tpl-subcard">
          <div className="tpl-subhead">
            <strong>روند رشد ۶ ماه اخیر</strong>
            <span>
              {months[activeMonth].name}: {toFaNum(months[activeMonth].val)}٪ هدف
            </span>
          </div>
          <div className="tpl-bars">
            {months.map((m, idx) => (
              <button
                key={m.name}
                type="button"
                className="tpl-bar-col"
                data-active={activeMonth === idx}
                onClick={() => setActiveMonth(idx)}
              >
                <span className="tpl-bar-track">
                  <span className="tpl-bar-fill" style={{ height: `${m.val}%` }} />
                </span>
                <small>{m.name}</small>
              </button>
            ))}
          </div>
        </div>

        <form className="tpl-subcard tpl-stack" onSubmit={handleAddTx}>
          <strong>ثبت سریع تراکنش جدید</strong>
          <input
            className="tpl-input"
            placeholder="عنوان تراکنش (مثلاً فروش پلن سالانه)..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <input
            className="tpl-input"
            dir="ltr"
            inputMode="numeric"
            placeholder="مبلغ به تومان (مثلاً 6500000)"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
          />
          <button type="submit" className="tpl-btn tpl-btn-primary">
            <IconPlus size={15} />
            <span>ثبت و افزودن به گزارش</span>
          </button>
        </form>
      </div>

      <div className="tpl-subcard">
        <div className="tpl-toolbar-row">
          <div className="tpl-seg">
            {[
              { id: 'all', label: 'همه' },
              { id: 'paid', label: 'تسویه‌شده' },
              { id: 'pending', label: 'در انتظار' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                className="tpl-seg-btn"
                data-active={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <input
            className="tpl-input tpl-search-sm"
            placeholder="جستجوی نام مشتری..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="tpl-list">
          {visibleTxs.length === 0 ? (
            <div className="tpl-empty">هیچ تراکنشی با این فیلتر یافت نشد.</div>
          ) : (
            visibleTxs.map((t) => (
              <div key={t.id} className="tpl-list-row">
                <div className="tpl-row-main">
                  <strong>{t.title}</strong>
                  <span>{t.date}</span>
                </div>
                <div className="tpl-row-end">
                  <span className={`tpl-status ${t.status}`}>
                    {t.status === 'paid' ? 'موفق' : 'در انتظار'}
                  </span>
                  <strong>{t.amount.toLocaleString('fa-IR')} تومان</strong>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. Modern E-Commerce & Slide-Over Cart Live App (Duotone Vector Icons)
   ============================================================================ */
const STORE_PRODUCTS = [
  { id: 'p1', name: 'هدفون استودیویی نویزکنسلینگ', cat: 'audio', price: 6450000, tag: 'پرفروش', Icon: IconHeadphones },
  { id: 'p2', name: 'کیبورد مکانیکی بی‌سیم آلومینیومی', cat: 'desk', price: 5200000, tag: 'جدید', Icon: IconKeyboard },
  { id: 'p3', name: 'مانیتور التراواید طراحی رنگ‌دقیق', cat: 'desk', price: 18900000, tag: 'حرفه‌ای', Icon: IconDesktop },
  { id: 'p4', name: 'استند شارژر مگ‌سیف رومیزی', cat: 'audio', price: 2450000, tag: 'محبوب', Icon: IconSmartphone },
];

function EcommerceLiveApp({ brand }) {
  const [cat, setCat] = useState('all');
  const [cart, setCart] = useState({ p1: 1 });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [coupon, setCoupon] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  const visibleProducts = STORE_PRODUCTS.filter((p) => cat === 'all' || p.cat === cat);

  const addToCart = (id) => {
    setOrderDone(false);
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setDrawerOpen(true);
  };

  const changeQty = (id, delta) => {
    setCart((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const prod = STORE_PRODUCTS.find((p) => p.id === id);
      return prod ? { ...prod, qty } : null;
    })
    .filter(Boolean);

  const totalCount = cartEntries.reduce((s, i) => s + i.qty, 0);
  const subtotal = cartEntries.reduce((s, i) => s + i.price * i.qty, 0);
  const finalTotal = discountApplied ? Math.round(subtotal * 0.8) : subtotal;

  return (
    <div className="tpl-app tpl-relative">
      <div className="tpl-header-row">
        <div>
          <span className="tpl-eyebrow">فروشگاه آنلاین {brand}</span>
          <h3>تجهیزات منتخب میزکار و استودیو</h3>
        </div>
        <button
          type="button"
          className="tpl-btn tpl-btn-primary"
          onClick={() => setDrawerOpen((o) => !o)}
        >
          <IconCart size={16} />
          <span>سبد خرید ({toFaNum(totalCount)})</span>
        </button>
      </div>

      <div className="tpl-seg">
        {[
          { id: 'all', label: 'همهٔ کالاها' },
          { id: 'audio', label: 'صوتی و جانبی' },
          { id: 'desk', label: 'ابزار میزکار' },
        ].map((c) => (
          <button
            key={c.id}
            type="button"
            className="tpl-seg-btn"
            data-active={cat === c.id}
            onClick={() => setCat(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="tpl-product-grid">
        {visibleProducts.map((p) => {
          const ProdIcon = p.Icon;
          return (
            <div key={p.id} className="tpl-product-card">
              <div className="tpl-product-visual">
                <span className="tpl-tag">{p.tag}</span>
                <div className="tpl-product-vector">
                  <ProdIcon size={34} />
                </div>
              </div>
              <strong>{p.name}</strong>
              <div className="tpl-product-foot">
                <span>{p.price.toLocaleString('fa-IR')} ت</span>
                <button
                  type="button"
                  className="tpl-btn tpl-btn-primary"
                  onClick={() => addToCart(p.id)}
                >
                  + خرید
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {drawerOpen && (
        <div className="tpl-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <aside className="tpl-cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="tpl-header-row">
              <strong>سبد خرید شما ({toFaNum(totalCount)})</strong>
              <button
                type="button"
                className="tpl-icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="بستن سبد خرید"
              >
                <IconX size={16} />
              </button>
            </div>

            {orderDone ? (
              <div className="tpl-empty">
                <strong>سفارش شما در {brand} ثبت شد! ✓</strong>
                <p>کد رهگیری مرسوله به شماره همراه شما پیامک گردید.</p>
              </div>
            ) : cartEntries.length === 0 ? (
              <div className="tpl-empty">سبد خرید فعلاً خالی است.</div>
            ) : (
              <>
                <div className="tpl-stack">
                  {cartEntries.map((item) => (
                    <div key={item.id} className="tpl-list-row">
                      <div className="tpl-row-main">
                        <strong>{item.name}</strong>
                        <span>{(item.price * item.qty).toLocaleString('fa-IR')} تومان</span>
                      </div>
                      <div className="tpl-qty-box">
                        <button type="button" onClick={() => changeQty(item.id, -1)}>
                          −
                        </button>
                        <span>{toFaNum(item.qty)}</span>
                        <button type="button" onClick={() => changeQty(item.id, 1)}>
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="tpl-coupon-row">
                  <input
                    className="tpl-input"
                    dir="ltr"
                    placeholder="کد تخفیف: PRO20"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                  <button
                    type="button"
                    className="tpl-btn"
                    onClick={() => {
                      if (coupon.trim().toUpperCase() === 'PRO20') setDiscountApplied(true);
                    }}
                  >
                    اعمال
                  </button>
                </div>
                {discountApplied && (
                  <small className="up">کد PRO20 اعمال شد (۲۰٪ تخفیف ویژه!)</small>
                )}

                <div className="tpl-cart-total">
                  <span>قابل پرداخت:</span>
                  <strong>{finalTotal.toLocaleString('fa-IR')} تومان</strong>
                </div>

                <button
                  type="button"
                  className="tpl-btn tpl-btn-primary"
                  onClick={() => {
                    setCart({});
                    setDiscountApplied(false);
                    setOrderDone(true);
                  }}
                >
                  تایید و پرداخت آنلاین
                </button>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   3. NEW: Online Appointment & Booking System Live App
   ============================================================================ */
function BookingLiveApp({ brand }) {
  const services = [
    { id: 'consult', title: 'مشاورهٔ تخصصی محصول', time: '۳۰ دقیقه', fee: '۴۵۰,۰۰۰ تومان' },
    { id: 'audit', title: 'ممیزی فنی رابط و سرعت', time: '۶۰ دقیقه', fee: '۹۸۰,۰۰۰ تومان' },
    { id: 'vip', title: 'طراحی اختصاصی استراتژی', time: '۹۰ دقیقه', fee: '۱,۶۰۰,۰۰۰ تومان' },
  ];
  const days = ['شنبه ۱۴ آذر', 'یکشنبه ۱۵ آذر', 'دوشنبه ۱۶ آذر', 'سه‌شنبه ۱۷ آذر'];
  const slots = ['۱۰:۰۰', '۱۱:۳۰', '۱۵:۰۰', '۱۶:۳۰', '۱۸:۰۰'];

  const [srvId, setSrvId] = useState('consult');
  const [day, setDay] = useState(days[0]);
  const [slot, setSlot] = useState(slots[1]);
  const [guestName, setGuestName] = useState('');
  const [bookedCode, setBookedCode] = useState('');

  const activeSrv = services.find((s) => s.id === srvId) || services[0];

  const confirmBooking = (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setBookedCode(`SP-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="tpl-app">
      <div className="tpl-header-row">
        <div>
          <span className="tpl-eyebrow">رزرواسیون هوشمند {brand}</span>
          <h3>انتخاب خدمت و زمان جلسه</h3>
        </div>
        <span className="tpl-pill-ok">ظرفیت آزاد موجود</span>
      </div>

      {bookedCode ? (
        <div className="tpl-subcard tpl-stack" style={{ textAlign: 'center' }}>
          <div className="tpl-success-circle">✓</div>
          <h3>نوبت شما با موفقیت نهایی شد!</h3>
          <p className="tpl-muted">
            <strong>{guestName}</strong> عزیز، جلسهٔ «{activeSrv.title}» برای روز <strong>{day}</strong> ساعت{' '}
            <strong>{slot}</strong> ثبت گردید.
          </p>
          <div className="tpl-tracking-pill">
            کد پیگیری رزرو: <strong dir="ltr">{bookedCode}</strong>
          </div>
          <button
            type="button"
            className="tpl-btn"
            onClick={() => {
              setBookedCode('');
              setGuestName('');
            }}
          >
            ثبت نوبت جدید
          </button>
        </div>
      ) : (
        <>
          <div className="tpl-kpi-grid">
            {services.map((s) => (
              <button
                key={s.id}
                type="button"
                className="tpl-select-box"
                data-active={srvId === s.id}
                onClick={() => setSrvId(s.id)}
              >
                <strong>{s.title}</strong>
                <span>مدت: {s.time}</span>
                <small>{s.fee}</small>
              </button>
            ))}
          </div>

          <div className="tpl-two-col">
            <div className="tpl-subcard tpl-stack">
              <strong>۱. انتخاب روز و ساعت آزاد</strong>
              <div className="tpl-seg">
                {days.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className="tpl-seg-btn"
                    data-active={day === d}
                    onClick={() => setDay(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <div className="tpl-slot-grid">
                {slots.map((sl) => (
                  <button
                    key={sl}
                    type="button"
                    className="tpl-slot-chip"
                    data-active={slot === sl}
                    onClick={() => setSlot(sl)}
                  >
                    ساعت {sl}
                  </button>
                ))}
              </div>
            </div>

            <form className="tpl-subcard tpl-stack" onSubmit={confirmBooking}>
              <strong>۲. مشخصات رزروکننده</strong>
              <input
                className="tpl-input"
                placeholder="نام و نام خانوادگی خود را وارد کنید..."
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
              />
              <div className="tpl-summary-line">
                <span>زمان انتخابی:</span>
                <strong>
                  {day} · ساعت {slot}
                </strong>
              </div>
              <button type="submit" className="tpl-btn tpl-btn-primary">
                <IconCalendar size={16} />
                <span>تایید نهایی و دریافت کد رهگیری</span>
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}

/* ============================================================================
   4. NEW: Mobile-First Smart Bio & Digital Business Card Live App
   ============================================================================ */
function SmartBioLiveApp({ brand }) {
  const [tab, setTab] = useState('links'); // 'links' | 'works' | 'contact'
  const [clicks, setClicks] = useState({ l1: 142, l2: 89, l3: 64 });
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  const bump = (k) => setClicks((p) => ({ ...p, [k]: p[k] + 1 }));

  return (
    <div className="tpl-app tpl-bio-shell">
      <div className="tpl-bio-card">
        <div className="tpl-bio-avatar">{brand.slice(0, 1)}</div>
        <div className="tpl-bio-verified">
          <h3>{brand}</h3>
          <span className="tpl-pill-ok">تاییدشده ✓</span>
        </div>
        <p className="tpl-muted">طراحی محصول، توسعهٔ وب‌اپلیکیشن‌های سریع و مشاورهٔ مهندسی رابط کاربری</p>

        <div className="tpl-seg" style={{ width: '100%', justifyContent: 'center' }}>
          {[
            { id: 'links', label: 'لینک‌های مهم' },
            { id: 'works', label: 'نمونه کارها' },
            { id: 'contact', label: 'پیام مستقیم' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className="tpl-seg-btn"
              data-active={tab === t.id}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'links' && (
          <div className="tpl-stack" style={{ width: '100%' }}>
            <button type="button" className="tpl-bio-link" onClick={() => bump('l1')}>
              <strong>رزرو جلسهٔ مشاورهٔ آنلاین</strong>
              <span>{toFaNum(clicks.l1)} بازدید</span>
            </button>
            <button type="button" className="tpl-bio-link" onClick={() => bump('l2')}>
              <strong>دریافت تعرفه و کاتالوگ خدمات</strong>
              <span>{toFaNum(clicks.l2)} بازدید</span>
            </button>
            <button type="button" className="tpl-bio-link" onClick={() => bump('l3')}>
              <strong>کانال آموزش طراحی رابط کاربری</strong>
              <span>{toFaNum(clicks.l3)} بازدید</span>
            </button>
          </div>
        )}

        {tab === 'works' && (
          <div className="tpl-stack" style={{ width: '100%', textAlign: 'start' }}>
            <div className="tpl-list-row">
              <div className="tpl-row-main">
                <strong>بازطراحی سوپراپ پرداخت نوین</strong>
                <span>افزایش ۴۲٪ نرخ تبدیل موبایل</span>
              </div>
              <span className="tpl-tag">۱۴۰۵</span>
            </div>
            <div className="tpl-list-row">
              <div className="tpl-row-main">
                <strong>سیستم طراحی یکپارچهٔ سازمانی</strong>
                <span>۲۸ کامپوننت دسترس‌پذیر دوزبانه</span>
              </div>
              <span className="tpl-tag">۱۴۰۴</span>
            </div>
          </div>
        )}

        {tab === 'contact' && (
          <form
            className="tpl-stack"
            style={{ width: '100%' }}
            onSubmit={(e) => {
              e.preventDefault();
              if (msg.trim()) {
                setSent(true);
                setMsg('');
              }
            }}
          >
            <input
              className="tpl-input"
              placeholder="پیام یا شماره تماس خود را بنویسید..."
              value={msg}
              onChange={(e) => {
                setMsg(e.target.value);
                setSent(false);
              }}
            />
            <button type="submit" className="tpl-btn tpl-btn-primary">
              <IconSend size={15} />
              <span>ارسال فوری به {brand}</span>
            </button>
            {sent && <small className="up">پیام شما دریافت شد؛ به‌زودی پاسخ می‌دهیم ✓</small>}
          </form>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   5. AI Workspace & Chat Assistant Live App
   ============================================================================ */
const QUICK_PROMPTS = [
  'بهترین زمان و منحنی برای باز شدن مودال چیست؟',
  'چطور مشکل به‌هم‌ریختگی ایمیل در متن فارسی را حل کنم؟',
  'پالت استاندارد تم تاریک چند سطح دارد؟',
];

function AiWorkspaceLiveApp({ brand }) {
  const [model, setModel] = useState('طراح ارشد رابط');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `سلام! به دستیار هوشمند ${brand} خوش آمدید. یکی از سوالات آمادهٔ زیر را لمس کنید یا سوال خودتان را بنویسید.`,
      code: '',
    },
  ]);

  const sendPrompt = (textToSend) => {
    const q = textToSend.trim();
    if (!q) return;
    let reply =
      'برای رابط‌های کاربری واکنش‌گرا، همیشه فقط transform و opacity را با منحنی --ease-out در بازهٔ ۱۵۰ تا ۲۵۰ میلی‌ثانیه انیمیت کنید.';
    let code = 'transition: transform 180ms cubic-bezier(0.23, 1, 0.32, 1), opacity 180ms cubic-bezier(0.23, 1, 0.32, 1);';

    if (q.includes('مودال')) {
      reply =
        'برای مودال‌ها و دیالوگ‌ها از شروع scale(0.95) همراه با opacity: 0 و زمان ۲۰۰ تا ۲۴۰ میلی‌ثانیه استفاده کنید.';
      code = '.dialog[data-starting-style] {\n  opacity: 0;\n  transform: scale(0.95);\n}';
    } else if (q.includes('فارسی') || q.includes('ایمیل')) {
      reply =
        'در متون فارسی، رشته‌های چپ‌به‌راست مثل ایمیل و شماره تلفن را داخل تگ <bdi dir="ltr"> ایزوله کنید.';
      code = '<p>ارسال به <bdi dir="ltr">info@skill-pro.ir</bdi></p>';
    } else if (q.includes('تاریک')) {
      reply =
        'در تم تاریک به‌جای مشکی مطلق #000 و سایهٔ سفید، از ۴ سطح روشنایی پس‌زمینه و حاشیهٔ نیمه‌شفاف بهره ببرید.';
      code = '--bg-canvas: #0b0e14;\n--bg-surface-1: #111620;\n--border-subtle: rgba(255, 255, 255, 0.08);';
    }

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: q },
      { role: 'assistant', text: `[${model}] — ${reply}`, code },
    ]);
    setInput('');
  };

  return (
    <div className="tpl-app">
      <div className="tpl-header-row">
        <div>
          <span className="tpl-eyebrow">میزکار هوشمند {brand}</span>
          <h3>دستیار گفتگوی مهندسی طراحی</h3>
        </div>
        <div className="tpl-seg">
          {['طراح ارشد رابط', 'ممیز کارایی ۶۰fps'].map((m) => (
            <button
              key={m}
              type="button"
              className="tpl-seg-btn"
              data-active={model === m}
              onClick={() => setModel(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-prompt-chips">
        {QUICK_PROMPTS.map((qp) => (
          <button key={qp} type="button" className="tpl-chip" onClick={() => sendPrompt(qp)}>
            {qp}
          </button>
        ))}
      </div>

      <div className="tpl-chat-stream">
        {messages.map((m, idx) => (
          <div key={idx} className={`tpl-bubble ${m.role}`}>
            <p>{m.text}</p>
            {m.code && (
              <pre dir="ltr">
                <code>{m.code}</code>
              </pre>
            )}
          </div>
        ))}
      </div>

      <form
        className="tpl-chat-bar"
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt(input);
        }}
      >
        <input
          className="tpl-input"
          placeholder="سوال خود را بنویسید..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="tpl-btn tpl-btn-primary">
          <IconSend size={15} />
          <span>ارسال</span>
        </button>
      </form>
    </div>
  );
}

/* ============================================================================
   6. Kanban Task & Project Board Live App
   ============================================================================ */
function KanbanLiveApp({ brand }) {
  const [taskText, setTaskText] = useState('');
  const [priority, setPriority] = useState('فوری');
  const [tasks, setTasks] = useState([
    { id: 1, title: 'طراحی سیستم آیکون‌های دوتون جذاب', col: 'todo', prio: 'فوری' },
    { id: 2, title: 'بهینه‌سازی کامل تجربهٔ لمسی موبایل', col: 'doing', prio: 'فوری' },
    { id: 3, title: 'باندل محلی فونت وزیرمتن', col: 'done', prio: 'عادی' },
  ]);

  const addTask = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    setTasks((prev) => [
      { id: Date.now(), title: taskText.trim(), col: 'todo', prio: priority },
      ...prev,
    ]);
    setTaskText('');
  };

  const moveTask = (id, nextCol) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, col: nextCol } : t)));
  };

  const removeTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const columns = [
    { id: 'todo', label: 'در صف انجام', next: 'doing', nextLabel: 'شروع کار ←' },
    { id: 'doing', label: 'در حال اجرا', next: 'done', nextLabel: 'تکمیل شد ✓' },
    { id: 'done', label: 'تکمیل‌شده', next: 'todo', nextLabel: 'بازگردانی' },
  ];

  return (
    <div className="tpl-app">
      <div className="tpl-header-row">
        <div>
          <span className="tpl-eyebrow">مدیریت اسپرینت {brand}</span>
          <h3>برد وظایف و پیگیری پروژه</h3>
        </div>
        <form className="tpl-inline-form" onSubmit={addTask}>
          <input
            className="tpl-input"
            placeholder="عنوان وظیفهٔ جدید..."
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
          />
          <select
            className="tpl-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="فوری">اولویت فوری</option>
            <option value="عادی">اولویت عادی</option>
          </select>
          <button type="submit" className="tpl-btn tpl-btn-primary">
            <IconPlus size={15} />
            <span>افزودن</span>
          </button>
        </form>
      </div>

      <div className="tpl-kanban-grid">
        {columns.map((col) => {
          const items = tasks.filter((t) => t.col === col.id);
          return (
            <div key={col.id} className="tpl-kanban-col">
              <div className="tpl-subhead">
                <strong>{col.label}</strong>
                <span className="tpl-count-pill">{toFaNum(items.length)}</span>
              </div>
              <div className="tpl-stack">
                {items.map((item) => (
                  <div key={item.id} className="tpl-kanban-card">
                    <div className="tpl-kanban-top">
                      <span className={`tpl-prio ${item.prio === 'فوری' ? 'high' : 'normal'}`}>
                        {item.prio}
                      </span>
                      <button
                        type="button"
                        className="tpl-icon-btn"
                        onClick={() => removeTask(item.id)}
                        title="حذف کارت"
                      >
                        <IconTrash size={14} />
                      </button>
                    </div>
                    <strong className="tpl-card-title">{item.title}</strong>
                    <button
                      type="button"
                      className="tpl-btn tpl-btn-sm"
                      onClick={() => moveTask(item.id, col.next)}
                    >
                      {col.nextLabel}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   7. SaaS Startup Landing & Dynamic Pricing Live App
   ============================================================================ */
function SaasLandingLiveApp({ brand }) {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const [leadEmail, setLeadEmail] = useState('');
  const [leadSent, setLeadSent] = useState(false);

  const plans = [
    {
      name: 'پایه (استارتاپ)',
      monthly: 390000,
      yearly: 290000,
      features: ['تا ۵ عضو تیم', 'گزارش‌های لحظه‌ای فروش', 'پشتیبانی تیکتی'],
      featured: false,
    },
    {
      name: 'حرفه‌ای (پیشنهادی)',
      monthly: 890000,
      yearly: 690000,
      features: ['اعضای نامحدود تیم', 'اتصال مستقیم به API و وب‌هوک', 'پشتیبانی اختصاصی ۲۴/۷'],
      featured: true,
    },
  ];

  const faqs = [
    {
      q: 'آیا امکان تست رایگان ۱۴ روزه بدون کارت بانکی وجود دارد؟',
      a: 'بله، بلافاصله پس از وارد کردن ایمیل کاری، فضای کاری شما بدون نیاز به پرداخت اولیه فعال می‌شود.',
    },
    {
      q: 'آیا می‌توانم هر زمان بین پلن ماهانه و سالانه جابه‌جا شوم؟',
      a: 'کاملاً! مابه‌التفاوت اعتبار باقی‌مانده به صورت خودکار در حساب شما منظور می‌گردد.',
    },
  ];

  return (
    <div className="tpl-app">
      <div className="tpl-landing-hero">
        <span className="tpl-eyebrow">پلتفرم ابری {brand}</span>
        <h3>ابزار یکپارچهٔ رشد و مدیریت تیم‌های مدرن</h3>
        <p>سرعت استقرار محصول خود را ۳ برابر کنید؛ کاملاً واکنش‌گرا، سریع و بدون پیچیدگی فنی.</p>

        <form
          className="tpl-lead-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (leadEmail.includes('@')) setLeadSent(true);
          }}
        >
          <input
            type="email"
            dir="ltr"
            className="tpl-input"
            placeholder="name@company.ir"
            value={leadEmail}
            onChange={(e) => {
              setLeadEmail(e.target.value);
              setLeadSent(false);
            }}
          />
          <button type="submit" className="tpl-btn tpl-btn-primary">
            شروع رایگان ۱۴ روزه
          </button>
        </form>
        {leadSent && <small className="up">لینک فعال‌سازی فوری به {leadEmail} ارسال شد ✓</small>}
      </div>

      <div className="tpl-center-row">
        <div className="tpl-seg">
          <button
            type="button"
            className="tpl-seg-btn"
            data-active={!annual}
            onClick={() => setAnnual(false)}
          >
            پرداخت ماهانه
          </button>
          <button
            type="button"
            className="tpl-seg-btn"
            data-active={annual}
            onClick={() => setAnnual(true)}
          >
            پرداخت سالانه (۲۰٪ تخفیف)
          </button>
        </div>
      </div>

      <div className="tpl-two-col">
        {plans.map((pl) => {
          const price = annual ? pl.yearly : pl.monthly;
          return (
            <div key={pl.name} className="tpl-plan-card" data-featured={pl.featured}>
              <strong>{pl.name}</strong>
              <div className="tpl-plan-price">
                <span>{price.toLocaleString('fa-IR')}</span>
                <small>تومان / ماهانه</small>
              </div>
              <ul>
                {pl.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
              <button type="button" className={`tpl-btn ${pl.featured ? 'tpl-btn-primary' : ''}`}>
                انتخاب این پلن
              </button>
            </div>
          );
        })}
      </div>

      <div className="tpl-subcard tpl-stack">
        <strong>سوالات متداول</strong>
        {faqs.map((f, idx) => (
          <div key={idx} className="tpl-faq-item">
            <button
              type="button"
              className="tpl-faq-q"
              onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
            >
              <span>{f.q}</span>
              <span>{openFaq === idx ? '−' : '+'}</span>
            </button>
            {openFaq === idx && <p className="tpl-faq-a">{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   8. Auth & Two-Step OTP Flow Live App
   ============================================================================ */
function AuthOtpLiveApp({ brand }) {
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('09123456789');
  const [code, setCode] = useState('4819');
  const [err, setErr] = useState('');

  const submitPhone = (e) => {
    e.preventDefault();
    if (phone.replace(/\D/g, '').length < 10) {
      setErr('لطفاً شماره موبایل ۱۱ رقمی معتبر وارد کنید.');
      return;
    }
    setErr('');
    setStep('otp');
  };

  const submitOtp = (e) => {
    e.preventDefault();
    if (code.trim().length < 4) {
      setErr('کد تایید ۴ رقمی را کامل وارد نمایید.');
      return;
    }
    setErr('');
    setStep('done');
  };

  return (
    <div className="tpl-app tpl-auth-wrap">
      <div className="tpl-auth-card">
        {step === 'phone' && (
          <form className="tpl-stack" onSubmit={submitPhone}>
            <span className="tpl-eyebrow">ورود امن به {brand}</span>
            <h3>شماره همراه خود را وارد کنید</h3>
            <p className="tpl-muted">کد تایید یک‌بارمصرف پیامکی بلافاصله ارسال می‌شود.</p>
            <input
              className="tpl-input"
              dir="ltr"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setErr('');
              }}
              placeholder="0912..."
            />
            {err && <small className="err-text">{err}</small>}
            <button type="submit" className="tpl-btn tpl-btn-primary">
              دریافت کد تایید پیامکی
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form className="tpl-stack" onSubmit={submitOtp}>
            <span className="tpl-eyebrow">مرحلهٔ دوم — تایید هویت</span>
            <h3>
              کد ارسال‌شده به <bdi dir="ltr">{phone}</bdi>
            </h3>
            <input
              className="tpl-input tpl-otp-box"
              dir="ltr"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={4}
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setErr('');
              }}
            />
            {err && <small className="err-text">{err}</small>}
            <button type="submit" className="tpl-btn tpl-btn-primary">
              تایید و ورود به {brand}
            </button>
            <button type="button" className="tpl-btn" onClick={() => setStep('phone')}>
              ویرایش شماره موبایل
            </button>
          </form>
        )}

        {step === 'done' && (
          <div className="tpl-stack" style={{ textAlign: 'center' }}>
            <div className="tpl-success-circle">✓</div>
            <h3>خوش آمدید! احراز هویت انجام شد</h3>
            <p className="tpl-muted">نشست امن شما در {brand} با موفقیت فعال گردید.</p>
            <button type="button" className="tpl-btn" onClick={() => setStep('phone')}>
              تست مجدد جریان ورود
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   9. NEW: Helpdesk & Customer Support Ticketing CRM Live App
   ============================================================================ */
function HelpdeskLiveApp({ brand }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'open' | 'resolved'
  const [selectedId, setSelectedId] = useState(101);
  const [replyText, setReplyText] = useState('');
  const [tickets, setTickets] = useState([
    {
      id: 101,
      customer: 'مهسا کاظمی',
      subject: 'عدم همگام‌سازی فاکتور ماهانه در پنل سازمانی',
      priority: 'فوری',
      status: 'open',
      messages: [
        { from: 'customer', text: 'سلام وقت بخیر، فاکتور آذرماه ما هنوز در بخش مالی نمایش داده نشده است.' },
        { from: 'agent', text: `سلام خانم کاظمی عزیز؛ واحد مالی ${brand} در حال بررسی تراکنش شماست.` },
      ],
    },
    {
      id: 102,
      customer: 'کیوان شریفی',
      subject: 'درخواست کلید API اختصاصی برای وب‌هوک',
      priority: 'عادی',
      status: 'open',
      messages: [
        { from: 'customer', text: 'لطفاً دسترسی محیط Sandbox را برای تیم فنی ما فعال بفرمایید.' },
      ],
    },
    {
      id: 103,
      customer: 'الناز رحیمی',
      subject: 'تایید ارتقای اشتراک سالانهٔ ۲۰ کاربره',
      priority: 'عادی',
      status: 'resolved',
      messages: [
        { from: 'customer', text: 'پرداخت انجام شد، ممنون از سرعت پشتیبانی عالی شما!' },
      ],
    },
  ]);

  const visible = tickets.filter((t) => filter === 'all' || t.status === filter);
  const activeTicket = tickets.find((t) => t.id === selectedId) || visible[0] || tickets[0];

  const sendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim() || !activeTicket) return;
    setTickets((prev) =>
      prev.map((t) =>
        t.id === activeTicket.id
          ? { ...t, messages: [...t.messages, { from: 'agent', text: replyText.trim() }] }
          : t
      )
    );
    setReplyText('');
  };

  const toggleResolved = (id) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'resolved' ? 'open' : 'resolved' } : t
      )
    );
  };

  return (
    <div className="tpl-app">
      <div className="tpl-gos-header tpl-gos-panel">
        <div className="tpl-brand-row">
          <IconBadge tone="amber" size="sm">
            <IconTicket size={18} />
          </IconBadge>
          <div>
            <strong>مرکز پشتیبانی و تیکتینگ {brand}</strong>
            <span className="tpl-muted">پاسخگویی زنده، اولویت‌بندی و مدیریت رضایت مشتریان</span>
          </div>
        </div>
        <div className="tpl-seg">
          {[
            { id: 'all', label: `همه (${toFaNum(tickets.length)})` },
            { id: 'open', label: `باز (${toFaNum(tickets.filter((t) => t.status === 'open').length)})` },
            { id: 'resolved', label: 'حل‌شده ✓' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              className="tpl-seg-btn"
              data-active={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-main-split">
        <div className="tpl-subcard tpl-stack">
          <strong>فهرست تیکت‌ها (برای مشاهده کلیک کنید)</strong>
          {visible.map((t) => (
            <button
              key={t.id}
              type="button"
              className="tpl-select-box"
              data-active={activeTicket?.id === t.id}
              onClick={() => setSelectedId(t.id)}
            >
              <div className="tpl-row-between" style={{ width: '100%' }}>
                <strong>
                  #{toFaNum(t.id)} · {t.customer}
                </strong>
                <span className={t.status === 'resolved' ? 'tpl-pill-ok' : 'tpl-pill-warn'}>
                  {t.status === 'resolved' ? 'حل‌شده ✓' : t.priority}
                </span>
              </div>
              <span>{t.subject}</span>
            </button>
          ))}
        </div>

        {activeTicket && (
          <div className="tpl-subcard tpl-stack">
            <div className="tpl-row-between">
              <strong>{activeTicket.subject}</strong>
              <button
                type="button"
                className="tpl-btn"
                onClick={() => toggleResolved(activeTicket.id)}
              >
                {activeTicket.status === 'resolved' ? 'بازگشایی تیکت' : 'علامت به‌عنوان حل‌شده ✓'}
              </button>
            </div>

            <div className="tpl-chat-feed">
              {activeTicket.messages.map((m, idx) => (
                <div key={idx} className={`tpl-bubble ${m.from === 'agent' ? 'user' : 'assistant'}`}>
                  <small style={{ display: 'block', opacity: 0.78, marginBottom: 3 }}>
                    {m.from === 'agent' ? `پشتیبان ${brand}` : activeTicket.customer}
                  </small>
                  {m.text}
                </div>
              ))}
            </div>

            <form className="tpl-chat-bar" onSubmit={sendReply}>
              <input
                className="tpl-input"
                placeholder="پاسخ رسمی پشتیبانی را بنویسید..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
              />
              <button type="submit" className="tpl-btn tpl-btn-primary">
                <IconSend size={15} />
                <span>ارسال پاسخ</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   10. NEW: Online Course & LMS Video Player Live App
   ============================================================================ */
function LmsCourseLiveApp({ brand }) {
  const [activeLessonId, setActiveLessonId] = useState(2);
  const [doneIds, setDoneIds] = useState([1, 2]);
  const [noteInput, setNoteInput] = useState('');
  const [notes, setNotes] = useState([
    'نکتهٔ جلسه ۱: همیشه برای انیمیشن منوها از --ease-out زیر ۲۰۰ میلی‌ثانیه استفاده شود.',
  ]);

  const lessons = [
    { id: 1, title: '۱. مبانی هندسهٔ شیشه‌ای و کنتراست خوانا', dur: '۱۲:۴۰', summary: 'تنظیم اصولی backdrop-filter، لبهٔ بازتابی ۱ پیکسلی و تست کنتراست.' },
    { id: 2, title: '۲. فرمول طلایی گوشه‌های هم‌مرکز تودرتو', dur: '۱۶:۱۵', summary: 'محاسبهٔ شعاع کارت بیرونی و دکمهٔ داخلی بدون شکستگی بصری.' },
    { id: 3, title: '۳. معماری راست‌به‌چپ فارسی و اعداد هم‌عرض', dur: '۱۹:۰۰', summary: 'کاربرد ویژگی‌های منطقی CSS، ایزوله‌سازی <bdi> و tabular-nums.' },
    { id: 4, title: '۴. بهینه‌سازی ۶۰ و ۱۲۰ فریم در موبایل', dur: '۱۴:۲۰', summary: 'اجرای انیمیشن روی ترد Compositor و پرهیز از پرش چیدمان.' },
  ];

  const currentLesson = lessons.find((l) => l.id === activeLessonId) || lessons[0];
  const pct = Math.round((doneIds.length / lessons.length) * 100);

  const toggleLessonDone = (id) => {
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const addNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setNotes((prev) => [noteInput.trim(), ...prev]);
    setNoteInput('');
  };

  return (
    <div className="tpl-app">
      <div className="tpl-gos-header tpl-gos-panel">
        <div className="tpl-brand-row">
          <IconBadge tone="violet" size="sm">
            <IconGraduation size={18} />
          </IconBadge>
          <div>
            <strong>آکادمی تخصصی {brand}</strong>
            <span className="tpl-muted">دورهٔ جامع مهندسی رابط کاربری مدرن و سیستم دیزاین</span>
          </div>
        </div>
        <span className="tpl-pill-ok">پیشرفت شما: {toFaNum(pct)}٪</span>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="tpl-main-split">
        <div className="tpl-subcard tpl-stack">
          <div className="tpl-video-stage">
            <button
              type="button"
              className="play-circle optical"
              onClick={() => toggleLessonDone(currentLesson.id)}
              title="پخش / ثبت تکمیل این جلسه"
            >
              <IconPlay size={18} />
            </button>
            <strong>{currentLesson.title}</strong>
            <span className="tpl-muted">{currentLesson.summary}</span>
            <button
              type="button"
              className="tpl-btn tpl-btn-primary"
              onClick={() => toggleLessonDone(currentLesson.id)}
            >
              <IconCheck size={15} />
              <span>
                {doneIds.includes(currentLesson.id)
                  ? 'تکمیل‌شده ✓ (لغو وضعیت)'
                  : 'علامت زدن این جلسه به‌عنوان تکمیل‌شده'}
              </span>
            </button>
          </div>

          <form className="tpl-chat-bar" onSubmit={addNote}>
            <input
              className="tpl-input"
              placeholder="ثبت یادداشت شخصی از این جلسه..."
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
            />
            <button type="submit" className="tpl-btn">
              + ذخیره نکته
            </button>
          </form>
          {notes.map((n, i) => (
            <div key={i} className="tpl-summary-line">
              <span>{n}</span>
            </div>
          ))}
        </div>

        <div className="tpl-subcard tpl-stack">
          <strong>سرفصل جلسات دوره ({toFaNum(doneIds.length)} از {toFaNum(lessons.length)})</strong>
          {lessons.map((ls) => {
            const done = doneIds.includes(ls.id);
            return (
              <button
                key={ls.id}
                type="button"
                className="tpl-select-box"
                data-active={activeLessonId === ls.id}
                onClick={() => setActiveLessonId(ls.id)}
              >
                <div className="tpl-row-between" style={{ width: '100%' }}>
                  <strong>{ls.title}</strong>
                  <small>{done ? '✓ دیده شد' : ls.dur}</small>
                </div>
                <span>مدت زمان: {ls.dur}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   11. NEW: Wellness Habit Tracker & Live Pomodoro Focus Timer App
   ============================================================================ */
function WellnessTrackerLiveApp({ brand }) {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [waterGlasses, setWaterGlasses] = useState(5);
  const [habits, setHabits] = useState([
    { id: 1, title: '۹۰ دقیقه کار عمیق بدون شبکه‌های اجتماعی', done: true },
    { id: 2, title: '۳۰ دقیقه پیاده‌روی یا نرمش روزانه', done: true },
    { id: 3, title: 'مطالعهٔ ۲۰ دقیقه مستندات فنی', done: false },
    { id: 4, title: 'ثبت گزارش دستاوردهای پایان روز', done: false },
  ]);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const toggleHabit = (id) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h)));
  };

  return (
    <div className="tpl-app">
      <div className="tpl-gos-header tpl-gos-panel">
        <div className="tpl-brand-row">
          <IconBadge tone="rose" size="sm">
            <IconHeartPulse size={18} />
          </IconBadge>
          <div>
            <strong>دستیار تمرکز و سلامت {brand}</strong>
            <span className="tpl-muted">تایمر پومودورو با اعداد هم‌عرض بدون لرزش و پیگیری عادت‌ها</span>
          </div>
        </div>
        <span className="tpl-pill-ok">
          {toFaNum(habits.filter((h) => h.done).length)} از {toFaNum(habits.length)} عادت امروز ✓
        </span>
      </div>

      <div className="tpl-main-split">
        <div className="tpl-gos-panel tpl-stack" style={{ textAlign: 'center', alignItems: 'center' }}>
          <span className="tpl-muted">تایمر نشست تمرکز عمیق (پومودورو)</span>
          <div className="tpl-pomodoro-clock" dir="ltr">
            {toFaNum(mins)}:{toFaNum(secs)}
          </div>
          <div className="tpl-chat-bar" style={{ justifyContent: 'center' }}>
            <button
              type="button"
              className="tpl-btn tpl-btn-primary"
              onClick={() => setRunning((r) => !r)}
            >
              <IconClock size={15} />
              <span>{running ? 'توقف موقت تایمر' : 'شروع نشست تمرکز'}</span>
            </button>
            <button
              type="button"
              className="tpl-btn"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(25 * 60);
              }}
            >
              بازنشانی ۲۵:۰۰
            </button>
          </div>

          <div className="tpl-summary-line" style={{ width: '100%', alignItems: 'center' }}>
            <span>آبرسانی امروز: {toFaNum(waterGlasses)} از ۸ لیوان</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="tpl-btn"
                onClick={() => setWaterGlasses((w) => Math.max(0, w - 1))}
              >
                −
              </button>
              <button
                type="button"
                className="tpl-btn tpl-btn-primary"
                onClick={() => setWaterGlasses((w) => Math.min(12, w + 1))}
              >
                + لیوان
              </button>
            </div>
          </div>
        </div>

        <div className="tpl-subcard tpl-stack">
          <strong>چک‌لیست عادت‌های روزانه (برای ثبت لمس کنید)</strong>
          {habits.map((h) => (
            <button
              key={h.id}
              type="button"
              className="tpl-gos-switch-card"
              data-on={h.done}
              onClick={() => toggleHabit(h.id)}
            >
              <strong>{h.title}</strong>
              <span className="tpl-gos-pill">{h.done ? 'انجام شد ✓' : 'در انتظار'}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Main Studio View: 12 Live Templates + Brand Customizer + Mobile-First Controls
   ============================================================================ */
export function TemplateStudioView({ onOpenSkill, initialTemplateId, onNotify }) {
  const [activeTemplateId, setActiveTemplateId] = useState(
    initialTemplateId || LIVE_TEMPLATES[0].id
  );
  const [brandName, setBrandName] = useState('اسکیل‌پرو');
  const [paletteId, setPaletteId] = useState('indigo');
  const [radiusId, setRadiusId] = useState('balanced');
  const [previewDark, setPreviewDark] = useState(true);
  const [viewport, setViewport] = useState('desktop');
  const [fullscreen, setFullscreen] = useState(false);
  const [studioMode, setStudioMode] = useState('live'); // 'live' | 'sandbox' | 'react' | 'prompt'
  const [mobileCustomizerOpen, setMobileCustomizerOpen] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [copiedType, setCopiedType] = useState('');

  useEffect(() => {
    if (initialTemplateId) {
      setActiveTemplateId(initialTemplateId);
      setStudioMode('live');
    }
  }, [initialTemplateId]);

  const activeTemplate =
    LIVE_TEMPLATES.find((t) => t.id === activeTemplateId) || LIVE_TEMPLATES[0];
  const palette = BRAND_PALETTES.find((p) => p.id === paletteId) || BRAND_PALETTES[0];
  const radius = RADIUS_PRESETS.find((r) => r.id === radiusId) || RADIUS_PRESETS[1];
  const displayBrand = brandName.trim() || 'اسکیل‌پرو';

  const [sandboxHtml, setSandboxHtml] = useState(() =>
    buildStandaloneTemplateHtml(LIVE_TEMPLATES[0].id, {
      brandName: 'اسکیل‌پرو',
      accent: BRAND_PALETTES[0].hex,
      outerRadius: RADIUS_PRESETS[1].outer,
      dark: true,
    })
  );

  const reactCode = buildReactComponentCode(activeTemplateId, {
    brandName: displayBrand,
    accent: palette.hex,
    outerRadius: radius.outer,
  });

  useEffect(() => {
    setSandboxHtml(
      buildStandaloneTemplateHtml(activeTemplateId, {
        brandName: displayBrand,
        accent: palette.hex,
        outerRadius: radius.outer,
        dark: previewDark,
      })
    );
  }, [activeTemplateId, displayBrand, palette.hex, radius.outer, previewDark]);

  const handleDownloadHtml = () => {
    const blob = new Blob([sandboxHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skill-pro-${activeTemplateId}.html`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify?.(`فایل مستقل ${activeTemplate.title} دانلود شد`);
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopiedType(key);
    onNotify?.('کد قالب شیشه‌ای در کلیپ‌بورد کپی شد');
    setTimeout(() => setCopiedType(''), 1600);
  };

  return (
    <div className="stack-lg">
      <SectionGuide sectionKey="studio" />

      {/* 1. Mobile-Friendly Snap Carousel / Grid of 9 Live Glass Templates */}
      <section className="surface-card studio-picker-section">
        <div className="studio-top-intro">
          <div className="brand-inline-editor">
            <IconBadge tone="indigo" size="xs">
              <IconWand size={15} />
            </IconBadge>
            <label htmlFor="studio-brand-input">نام برند شما در قالب‌ها و خروجی کد:</label>
            <input
              id="studio-brand-input"
              type="text"
              className="text-input brand-mini-input"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="مثلاً دیجی‌نوا یا کلینیک سپید..."
            />
          </div>

          <div className="studio-quick-export">
            <button
              type="button"
              className="btn btn-with-icon"
              onClick={() => copyToClipboard(reactCode, 'react')}
            >
              {copiedType === 'react' ? <IconCheck size={15} /> : <IconCopy size={15} />}
              <span>{copiedType === 'react' ? 'کد شیشه‌ای React کپی شد ✓' : 'کپی کد شیشه‌ای React'}</span>
            </button>
            <button
              type="button"
              className="btn btn-primary btn-with-icon"
              onClick={handleDownloadHtml}
            >
              <IconDownload size={15} />
              <span>دانلود فایل مستقل (.html)</span>
            </button>
          </div>
        </div>

        <div className="mobile-swipe-hint">
          <span>۱۲ قالب شیشه‌ای زنده — روی موبایل به چپ و راست بکشید:</span>
        </div>

        <div className="template-cards-strip" role="listbox" aria-label="انتخاب قالب زنده">
          {LIVE_TEMPLATES.map((tpl) => {
            const IconComp = getTemplateIcon(tpl.id);
            const active = tpl.id === activeTemplateId;
            return (
              <button
                key={tpl.id}
                type="button"
                role="option"
                aria-selected={active}
                className="template-select-card"
                data-active={active}
                onClick={() => setActiveTemplateId(tpl.id)}
              >
                <div className="template-select-head">
                  <IconBadge tone={tpl.tone} size="sm">
                    <IconComp size={18} />
                  </IconBadge>
                  <span className="template-select-badge">{tpl.badge}</span>
                </div>
                <strong>{tpl.title}</strong>
                <span>{tpl.shortDesc}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Studio Control Bar + Live Running Viewport */}
      <section className={`surface-card studio-workbench ${fullscreen ? 'is-fullscreen' : ''}`}>
        <div className="studio-toolbar">
          <div className="segmented studio-mode-seg" role="tablist" aria-label="حالت نمایش استودیو">
            <button
              type="button"
              className="seg-btn"
              data-active={studioMode === 'live'}
              onClick={() => setStudioMode('live')}
            >
              <IconSparkles size={14} />
              <span>اجرای زنده</span>
            </button>
            <button
              type="button"
              className="seg-btn"
              data-active={studioMode === 'sandbox'}
              onClick={() => setStudioMode('sandbox')}
            >
              <IconCode size={14} />
              <span>ویرایشگر HTML</span>
            </button>
            <button
              type="button"
              className="seg-btn"
              data-active={studioMode === 'react'}
              onClick={() => setStudioMode('react')}
            >
              <IconLayers size={14} />
              <span>کد React</span>
            </button>
            <button
              type="button"
              className="seg-btn"
              data-active={studioMode === 'prompt'}
              onClick={() => setStudioMode('prompt')}
            >
              <IconWand size={14} />
              <span>پرامپت AI</span>
            </button>
          </div>

          <button
            type="button"
            className="btn btn-sm mobile-customizer-toggle"
            data-active={mobileCustomizerOpen}
            onClick={() => setMobileCustomizerOpen((o) => !o)}
          >
            <IconSliders size={15} />
            <span>{mobileCustomizerOpen ? 'بستن تنظیمات ظاهر' : 'شخصی‌سازی رنگ، شیشه و قاب'}</span>
          </button>

          <div className={`studio-customizers ${mobileCustomizerOpen ? 'is-open' : ''}`}>
            <div className="option-pill-group">
              <span className="option-micro-lbl">رنگ برند:</span>
              <div className="swatch-group" role="group" aria-label="رنگ برند قالب">
                {BRAND_PALETTES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="color-swatch"
                    style={{ '--swatch': p.hex }}
                    data-active={paletteId === p.id}
                    onClick={() => setPaletteId(p.id)}
                    title={`رنگ برند: ${p.label}`}
                    aria-label={p.label}
                  />
                ))}
              </div>
            </div>

            <div className="option-pill-group">
              <span className="option-micro-lbl">گوشه‌ها:</span>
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

            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setPreviewDark((d) => !d)}
              title="تغییر تم شیشه‌ای روشن/تاریک قالب"
            >
              {previewDark ? <IconSun size={15} /> : <IconMoon size={15} />}
              <span>{previewDark ? 'شیشهٔ روشن' : 'شیشهٔ تاریک'}</span>
            </button>

            <div className="segmented" aria-label="قاب نمایشگر">
              <button
                type="button"
                className="seg-btn"
                data-active={viewport === 'desktop'}
                onClick={() => setViewport('desktop')}
                title="نمای دسکتاپ"
              >
                <IconDesktop size={15} />
              </button>
              <button
                type="button"
                className="seg-btn"
                data-active={viewport === 'tablet'}
                onClick={() => setViewport('tablet')}
                title="نمای تبلت (۷۶۸px)"
              >
                <IconTablet size={15} />
              </button>
              <button
                type="button"
                className="seg-btn"
                data-active={viewport === 'mobile'}
                onClick={() => setViewport('mobile')}
                title="نمای موبایل (۳۹۰px)"
              >
                <IconSmartphone size={15} />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setResetKey((k) => k + 1)}
              title="بازنشانی داده‌های قالب"
            >
              <IconRefresh size={14} />
            </button>

            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setFullscreen((f) => !f)}
              title="حالت تمام‌صفحه"
            >
              {fullscreen ? <IconX size={15} /> : <IconMaximize size={15} />}
            </button>
          </div>
        </div>

        {/* Contextual Usage Micro-Guide for Active Template */}
        <div className="template-usage-bar">
          <IconHelp size={16} />
          <span>
            <strong>راهنمای کار با این قالب: </strong>
            {activeTemplate.usageHint}
          </span>
        </div>

        {/* Mode 1: Interactive React Live App */}
        {studioMode === 'live' && (
          <div className="studio-stage-bg">
            <div
              key={`${activeTemplateId}-${resetKey}`}
              className={`studio-device-frame vp-${viewport}`}
              data-tpl-theme={previewDark ? 'dark' : 'light'}
              style={{
                '--tpl-accent': palette.hex,
                '--tpl-accent-soft': palette.soft,
                '--tpl-r-outer': `${radius.outer}px`,
                '--tpl-r-inner': `${radius.inner}px`,
              }}
            >
              <div className="browser-chrome">
                <div className="browser-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="browser-url" dir="ltr">
                  https://app.skill-pro.ir/{activeTemplateId}
                </div>
                <span className="browser-live-tag">اجرای زنده ●</span>
              </div>

              <div className="studio-canvas-body">
                {activeTemplateId === 'glass-os-dashboard' && <GlassOsLiveApp brand={displayBrand} />}
                {activeTemplateId === 'fintech-dashboard' && <FintechLiveApp brand={displayBrand} />}
                {activeTemplateId === 'ecommerce-store' && <EcommerceLiveApp brand={displayBrand} />}
                {activeTemplateId === 'booking-system' && <BookingLiveApp brand={displayBrand} />}
                {activeTemplateId === 'smart-bio' && <SmartBioLiveApp brand={displayBrand} />}
                {activeTemplateId === 'ai-workspace' && <AiWorkspaceLiveApp brand={displayBrand} />}
                {activeTemplateId === 'kanban-board' && <KanbanLiveApp brand={displayBrand} />}
                {activeTemplateId === 'saas-landing' && <SaasLandingLiveApp brand={displayBrand} />}
                {activeTemplateId === 'auth-otp' && <AuthOtpLiveApp brand={displayBrand} />}
                {activeTemplateId === 'helpdesk-crm' && <HelpdeskLiveApp brand={displayBrand} />}
                {activeTemplateId === 'lms-course-player' && <LmsCourseLiveApp brand={displayBrand} />}
                {activeTemplateId === 'wellness-tracker' && <WellnessTrackerLiveApp brand={displayBrand} />}
              </div>
            </div>
          </div>
        )}

        {/* Mode 2: Live Editable HTML/CSS/JS Browser Sandbox */}
        {studioMode === 'sandbox' && (
          <div className="sandbox-split-grid">
            <div className="sandbox-editor-col">
              <div className="sandbox-pane-head">
                <strong>ویرایشگر زندهٔ کد (HTML + CSS + JS)</strong>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => copyToClipboard(sandboxHtml, 'html')}
                >
                  {copiedType === 'html' ? 'کپی شد ✓' : 'کپی کل کد HTML'}
                </button>
              </div>
              <textarea
                className="code-textarea sandbox-textarea"
                dir="ltr"
                spellCheck={false}
                value={sandboxHtml}
                onChange={(e) => setSandboxHtml(e.target.value)}
              />
            </div>

            <div className="sandbox-preview-col">
              <div className="sandbox-pane-head">
                <strong>پیش‌نمایش آنی داخل مرورگر</strong>
                <button type="button" className="btn btn-sm btn-primary" onClick={handleDownloadHtml}>
                  دانلود فایل (.html)
                </button>
              </div>
              <iframe
                title={`پیش‌نمایش زنده ${activeTemplate.title}`}
                className="sandbox-iframe"
                sandbox="allow-scripts"
                srcDoc={sandboxHtml}
              />
            </div>
          </div>
        )}

        {/* Mode 3: Production React + Tailwind Component Code */}
        {studioMode === 'react' && (
          <div className="stack-md">
            <div className="sandbox-pane-head">
              <strong>کامپوننت آمادهٔ React + Tailwind با نام برند «{displayBrand}»</strong>
              <button
                type="button"
                className="btn btn-primary btn-sm btn-with-icon"
                onClick={() => copyToClipboard(reactCode, 'reactPane')}
              >
                {copiedType === 'reactPane' ? <IconCheck size={14} /> : <IconCopy size={14} />}
                <span>{copiedType === 'reactPane' ? 'کپی شد ✓' : 'کپی کامپوننت JSX'}</span>
              </button>
            </div>
            <pre className="code-block" dir="ltr">
              <code>{reactCode}</code>
            </pre>
          </div>
        )}

        {/* Mode 4: Ready-to-Paste AI Prompt + Applied Skills */}
        {studioMode === 'prompt' && (
          <div className="prompt-ready-box stack-md">
            <div className="info-callout">
              <strong>ساخت خودکار همین قالب در پروژهٔ شما با ایجنت هوش مصنوعی</strong>
              <p>
                پس از نصب اسکیل‌پرو با دستور{' '}
                <code dir="ltr">npx skills add https://github.com/rahmaniho/Skill-pro</code>، پرامپت زیر را در
                Claude Code، Cursor یا Copilot کپی کنید:
              </p>
            </div>

            <div className="prompt-text-card">
              <p>{activeTemplate.aiPrompt}</p>
              <button
                type="button"
                className="btn btn-primary btn-with-icon"
                onClick={() => copyToClipboard(activeTemplate.aiPrompt, 'prompt')}
              >
                {copiedType === 'prompt' ? <IconCheck size={15} /> : <IconCopy size={15} />}
                <span>{copiedType === 'prompt' ? 'پرامپت کپی شد ✓' : 'کپی پرامپت آماده'}</span>
              </button>
            </div>

            <div className="applied-skills-row">
              <span>مهارت‌های اسکیل‌پرو به‌کاررفته در این قالب (کلیک برای مطالعهٔ راهنما):</span>
              {activeTemplate.skillsUsed.map((sk) => (
                <button
                  key={sk}
                  type="button"
                  className="skill-tag skill-tag-btn"
                  dir="ltr"
                  onClick={() => onOpenSkill(sk)}
                >
                  /{sk}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
