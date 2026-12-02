import React from 'react';

/**
 * Skill-pro v4.0 — Duotone Precision Vector Icon System + Concentric Jewel Badges
 * Every icon combines a soft 16% tonal fill layer with crisp 1.8px optical strokes.
 * Respects RTL Selective Mirroring: directional arrows mirror in RTL; universal symbols never mirror.
 */

export function BrandLogoMark({ size = 38, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-mark-svg ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="spBrandGrad" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id="spGlassPlate" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.24" />
        </linearGradient>
        <linearGradient id="spInnerGlow" x1="16" y1="14" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#A5F3FC" stopOpacity="0.92" />
        </linearGradient>
      </defs>
      {/* Ambient glowing base */}
      <rect x="4" y="4" width="56" height="56" rx="17" fill="url(#spBrandGrad)" />
      <circle cx="48" cy="16" r="11" fill="#67E8F9" fillOpacity="0.48" />
      <circle cx="17" cy="48" r="12" fill="#A855F7" fillOpacity="0.42" />
      {/* Outer specular glass rim */}
      <rect
        x="4.75"
        y="4.75"
        width="54.5"
        height="54.5"
        rx="16.25"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      {/* Concentric Frosted Glass Tile */}
      <rect
        x="12.5"
        y="12.5"
        width="39"
        height="39"
        rx="11.5"
        fill="url(#spGlassPlate)"
        stroke="#FFFFFF"
        strokeOpacity="0.62"
        strokeWidth="1.5"
      />
      {/* Top glass sheen */}
      <path d="M16 14.5H48C50 14.5 50.5 16 50.5 18V24C40 27 24 27 13.5 24V18C13.5 16 14 14.5 16 14.5Z" fill="#FFFFFF" fillOpacity="0.16" />
      {/* Precision Bezier Curve */}
      <path
        d="M21 41C24.5 41 26.5 23 43 23"
        stroke="url(#spInnerGlow)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="21" cy="41" r="3.3" fill="#FFFFFF" />
      <circle cx="43" cy="23" r="3.9" fill="#67E8F9" stroke="#FFFFFF" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * 3D Frosted Glassmorphic Icon Tile:
 * Layer 1: Backlit glowing color orb (.glass-badge-orb)
 * Layer 2: Frosted translucent glass plate with diagonal specular rim
 * Layer 3: Top glass reflection sheen (.glass-badge-sheen) + crisp duotone SVG glyph
 */
export function IconBadge({ children, tone = 'indigo', size = 'md', className = '' }) {
  return (
    <span className={`jewel-icon-badge glass-icon-tile tone-${tone} sz-${size} ${className}`} aria-hidden="true">
      <span className="glass-badge-orb" />
      <span className="glass-badge-sheen" />
      <span className="glass-badge-glyph">{children}</span>
    </span>
  );
}

const baseProps = (size = 18, className = '', mirrorInRtl = false) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: `${mirrorInRtl ? 'rtl-mirror ' : ''}${className}`.trim(),
  'aria-hidden': 'true',
});

export function IconTemplate({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="3.5" width="18" height="17" rx="3.2" fill="currentColor" fillOpacity="0.14" stroke="none" />
      <rect x="3" y="3.5" width="18" height="17" rx="3.2" />
      <path d="M3 9h18" />
      <path d="M9.5 9v11.5" />
    </svg>
  );
}

export function IconCompass({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.14" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor" fillOpacity="0.28" />
    </svg>
  );
}

export function IconFlask({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M7.2 14.5h9.6l1.7 3A2.4 2.4 0 0 1 16.4 21H7.6a2.4 2.4 0 0 1-2.1-3.6l1.7-2.9Z" fill="currentColor" fillOpacity="0.2" stroke="none" />
      <path d="M9 3h6" />
      <path d="M10 3v5.4L5.5 16.2A2.6 2.6 0 0 0 7.76 20h8.48a2.6 2.6 0 0 0 2.26-3.8L14 8.4V3" />
      <path d="M7.2 14.5h9.6" />
    </svg>
  );
}

export function IconBook({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" fill="currentColor" fillOpacity="0.15" />
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M8.5 7.5h7" />
      <path d="M8.5 11h5" />
    </svg>
  );
}

export function IconShieldCheck({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 3 4.5 6.2v5.4c0 5 3.2 8.4 7.5 9.9 4.3-1.5 7.5-4.9 7.5-9.9V6.2L12 3Z" fill="currentColor" fillOpacity="0.16" />
      <path d="m9 12.2 2.1 2.1 4.1-4.3" />
    </svg>
  );
}

export function IconVocabulary({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" fillOpacity="0.14" />
      <path d="m6.5 16 3.5-8 3.5 8" />
      <path d="M7.6 13.5h4.8" />
      <path d="M15.5 10.5h3" />
      <path d="M15.5 14.5h3" />
    </svg>
  );
}

export function IconDownload({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="4" y="14" width="16" height="6" rx="2" fill="currentColor" fillOpacity="0.16" stroke="none" />
      <path d="M12 3.5v11" />
      <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
      <path d="M4.5 19.5h15" />
    </svg>
  );
}

export function IconSearch({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="11" cy="11" r="7" fill="currentColor" fillOpacity="0.14" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

export function IconSun({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="4.2" fill="currentColor" fillOpacity="0.22" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
    </svg>
  );
}

export function IconMoon({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20.2 14.6A8.5 8.5 0 0 1 9.4 3.8a8.5 8.5 0 1 0 10.8 10.8Z" fill="currentColor" fillOpacity="0.2" />
    </svg>
  );
}

export function IconCopy({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="9" y="9" width="11" height="11" rx="2.4" fill="currentColor" fillOpacity="0.16" />
      <path d="M5 15H4.4A1.9 1.9 0 0 1 2.5 13.1V4.4A1.9 1.9 0 0 1 4.4 2.5h8.7A1.9 1.9 0 0 1 15 4.4V5" />
    </svg>
  );
}

export function IconCheck({ size, className }) {
  return (
    <svg {...baseProps(size, className, false)}>
      <path d="m4.5 12.5 5 5 10-10.5" />
    </svg>
  );
}

export function IconPlay({ size, className }) {
  return (
    <svg {...baseProps(size, className, false)}>
      <polygon points="7 5 19 12 7 19 7 5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconArrowForward({ size, className }) {
  return (
    <svg {...baseProps(size, className, true)}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconChevronDown({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconSparkles({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" fill="currentColor" fillOpacity="0.22" />
      <path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z" />
    </svg>
  );
}

export function IconWand({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m15 4 5 5L8 21l-5-5L15 4Z" fill="currentColor" fillOpacity="0.2" />
      <path d="m12.5 6.5 5 5" />
      <path d="M19 2v3M17.5 3.5h3M4 4v2M3 5h2" />
    </svg>
  );
}

export function IconHelp({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.15" />
      <path d="M9.4 9.2a2.7 2.7 0 0 1 5.1 1.1c0 1.8-2.5 2.2-2.5 3.7" />
      <circle cx="12" cy="17.2" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconX({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function IconRefresh({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20 11a8 8 0 0 0-14.6-4.5L4 8" />
      <path d="M4 4v4h4" />
      <path d="M4 13a8 8 0 0 0 14.6 4.5L20 16" />
      <path d="M20 20v-4h-4" />
    </svg>
  );
}

export function IconMotion({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="19" cy="6" r="3" fill="currentColor" fillOpacity="0.25" stroke="none" />
      <path d="M4 18c3.5 0 4.5-12 15-12" />
      <circle cx="4" cy="18" r="2" />
      <circle cx="19" cy="6" r="2" />
    </svg>
  );
}

export function IconType({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="currentColor" fillOpacity="0.12" stroke="none" />
      <path d="M5 6V4h14v2" />
      <path d="M12 4v16" />
      <path d="M9 20h6" />
    </svg>
  );
}

export function IconLayers({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" fill="currentColor" fillOpacity="0.2" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </svg>
  );
}

export function IconLayout({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" fillOpacity="0.12" />
      <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" fillOpacity="0.2" />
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
      <rect x="3.5" y="4.5" width="17" height="6" rx="2" fill="currentColor" fillOpacity="0.16" />
      <rect x="3.5" y="13.5" width="11" height="6" rx="2" />
      <circle cx="18" cy="16.5" r="2.5" fill="currentColor" fillOpacity="0.24" />
    </svg>
  );
}

export function IconAccessibility({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="4.5" r="2" fill="currentColor" fillOpacity="0.25" />
      <path d="M5 8.5h14" />
      <path d="M12 8.5v5.5" />
      <path d="m9 20 3-6 3 6" />
    </svg>
  );
}

export function IconSmartphone({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.6" fill="currentColor" fillOpacity="0.15" />
      <path d="M10.5 18.5h3" />
    </svg>
  );
}

export function IconSwift({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path
        d="M19.5 15.2c.6-3.7-1.4-7.9-5.2-10.7 1.7 2.8 2.3 5.5 1.9 7.3-2.6-1.8-6.2-4.8-8.7-7.5-.5 2.1.4 4.8 2.4 6.9-1.9-1-3.8-2.6-5.1-4.2-.2 3.1 1.7 6.5 5 8.3-2 .7-4.4.6-6.3-.3 2.5 3.3 7.2 4.8 11.4 3.4 2.1-.7 3.7-1.9 5.6-1.2-.4-.9-.7-1.4-1-2Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
    </svg>
  );
}

export function IconGauge({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4.2 17.5a9 9 0 1 1 15.6 0" fill="currentColor" fillOpacity="0.14" />
      <path d="m12 13 4.2-4.2" />
      <circle cx="12" cy="13" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function IconBug({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="8" y="7.5" width="8" height="11" rx="4" fill="currentColor" fillOpacity="0.18" />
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
      <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3Z" fill="currentColor" fillOpacity="0.14" />
    </svg>
  );
}

export function IconGlobe({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.14" />
      <path d="M3.5 12h17" />
      <path d="M12 3c2.6 2.6 4 5.7 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.7-4-9s1.4-6.4 4-9Z" />
    </svg>
  );
}

export function IconTrash({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6.8 6.5 7.6 19a2 2 0 0 0 2 1.8h4.8a2 2 0 0 0 2-1.8l.8-12.5H6.8Z" fill="currentColor" fillOpacity="0.15" />
      <path d="M4.5 6.5h15" />
      <path d="M9.5 6.5V4.8a1.3 1.3 0 0 1 1.3-1.3h2.4a1.3 1.3 0 0 1 1.3 1.3v1.7" />
      <path d="M10.2 11v5.5M13.8 11v5.5" />
    </svg>
  );
}

export function IconTerminal({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" fillOpacity="0.16" />
      <path d="m7.5 9.5 3 2.5-3 2.5" />
      <path d="M12.5 14.5h4" />
    </svg>
  );
}

export function IconDesktop({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="2.5" y="4" width="19" height="12.5" rx="2.2" fill="currentColor" fillOpacity="0.15" />
      <path d="M8.5 20h7" />
      <path d="M12 16.5V20" />
    </svg>
  );
}

export function IconTablet({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="5" y="2.5" width="14" height="19" rx="2.5" fill="currentColor" fillOpacity="0.15" />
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
      <path d="M12 3a9 9 0 1 0 0 18h1.4a2.4 2.4 0 0 0 1.8-4 2 2 0 0 1 1.5-3.3H18a3 3 0 0 0 3-3A7.8 7.8 0 0 0 12 3Z" fill="currentColor" fillOpacity="0.16" />
      <circle cx="8" cy="10" r="1.1" fill="currentColor" />
      <circle cx="11.5" cy="7.5" r="1.1" fill="currentColor" />
      <circle cx="15.5" cy="9.5" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function IconSliders({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 6h9M17 6h3" />
      <circle cx="15" cy="6" r="2.2" fill="currentColor" fillOpacity="0.25" />
      <path d="M4 12h3M11 12h9" />
      <circle cx="9" cy="12" r="2.2" fill="currentColor" fillOpacity="0.25" />
      <path d="M4 18h11M19 18h1" />
      <circle cx="17" cy="18" r="2.2" fill="currentColor" fillOpacity="0.25" />
    </svg>
  );
}

export function IconCart({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6.3 7.5H20l-1.6 7.1a1.8 1.8 0 0 1-1.7 1.3H9.3a1.8 1.8 0 0 1-1.8-1.4L6.3 7.5Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M3.5 5h2.2l1.8 9.2" />
      <circle cx="9.5" cy="19" r="1.5" />
      <circle cx="16.5" cy="19" r="1.5" />
    </svg>
  );
}

export function IconSend({ size, className }) {
  return (
    <svg {...baseProps(size, className, true)}>
      <path d="m21 3-9.5 18-2.8-7.7L1 10.5 21 3Z" fill="currentColor" fillOpacity="0.18" />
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
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.8V16H6.5A2.5 2.5 0 0 1 4 13.5v-8Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M8 8.5h8M8 11.8h5" />
    </svg>
  );
}

export function IconKanban({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3.5" y="4" width="4.5" height="14" rx="1.4" fill="currentColor" fillOpacity="0.18" />
      <rect x="9.75" y="4" width="4.5" height="10" rx="1.4" />
      <rect x="16" y="4" width="4.5" height="16" rx="1.4" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

export function IconLock({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" fillOpacity="0.18" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function IconCalendar({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.8" fill="currentColor" fillOpacity="0.15" />
      <path d="M8 3.2v3.6M16 3.2v3.6M3.5 9.5h17" />
      <circle cx="9" cy="14" r="1.1" fill="currentColor" />
      <circle cx="15" cy="14" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function IconUserCard({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3.5" y="4" width="17" height="16" rx="3" fill="currentColor" fillOpacity="0.14" />
      <circle cx="9.5" cy="10.5" r="2.3" fill="currentColor" fillOpacity="0.25" />
      <path d="M6 16.5c.8-1.8 2.1-2.6 3.5-2.6s2.7.8 3.5 2.6" />
      <path d="M14.5 9.5h3.5M14.5 13h2.5" />
    </svg>
  );
}

export function IconChecklist({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="currentColor" fillOpacity="0.14" />
      <path d="m7.5 9.5 1.6 1.6 3-3.2" />
      <path d="M14 9.5h3.5" />
      <path d="m7.5 15 1.6 1.6 3-3.2" />
      <path d="M14 15h3.5" />
    </svg>
  );
}

export function IconHeadphones({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="3.5" y="13" width="4" height="6.5" rx="1.8" fill="currentColor" fillOpacity="0.22" />
      <rect x="16.5" y="13" width="4" height="6.5" rx="1.8" fill="currentColor" fillOpacity="0.22" />
    </svg>
  );
}

export function IconKeyboard({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="2.5" y="6" width="19" height="12" rx="2.6" fill="currentColor" fillOpacity="0.16" />
      <path d="M6.5 10h1M10 10h1M13.5 10h1M17 10h.5M8 14h8" />
    </svg>
  );
}

export function IconPrism({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="12 3 21 19 3 19" fill="currentColor" fillOpacity="0.2" />
      <path d="M12 3v16" />
      <path d="m12 11 6.5 3.5" />
    </svg>
  );
}

export function IconZap({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" fill="currentColor" fillOpacity="0.22" />
    </svg>
  );
}

export function IconAlertTriangle({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M10.3 3.9 2.6 17.5a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M12 9v4.5" />
      <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconEye({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M2.2 12s3.5-6.5 9.8-6.5 9.8 6.5 9.8 6.5-3.5 6.5-9.8 6.5S2.2 12 2.2 12Z" fill="currentColor" fillOpacity="0.16" />
      <circle cx="12" cy="12" r="2.8" fill="currentColor" fillOpacity="0.28" />
    </svg>
  );
}

export function IconGrid({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="currentColor" fillOpacity="0.22" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="currentColor" fillOpacity="0.22" />
    </svg>
  );
}

export function IconFilter({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="3 4.5 21 4.5 14 12.8 14 19.5 10 17.5 10 12.8 3 4.5" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

export function IconStar({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="12 2.8 14.9 8.6 21.3 9.5 16.6 14 17.7 20.4 12 17.4 6.3 20.4 7.4 14 2.7 9.5 9.1 8.6 12 2.8" fill="currentColor" fillOpacity="0.22" />
    </svg>
  );
}

export function IconBell({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6 9.5a6 6 0 0 1 12 0c0 4.5 1.8 6.2 2.2 6.8H3.8C4.2 15.7 6 14 6 9.5Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M10 19.5a2.2 2.2 0 0 0 4 0" />
    </svg>
  );
}

export function IconHand({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8.5 11V5.5a1.5 1.5 0 0 1 3 0V10m0-5.5a1.5 1.5 0 0 1 3 0V10m0-4a1.5 1.5 0 0 1 3 0v7.5a6.5 6.5 0 0 1-11.2 4.5l-2.3-2.6a1.5 1.5 0 0 1 2.2-2l2.3 1.6V11Z" fill="currentColor" fillOpacity="0.16" />
    </svg>
  );
}

export function IconPackage({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="12 2.8 20.5 7.5 12 12.2 3.5 7.5 12 2.8" fill="currentColor" fillOpacity="0.22" />
      <path d="M3.5 7.5v9L12 21.2l8.5-4.7v-9" />
      <path d="M12 12.2v9" />
    </svg>
  );
}

export function IconMinusCircle({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.16" />
      <path d="M8 12h8" />
    </svg>
  );
}

export function IconChoreo({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="4" width="10" height="4.5" rx="1.6" fill="currentColor" fillOpacity="0.24" />
      <rect x="7" y="9.8" width="10" height="4.5" rx="1.6" fill="currentColor" fillOpacity="0.16" />
      <rect x="11" y="15.5" width="10" height="4.5" rx="1.6" />
    </svg>
  );
}

export function IconTicket({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3 7.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.2a2.3 2.3 0 0 0 0 4.6v2.2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.2a2.3 2.3 0 0 0 0-4.6V7.5Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M9.5 6v12" strokeDasharray="2.5 2.5" />
    </svg>
  );
}

export function IconGraduation({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="12 4 22 9 12 14 2 9 12 4" fill="currentColor" fillOpacity="0.22" />
      <path d="M6 11.2v4.8c0 1.8 2.7 3.3 6 3.3s6-1.5 6-3.3v-4.8" />
      <path d="M22 9v6" />
    </svg>
  );
}

export function IconHeartPulse({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 20.5s-7.5-4.7-9.2-9.3A5.2 5.2 0 0 1 12 6.8a5.2 5.2 0 0 1 9.2 4.4c-1.7 4.6-9.2 9.3-9.2 9.3Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M6.5 12.5h2.8l1.4-2.8 2.4 5.2 1.5-2.4h2.9" />
    </svg>
  );
}

export function IconClock({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.15" />
      <path d="M12 7v5.2l3.4 2" />
    </svg>
  );
}

export function IconSpring({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 12h2.5c1-4.5 2.5-4.5 3.5 0s2.5 4.5 3.5 0 2.5-4.5 3.5 0H20" />
      <circle cx="4" cy="12" r="1.6" fill="currentColor" />
      <circle cx="20" cy="12" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function IconFileText({ size, className }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6 3h8.5L19 7.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M14 3v5h5" />
      <path d="M8 12h8M8 16h5.5" />
    </svg>
  );
}

export function getSkillIconComponent(skillName) {
  switch (skillName) {
    case 'accessibility-craft':
      return IconAccessibility;
    case 'animate':
      return IconMotion;
    case 'animate-expo':
      return IconSmartphone;
    case 'animate-swiftui':
      return IconSwift;
    case 'animation-performance':
      return IconGauge;
    case 'animation-vocabulary':
      return IconVocabulary;
    case 'apple-design':
      return IconPrism;
    case 'ask-emil':
      return IconCompass;
    case 'ask-sonner':
      return IconBell;
    case 'break-ui':
      return IconBug;
    case 'choreograph':
      return IconChoreo;
    case 'emil-design-eng':
      return IconSparkles;
    case 'find-animation-opportunities':
      return IconEye;
    case 'forms-and-states':
      return IconForm;
    case 'gestures':
      return IconHand;
    case 'improve-animations':
      return IconWand;
    case 'layout-and-optical-alignment':
      return IconLayout;
    case 'learn-taste':
      return IconStar;
    case 'mobile-native':
      return IconSmartphone;
    case 'modern-web-motion':
      return IconZap;
    case 'pick-ui-library':
      return IconPackage;
    case 'prototype':
      return IconGrid;
    case 'remove-animations':
      return IconMinusCircle;
    case 'review-animations':
      return IconShieldCheck;
    case 'rtl-and-i18n':
      return IconRtl;
    case 'surfaces-and-dark-mode':
      return IconLayers;
    case 'typography-craft':
      return IconType;
    case 'write-swift':
      return IconCode;
    default:
      return IconSparkles;
  }
}

export function getSkillTone(skillName) {
  switch (skillName) {
    case 'accessibility-craft':
    case 'review-animations':
    case 'forms-and-states':
    case 'rtl-and-i18n':
      return 'emerald';
    case 'surfaces-and-dark-mode':
    case 'apple-design':
    case 'modern-web-motion':
    case 'mobile-native':
    case 'animate-expo':
      return 'cyan';
    case 'animate':
    case 'choreograph':
    case 'gestures':
    case 'improve-animations':
    case 'find-animation-opportunities':
      return 'violet';
    case 'break-ui':
    case 'animation-vocabulary':
    case 'learn-taste':
    case 'ask-sonner':
      return 'amber';
    case 'remove-animations':
    case 'animate-swiftui':
    case 'write-swift':
      return 'rose';
    default:
      return 'indigo';
  }
}
