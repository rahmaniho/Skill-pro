// Complete Live Template Catalog + Standalone HTML & React JSX Generators (v4.0)

export const BRAND_PALETTES = [
  { id: 'indigo', label: 'نیلی مدرن', hex: '#5c7cfa', soft: 'rgba(92, 124, 250, 0.15)' },
  { id: 'cyan', label: 'فیروزه‌ای', hex: '#06b6d4', soft: 'rgba(6, 182, 212, 0.15)' },
  { id: 'emerald', label: 'زمردی فین‌تک', hex: '#10b981', soft: 'rgba(16, 185, 129, 0.15)' },
  { id: 'violet', label: 'بنفش خلاق', hex: '#8b5cf6', soft: 'rgba(139, 92, 246, 0.15)' },
  { id: 'amber', label: 'کهربایی گرم', hex: '#f59e0b', soft: 'rgba(245, 158, 11, 0.15)' },
  { id: 'rose', label: 'یاقوتی فروشگاهی', hex: '#f43f5e', soft: 'rgba(244, 63, 94, 0.15)' },
];

export const RADIUS_PRESETS = [
  { id: 'sharp', label: 'تیز (۱۰px)', outer: 10, inner: 6 },
  { id: 'balanced', label: 'استاندارد (۱۶px)', outer: 16, inner: 10 },
  { id: 'soft', label: 'شیشه‌ای نرم (۲۴px)', outer: 24, inner: 16 },
  { id: 'crystal', label: 'کریستالی (۲۸px)', outer: 28, inner: 20 },
];

export const LIVE_TEMPLATES = [
  {
    id: 'glass-os-dashboard',
    tone: 'cyan',
    title: 'داشبورد شیشه‌ای فضایی (Glass OS)',
    shortDesc: 'رابط فوق‌مدرن گلس‌مورفیسم با کارت‌های مات، کنترل صحنهٔ نوری و پایش زنده',
    badge: 'ویژه · Glassmorphism',
    usageHint:
      'صحنه‌های نوری («تمرکز عمیق»، «شفق قطبی» یا «نشست خلاق») را تغییر دهید، کلیدهای شیشه‌ای ماژول‌ها را روشن و خاموش کنید و شدت نور محیطی را با اسلایدر بسنجید.',
    skillsUsed: ['surfaces-and-dark-mode', 'apple-design', 'layout-and-optical-alignment', 'accessibility-craft'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/surfaces-and-dark-mode، /apple-design، /layout-and-optical-alignment و /accessibility-craft)، یک داشبورد مدرن به سبک Glassmorphism فارسی با پس‌زمینهٔ گوی‌های نوری (Aurora Mesh)، کارت‌های مات backdrop-filter: blur(20px) saturate(170%)، لبه‌های بازتابی ۱ پیکسلی و پشتیبانی از prefers-reduced-transparency بساز.',
  },
  {
    id: 'fintech-dashboard',
    tone: 'indigo',
    title: 'داشبورد مالی و فروش',
    shortDesc: 'کارت‌های شاخص کلیدی، نمودار ۶ ماهه، فیلتر و ثبت آنی تراکنش',
    badge: 'پرکاربرد',
    usageHint:
      'روی ستون‌های نمودار کلیک کنید، در جدول جستجو یا فیلتر انجام دهید و از فرم سمت چپ یک تراکنش جدید اضافه کنید تا جمع کل درجا به‌روز شود.',
    skillsUsed: ['typography-craft', 'surfaces-and-dark-mode', 'rtl-and-i18n', 'forms-and-states'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/typography-craft، /surfaces-and-dark-mode، /rtl-and-i18n و /forms-and-states)، یک داشبورد مدیریت مالی فارسی کاملاً موبایل‌فرندلی با کارت‌های KPI دارای tabular-nums، نمودار میله‌ای تعاملی، فیلتر تراکنش‌ها و فرم ثبت رکورد جدید بساز.',
  },
  {
    id: 'ecommerce-store',
    tone: 'rose',
    title: 'فروشگاه و سبد خرید کشویی',
    shortDesc: 'ویترین محصولات با آیکون برداری، دراور سبد خرید و کد تخفیف',
    badge: 'فروشگاهی',
    usageHint:
      'روی «+ خرید» بزنید تا سبد کشویی باز شود؛ تعداد را کم‌وزیاد کنید و کد تخفیف آزمایشی PRO20 را وارد نمایید تا ۲۰٪ تخفیف در لحظه محاسبه شود.',
    skillsUsed: ['animate', 'gestures', 'layout-and-optical-alignment', 'mobile-native'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/animate، /gestures، /layout-and-optical-alignment و /mobile-native)، یک فروشگاه آنلاین فارسی موبایل‌فرندلی با کارت‌های محصول هم‌مرکز، دکمه‌های دارای بازخورد scale(0.97)، سبد خرید کشویی نرم و سیستم کد تخفیف بساز.',
  },
  {
    id: 'booking-system',
    tone: 'emerald',
    title: 'نوبت‌دهی و رزرو آنلاین',
    shortDesc: 'انتخاب سرویس، روز هفته، ساعت آزاد و صدور فوری کد پیگیری رزرو',
    badge: 'جدید · خدماتی',
    usageHint:
      'نوع خدمت (مشاوره، ویزیت یا جلسهٔ فنی)، روز دلخواه و یکی از ساعت‌های آزاد را لمس کنید، نام خود را بنویسید و رسید آنی نوبت را دریافت نمایید.',
    skillsUsed: ['forms-and-states', 'mobile-native', 'emil-design-eng', 'rtl-and-i18n'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/forms-and-states، /mobile-native و /rtl-and-i18n)، یک سامانهٔ نوبت‌دهی آنلاین فارسی و موبایل‌فرندلی با انتخاب سرویس، تقویم روزهای هفته، چیپ‌های ساعت آزاد با حداقل ابعاد لمسی ۴۴ پیکسل و صدور کد رهگیری بساز.',
  },
  {
    id: 'smart-bio',
    tone: 'cyan',
    title: 'لینک‌بیو و کارت ویزیت دیجیتال',
    shortDesc: 'صفحهٔ موبایل‌محور معرفی شخصی/شرکتی، شبکه‌ها و فرم تماس سریع',
    badge: 'جدید · موبایل',
    usageHint:
      'قاب نمایشگر را روی حالت «موبایل» بگذارید تا ببینید این قالب چطور مثل یک کارت ویزیت دیجیتال مدرن با تب‌بندی خدمات، نمونه کار و ثبت پیام فوری کار می‌کند.',
    skillsUsed: ['mobile-native', 'layout-and-optical-alignment', 'surfaces-and-dark-mode', 'choreograph'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/mobile-native، /layout-and-optical-alignment و /surfaces-and-dark-mode)، یک صفحهٔ لینک‌بیو و کارت ویزیت دیجیتال فارسی موبایل‌فرندلی با پروفایل تاییدشده، دکمه‌های اقدام سریع، تب نمونه کارها و فرم ارسال پیام مستقیم بساز.',
  },
  {
    id: 'ai-workspace',
    tone: 'violet',
    title: 'میزکار چت هوش مصنوعی',
    shortDesc: 'گفتگوی تعاملی با چیپ‌های سوال آماده، انتخاب مدل و نمایش کد',
    badge: 'هوش مصنوعی',
    usageHint:
      'یکی از چیپ‌های سوال آماده را لمس کنید یا پیام دلخواهتان را بفرستید تا دستیار هوشمند پاسخ فنی همراه با قطعه کد استاندارد تولید کند.',
    skillsUsed: ['remove-animations', 'layout-and-optical-alignment', 'rtl-and-i18n', 'accessibility-craft'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/remove-animations، /layout-and-optical-alignment و /rtl-and-i18n)، یک رابط چت هوش مصنوعی فارسی واکنش‌گرا با چیپ‌های پیشنهاد سریع، انتخابگر مدل بدون انیمیشن مزاحم و بلوک کد چپ‌به‌راست ایزوله بساز.',
  },
  {
    id: 'kanban-board',
    tone: 'amber',
    title: 'برد مدیریت پروژه کانبان',
    shortDesc: 'ستون‌های سه‌گانهٔ وظایف، تعیین اولویت و جابه‌جایی تک‌کلیکی',
    badge: 'بهره‌وری',
    usageHint:
      'یک وظیفهٔ جدید با اولویت فوری یا عادی ثبت کنید و با دکمهٔ پایین هر کارت، آن را بین ستون‌های «در صف»، «در حال اجرا» و «تکمیل‌شده» حرکت دهید.',
    skillsUsed: ['layout-and-optical-alignment', 'gestures', 'break-ui', 'animate'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/layout-and-optical-alignment، /gestures و /break-ui)، یک برد کانبان فارسی سه ستونه با قابلیت ثبت تسک، اولویت‌بندی و چیدمان مقاوم در برابر متون طولانی بساز.',
  },
  {
    id: 'saas-landing',
    tone: 'indigo',
    title: 'لندینگ‌پیج و جدول تعرفه',
    shortDesc: 'بخش معرفی محصول، سوییچ تعرفهٔ ماهانه/سالانه و سوالات متداول',
    badge: 'مارکتینگ',
    usageHint:
      'سوییچ «پرداخت ماهانه / سالانه» را تغییر دهید تا قیمت پلن‌ها با ۲۰٪ تخفیف به‌روز شود، سوالات متداول را باز کنید و فرم شروع رایگان را تست نمایید.',
    skillsUsed: ['emil-design-eng', 'typography-craft', 'forms-and-states', 'modern-web-motion'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/emil-design-eng، /typography-craft، /forms-and-states و /modern-web-motion)، یک لندینگ‌پیج فارسی استارتاپی موبایل‌فرندلی با سوییچ تعرفهٔ ماهانه/سالانه، آکاردئون سوالات متداول و فرم ثبت ایمیل بساز.',
  },
  {
    id: 'auth-otp',
    tone: 'emerald',
    title: 'ورود و تایید دو مرحله‌ای (OTP)',
    shortDesc: 'شماره موبایل استاندارد، کد ۴ رقمی چپ‌به‌راست و تایید آنی',
    badge: 'احراز هویت',
    usageHint:
      'شماره موبایل را تایید کنید تا وارد مرحلهٔ کد ۴ رقمی شوید؛ فیلد OTP با dir="ltr" و کیبورد عددی موبایل تنظیم شده تا در فارسی برعکس تایپ نشود.',
    skillsUsed: ['forms-and-states', 'rtl-and-i18n', 'mobile-native', 'accessibility-craft'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/forms-and-states، /rtl-and-i18n و /mobile-native)، یک فرم ورود دو مرحله‌ای فارسی با فیلد موبایل ۱۶ پیکسلی (ضد زوم خودکار iOS) و کد تایید OTP چپ‌به‌راست بساز.',
  },
  {
    id: 'helpdesk-crm',
    tone: 'amber',
    title: 'پنل تیکتینگ و پشتیبانی مشتریان',
    shortDesc: 'فیلتر اولویت تیکت‌ها، مشاهدهٔ رشته گفتگو، ارسال پاسخ آنی و بستن تیکت',
    badge: 'جدید · CRM',
    usageHint:
      'روی یکی از تیکت‌های لیست کلیک کنید تا گفتگوی مشتری باز شود، پاسخ خودتان را ارسال نمایید یا با دکمهٔ بالا وضعیت تیکت را به «حل‌شده ✓» تغییر دهید.',
    skillsUsed: ['forms-and-states', 'layout-and-optical-alignment', 'rtl-and-i18n', 'ask-sonner'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/forms-and-states، /layout-and-optical-alignment و /rtl-and-i18n)، یک پنل تیکتینگ و پشتیبانی مشتریان شیشه‌ای و موبایل‌فرندلی با فیلتر وضعیت، نمایش گفتگوی دوطرفه و پاسخ سریع بساز.',
  },
  {
    id: 'lms-course-player',
    tone: 'violet',
    title: 'پلتفرم آموزش آنلاین و پلیر دوره',
    shortDesc: 'پخش‌کنندهٔ جلسه، سرفصل‌های تیک‌خور، نوار پیشرفت دوره و دفترچه یادداشت',
    badge: 'جدید · آموزشی',
    usageHint:
      'بین جلسات دوره جابه‌جا شوید، جلسات را «تکمیل‌شده» علامت بزنید تا درصد پیشرفت دوره در لحظه محاسبه شود و در تب یادداشت‌ها نکتهٔ شخصی ثبت کنید.',
    skillsUsed: ['choreograph', 'typography-craft', 'surfaces-and-dark-mode', 'mobile-native'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/choreograph، /typography-craft و /surfaces-and-dark-mode)، یک صفحهٔ پلیر دورهٔ آموزشی آنلاین فارسی با نوار پیشرفت هم‌عرض (tabular-nums)، لیست جلسات تعاملی و بخش یادداشت‌برداری دانشجو بساز.',
  },
  {
    id: 'wellness-tracker',
    tone: 'rose',
    title: 'عادت‌ساز روزانه و تایمر پومودورو',
    shortDesc: 'تایمر زندهٔ تمرکز ۲۵ دقیقه‌ای، شمارندهٔ آب روزانه و پیگیری عادت‌ها',
    badge: 'جدید · سلامت و تمرکز',
    usageHint:
      'تایمر پومودورو را روشن کنید تا ثانیه‌شمار زنده با اعداد بدون پرش (tabular-nums) کار کند، عادت‌های امروز را تیک بزنید و تعداد لیوان آب را تغییر دهید.',
    skillsUsed: ['apple-design', 'typography-craft', 'gestures', 'animate'],
    aiPrompt:
      'با استفاده از مهارت‌های اسکیل‌پرو (/apple-design، /typography-craft و /animate)، یک وب‌اپلیکیشن شیشه‌ای عادت‌ساز و تایمر تمرکز پومودورو با ثانیه‌شمار بدون لرزش (tabular-nums)، دکمه‌های لمسی با بازخورد فشاری و کارت‌های پیشرفت روزانه بساز.',
  },
];

export function buildStandaloneTemplateHtml(
  templateId,
  { brandName = 'اسکیل‌پرو', accent = '#5c7cfa', outerRadius = 16, dark = true } = {}
) {
  const safeBrand = brandName.trim() || 'اسکیل‌پرو';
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
  <title>${safeBrand} — قالب آماده</title>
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
      background:
        radial-gradient(620px 380px at 88% 8%, color-mix(in srgb, var(--accent) 26%, transparent), transparent 72%),
        radial-gradient(540px 360px at 12% 88%, rgba(6, 182, 212, 0.18), transparent 70%),
        var(--bg-0);
      color: var(--text-1);
      line-height: 1.65;
      padding: 16px;
    }
    .wrap { max-width: 960px; margin-inline: auto; display: flex; flex-direction: column; gap: 14px; }
    .card {
      background: color-mix(in srgb, var(--bg-1) 72%, transparent);
      backdrop-filter: blur(20px) saturate(165%);
      -webkit-backdrop-filter: blur(20px) saturate(165%);
      border: 1px solid var(--border);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 16px 36px -12px rgba(0, 0, 0, 0.28);
      border-radius: var(--r-out);
      padding: 18px;
    }
    .row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
    .kpi {
      background: color-mix(in srgb, var(--bg-2) 76%, transparent);
      border: 1px solid var(--border);
      border-radius: var(--r-in);
      padding: 14px;
      font-variant-numeric: tabular-nums;
    }
    .kpi strong { display: block; font-size: 1.35rem; color: var(--accent); }
    .btn {
      min-height: 44px; padding: 8px 16px; border-radius: var(--r-in);
      border: 1px solid var(--border); background: var(--bg-2); color: var(--text-1);
      font-family: inherit; font-weight: 700; cursor: pointer; touch-action: manipulation;
      transition: transform 140ms var(--ease-out), opacity 140ms var(--ease-out);
    }
    .btn:active { transform: scale(0.97); }
    .btn-primary { background: var(--accent); border-color: transparent; color: #fff; box-shadow: inset 0 1px 0 rgba(255,255,255,0.28); }
    input, select {
      min-height: 44px; padding: 8px 12px; border-radius: var(--r-in);
      border: 1px solid var(--border); background: var(--bg-2); color: var(--text-1);
      font-family: inherit; font-size: 16px;
    }
    .muted { color: var(--text-2); font-size: 0.88rem; }
    .list-item {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px;
      padding: 12px 14px; background: color-mix(in srgb, var(--bg-2) 78%, transparent);
      border: 1px solid var(--border); border-radius: var(--r-in); margin-top: 8px;
      font-variant-numeric: tabular-nums;
    }
  </style>
</head>`;

  if (templateId === 'glass-os-dashboard') {
    return `${sharedHead}
<body>
  <div class="wrap">
    <header class="card row">
      <div>
        <h2 style="margin:0">میزکار شیشه‌ای فضایی ${safeBrand} (Glass OS)</h2>
        <span class="muted">رابط گلس‌مورفیسم استاندارد با لبه‌های بازتابی و صحنه‌های نوری زنده</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="setScene('تمرکز عمیق', 82)">صحنهٔ تمرکز عمیق</button>
        <button class="btn" onclick="setScene('شفق قطبی', 96)">صحنهٔ شفق قطبی</button>
      </div>
    </header>
    <div class="grid">
      <div class="kpi"><span class="muted">صحنهٔ نوری فعال</span><strong id="sceneLbl">تمرکز عمیق</strong></div>
      <div class="kpi"><span class="muted">شدت درخشش شیشه</span><strong id="glowVal">۸۲٪</strong></div>
      <div class="kpi"><span class="muted">نرخ نوسازی رابط</span><strong>۱۲۰ fps</strong></div>
    </div>
    <section class="card">
      <label style="display:block;font-weight:700;margin-bottom:8px">تنظیم زندهٔ شفافیت و نور پس‌زمینه</label>
      <input type="range" min="20" max="100" value="82" style="width:100%" oninput="document.getElementById('glowVal').textContent=this.value+'٪'" />
    </section>
  </div>
  <script>
    function setScene(name, val){
      document.getElementById('sceneLbl').textContent = name;
      document.getElementById('glowVal').textContent = val + '٪';
    }
  </script>
</body></html>`;
  }

  if (templateId === 'booking-system') {
    return `${sharedHead}
<body>
  <div class="wrap" style="max-width:620px">
    <header class="card">
      <h2 style="margin:0 0 4px">نوبت‌دهی آنلاین ${safeBrand}</h2>
      <span class="muted">ساعت دلخواه را انتخاب و نوبت خود را نهایی کنید</span>
    </header>
    <form class="card" id="bookForm">
      <div class="grid" style="margin-bottom:12px">
        <select id="srv"><option>مشاورهٔ تخصصی (۳۰ دقیقه)</option><option>جلسهٔ بررسی فنی (۶۰ دقیقه)</option></select>
        <select id="slot"><option>شنبه — ساعت ۱۰:۳۰</option><option>شنبه — ساعت ۱۶:۰۰</option><option>یکشنبه — ساعت ۱۱:۰۰</option></select>
      </div>
      <input id="fullName" style="width:100%;margin-bottom:12px" placeholder="نام و نام خانوادگی شما..." required />
      <button class="btn btn-primary" style="width:100%" type="submit">تایید و دریافت کد رهگیری</button>
      <p id="res" class="muted" style="margin-bottom:0"></p>
    </form>
  </div>
  <script>
    document.getElementById('bookForm').onsubmit = (e) => {
      e.preventDefault();
      const n = document.getElementById('fullName').value;
      const s = document.getElementById('slot').value;
      document.getElementById('res').textContent = '✓ نوبت ' + n + ' برای (' + s + ') ثبت شد. کد پیگیری: SP-4920';
    };
  </script>
</body>
</html>`;
  }

  if (templateId === 'smart-bio') {
    return `${sharedHead}
<body>
  <div class="wrap" style="max-width:430px;text-align:center">
    <section class="card">
      <div style="width:68px;height:68px;border-radius:999px;background:var(--accent);color:#fff;display:grid;place-items:center;margin:0 auto 10px;font-size:1.5rem;font-weight:800">${safeBrand.slice(0, 1)}</div>
      <h2 style="margin:0 0 4px">${safeBrand}</h2>
      <p class="muted" style="margin:0 0 14px">استودیوی طراحی محصول و توسعهٔ نرم‌افزارهای مدرن</p>
      <div style="display:flex;flex-direction:column;gap:8px">
        <button class="btn btn-primary" onclick="alert('درخواست همکاری ثبت شد')">رزرو جلسهٔ مشاورهٔ رایگان</button>
        <button class="btn">مشاهدهٔ نمونه کارهای منتخب</button>
        <button class="btn">دریافت کاتالوگ تعرفه‌ها (PDF)</button>
      </div>
    </section>
  </div>
</body>
</html>`;
  }

  if (templateId === 'ecommerce-store') {
    return `${sharedHead}
<body>
  <div class="wrap">
    <header class="card row">
      <div>
        <h2 style="margin:0">فروشگاه آنلاین ${safeBrand}</h2>
        <span class="muted">دارای شعاع هم‌مرکز و دکمه‌های موبایل‌فرندلی ۴۴ پیکسلی</span>
      </div>
      <button class="btn btn-primary">سبد خرید (<span id="count">۰</span>)</button>
    </header>
    <div class="grid" id="products"></div>
    <div class="card"><strong>جمع کل سبد خرید: <span id="total">۰</span> تومان</strong></div>
  </div>
  <script>
    const items = [
      { name: 'هدفون استودیویی بی‌سیم', price: 6450000 },
      { name: 'کیبورد مکانیکی آلومینیومی', price: 5200000 },
      { name: 'استند رومیزی لپ‌تاپ', price: 1950000 }
    ];
    let count = 0, sum = 0;
    const fmt = (n) => n.toLocaleString('fa-IR');
    const host = document.getElementById('products');
    items.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'card';
      el.innerHTML = '<h3>' + p.name + '</h3><p class="muted">' + fmt(p.price) + ' تومان</p><button class="btn btn-primary" style="width:100%">+ افزودن به سبد</button>';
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
      <h2 style="margin:0">دستیار هوشمند ${safeBrand}</h2>
      <span class="muted">پاسخگویی آنی در مرورگر</span>
    </div>
    <div class="card" id="chatLog" style="min-height:220px">
      <div class="list-item"><span>سلام! چطور می‌توانم در پروژهٔ ${safeBrand} به شما کمک کنم؟</span></div>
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
        log.innerHTML += '<div class="list-item"><span>پاسخ هوشمند ${safeBrand}: درخواست شما با موفقیت پردازش شد.</span></div>';
      }, 240);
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
      <h2 style="margin:0">برد مدیریت پروژه ${safeBrand}</h2>
      <form id="addForm" class="row">
        <input id="taskTitle" placeholder="عنوان وظیفهٔ جدید..." required />
        <button class="btn btn-primary" type="submit">+ افزودن</button>
      </form>
    </div>
    <div class="card" id="list">
      <div class="list-item"><span>بازطراحی نسخهٔ موبایل</span><button class="btn" onclick="this.parentElement.remove()">تکمیل ✓</button></div>
      <div class="list-item"><span>انتشار نسخهٔ جدید</span><button class="btn" onclick="this.parentElement.remove()">تکمیل ✓</button></div>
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
    <section class="card" style="text-align:center;padding:32px 18px">
      <h1 style="margin:0 0 8px">پلتفرم یکپارچهٔ ${safeBrand}</h1>
      <p class="muted">مدیریت سریع‌تر، هوشمندتر و کاملاً سازگار با موبایل</p>
      <button class="btn btn-primary" id="toggleBill">تغییر به پرداخت سالانه (۲۰٪ تخفیف)</button>
    </section>
    <div class="grid">
      <div class="card kpi"><span>پلن حرفه‌ای</span><strong id="proPrice">۴۹۰,۰۰۰ تومان</strong><span class="muted">ماهانه</span></div>
      <div class="card kpi"><span>پلن سازمانی</span><strong id="entPrice">۱,۲۹۰,۰۰۰ تومان</strong><span class="muted">ماهانه</span></div>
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
  <div class="wrap" style="max-width:420px">
    <form class="card" id="otpForm">
      <h2 style="margin-top:0">ورود امن به ${safeBrand}</h2>
      <p class="muted">کد ۴ رقمی ارسال‌شده به موبایل را وارد کنید:</p>
      <input dir="ltr" inputmode="numeric" autocomplete="one-time-code" maxlength="4" value="4819" style="width:100%;text-align:center;letter-spacing:0.3em;font-weight:700;margin-bottom:12px" />
      <button class="btn btn-primary" style="width:100%" type="submit">تایید و ورود به حساب</button>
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
        <h2 style="margin:0">داشبورد مالی ${safeBrand}</h2>
        <span class="muted">اعداد هم‌عرض (tabular-nums) و طراحی موبایل‌فرندلی</span>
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

const TEMPLATE_REACT_PRESETS = {
  'glass-os-dashboard': {
    kpi1: ['صحنهٔ نوری فعال', 'شفق قطبی'],
    kpi2: ['اشباع شیشه', '۱۷۵٪'],
    kpi3: ['نرخ فریم', '۱۲۰ fps'],
    rows: [
      { id: 1, title: 'ماژول تمرکز عمیق و حذف نویز', status: 'active', meta: 'روشن ●' },
      { id: 2, title: 'همگام‌سازی ابری رمزنگاری‌شده', status: 'active', meta: 'متصل ✓' },
      { id: 3, title: 'پروفایل صدای فضایی سه‌بعدی', status: 'pending', meta: 'آماده به کار' },
    ],
  },
  'helpdesk-crm': {
    kpi1: ['تیکت‌های باز', '۴ مورد'],
    kpi2: ['میانگین پاسخگویی', '۶ دقیقه'],
    kpi3: ['رضایت مشتریان', '۹۸.۶٪'],
    rows: [
      { id: 1, title: 'عدم دریافت پیامک تایید در اپ موبایل', status: 'pending', meta: 'فوری · #۴۰۹۲' },
      { id: 2, title: 'درخواست ارتقای پلن سازمانی ۵۰ کاربره', status: 'active', meta: 'پاسخ داده شد' },
      { id: 3, title: 'راهنمای اتصال وب‌هوک درگاه پرداخت', status: 'active', meta: 'حل‌شده ✓' },
    ],
  },
  'lms-course-player': {
    kpi1: ['پیشرفت دوره', '۷۵٪'],
    kpi2: ['جلسات تکمیل‌شده', '۹ از ۱۲'],
    kpi3: ['مدت کل دوره', '۸ ساعت و ۴۰ دقیقه'],
    rows: [
      { id: 1, title: 'فصل ۱: معماری سیستم‌های شیشه‌ای (Glassmorphism)', status: 'active', meta: 'تکمیل شد ✓' },
      { id: 2, title: 'فصل ۲: منحنی‌های حرکتی زیر ۳۰۰ میلی‌ثانیه', status: 'active', meta: 'تکمیل شد ✓' },
      { id: 3, title: 'فصل ۳: مهندسی راست‌به‌چپ و اعداد هم‌عرض', status: 'pending', meta: 'در حال پخش ▶' },
    ],
  },
  'wellness-tracker': {
    kpi1: ['تایمر تمرکز امروز', '۴ نشست پومودورو'],
    kpi2: ['آبرسانی روزانه', '۶ از ۸ لیوان'],
    kpi3: ['پیوستگی عادت‌ها', '۱۴ روز متوالی'],
    rows: [
      { id: 1, title: '۲۵ دقیقه کدنویسی عمیق بدون اعلان', status: 'active', meta: 'انجام شد ✓' },
      { id: 2, title: 'پیاده‌روی عصرگاهی ۳۰ دقیقه‌ای', status: 'pending', meta: 'در برنامهٔ امروز' },
      { id: 3, title: 'مطالعهٔ ۲۰ صفحه کتاب تخصصی', status: 'active', meta: 'انجام شد ✓' },
    ],
  },
};

export function buildReactComponentCode(
  templateId,
  { brandName = 'اسکیل‌پرو', accent = '#5c7cfa', outerRadius = 16 } = {}
) {
  const safeBrand = brandName.trim() || 'اسکیل‌پرو';
  const innerRadius = Math.max(6, outerRadius - 6);
  const tpl = LIVE_TEMPLATES.find((t) => t.id === templateId) || LIVE_TEMPLATES[0];
  const preset = TEMPLATE_REACT_PRESETS[templateId] || {
    kpi1: ['شاخص کلیدی اول', '۱۴۸,۵۰۰,۰۰۰ تومان'],
    kpi2: ['کاربران فعال', '۱,۲۸۴ نفر'],
    kpi3: ['پایداری سرویس', '۹۹.۹٪'],
    rows: [
      { id: 1, title: `رکورد فعال اول در ${safeBrand}`, status: 'active', meta: 'تاییدشده ✓' },
      { id: 2, title: `رکورد در جریان دوم در ${safeBrand}`, status: 'pending', meta: 'در حال بررسی' },
    ],
  };

  return `import React, { useState } from 'react';

/**
 * ${tpl.title} — تولیدشده توسط استودیو اسکیل‌پرو (نسخهٔ شیشه‌ای Glass v6)
 * مهارت‌های اعمال‌شده: ${tpl.skillsUsed.map((s) => '/' + s).join(' · ')}
 * استانداردها: گوشه‌های هم‌مرکز (${outerRadius}px / ${innerRadius}px)، اعداد tabular-nums،
 *              سطوح شیشه‌ای مات با پشتیبانی از prefers-reduced-transparency و موبایل‌فرندلی
 */
export default function SkillProGlassApp() {
  const [filter, setFilter] = useState('all');
  const [input, setInput] = useState('');
  const [items, setItems] = useState(${JSON.stringify(preset.rows, null, 4)});

  const visibleItems = items.filter((item) => filter === 'all' || item.status === filter);

  const addItem = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setItems((prev) => [
      { id: Date.now(), title: input.trim(), status: 'active', meta: 'ثبت جدید ✓' },
      ...prev,
    ]);
    setInput('');
  };

  const toggleStatus = (id) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? {
              ...it,
              status: it.status === 'active' ? 'pending' : 'active',
              meta: it.status === 'active' ? 'در انتظار' : 'تکمیل شد ✓',
            }
          : it
      )
    );
  };

  return (
    <div
      dir="rtl"
      className="relative min-h-dvh overflow-hidden bg-[#070b14] text-slate-100 p-4 md:p-8 font-sans tabular-nums"
      style={{ '--accent': '${accent}' }}
    >
      {/* گوی‌های نوری پس‌زمینه برای شکست نور واقعی در سطوح شیشه‌ای (Glassmorphism Aurora) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full opacity-35 blur-3xl"
        style={{ background: 'var(--accent)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-10 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl"
      />

      <div className="relative z-10 max-w-4xl mx-auto space-y-4">
        {/* هدر شیشه‌ای با فرم افزودن سریع */}
        <header
          className="backdrop-blur-xl bg-white/[0.06] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] p-5 flex flex-wrap items-center justify-between gap-3"
          style={{ borderRadius: '${outerRadius}px' }}
        >
          <div>
            <span className="text-xs font-bold" style={{ color: 'var(--accent)' }}>
              سامانهٔ شیشه‌ای هوشمند ${safeBrand}
            </span>
            <h1 className="text-xl font-extrabold mt-0.5">${tpl.title}</h1>
          </div>
          <form onSubmit={addItem} className="flex flex-wrap gap-2 w-full sm:w-auto">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="افزودن مورد جدید..."
              className="min-h-11 px-3 bg-white/[0.07] backdrop-blur-md border border-white/20 text-base flex-1"
              style={{ borderRadius: '${innerRadius}px' }}
            />
            <button
              type="submit"
              className="min-h-11 px-4 font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform duration-150 active:scale-[0.97] touch-manipulation"
              style={{ background: 'var(--accent)', borderRadius: '${innerRadius}px' }}
            >
              + ثبت سریع
            </button>
          </form>
        </header>

        {/* کارت‌های شاخص کلیدی هم‌عرض (KPI Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            ['${preset.kpi1[0]}', '${preset.kpi1[1]}'],
            ['${preset.kpi2[0]}', '${preset.kpi2[1]}'],
            ['${preset.kpi3[0]}', '${preset.kpi3[1]}'],
          ].map(([label, val]) => (
            <div
              key={label}
              className="backdrop-blur-xl bg-white/[0.06] border border-white/15 p-4"
              style={{ borderRadius: '${outerRadius}px' }}
            >
              <span className="text-xs text-slate-400">{label}</span>
              <strong className="block text-lg font-extrabold mt-1" style={{ color: 'var(--accent)' }}>
                {val}
              </strong>
            </div>
          ))}
        </div>

        {/* لیست تعاملی با فیلتر وضعیت */}
        <section
          className="backdrop-blur-xl bg-white/[0.06] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] p-5 space-y-3"
          style={{ borderRadius: '${outerRadius}px' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="text-sm">مدیریت رکوردها ({visibleItems.length})</strong>
            <div className="flex gap-1.5">
              {[
                ['all', 'همه'],
                ['active', 'فعال / تکمیل'],
                ['pending', 'در انتظار'],
              ].map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  className="min-h-9 px-3 text-xs font-bold border border-white/15 transition-colors"
                  style={{
                    borderRadius: '${innerRadius}px',
                    background: filter === id ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
                  }}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleStatus(item.id)}
                className="w-full text-right flex items-center justify-between gap-3 p-3.5 bg-white/[0.05] border border-white/10 transition-transform duration-150 active:scale-[0.99]"
                style={{ borderRadius: '${innerRadius}px' }}
              >
                <strong className="text-sm">{item.title}</strong>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/10" style={{ color: 'var(--accent)' }}>
                  {item.meta}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
`;
}
