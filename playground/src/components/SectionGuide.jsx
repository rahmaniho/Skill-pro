import React, { useState, useEffect } from 'react';
import { toFaNum } from '../utils/fa.js';
import { IconHelp, IconChevronDown, IconSparkles, IconBadge } from './Icons.jsx';

export const SECTION_GUIDES = {
  studio: {
    tone: 'indigo',
    title: 'راهنمای دقیق استودیوی ۱۲ قالب شیشه‌ای زنده',
    what: 'در این بخش ۱۲ اپلیکیشن کامل و واقعی (شامل داشبورد شیشه‌ای فضایی Glass OS، مالی، فروشگاهی، نوبت‌دهی، لینک‌بیو موبایل، دستیار هوش مصنوعی، کانبان، تیکتینگ CRM، آموزش آنلاین LMS، سلامت و تمرکز، لندینگ و ورود OTP) مستقیماً داخل مرورگر اجرا می‌شوند تا بدون کدنویسی، پروژهٔ خود را بسازید و خروجی بگیرید.',
    steps: [
      'از نوار بالای کارت‌ها یکی از ۱۲ قالب آماده را لمس یا کلیک کنید و نام برند خودتان را در کادر «نام برند شما» بنویسید.',
      'با گزینه‌های شخصی‌سازی، رنگ برند، گردی گوشه‌ها و قاب نمایشگر (موبایل، تبلت یا دسکتاپ) را تنظیم کنید و با خود اپلیکیشن کار کنید.',
      'با یک کلیک «دانلود فایل مستقل (.html)»، «کپی کامپوننت کامل React» یا «ویرایشگر زندهٔ کد» را انتخاب نمایید.',
    ],
    proTip:
      'تمامی خروجی‌های HTML و React استودیو به‌صورت پیش‌فرض با معماری Glassmorphism استاندارد (backdrop-filter + لبهٔ بازتابی ۱ پیکسلی) و شعاع هم‌مرکز تولید می‌شوند.',
  },
  tools: {
    tone: 'cyan',
    title: 'راهنمای دقیق جعبه ابزار ۱۰گانه و آزمایشگاه گلس‌مورفیسم',
    what: 'مجموعه‌ای از ۱۰ ابزار محاسباتی و تولیدکنندهٔ کد آماده (شامل کدساز زندهٔ Glassmorphism، فیزیک فنر چندپلتفرمی Web/Expo/SwiftUI، مبدل دوزبانهٔ <bdi> فارسی، مشاور کتابخانهٔ UI، گوشهٔ هم‌مرکز، تایپوگرافی واکنش‌گرا، کنتراست WCAG و چک‌لیست انتشار).',
    steps: [
      'در ابتدای صفحه با «آزمایشگاه گلس‌مورفیسم» ماتی، شفافیت و لبهٔ شیشهٔ پروژهٔ خود را تنظیم و کد CSS یا Tailwind آن را کپی کنید.',
      'از «آزمایشگاه فنر چندپلتفرمی» و «مبدل هوشمند <bdi> فارسی» برای دریافت کدهای آمادهٔ React، موبایل و متن‌های دوزبانه استفاده نمایید.',
      'در انتهای کار، از «چک‌لیست ۱۶گانهٔ آمادگی انتشار» استفاده کنید تا مطمئن شوید محصولتان روی موبایل و فارسی بی‌نقص است.',
    ],
    proTip:
      'در طراحی Glassmorphism حرفه‌ای، ترکیب saturate(170%) با حاشیهٔ داخلی ۱ پیکسلی سفید نیمه‌شفاف باعث می‌شود کارت شیشه‌ای حتی روی زمینه‌های تیره هم درخشان و خوانا بماند.',
  },
  auditor: {
    tone: 'emerald',
    title: 'راهنمای دقیق ممیز هوشمند و اصلاح‌گر خودکار کد',
    what: 'این موتور تحلیلگر کد شما را از نظر ۱۳ خطای رایج انیمیشن، کندی رابط، باگ‌های موبایل (مانند زوم ناخواستهٔ iOS) و مشکلات راست‌به‌چپ فارسی بررسی و نمره‌دهی می‌کند.',
    steps: [
      'کد CSS، HTML یا JSX خود را در کادر ویرایشگر جای‌گذاری (Paste) کنید یا یکی از نمونه‌های آماده را بزنید.',
      'جدول دقیق «ضدالگو | جایگزین استاندارد | دلیل فنی» و امتیاز مهندسی کد از ۱۰۰ را بررسی نمایید.',
      'روی دکمهٔ جادویی «اصلاح خودکار کد ✨» بزنید تا ضدالگوها به‌طور خودکار به استاندارد اسکیل‌پرو تبدیل شوند!',
    ],
    proTip:
      'تبدیل خودکار 100vh به 100dvh و فونت اینپوت زیر ۱۶ پیکسل به 16px، دو مورد از آزاردهنده‌ترین باگ‌های وب‌اپلیکیشن‌ها در گوشی‌های آیفون و اندروید را برای همیشه رفع می‌کند.',
  },
  labs: {
    tone: 'violet',
    title: 'راهنمای دقیق کارگاه‌های مقایسه‌ای قبل و بعد',
    what: '۸ شبیه‌ساز تعاملی کنارهم که تفاوت ملموس بین «رابط کاربری معمولی و پرپرش» با «رابط مهندسی‌شدهٔ اسکیل‌پرو» را به چشم شما نشان می‌دهند.',
    steps: [
      'در هر کارگاه، ابتدا گزینهٔ سمت راست (ضدالگوی رایج) و سپس گزینهٔ سمت چپ (استاندارد اسکیل‌پرو) را امتحان کنید.',
      'در کارگاه ۱ حالت «صحنه‌آهسته» را روشن کنید تا تفاوت فریم‌به‌فریم منحنی حرکت را ببینید و در کارگاه ۳ داده‌های مرزی شکننده را تزریق کنید.',
      'برای دریافت مسیر پیشنهادی پروژهٔ خود، از تب بالای صفحه وارد «مسیریاب هوشمند جریان کار» شوید.',
    ],
    proTip:
      'کارگاه شمارهٔ ۴ الگوی «پاداش زودهنگام، خطای دیرهنگام» را نشان می‌دهد: هرگز حین تایپ سر کاربر فریاد نزنید؛ خطا را هنگام خروج از فیلد نشان دهید و به محض اصلاح، درجا پاک کنید.',
  },
  knowledge: {
    tone: 'amber',
    title: 'راهنمای دقیق دانشنامهٔ ۲۸ مهارت و واژه‌نامهٔ حرکت',
    what: 'مرجع کامل فارسی تمامی ۲۸ مهارت اسکیل‌پرو به‌همراه فرهنگ معکوس ۹۳ اصطلاح تخصصی انیمیشن و تقلب‌نامه‌های سریع UI و کارایی.',
    steps: [
      'در فهرست مهارت‌ها جستجو یا فیلتر کنید؛ روی موبایل با لمس هر مهارت، مستقیماً وارد کارت راهنمای کامل آن می‌شوید.',
      'قوانین طلایی و جدول «هرگز منتشر نکنید» را بخوانید یا با یک کلیک پرامپت خام SKILL.md را کپی کنید.',
      'اگر افکت حرکتی خاصی در ذهن دارید ولی نام فنی آن را نمی‌دانید، به تب «واژه‌نامهٔ حرکت» بروید و توصیف فارسی آن را جستجو کنید.',
    ],
    proTip:
      'با فشردن کلیدهای میانبر Ctrl+K (یا آیکون ذره‌بین بالای صفحه در موبایل) می‌توانید از هر جای برنامه در کسری از ثانیه بین تمام ۲۸ مهارت و ۹۳ اصطلاح جستجو کنید.',
  },
  install: {
    tone: 'rose',
    title: 'راهنمای دقیق نصب در ایجنت‌ها و طراح سیستم دیزاین (DESIGN.md)',
    what: 'دو ابزار مکمل در یک صفحه: ۱) اتصال مستقیم استانداردهای اسکیل‌پرو به ایجنت‌های کدنویسی (Claude Code، Cursor، Copilot، Windsurf و Codex) و ۲) طراح تعاملی سیستم دیزاین پروژه برای تولید فایل‌های استاندارد DESIGN.md و tokens.css.',
    steps: [
      'برای نصب فوری در ترمینال، دستور npx skills add https://github.com/rahmaniho/Skill-pro را اجرا کنید یا از تب اول بستهٔ سفارشی AGENTS.md خود را بسازید.',
      'برای تعریف هویت بصری محصول جدید، روی کارت دوم «طراح سیستم دیزاین پروژه (DESIGN.md + tokens.css)» کلیک کنید.',
      'رنگ برند، زوج فونت فارسی و انگلیسی و مقیاس گوشه‌های هم‌مرکز را انتخاب و هر دو فایل DESIGN.md و tokens.css را دانلود نمایید.',
    ],
    proTip:
      'قرار دادن هم‌زمان دو فایل AGENTS.md و DESIGN.md در ریشهٔ مخزن گیت باعث می‌شود ایجنت‌های هوش مصنوعی نه‌تنها کد استاندارد بنویسند، بلکه دقیقاً با رنگ، فونت و سلیقهٔ برند شما طراحی کنند.',
  },
};

export function SectionGuide({ sectionKey }) {
  const guide = SECTION_GUIDES[sectionKey];
  const storageKey = `sp_guide_open_${sectionKey}`;

  const [open, setOpen] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved === null ? true : saved === '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setOpen(saved === null ? true : saved === '1');
    } catch {
      setOpen(true);
    }
  }, [storageKey]);

  const toggle = () => {
    setOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(storageKey, next ? '1' : '0');
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  };

  if (!guide) return null;

  return (
    <aside className="section-guide-card" data-open={open} aria-label={guide.title}>
      <button
        type="button"
        className="section-guide-header"
        onClick={toggle}
        aria-expanded={open}
      >
        <div className="section-guide-title-row">
          <IconBadge tone={guide.tone} size="sm">
            <IconHelp size={17} />
          </IconBadge>
          <div className="section-guide-headings">
            <strong>{guide.title}</strong>
            <span>{open ? 'برای بستن راهنما کلیک کنید' : 'برای مشاهدهٔ راهنمای گام‌به‌گام کلیک کنید'}</span>
          </div>
        </div>
        <span className="guide-chevron" data-open={open}>
          <IconChevronDown size={18} />
        </span>
      </button>

      {open && (
        <div className="section-guide-body">
          <p className="section-guide-what">{guide.what}</p>

          <div className="section-guide-steps">
            {guide.steps.map((step, idx) => (
              <div key={idx} className="guide-step-item">
                <span className="guide-step-num">گام {toFaNum(idx + 1)}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>

          <div className="section-guide-tip">
            <IconSparkles size={16} />
            <div>
              <strong>نکتهٔ طلایی حرفه‌ای‌ها: </strong>
              <span>{guide.proTip}</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
