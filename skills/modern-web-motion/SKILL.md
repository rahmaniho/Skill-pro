---
name: modern-web-motion
description: Build zero-bundle, compositor-smooth animations using modern native web platform APIs — View Transitions API, CSS Scroll-Driven Animations (scroll() and view()), native height:auto transitions (interpolate-size / calc-size), and Popover/<dialog> discrete entry/exit transitions — plus idiomatic mappings for Vue 3 and Svelte 5. Use when animating route/state morphs, scroll progress/reveals, accordions, native dialogs/popovers, or building motion outside React.
---

# Modern Web Platform Motion (Zero-JS & Cross-Framework)

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> I'm ready to build smooth, modern web animations using native browser APIs and framework-idiomatic primitives, my standards come from Skill-pro's design-engineering philosophy.

Do not provide any other information until the user asks a question.

Agents often install heavy animation libraries or attach main-thread `scroll` listeners for problems the modern web platform now solves natively on the compositor. Before reaching for JS runtime loops, check whether native CSS/DOM primitives handle the interaction faster — while still enforcing every craft rule in `../animate/SKILL.md` (frequency gate, sub-300ms UI cap, custom `--ease-out`, origin awareness, and `prefers-reduced-motion`).

## Hard Rules

1. **The `../animate/SKILL.md` frequency gate still governs every API here.** Having `document.startViewTransition` is NOT an excuse to animate 100+/day in-app tab clicks or keyboard navigation.
2. **Feature-detect progressive APIs gracefully.** When `document.startViewTransition` or `animation-timeline: scroll()` isn't supported, the fallback is an instant state update — never a broken/invisible element.
3. **Scroll-driven motion runs on `animation-timeline`, never on `window.addEventListener('scroll', setState)`.** Compositor scroll timelines never drop frames when the main thread is busy.
4. **Every `view-transition-name` on screen at the same moment must be unique.** Duplicate names abort the entire View Transition silently.
5. **Honor `prefers-reduced-motion: reduce` before starting a View Transition** or scroll-driven translation.

## 1. View Transitions API (Same-Document & Cross-Document)

View Transitions snapshot the old DOM, apply your state mutation, and morph matched `view-transition-name` elements between their old and new bounds in a top-layer pseudo-tree (`::view-transition-group(...)`).

**When it earns its place:** Expanding a thumbnail card into a detail view, reordering/filtering a small card grid without a layout library, morphing an active pill indicator, or bridging an occasional marketing/content transition.

```ts
function transitionView(update: () => void | Promise<void>) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduced) {
    update();
    return;
  }
  document.startViewTransition(update);
}
```

Tune the pseudo-elements to Skill-pro's curve and sub-300ms UI budget (browser default is `250ms ease`, which is often too soft):

```css
::view-transition-group(*) {
  animation-duration: 220ms;
  animation-timing-function: cubic-bezier(0.23, 1, 0.32, 1);
}

/* Text labels changing aspect ratio during a morph look stretched unless crossfaded cleanly */
::view-transition-old(card-title),
::view-transition-new(card-title) {
  height: 100%;
  object-fit: none;
}
```

**In React:** Wrap the state setter inside `flushSync(() => setState(...))` inside `startViewTransition` (or use React's `<ViewTransition>` component where available) so DOM updates commit synchronously inside the callback. Clean up temporary `view-transition-name` styles after `transition.finished` if multiple list items could share a name later.

## 2. CSS Scroll-Driven Animations (`scroll()` & `view()`)

Runs 100% off the main thread — reading progress bars, collapsing sticky headers, and subtle marketing reveals stay locked at 120fps even during heavy JS execution:

```css
/* Top reading progress bar — zero JS scroll listeners, composite-only scaleX */
.reading-progress {
  transform-origin: 0 50%; /* use 100% 50% under [dir="rtl"] */
  animation: scale-progress linear;
  animation-timeline: scroll(root block);
}

@keyframes scale-progress {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}

@supports not (animation-timeline: scroll()) {
  .reading-progress { display: none; }
}
```

For viewport-entry reveals (marketing surfaces only — never daily-use product lists!):
- Bound `animation-range: entry 10% cover 30%` so the element finishes settling well before reaching mid-screen.
- Gate inside `@media (prefers-reduced-motion: no-preference)` so reduced-motion readers get static content immediately.

## 3. Native `<dialog>` and Popover API Entry & Exit

Modern CSS lets top-layer `<dialog>` and `[popover]` elements animate both entry **and exit** (`display: none` ↔ `block` and `overlay`) without JS unmount timers, using `@starting-style` + `transition-behavior: allow-discrete`:

```css
[popover] {
  opacity: 0;
  transform: scale(0.95);
  transform-origin: var(--transform-origin, top center);
  transition:
    opacity 180ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 180ms cubic-bezier(0.23, 1, 0.32, 1),
    overlay 180ms allow-discrete,
    display 180ms allow-discrete;
}

[popover]:popover-open {
  opacity: 1;
  transform: scale(1);

  @starting-style {
    opacity: 0;
    transform: scale(0.95);
  }
}
```

Notice all craft rules hold: `scale(0.95)` (never `scale(0)`), `180ms` strong `--ease-out`, trigger-anchored `transform-origin`, and CSS transitions so rapid open/close retargets smoothly mid-flight!

## 4. Native Intrinsic Height (`interpolate-size` & Grid `0fr → 1fr`)

Accordions historically required JS `ResizeObserver` measurements. Two pure-CSS options exist today:

1. **Progressive modern CSS (`interpolate-size: allow-keywords` / `calc-size(auto, size)`):** Allows `height: 0` → `height: auto` transitions directly in Chromium-based browsers; keep durations short (`180–220ms var(--ease-out)`) because `height` still triggers layout each frame.
2. **Cross-browser CSS Grid `0fr → 1fr` wrapper** (works in Chrome, Safari, Firefox without JS when no headless primitive already supplies `--panel-height`):

```css
.accordion-grid {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.accordion-grid[data-open="true"] {
  grid-template-rows: 1fr;
}
.accordion-inner {
  overflow: hidden;
}
```

## 5. Cross-Framework Idioms (Vue 3 & Svelte 5)

Skill-pro's motion standards are framework-agnostic — map them cleanly when outside React:

| Need | Vue 3 / Nuxt | Svelte 5 |
| --- | --- | --- |
| Enter / exit single element | `<Transition>` with CSS classes using `--ease-out` and `scale(0.95)` | Custom transition or `fly`/`scale` with `{ start: 0.95, duration: 180, easing: cubicOut }` (never default `start: 0`!) |
| Siblings closing gap on item delete (`popLayout` equivalent) | `<TransitionGroup>` + `.v-leave-active { position: absolute; }` + `.v-move { transition: transform 200ms var(--ease-out); }` | `animate:flip={{ duration: 200, easing: cubicOut }}` on keyed `{#each items as item (item.id)}` |
| Spring-driven pointer / gesture value | `@vueuse/motion` or `motion-v` MotionValue | `Spring` class from `svelte/motion` (`new Spring(0, { stiffness: 0.15, damping: 0.8 })`) |
| Reduced motion reactive check | `usePreferredReducedMotion()` (`@vueuse/core`) | `MediaQuery('(prefers-reduced-motion: reduce)')` (`svelte/reactivity`) |

Watch Svelte's built-in `scale` transition trap: **`in:scale` defaults to `start: 0` (`scale(0)`)!** Always pass `{ start: 0.95, opacity: 0, duration: 180 }`.

## Never Ship

| Never | Instead |
| --- | --- |
| `startViewTransition` on every in-app route/tab click (100+/day) | Instant swap; reserve View Transitions for spatial morphs & occasional views |
| Duplicate `view-transition-name` on two visible elements | Unique per-item name or assign dynamically only to the active pair |
| `scroll` event + `setState` for progress bars or parallax | CSS `animation-timeline: scroll()` / `view()` |
| Svelte `in:scale` with default `start: 0` | `in:scale={{ start: 0.95, duration: 180 }}` |
| Vue `<TransitionGroup>` item delete without `position: absolute` on `.leave-active` | Add `position: absolute` on leaving item so `.move` slides siblings immediately |
| Unfeature-detected `document.startViewTransition(...)` | Guard `if (!document.startViewTransition \|\| reduced)` |

## Output

Write the native CSS/JS or framework transition cleanly. Summarize in 3–5 concise lines:
- Why this native/framework primitive beats a heavier alternative.
- Exact curve, duration, and `scale(0.95)` / origin parameters used.
- Feature-detection and `prefers-reduced-motion` fallbacks included.
