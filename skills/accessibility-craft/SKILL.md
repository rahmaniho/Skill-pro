---
name: accessibility-craft
description: Engineer keyboard, focus, screen-reader, and sensory accessibility without sacrificing visual polish — focus-visible double rings, modal/popover focus trapping and restoration, roving tabindex, keyboard parity for drag/swipe gestures, ARIA live regions, and the reduced-motion / reduced-transparency / high-contrast media triad. Use when building interactive components, auditing accessibility, fixing focus bugs, or making custom gestures and motion inclusive.
---

# Accessibility Craft for Design Engineers

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> I'm ready to make your interactions keyboard-tight, screen-reader clear, and sensory-safe without compromising visual craft, my standards come from Skill-pro's design-engineering philosophy.

Do not provide any other information until the user asks a question.

Accessibility breaks most often when engineers hand-roll interactive primitives (`<div onClick>`) or bolt `aria-*` attributes onto broken focus mechanics. Craft and accessibility aren't in tension: crisp `:focus-visible` rings, predictable `Escape` and arrow-key navigation, instant keyboard equivalents for drag gestures, and calm `prefers-reduced-motion` fallbacks make the app faster for power users and usable for everyone.

## Hard Rules

1. **Use headless accessible primitives first.** Reach for Base UI, cmdk, or native `<button>`/`<dialog>`/`popover` (see `../pick-ui-library/SKILL.md`) before writing manual focus traps or ARIA menu roles.
2. **Never `outline: none` without a high-contrast `:focus-visible` replacement.** Mouse clicks stay clean; keyboard `Tab` always shows an unmistakable ring.
3. **Every gesture-driven action (`swipe-to-delete`, `drag-to-reorder`, `pinch`, `sheet drag`) MUST have an obvious tap/click/keyboard equivalent.** Not everyone can drag smoothly.
4. **No ARIA beats wrong ARIA.** Never put `role="button"` on a `<div>` when `<button type="button">` works; `<button>` gives `Enter`, `Space`, focusability, and disabled semantics for free.
5. **Honor all three sensory media queries:** `prefers-reduced-motion`, `prefers-reduced-transparency`, and `prefers-contrast`.

## 1. Crisp `:focus-visible` Rings Over Any Background

A single-color focus ring disappears when that button sits on a matching brand or dark surface. Use a **two-layer ring** (inner background gap + outer contrast ring) via `box-shadow` or `outline` + `outline-offset`:

```css
:where(button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])):focus-visible {
  outline: 2px solid var(--focus-ring, #2563eb);
  outline-offset: 2px;
}

/* On custom surfaces that sit over arbitrary images or dark/light boundaries: double ring */
.chip:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px var(--surface-bg),
    0 0 0 4px var(--focus-ring);
}
```

Never animate focus rings slowly (`transition: box-shadow 300ms` makes `Tab`-key navigation lag behind the user's fingers — remember the 100+/day keyboard rule from `../animate/SKILL.md`: **0ms** or `<= 80ms` max on focus rings!).

## 2. Focus Lifecycle: Trap, Initial Focus, and Restoration

For modals, drawers, command palettes, and popovers:

| Phase | Rule |
| --- | --- |
| **Open** | Move focus inside immediately (first interactive field for forms, primary/safe action for alerts, search input for command menus). Never leave focus on the background page behind a modal scrim. |
| **While open (Modal/Drawer)** | Trap `Tab` and `Shift+Tab` inside; hide background siblings from screen readers (`inert` attribute on background or headless Dialog primitive); close on `Escape`. |
| **Close** | **Return focus to the exact trigger element** that opened it. If that trigger was deleted (e.g. "Delete row" inside a row menu), move focus deterministically to the next row's action or list heading — never let focus fall back to `document.body`! |
| **Animation timing hazard** | Do not call `.focus()` on an element that is `display: none` or `visibility: hidden`, and if removing an exit animation (see `../remove-animations/SKILL.md`), ensure focus restoration doesn't wait on a cancelled `onAnimationEnd`. |

## 3. Roving `tabindex` for Composite Controls

A toolbar with 12 buttons or a tab list with 6 tabs must be **one `Tab` stop**, not 12:

- Active/selected item has `tabindex="0"`; sibling items have `tabindex="-1"`.
- `ArrowLeft` / `ArrowRight` (flipped automatically in `dir="rtl"`! See `../rtl-and-i18n/SKILL.md`) or `ArrowUp` / `ArrowDown` moves focus between items; `Home` / `End` jumps to first/last.
- Base UI's `Tabs`, `Toolbar`, `Menu`, and `RadioGroup` implement this automatically — prefer them over manual keydown state machines.

## 4. Gesture Parity (WCAG 2.2 Dragging Movements & Pointer Cancellation)

Every interaction built with `../gestures/SKILL.md` needs a non-pointer-path equivalent:

- **Swipe-to-delete / archive row:** Also expose an action button (`•••` menu or explicit Delete button reachable via keyboard focus — never gated solely behind `:hover`, which both keyboard and touch users miss!).
- **Hover-revealed row actions (`opacity: 0` until `:hover`):** Always pair `:hover` with `:focus-within` on the row (`tr:hover .actions, tr:focus-within .actions { opacity: 1 }`) AND make actions reachable on touch devices!
- **Drag-to-reorder (`dnd-kit`):** Wire `KeyboardSensor` alongside `PointerSensor` (`Space` to lift, Arrow keys to move, `Space` to drop, `Escape` to cancel) with live announcements ("Moved item 2 of 5").
- **Bottom sheet dismiss:** Always include `Escape`-to-close, backdrop click, or a visible Close button alongside swipe-down.

## 5. The Sensory Preference Triad

Combine with `../apple-design/SKILL.md` §14 and `../surfaces-and-dark-mode/SKILL.md` §5:

```css
/* 1. Vestibular safety: gentler opacity/color feedback, drop translation/scale/bounce/parallax */
@media (prefers-reduced-motion: reduce) {
  .entering-panel {
    animation-name: fade-only;
    transition-property: opacity, background-color, border-color;
  }
}

/* 2. Legibility over glass: replace backdrop blur with opaque/near-opaque surface */
@media (prefers-reduced-transparency: reduce) {
  .floating-bar {
    background: var(--surface-solid);
    backdrop-filter: none;
  }
}

/* 3. Visual acuity: replace subtle 6% alpha rings with crisp solid borders */
@media (prefers-contrast: more) {
  .card, .input, .popover {
    border: 1px solid currentColor;
  }
}
```

## 6. Icon-Only Controls & Live Regions

- **Every icon-only `<button>` requires an accessible name** (`aria-label="Close dialog"` or visually hidden `sr-only` text), and decorative SVGs inside labeled buttons get `aria-hidden="true"` so screen readers don't announce `"trash icon Delete"`.
- **Dynamic labels reflect state:** A copy button that changes visually from a copy icon to a checkmark updates its `aria-label` (or announces `"Copied to clipboard"` via an `aria-live="polite"` region), not just its SVG path.
- **Live regions without spam:** Use `aria-live="polite"` for status updates, toasts, and search result counts (debounced ~`400ms` so typing `"design"` doesn't read 6 intermediate counts); reserve `role="alert"` / `aria-live="assertive"` strictly for blocking errors or time-critical warnings.

## Never Ship

| Never | Instead |
| --- | --- |
| `<div onClick={...}>` for an interactive button | `<button type="button">` |
| `outline: none` with no `:focus-visible` style | High-contrast `2px` `:focus-visible` outline / double ring |
| `300ms` animated transition on `:focus-visible` ring | Instant (`0ms`) — keyboard navigation is a 100+/day action |
| Row actions visible only on `:hover` | Pair with `:focus-within` + touch-reachable trigger |
| Swipe or drag interaction with no click/keyboard path | Button, menu item, or `KeyboardSensor` equivalent |
| Icon-only button with no `aria-label` | Explicit `aria-label` + `aria-hidden="true"` on the `<svg>` |
| Focus falling to `<body>` after closing a modal or deleting an item | Restore focus to trigger or next logical neighbor |
| `prefers-reduced-motion` implemented as `* { transition: none !important }` | Keep gentle opacity/color state transitions; remove spatial movement |

## Output

Apply the semantic markup, focus mechanics, keyboard equivalents, and sensory media queries. Summarize in 3–5 concise lines:
- Focus ring, focus trap/restoration, and keyboard navigation fixes.
- Gesture/hover parity ensured for keyboard and touch users.
- Screen-reader naming/live-region and sensory media-query coverage.
