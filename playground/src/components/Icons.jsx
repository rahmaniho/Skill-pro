import React from 'react';

const baseProps = (size = 18, className = '') => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className,
  'aria-hidden': 'true',
});

export function BrandLogoMark({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <defs>
        <linearGradient id="brand-bg" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#171C2E" />
          <stop offset="100%" stopColor="#090B12" />
        </linearGradient>
        <linearGradient id="brand-stroke" x1="12" y1="8" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#84C2FF" />
          <stop offset="50%" stopColor="#637FFA" />
          <stop offset="100%" stopColor="#B372FF" />
        </linearGradient>
        <linearGradient id="brand-prism" x1="32" y1="34" x2="32" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A6D6FF" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#6E7BF8" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#B06EFF" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill="url(#brand-bg)"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.5"
      />
      <circle cx="32" cy="29.5" r="20" stroke="url(#brand-stroke)" strokeWidth="2" opacity="0.9" />
      <circle cx="32" cy="31.8" r="14" stroke="url(#brand-stroke)" strokeWidth="1.8" opacity="0.78" />
      <circle cx="32" cy="34.2" r="8.4" stroke="#D1C2FF" strokeWidth="1.6" opacity="0.88" />
      <path
        d="M15 50C19.5 40.5 25.5 36.2 32 34.2C38.5 36.2 44.5 40.5 49 50C43.5 53.2 37.8 54.8 32 54.8C26.2 54.8 20.5 53.2 15 50Z"
        fill="url(#brand-prism)"
        stroke="url(#brand-stroke)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconCompass({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9.25" />
      <polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" />
    </svg>
  );
}

export function IconFlask({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M9.5 3h5" />
      <path d="M10.5 3v5.4L5.4 17.3A2.2 2.2 0 0 0 7.3 20.5h9.4a2.2 2.2 0 0 0 1.9-3.2L13.5 8.4V3" />
      <path d="M7.3 14.5h9.4" />
    </svg>
  );
}

export function IconBook({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16.5H6.5A2.5 2.5 0 0 0 4 22V5.5Z" />
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H19" />
      <path d="M8.5 7.5h6.5" />
      <path d="M8.5 11h4.5" />
    </svg>
  );
}

export function IconShieldCheck({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 2.75 19.25 6v5.75c0 4.8-3.1 8.45-7.25 9.75-4.15-1.3-7.25-4.95-7.25-9.75V6L12 2.75Z" />
      <path d="m9 12.2 2.1 2.1 4.1-4.3" />
    </svg>
  );
}

export function IconVocabulary({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 6h9" />
      <path d="M8.5 3.5V6" />
      <path d="M6 6c0 4.2 2.4 7.5 6 9" />
      <path d="M11 6c-.5 3-2.2 5.8-5.5 7.8" />
      <path d="m13.5 20.5 3.2-8.5 3.3 8.5" />
      <path d="M14.6 17.8h4.2" />
    </svg>
  );
}

export function IconDownload({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 3.5v11.5" />
      <path d="m7.5 10.8 4.5 4.5 4.5-4.5" />
      <path d="M4.5 19.5h15" />
    </svg>
  );
}

export function IconSearch({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="11" cy="11" r="6.75" />
      <path d="m16 16 4.25 4.25" />
    </svg>
  );
}

export function IconSun({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
    </svg>
  );
}

export function IconMoon({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z" />
    </svg>
  );
}

export function IconSparkles({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z" />
      <path d="m18.5 15.5.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    </svg>
  );
}

export function IconCheck({ size, className }) {
  /* Never mirror checkmarks in RTL! */
  return (
    <svg {...baseProps(size, className)}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function IconX({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" />
    </svg>
  );
}

export function IconCopy({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="9" y="9" width="11" height="11" rx="2.2" />
      <path d="M6 15H5.2A2.2 2.2 0 0 1 3 12.8V5.2A2.2 2.2 0 0 1 5.2 3h7.6A2.2 2.2 0 0 1 15 5.2V6" />
    </svg>
  );
}

export function IconPlay({ size, className, optical = true }) {
  /* Never mirror media play icons in RTL; optional +1.2px optical centroid shift */
  return (
    <svg
      {...baseProps(size, className)}
      fill="currentColor"
      stroke="none"
      style={optical ? { transform: 'translateX(1.2px)' } : undefined}
    >
      <path d="M6 4.4v15.2a1 1 0 0 0 1.52.85l12.2-7.6a1 1 0 0 0 0-1.7L7.52 3.55A1 1 0 0 0 6 4.4Z" />
    </svg>
  );
}

export function IconRefresh({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20 11a8 8 0 1 0 2 5.3" />
      <path d="M20 4v7h-7" />
    </svg>
  );
}

export function IconArrowForward({ size, className }) {
  /* Directional navigation arrow — automatically mirrors in RTL via .rtl-mirror */
  return (
    <svg {...baseProps(size, `rtl-mirror ${className || ''}`.trim())}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconMotion({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3 17c4.5 0 4.5-10 9-10s4.5 10 9 10" />
      <circle cx="12" cy="7" r="2" />
    </svg>
  );
}

export function IconLayers({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m12 3 9 4.8-9 4.8-9-4.8L12 3Z" />
      <path d="m3 12.2 9 4.8 9-4.8" />
      <path d="m3 16.6 9 4.8 9-4.8" />
    </svg>
  );
}

export function IconType({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 6V4h16v2" />
      <path d="M12 4v16" />
      <path d="M9 20h6" />
    </svg>
  );
}

export function IconLayout({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <rect x="7" y="7" width="10" height="10" rx="2" />
    </svg>
  );
}

export function IconRtl({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20 6H8a3 3 0 0 0 0 6h4" />
      <path d="M16 4v14" />
      <path d="M12 4v14" />
      <path d="M20 18H6" />
      <path d="m9 15-3 3 3 3" />
    </svg>
  );
}

export function IconForm({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3.5" y="4.5" width="17" height="6" rx="2" />
      <rect x="3.5" y="13.5" width="11" height="6" rx="2" />
      <circle cx="18" cy="16.5" r="2.5" />
    </svg>
  );
}

export function IconAccessibility({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="4.5" r="1.75" />
      <path d="M5 8.5h14" />
      <path d="M12 8.5v5.5" />
      <path d="m9 20 3-6 3 6" />
    </svg>
  );
}

export function IconSmartphone({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.6" />
      <path d="M10.5 18.5h3" />
    </svg>
  );
}

export function IconSwift({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M19.5 15.2c.6-3.7-1.4-7.9-5.2-10.7 1.7 2.8 2.3 5.5 1.9 7.3-2.6-1.8-6.2-4.8-8.7-7.5-.5 2.1.4 4.8 2.4 6.9-1.9-1-3.8-2.6-5.1-4.2-.2 3.1 1.7 6.5 5 8.3-2 .7-4.4.6-6.3-.3 2.5 3.3 7.2 4.8 11.4 3.4 2.1-.7 3.7-1.9 5.6-1.2-.4-.9-.7-1.4-1-2Z" />
    </svg>
  );
}

export function IconGauge({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4.2 17.5a9 9 0 1 1 15.6 0" />
      <path d="m12 13 4.2-4.2" />
      <circle cx="12" cy="13" r="1.4" />
    </svg>
  );
}

export function IconBug({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="8" y="7.5" width="8" height="11" rx="4" />
      <path d="M10 7.5V6a2 2 0 1 1 4 0v1.5" />
      <path d="M4 11h4M16 11h4M4.5 15.5l3.5-1M19.5 15.5l-3.5-1M5 7l3 1.5M19 7l-3 1.5" />
    </svg>
  );
}

export function IconCode({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m8.5 8-4.5 4 4.5 4" />
      <path d="m15.5 8 4.5 4-4.5 4" />
      <path d="m13.2 5.5-2.4 13" />
    </svg>
  );
}

export function IconCommand({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3Z" />
    </svg>
  );
}

export function IconGlobe({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 12h17" />
      <path d="M12 3c2.6 2.6 4 5.7 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.7-4-9s1.4-6.4 4-9Z" />
    </svg>
  );
}

export function IconTrash({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4.5 6.5h15" />
      <path d="M9.5 6.5V4.8a1.3 1.3 0 0 1 1.3-1.3h2.4a1.3 1.3 0 0 1 1.3 1.3v1.7" />
      <path d="M6.8 6.5 7.6 19a2 2 0 0 0 2 1.8h4.8a2 2 0 0 0 2-1.8l.8-12.5" />
      <path d="M10.2 11v5.5M13.8 11v5.5" />
    </svg>
  );
}

export function IconTerminal({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="m7.5 9.5 3 2.5-3 2.5" />
      <path d="M12.5 14.5h4" />
    </svg>
  );
}

export function IconTemplate({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="3.5" width="18" height="17" rx="3" />
      <path d="M3 9h18" />
      <path d="M9.5 9v11.5" />
    </svg>
  );
}

export function IconDesktop({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="2.5" y="4" width="19" height="12.5" rx="2.2" />
      <path d="M8.5 20h7" />
      <path d="M12 16.5V20" />
    </svg>
  );
}

export function IconTablet({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="5" y="2.5" width="14" height="19" rx="2.5" />
      <path d="M11 18.2h2" />
    </svg>
  );
}

export function IconMaximize({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8 3.5H5.5a2 2 0 0 0-2 2V8" />
      <path d="M16 3.5h2.5a2 2 0 0 1 2 2V8" />
      <path d="M8 20.5H5.5a2 2 0 0 1-2-2V16" />
      <path d="M16 20.5h2.5a2 2 0 0 0 2-2V16" />
    </svg>
  );
}

export function IconPalette({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 3a9 9 0 1 0 0 18h1.4a2.4 2.4 0 0 0 1.8-4 2 2 0 0 1 1.5-3.3H18a3 3 0 0 0 3-3A7.8 7.8 0 0 0 12 3Z" />
      <circle cx="8" cy="10" r="1" fill="currentColor" />
      <circle cx="11.5" cy="7.5" r="1" fill="currentColor" />
      <circle cx="15.5" cy="9.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function IconSliders({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 6h9M17 6h3" />
      <circle cx="15" cy="6" r="2" />
      <path d="M4 12h3M11 12h9" />
      <circle cx="9" cy="12" r="2" />
      <path d="M4 18h11M19 18h1" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  );
}

export function IconCart({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3.5 5h2.2l1.8 9.2a1.8 1.8 0 0 0 1.8 1.4h7.4a1.8 1.8 0 0 0 1.7-1.3L20 7.5H6.3" />
      <circle cx="9.5" cy="19" r="1.4" />
      <circle cx="16.5" cy="19" r="1.4" />
    </svg>
  );
}

export function IconSend({ size, className }) {
  return (
    <svg {...baseProps(size, className, true)}>
      <path d="m21 3-9.5 18-2.8-7.7L1 10.5 21 3Z" />
      <path d="m21 3-12.3 10.3" />
    </svg>
  );
}

export function IconPlus({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconMessage({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.8V16H6.5A2.5 2.5 0 0 1 4 13.5v-8Z" />
    </svg>
  );
}

export function IconKanban({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3.5" y="4" width="4.5" height="14" rx="1.4" />
      <rect x="9.75" y="4" width="4.5" height="10" rx="1.4" />
      <rect x="16" y="4" width="4.5" height="16" rx="1.4" />
    </svg>
  );
}

export function IconLock({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function getSkillIconComponent(skillName) {
  switch (skillName) {
    case 'ask-emil':
      return IconCompass;
    case 'learn-taste':
    case 'emil-design-eng':
    case 'polish':
      return IconSparkles;
    case 'design-system-tokens':
    case 'dark-mode-and-theming':
      return IconLayers;
    case 'layout':
    case 'prototype':
      return IconLayout;
    case 'rtl-and-i18n':
      return IconRtl;
    case 'forms-and-inputs':
    case 'buttons':
      return IconForm;
    case 'accessibility-craft':
      return IconAccessibility;
    case 'mobile-native':
    case 'animate-expo':
      return IconSmartphone;
    case 'write-swift':
    case 'animate-swiftui':
      return IconSwift;
    case 'animation-performance':
    case 'data-viz-and-dashboards':
      return IconGauge;
    case 'break-ui':
      return IconBug;
    case 'review-animations':
    case 'review-ui':
    case 'improve-animations':
    case 'simplify':
      return IconShieldCheck;
    case 'motion-vocabulary':
      return IconVocabulary;
    case 'command-menus':
      return IconCommand;
    default:
      return IconMotion;
  }
}
