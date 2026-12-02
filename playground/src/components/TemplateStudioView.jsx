import React, { useState, useEffect } from 'react';
import {
  BRAND_PALETTES,
  RADIUS_PRESETS,
  LIVE_TEMPLATES,
  buildStandaloneTemplateHtml,
} from '../data/liveTemplates.js';
import { toFaNum } from '../utils/fa.js';
import {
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
  IconSun,
  IconMoon,
  IconRefresh,
  IconX,
} from './Icons.jsx';

function getTemplateIcon(id) {
  switch (id) {
    case 'fintech-dashboard':
      return IconGauge;
    case 'ecommerce-store':
      return IconCart;
    case 'ai-workspace':
      return IconMessage;
    case 'kanban-board':
      return IconKanban;
    case 'saas-landing':
      return IconLayers;
    case 'auth-otp':
      return IconLock;
    default:
      return IconSparkles;
  }
}

/* ============================================================================
   1. Fintech & SaaS Analytics Live App
   ============================================================================ */
function FintechLiveApp() {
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
          <span className="tpl-eyebrow">پنل مدیریت یکپارچه</span>
          <h3>داشبورد مالی و رشد محصول</h3>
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
          <span>تیم‌های فعال</span>
          <strong>{toFaNum(1284)}</strong>
          <small className="up">+۴۲ تیم جدید این هفته</small>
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
            <span>ماه انتخابی: {months[activeMonth].name} ({toFaNum(months[activeMonth].val)}٪ هدف)</span>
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
   2. Modern E-Commerce & Slide-Over Cart Live App
   ============================================================================ */
const STORE_PRODUCTS = [
  { id: 'p1', name: 'هدفون استودیویی نویزکنسلینگ', cat: 'audio', price: 6450000, tag: 'پرفروش' },
  { id: 'p2', name: 'کیبورد مکانیکی بی‌سیم آلومینیومی', cat: 'desk', price: 5200000, tag: 'جدید' },
  { id: 'p3', name: 'استند مغناطیسی لپ‌تاپ و تبلت', cat: 'desk', price: 1950000, tag: 'اقتصادی' },
  { id: 'p4', name: 'میکروفون پادکست یواس‌بی-سی', cat: 'audio', price: 4100000, tag: 'حرفه‌ای' },
];

function EcommerceLiveApp() {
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
          <span className="tpl-eyebrow">فروشگاه دیجیتال اسکیل‌پرو</span>
          <h3>تجهیزات حرفه‌ای میزکار و استودیو</h3>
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
          { id: 'all', label: 'همهٔ محصولات' },
          { id: 'audio', label: 'تجهیزات صوتی' },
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
        {visibleProducts.map((p) => (
          <div key={p.id} className="tpl-product-card">
            <div className="tpl-product-visual">
              <span className="tpl-tag">{p.tag}</span>
              <div className="tpl-product-glyph">{p.cat === 'audio' ? '🎧' : '⌨️'}</div>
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
        ))}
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
                <strong>سفارش شما با موفقیت ثبت شد! ✓</strong>
                <p>کد رهگیری مرسوله به شماره همراه شما پیامک شد.</p>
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
                    اعمال کد
                  </button>
                </div>
                {discountApplied && (
                  <small className="up">کد PRO20 اعمال شد (۲۰٪ تخفیف ویژه!)</small>
                )}

                <div className="tpl-cart-total">
                  <span>مبلغ قابل پرداخت:</span>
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
                  تکمیل و پرداخت آنلاین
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
   3. AI Workspace & Chat Assistant Live App
   ============================================================================ */
const QUICK_PROMPTS = [
  'بهترین زمان و منحنی برای باز شدن مودال چیست؟',
  'چطور مشکل به‌هم‌ریختگی ایمیل در متن فارسی را حل کنم؟',
  'پالت استاندارد تم تاریک چند سطح دارد؟',
];

function AiWorkspaceLiveApp() {
  const [model, setModel] = useState('طراح ارشد رابط');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'سلام! من دستیار طراحی و مهندسی اسکیل‌پرو هستم. یکی از سوالات آمادهٔ زیر را بزنید یا سوال خودتان را بپرسید.',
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
        'برای مودال‌ها و دیالوگ‌ها از شروع scale(0.95) همراه با opacity: 0 و زمان ۲۰۰ تا ۲۴۰ میلی‌ثانیه استفاده کنید تا حس پرش صفر مطلق ایجاد نشود.';
      code = '.dialog[data-starting-style] {\n  opacity: 0;\n  transform: scale(0.95);\n}';
    } else if (q.includes('فارسی') || q.includes('ایمیل')) {
      reply =
        'در متون فارسی، رشته‌های چپ‌به‌راست مثل ایمیل، شماره تلفن و مسیر فایل را حتماً داخل تگ <bdi dir="ltr"> ایزوله کنید تا پرانتزها و علامت + جابه‌جا نشوند.';
      code = '<p>ارسال به <bdi dir="ltr">info@skill-pro.ir</bdi></p>';
    } else if (q.includes('تاریک')) {
      reply =
        'در تم تاریک به‌جای مشکی مطلق #000 و سایهٔ سفید، از ۴ سطح روشنایی پس‌زمینه و حاشیهٔ نیمه‌شفاف rgba(255,255,255,0.08) بهره ببرید.';
      code = '--bg-canvas: #0b0e14;\n--bg-surface-1: #111620;\n--border-subtle: rgba(255, 255, 255, 0.08);';
    }

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: q },
      { role: 'assistant', text: `[مدل: ${model}] — ${reply}`, code },
    ]);
    setInput('');
  };

  return (
    <div className="tpl-app">
      <div className="tpl-header-row">
        <div>
          <span className="tpl-eyebrow">میزکار هوشمند تیم محصول</span>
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
          <button
            key={qp}
            type="button"
            className="tpl-chip"
            onClick={() => sendPrompt(qp)}
          >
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
          placeholder="سوال خود را بنویسید و Enter بزنید..."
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
   4. Kanban Task & Project Board Live App
   ============================================================================ */
function KanbanLiveApp() {
  const [taskText, setTaskText] = useState('');
  const [priority, setPriority] = useState('فوری');
  const [tasks, setTasks] = useState([
    { id: 1, title: 'طراحی سیستم آیکون‌های راست‌به‌چپ', col: 'todo', prio: 'فوری' },
    { id: 2, title: 'اتصال درگاه پرداخت و صفحهٔ تسویه', col: 'doing', prio: 'فوری' },
    { id: 3, title: 'ممیزی سرعت لود فونت وزیرمتن', col: 'done', prio: 'عادی' },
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
          <span className="tpl-eyebrow">مدیریت چابک اسپرینت</span>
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
   5. SaaS Startup Landing & Dynamic Pricing Live App
   ============================================================================ */
function SaasLandingLiveApp() {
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
      a: 'کاملاً! مابه‌التفاوت اعتبار باقی‌مانده به صورت خودکار و شفاف در حساب شما منظور می‌گردد.',
    },
  ];

  return (
    <div className="tpl-app">
      <div className="tpl-landing-hero">
        <span className="tpl-eyebrow">نسخهٔ جدید ۱۴۰۵ منتشر شد</span>
        <h3>ابزار یکپارچهٔ رشد و مدیریت تیم‌های محصول</h3>
        <p>سرعت استقرار خود را ۳ برابر کنید؛ بدون پیچیدگی فنی و با تجربهٔ کاربری کاملاً بومی.</p>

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
              <button
                type="button"
                className={`tpl-btn ${pl.featured ? 'tpl-btn-primary' : ''}`}
              >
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
   6. Auth & Two-Step OTP Flow Live App
   ============================================================================ */
function AuthOtpLiveApp() {
  const [step, setStep] = useState('phone'); // 'phone' | 'otp' | 'done'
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
            <span className="tpl-eyebrow">ورود امن به حساب کاربری</span>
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
            <h3>کد ارسال‌شده به <bdi dir="ltr">{phone}</bdi></h3>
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
              تایید و ورود به میزکار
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
            <p className="tpl-muted">نشست امن شما با موفقیت روی این دستگاه فعال گردید.</p>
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
   Main Studio View: Multi-Template Runner + Visual Customizer + Live Code Sandbox
   ============================================================================ */
export function TemplateStudioView({ onOpenSkill }) {
  const [activeTemplateId, setActiveTemplateId] = useState(LIVE_TEMPLATES[0].id);
  const [paletteId, setPaletteId] = useState('indigo');
  const [radiusId, setRadiusId] = useState('balanced');
  const [previewDark, setPreviewDark] = useState(true);
  const [viewport, setViewport] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
  const [fullscreen, setFullscreen] = useState(false);
  const [studioMode, setStudioMode] = useState('live'); // 'live' | 'sandbox' | 'prompt'
  const [resetKey, setResetKey] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const activeTemplate =
    LIVE_TEMPLATES.find((t) => t.id === activeTemplateId) || LIVE_TEMPLATES[0];
  const palette = BRAND_PALETTES.find((p) => p.id === paletteId) || BRAND_PALETTES[0];
  const radius = RADIUS_PRESETS.find((r) => r.id === radiusId) || RADIUS_PRESETS[1];

  const [sandboxHtml, setSandboxHtml] = useState(() =>
    buildStandaloneTemplateHtml(LIVE_TEMPLATES[0].id, {
      accent: BRAND_PALETTES[0].hex,
      outerRadius: RADIUS_PRESETS[1].outer,
      dark: true,
    })
  );

  useEffect(() => {
    setSandboxHtml(
      buildStandaloneTemplateHtml(activeTemplateId, {
        accent: palette.hex,
        outerRadius: radius.outer,
        dark: previewDark,
      })
    );
  }, [activeTemplateId, palette.hex, radius.outer, previewDark]);

  const handleDownloadHtml = () => {
    const blob = new Blob([sandboxHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skill-pro-${activeTemplateId}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(sandboxHtml);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1600);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard?.writeText(activeTemplate.aiPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1600);
  };

  return (
    <div className="stack-lg">
      {/* 1. Easy Visual Template Selector Grid */}
      <section className="surface-card studio-picker-section">
        <div className="studio-top-intro">
          <div>
            <h2>استودیوی قالب‌های زنده و آمادهٔ اجرا</h2>
            <p>
              یک قالب را انتخاب کنید، رنگ و فرم گوشه‌ها را به سلیقهٔ خود تغییر دهید، زنده با آن کار کنید یا فایل
              کامل و مستقل آن را با یک کلیک دانلود نمایید.
            </p>
          </div>
          <div className="studio-quick-export">
            <button type="button" className="btn btn-with-icon" onClick={handleCopyCode}>
              {copiedCode ? <IconCheck size={15} /> : <IconCopy size={15} />}
              <span>{copiedCode ? 'کد کپی شد ✓' : 'کپی کد HTML کامل'}</span>
            </button>
            <button
              type="button"
              className="btn btn-primary btn-with-icon"
              onClick={handleDownloadHtml}
            >
              <IconDownload size={15} />
              <span>دانلود قالب آماده (.html)</span>
            </button>
          </div>
        </div>

        <div className="template-cards-strip">
          {LIVE_TEMPLATES.map((tpl) => {
            const IconComp = getTemplateIcon(tpl.id);
            const active = tpl.id === activeTemplateId;
            return (
              <button
                key={tpl.id}
                type="button"
                className="template-select-card"
                data-active={active}
                onClick={() => setActiveTemplateId(tpl.id)}
              >
                <div className="template-select-head">
                  <span className="template-select-icon">
                    <IconComp size={18} />
                  </span>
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
          {/* Mode Switcher */}
          <div className="segmented">
            <button
              type="button"
              className="seg-btn"
              data-active={studioMode === 'live'}
              onClick={() => setStudioMode('live')}
            >
              <IconSparkles size={14} />
              <span>اپلیکیشن تعاملی زنده</span>
            </button>
            <button
              type="button"
              className="seg-btn"
              data-active={studioMode === 'sandbox'}
              onClick={() => setStudioMode('sandbox')}
            >
              <IconCode size={14} />
              <span>ویرایشگر زندهٔ کد در مرورگر</span>
            </button>
            <button
              type="button"
              className="seg-btn"
              data-active={studioMode === 'prompt'}
              onClick={() => setStudioMode('prompt')}
            >
              <span>پرامپت هوش مصنوعی</span>
            </button>
          </div>

          {/* Zero-Code Visual Theme Customizer */}
          <div className="studio-customizers">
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

            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setPreviewDark((d) => !d)}
              title="تغییر تم روشن/تاریک قالب"
            >
              {previewDark ? <IconSun size={15} /> : <IconMoon size={15} />}
              <span>{previewDark ? 'روشن' : 'تاریک'}</span>
            </button>

            <div className="segmented">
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
                <span className="browser-live-tag">اجرای زنده</span>
              </div>

              <div className="studio-canvas-body">
                {activeTemplateId === 'fintech-dashboard' && <FintechLiveApp />}
                {activeTemplateId === 'ecommerce-store' && <EcommerceLiveApp />}
                {activeTemplateId === 'ai-workspace' && <AiWorkspaceLiveApp />}
                {activeTemplateId === 'kanban-board' && <KanbanLiveApp />}
                {activeTemplateId === 'saas-landing' && <SaasLandingLiveApp />}
                {activeTemplateId === 'auth-otp' && <AuthOtpLiveApp />}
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
                <span>هر تغییری بدهید بلافاصله در پیش‌نمایش روبه‌رو اجرا می‌شود</span>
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
                <strong>خروجی زنده داخل مرورگر (Iframe Sandbox)</strong>
                <button type="button" className="btn btn-sm" onClick={handleDownloadHtml}>
                  دانلود همین فایل (.html)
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

        {/* Mode 3: Ready-to-Paste AI Prompt + Applied Skills */}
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
                onClick={handleCopyPrompt}
              >
                {copiedPrompt ? <IconCheck size={15} /> : <IconCopy size={15} />}
                <span>{copiedPrompt ? 'پرامپت کپی شد ✓' : 'کپی پرامپت آماده'}</span>
              </button>
            </div>

            <div className="applied-skills-row">
              <span>مهارت‌های اسکیل‌پرو به‌کاررفته در این قالب:</span>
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
