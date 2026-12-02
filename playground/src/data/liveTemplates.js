// Complete Live Template Catalog & Standalone HTML/CSS/JS Sandbox Generator for Skill-pro Studio

export const BRAND_PALETTES = [
  { id: 'indigo', label: 'نیلی مدرن', hex: '#5c7cfa', soft: 'rgba(92, 124, 250, 0.15)' },
  { id: 'cyan', label: 'فیروزه‌ای', hex: '#06b6d4', soft: 'rgba(6, 182, 212, 0.15)' },
  { id: 'emerald', label: 'زمردی فین‌تک', hex: '#10b981', soft: 'rgba(16, 185, 129, 0.15)' },
  { id: 'violet', label: 'بنفش هوش مصنوعی', hex: '#8b5cf6', soft: 'rgba(139, 92, 246, 0.15)' },
  { id: 'amber', label: 'کهربایی گرم', hex: '#f59e0b', soft: 'rgba(245, 158, 11, 0.15)' },
  { id: 'rose', label: 'یاقوتی فروشگاهی', hex: '#f43f5e', soft: 'rgba(244, 63, 94, 0.15)' },
];

export const RADIUS_PRESETS = [
  { id: 'sharp', label: 'تیز (۸px)', outer: 10, inner: 6 },
  { id: 'balanced', label: 'استاندارد (۱۶px)', outer: 16, inner: 10 },
  { id: 'soft', label: 'نرم (۲۴px)', outer: 24, inner: 16 },
];

export const LIVE_TEMPLATES = [
  {
    id: 'fintech-dashboard',
    title: 'داشبورد مالی و فروش (SaaS)',
    shortDesc: 'کارت‌های KPI با اعداد هم‌عرض، نمودار درآمد، فیلتر تراکنش‌ها و ثبت رکورد جدید',
    badge: 'پرکاربردترین',
    skillsUsed: ['data-viz-and-dashboards', 'dark-mode-and-theming', 'rtl-and-i18n', 'forms-and-inputs'],
    aiPrompt:
      'با استفاده از مهارت‌های نصب‌شدهٔ اسکیل‌پرو (/data-viz-and-dashboards، /dark-mode-and-theming و /rtl-and-i18n)، یک داشبورد مدیریت مالی فارسی بساز که شامل ۴ کارت KPI با tabular-nums، نمودار میله‌ای تعاملی، فیلتر وضعیت تراکنش‌ها، ثبت تراکنش جدید بدون پرش چیدمان و حالت خالی استاندارد باشد.',
  },
  {
    id: 'ecommerce-store',
    title: 'فروشگاه مدرن و سبد خرید کشویی',
    shortDesc: 'ویترین محصول، فیلتر دسته، دراور کشویی سبد خرید، کد تخفیف و محاسبهٔ آنی',
    badge: 'فروشگاهی',
    skillsUsed: ['animate', 'buttons', 'polish', 'mobile-native'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/animate، /buttons و /polish)، یک فروشگاه آنلاین فارسی با کارت‌های محصول دارای شعاع هم‌مرکز، بازخورد فشاری scale(0.97)، سبد خرید کشویی با منحنی cubic-bezier(0.23, 1, 0.32, 1) و اعمال کد تخفیف بساز.',
  },
  {
    id: 'ai-workspace',
    title: 'میزکار چت هوش مصنوعی',
    shortDesc: 'رابط گفتگوی مدرن با تاریخچه، پیشنهادهای شروع سریع، سوییچ مدل و پاسخ زنده',
    badge: 'هوش مصنوعی',
    skillsUsed: ['command-menus', 'layout', 'rtl-and-i18n', 'accessibility-craft'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/layout، /command-menus و /rtl-and-i18n)، یک رابط چت هوش مصنوعی فارسی با سایدبار گفتگوها، چیپ‌های پرامپت آماده، ایزوله‌سازی کدهای انگلیسی با dir="ltr" و اسکرول نرم بساز.',
  },
  {
    id: 'kanban-board',
    title: 'مدیریت پروژه و برد کانبان',
    shortDesc: 'ستون‌های وضعیت، افزودن فوری تسک، جابه‌جایی سریع کارت‌ها و حذف ایمن نگه‌داشتنی',
    badge: 'بهره‌وری',
    skillsUsed: ['layout', 'buttons', 'break-ui', 'animate'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/layout، /buttons و /break-ui)، یک برد کانبان فارسی سه ستونه با قابلیت افزودن تسک، انتقال سریع بین ستون‌ها، مقاومت در برابر متن‌های طولانی (min-width: 0) و حذف ایمن بساز.',
  },
  {
    id: 'saas-landing',
    title: 'لندینگ‌پیج استارتاپ و تعرفه‌ها',
    shortDesc: 'بخش Hero متوازن، سوییچ تعرفهٔ ماهانه/سالانه، سوالات متداول و عضویت هوشمند',
    badge: 'مارکتینگ',
    skillsUsed: ['emil-design-eng', 'polish', 'forms-and-inputs', 'modern-web-motion'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/emil-design-eng، /polish و /forms-and-inputs)، یک لندینگ‌پیج فارسی استارتاپی با تیتر متوازن، سوییچ قیمت ماهانه/سالانه با تخفیف ۲۰٪، آکاردئون نرم سوالات متداول و فرم ایمیل با الگوی پاداش زودهنگام بساز.',
  },
  {
    id: 'auth-otp',
    title: 'ورود دو مرحله‌ای و تایید کد OTP',
    shortDesc: 'فرم موبایل/ایمیل، ورود خودکار کد ۴ رقمی چپ‌به‌راست، شمارشگر و دکمهٔ قفل‌شده',
    badge: 'احراز هویت',
    skillsUsed: ['forms-and-inputs', 'rtl-and-i18n', 'mobile-native', 'accessibility-craft'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/forms-and-inputs، /rtl-and-i18n و /mobile-native)، یک جریان ورود دو مرحله‌ای فارسی با فیلد موبایل (font-size: 16px، dir="ltr")، فیلد کد تایید OTP با autoComplete="one-time-code" و دکمهٔ بدون پرش عرض بساز.',
  },
];

export function buildStandaloneTemplateHtml(templateId, { accent = '#5c7cfa', outerRadius = 16, dark = true } = {}) {
  const innerRadius = Math.max(6, outerRadius - 6);
  const bg0 = dark ? '#0b0e14' : '#f4f6fa';
  const bg1 = dark ? '#121722' : '#ffffff';
  const bg2 = dark ? '#192030' : '#edf1f7';
  const text1 = dark ? '#f1f5f9' : '#0f172a';
  const text2 = dark ? '#9fb0c7' : '#475569';
  const border = dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.1)';

  const sharedHead = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>قالب زنده اسکیل‌پرو — ${templateId}</title>
  <style>
    :root {
      --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
      --accent: ${accent};
      --bg-0: ${bg0};
      --bg-1: ${bg1};
      --bg-2: ${bg2};
      --text-1: ${text1};
      --text-2: ${text2};
      --border: ${border};
      --r-out: ${outerRadius}px;
      --r-in: ${innerRadius}px;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100dvh;
      font-family: 'Vazirmatn', Tahoma, system-ui, sans-serif;
      background: var(--bg-0);
      color: var(--text-1);
      line-height: 1.65;
      padding: 24px;
    }
    .wrap { max-width: 980px; margin-inline: auto; display: flex; flex-direction: column; gap: 16px; }
    .card { background: var(--bg-1); border: 1px solid var(--border); border-radius: var(--r-out); padding: 18px; }
    .row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
    .kpi { background: var(--bg-2); border-radius: var(--r-in); padding: 14px; font-variant-numeric: tabular-nums; }
    .kpi strong { display: block; font-size: 1.4rem; color: var(--accent); }
    .btn {
      min-height: 40px; padding: 8px 16px; border-radius: var(--r-in);
      border: 1px solid var(--border); background: var(--bg-2); color: var(--text-1);
      font-family: inherit; font-weight: 700; cursor: pointer;
      transition: transform 140ms var(--ease-out), opacity 140ms var(--ease-out);
    }
    .btn:active { transform: scale(0.97); }
    .btn-primary { background: var(--accent); border-color: transparent; color: #fff; }
    input {
      min-height: 42px; padding: 8px 12px; border-radius: var(--r-in);
      border: 1px solid var(--border); background: var(--bg-2); color: var(--text-1);
      font-family: inherit; font-size: 16px;
    }
    .muted { color: var(--text-2); font-size: 0.88rem; }
    .list-item {
      display: flex; justify-content: space-between; align-items: center;
      padding: 11px 14px; background: var(--bg-2); border-radius: var(--r-in); margin-top: 8px;
      font-variant-numeric: tabular-nums;
    }
  </style>
</head>`;

  if (templateId === 'ecommerce-store') {
    return `${sharedHead}
<body>
  <div class="wrap">
    <header class="card row">
      <div>
        <h2 style="margin:0">فروشگاه مدرن اسکیل‌پرو</h2>
        <span class="muted">دارای شعاع هم‌مرکز و بازخورد لمسی scale(0.97)</span>
      </div>
      <button class="btn btn-primary" id="cartBtn">سبد خرید (<span id="count">0</span>)</button>
    </header>
    <div class="grid" id="products"></div>
    <div class="card" id="cartBox">
      <strong>جمع کل سبد خرید: <span id="total">۰</span> تومان</strong>
    </div>
  </div>
  <script>
    const items = [
      { name: 'هدفون استودیویی بی‌سیم', price: 4850000 },
      { name: 'کیبورد مکانیکی آلومینیومی', price: 6200000 },
      { name: 'ماوس ارگونومیک طراحی', price: 3150000 }
    ];
    let count = 0, sum = 0;
    const fmt = (n) => n.toLocaleString('fa-IR');
    const host = document.getElementById('products');
    items.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'card';
      el.innerHTML = '<h3>' + p.name + '</h3><p class="muted">' + fmt(p.price) + ' تومان</p><button class="btn btn-primary" style="width:100%">افزودن به سبد</button>';
      el.querySelector('button').onclick = () => {
        count++; sum += p.price;
        document.getElementById('count').textContent = fmt(count);
        document.getElementById('total').textContent = fmt(sum);
      };
      host.appendChild(el);
    });
  </script>
</body>
</html>`;
  }

  if (templateId === 'ai-workspace') {
    return `${sharedHead}
<body>
  <div class="wrap">
    <div class="card row">
      <h2 style="margin:0">دستیار هوشمند اسکیل‌پرو</h2>
      <span class="muted">پاسخگویی آنی در مرورگر</span>
    </div>
    <div class="card" id="chatLog" style="min-height:240px">
      <div class="list-item"><span>سلام! چطور می‌توانم در طراحی رابط کاربری به شما کمک کنم؟</span></div>
    </div>
    <form class="card row" id="chatForm">
      <input id="msg" style="flex:1" placeholder="پیام خود را بنویسید..." required />
      <button class="btn btn-primary" type="submit">ارسال پیام</button>
    </form>
  </div>
  <script>
    const log = document.getElementById('chatLog');
    document.getElementById('chatForm').onsubmit = (e) => {
      e.preventDefault();
      const input = document.getElementById('msg');
      const q = input.value.trim();
      if (!q) return;
      log.innerHTML += '<div class="list-item" style="border:1px solid var(--accent)"><strong>شما: ' + q + '</strong></div>';
      input.value = '';
      setTimeout(() => {
        log.innerHTML += '<div class="list-item"><span>پیشنهاد اسکیل‌پرو: از منحنی cubic-bezier(0.23, 1, 0.32, 1) با زمان ۱۸۰ میلی‌ثانیه استفاده کنید.</span></div>';
      }, 280);
    };
  </script>
</body>
</html>`;
  }

  if (templateId === 'kanban-board') {
    return `${sharedHead}
<body>
  <div class="wrap">
    <div class="card row">
      <h2 style="margin:0">برد مدیریت وظایف کانبان</h2>
      <form id="addForm" class="row">
        <input id="taskTitle" placeholder="عنوان تسک جدید..." required />
        <button class="btn btn-primary" type="submit">+ افزودن تسک</button>
      </form>
    </div>
    <div class="card" id="list">
      <div class="list-item"><span>بازطراحی هدر راست‌به‌چپ</span><button class="btn" onclick="this.parentElement.remove()">تکمیل ✓</button></div>
      <div class="list-item"><span>تست کنتراست تم تاریک</span><button class="btn" onclick="this.parentElement.remove()">تکمیل ✓</button></div>
    </div>
  </div>
  <script>
    document.getElementById('addForm').onsubmit = (e) => {
      e.preventDefault();
      const inp = document.getElementById('taskTitle');
      const row = document.createElement('div');
      row.className = 'list-item';
      row.innerHTML = '<span>' + inp.value + '</span><button class="btn">تکمیل ✓</button>';
      row.querySelector('button').onclick = () => row.remove();
      document.getElementById('list').prepend(row);
      inp.value = '';
    };
  </script>
</body>
</html>`;
  }

  if (templateId === 'saas-landing') {
    return `${sharedHead}
<body>
  <div class="wrap">
    <section class="card" style="text-align:center;padding:36px 20px">
      <h1 style="margin:0 0 8px">زیرساخت یکپارچهٔ تیم‌های محصول</h1>
      <p class="muted">طراحی‌شده با استانداردهای حرکتی و تایپوگرافی اسکیل‌پرو</p>
      <button class="btn btn-primary" id="toggleBill">تغییر به پرداخت سالانه (۲۰٪ تخفیف)</button>
    </section>
    <div class="grid">
      <div class="card kpi"><span>پلن حرفه‌ای</span><strong id="proPrice">۴۹۰,۰۰۰ تومان</strong><span class="muted">در ماه</span></div>
      <div class="card kpi"><span>پلن سازمانی</span><strong id="entPrice">۱,۲۹۰,۰۰۰ تومان</strong><span class="muted">در ماه</span></div>
    </div>
  </div>
  <script>
    let yearly = false;
    document.getElementById('toggleBill').onclick = (e) => {
      yearly = !yearly;
      document.getElementById('proPrice').textContent = yearly ? '۳۹۰,۰۰۰ تومان' : '۴۹۰,۰۰۰ تومان';
      document.getElementById('entPrice').textContent = yearly ? '۹۹۰,۰۰۰ تومان' : '۱,۲۹۰,۰۰۰ تومان';
      e.target.textContent = yearly ? 'نمایش قیمت ماهانه' : 'تغییر به پرداخت سالانه (۲۰٪ تخفیف)';
    };
  </script>
</body>
</html>`;
  }

  if (templateId === 'auth-otp') {
    return `${sharedHead}
<body>
  <div class="wrap" style="max-width:440px">
    <form class="card" id="otpForm">
      <h2 style="margin-top:0">ورود سریع دو مرحله‌ای</h2>
      <p class="muted">کد ۴ رقمی ارسال‌شده به موبایل را وارد کنید:</p>
      <input dir="ltr" inputmode="numeric" autocomplete="one-time-code" maxlength="4" value="4819" style="width:100%;text-align:center;letter-spacing:0.3em;font-weight:700;margin-bottom:12px" />
      <button class="btn btn-primary" style="width:100%" type="submit">تأیید و ورود به حساب</button>
      <p id="status" class="muted" style="margin-bottom:0"></p>
    </form>
  </div>
  <script>
    document.getElementById('otpForm').onsubmit = (e) => {
      e.preventDefault();
      document.getElementById('status').textContent = '✓ ورود با موفقیت انجام شد!';
    };
  </script>
</body>
</html>`;
  }

  // Default: fintech-dashboard
  return `${sharedHead}
<body>
  <div class="wrap">
    <header class="card row">
      <div>
        <h2 style="margin:0">داشبورد مدیریت مالی اسکیل‌پرو</h2>
        <span class="muted">اعداد هم‌عرض (tabular-nums) و سلسله‌مراتب نوری ۴ سطحی</span>
      </div>
      <button class="btn btn-primary" id="addTx">+ ثبت تراکنش جدید</button>
    </header>
    <div class="grid">
      <div class="kpi"><span class="muted">درآمد ماه جاری</span><strong id="rev">۱۴۸,۵۰۰,۰۰۰ تومان</strong></div>
      <div class="kpi"><span class="muted">مشتریان فعال</span><strong>۱,۲۸۴ تیم</strong></div>
      <div class="kpi"><span class="muted">نرخ تسویه موفق</span><strong>۹۹.۴٪</strong></div>
    </div>
    <div class="card" id="txList">
      <strong>آخرین تراکنش‌ها</strong>
      <div class="list-item"><span>اشتراک سالانه شرکت سپیدار</span><strong>۱۲,۵۰۰,۰۰۰ تومان</strong></div>
      <div class="list-item"><span>تمدید فضای ابری تیم نوا</span><strong>۴,۸۰۰,۰۰۰ تومان</strong></div>
    </div>
  </div>
  <script>
    let base = 148500000;
    document.getElementById('addTx').onclick = () => {
      base += 3200000;
      document.getElementById('rev').textContent = base.toLocaleString('fa-IR') + ' تومان';
      const el = document.createElement('div');
      el.className = 'list-item';
      el.innerHTML = '<span>فروش جدید لایسنس سازمانی</span><strong>۳,۲۰۰,۰۰۰ تومان</strong>';
      document.getElementById('txList').appendChild(el);
    };
  </script>
</body>
</html>`;
}
