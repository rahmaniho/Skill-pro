---
name: surfaces-and-dark-mode
description: Craft layered UI surfaces, semi-transparent borders and shadows, dark-mode elevation, OKLCH color scales, eased gradients, translucent chrome, and zero-flash theme switching. Use when styling cards, modals, popovers, sidebars, dark mode themes, glass surfaces, borders, shadows, or fixing flat, muddy, or harsh interfaces.
---

# Surfaces, Borders, Shadows & Dark Mode

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> I'm ready to craft your surfaces, borders, shadows, and dark mode so every layer reads cleanly, my standards come from Skill-pro's design-engineering philosophy.

Do not provide any other information until the user asks a question.

One of the fastest tells of AI-generated UI is a `1px solid #e5e7eb` border around every card in light mode paired with a muddy `#1f2937` card and a grey drop-shadow in dark mode. Great surfaces separate subtly: they use alpha-blended borders that adapt to any background behind them, shadows built as soft light occlusion, and dark-mode elevation driven by surface lightness and top-edge specular catchlights rather than drop-shadows.

## Hard Rules

1. **Prefer semi-transparent borders and ring-shadows over opaque hex borders.** Solid hex borders look chalky over colored/textured backgrounds and fail when layered.
2. **In dark mode, higher elevation means lighter surface color — never a lighter shadow.** White or grey glowing drop-shadows in dark mode look radioactive.
3. **Pair semi-transparent borders with `background-clip: padding-box`** when background and border shouldn't double-blend at the seam.
4. **Never animate theme switches globally with `* { transition: background-color 300ms }`.** It causes massive style-recalc jank and desyncs text from backgrounds.
5. **Every translucent (`backdrop-filter`) surface must define a `@media (prefers-reduced-transparency: reduce)` fallback.**

## 1. Borders vs Hairline Shadows

On light themes, a `1px` solid grey border looks heavy next to crisp shadows. Replace it with a subtle `1px` alpha ring inside `box-shadow` (or an alpha `border` with `background-clip: padding-box`):

```css
/* Light mode raised card: hairline alpha ring + multi-layer soft shadow */
.card {
  background: #ffffff;
  background-clip: padding-box;
  border-radius: 12px;
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.06),
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 8px 24px -4px rgba(0, 0, 0, 0.06);
}
```

Why the ring inside `box-shadow` wins on light cards:
- It sits *outside* the background box, so image children and corner radii clip cleanly without a `1px` bleed seam.
- Its `rgba(0, 0, 0, 0.06)` tint picks up whatever tinted canvas sits behind the card instead of painting dead grey.

## 2. Dark Mode Elevation Hierarchy

In the physical world, surfaces closer to the light source above the screen catch more light. In dark mode, shadows become nearly invisible against dark canvases, so **surface luminance + subtle inner top highlight** carry hierarchy:

| Layer | Role | Typical Dark Lightness (OKLCH `L`) | Treatment |
| --- | --- | --- | --- |
| Level 0 — Canvas | App background | `0.14 – 0.16` (`#090a0b`) | Base canvas, zero border |
| Level 1 — Surface | Cards, panels, inputs | `0.18 – 0.21` (`#111315`) | `1px` border `rgba(255, 255, 255, 0.07)` |
| Level 2 — Raised | Dropdowns, popovers, hover cards | `0.22 – 0.25` (`#181a1e`) | `1px` border `rgba(255, 255, 255, 0.10)` + deep black shadow (`rgba(0,0,0,0.5)`) |
| Level 3 — Overlay | Modals, command palettes, sheets | `0.25 – 0.28` (`#1e2025`) | `1px` border `rgba(255, 255, 255, 0.12)` + `inset 0 1px 0 rgba(255,255,255,0.06)` catchlight + backdrop scrim |

- **Avoid pure `#000000` for complex dark UIs** unless explicitly designing for OLED high-contrast minimalism: pure black leaves nowhere darker for recessed wells/inputs to go and causes halation (glowing white text) at `#ffffff`. Keep primary dark text slightly off-white (`rgba(255, 255, 255, 0.92)` or `#ededef`).
- **Inputs and code blocks are recessed, not raised:** in dark mode, make recessed inputs *slightly darker* than their parent surface (`#0c0d0f` inside a `#141619` modal) with an alpha border, so they read as a well rather than a button.

## 3. Perceptually Uniform Color Scales (OKLCH)

HSL lies about brightness: `hsl(60, 90%, 50%)` (yellow) is blindingly bright while `hsl(240, 90%, 50%)` (blue) is dark. Define semantic tokens in **OKLCH** (`oklch(L C H)`) so changing hue across status badges (`success`, `warning`, `info`, `danger`) preserves identical perceived contrast:

```css
:root {
  --badge-success-bg: oklch(0.95 0.04 150);
  --badge-success-fg: oklch(0.35 0.11 150);
  --badge-warning-bg: oklch(0.95 0.04 75);
  --badge-warning-fg: oklch(0.35 0.11 75);
  --badge-danger-bg:  oklch(0.95 0.04 25);
  --badge-danger-fg:  oklch(0.35 0.11 25);
}
```

Notice `L` (`0.95` bg, `0.35` fg) and `C` (`0.04` bg, `0.11` fg) stay constant — only the hue angle changes, so every badge has the exact same visual weight and WCAG contrast ratio.

## 4. Eased Gradients (No Hard Seam)

A two-stop fade (`linear-gradient(to bottom, transparent, #000)`) creates a visible hard crease ("Mach band") where the slope starts and ends — the gradient equivalent of `linear` animation easing. Approximate an ease curve with intermediate stops:

```css
.scrim-fade {
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.04) 19%,
    rgba(0, 0, 0, 0.15) 34%,
    rgba(0, 0, 0, 0.38) 56%,
    rgba(0, 0, 0, 0.68) 77%,
    rgba(0, 0, 0, 0.92) 92%,
    rgba(0, 0, 0, 1) 100%
  );
}
```

Interpolate colorful gradients in `oklch` (`linear-gradient(in oklch to right, ...)`) to avoid the muddy grey dead-zone that sRGB produces between complementary hues.

## 5. Translucent Chrome & Accessibility Fallbacks

When floating toolbars, sticky headers, or pickers use glass translucency (see `../apple-design/SKILL.md` §12):

- Keep `backdrop-filter: blur(12px–20px) saturate(140%–180%)` paired with `60%–82%` background opacity.
- **Never stack two translucent light layers** on top of each other — legibility collapses.
- **Containing-block warning:** `backdrop-filter` creates a containing block for `position: fixed` children (just like `transform`). Never put `backdrop-filter` on a wrapper that contains a fixed modal or dropdown; put it on a dedicated background sibling or `:before` pseudo-element, or portal the floating child.
- Always ship reduced-transparency and high-contrast overrides:

```css
@media (prefers-reduced-transparency: reduce) {
  .glass-bar {
    background: var(--surface-solid);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}

@media (prefers-contrast: more) {
  .card {
    box-shadow: none;
    border: 1px solid currentColor;
  }
}
```

## 6. Theme Switching Without Flash or Jank

- Set `color-scheme: light dark` on `:root` (or match the active class) so native scrollbars, form controls, and overscroll backgrounds match immediately.
- Use [next-themes](https://github.com/pacocoursey/next-themes) (or an inline `<head>` script before first paint) to avoid Flash of Incorrect Theme.
- Disable CSS transitions for one frame during a manual theme toggle (`disableTransitionOnChange` in `next-themes`) so borders, icons, and backgrounds snap together cleanly instead of lagging across 15 different transition durations.

## Never Ship

| Never | Instead |
| --- | --- |
| White or light-grey drop-shadows in dark mode | Darker shadow + lighter surface step + `1px` alpha border |
| Opaque hex borders (`#e5e7eb`) on floating surfaces | Alpha border (`rgba(0,0,0,0.07)` / `rgba(255,255,255,0.08)`) |
| Recessed inputs lighter than their parent card in dark mode | Slightly darker well (`L - 0.03`) with subtle alpha border |
| Two-stop `transparent → solid` scrim gradient | Multi-stop eased gradient |
| `* { transition: background-color 200ms }` for theme toggle | Instant frame-synced swap (`disableTransitionOnChange`) |
| `backdrop-filter` on an ancestor of `position: fixed` UI | Apply blur to a sibling background layer or portal the fixed child |
| Translucent glass with no fallback | `@media (prefers-reduced-transparency: reduce)` solid surface |

## Output

Write the token and surface CSS cleanly. Then state in 3–5 concise lines:
- The elevation model (light rings/shadows vs dark surface lightness steps).
- Border, gradient, and color-space choices.
- Containing-block and accessibility (`prefers-reduced-transparency` / `prefers-contrast`) checks verified.
