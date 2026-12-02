const faFormatter = new Intl.NumberFormat('fa-IR');

export function toFaNum(val) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'number') return faFormatter.format(val);
  return String(val).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

export function getJalaliToday() {
  try {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  } catch {
    return '۱۴۰۵';
  }
}

export const CATEGORY_FA = {
  'Router & Taste Loop': 'مسیریابی هوشمند و چرخهٔ یادگیری سلیقه',
  'Foundations & References': 'فلسفهٔ مهندسی طراحی و مراجع بنیادین',
  'Visual Craft, Layout & RTL': 'تایپوگرافی، سطوح، چیدمان بصری و فارسی‌سازی',
  'Motion, Gestures & Prototyping': 'مهندسی حرکت، ژست‌های لمسی و پروتوتایپ',
  'Review, QA & Performance': 'ممیزی سخت‌گیرانه، تست تهاجمی و کارایی ۶۰/۱۲۰ فریم',
};
