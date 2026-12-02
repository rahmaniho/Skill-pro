---
name: ask-emil
description: Ask which Skill-pro skill or flow fits your situation. A router over all 28 design-engineering skills in this repo.
disable-model-invocation: true
---

# Ask Skill-pro (Skill Router)

Before stating what a skill does or recommending one, read that skill's `SKILL.md`: the summaries here are for orientation only. Then recommend **one** skill (or one short sequence) for the user's situation, say why in a sentence, and name the skill they'd reach for next. Don't list the whole map back at them.

A **flow** is a path through the skills. Most UI work travels one **main flow**, from idea to shipped. Some skills are **upkeep** you run on a codebase that already exists, some are **references** that sit underneath everything, and a few cover **native Apple / Swift**.

## The main flow: idea → ship

1. **Not sure what it should look or feel like?** Detour through **`/prototype`**. It builds several genuinely different versions behind a live picker, then promotes the one you pick into the real code.

2. **Lay the visual & structural foundation:**
   - **`/pick-ui-library`** first if the task needs a dependency (dropdown, dialog, toast, drawer, command menu, OTP, drag and drop, charts, virtualization). Don't hand-roll primitives.
   - **`/typography-craft`** when setting type scales, headings, dashboards, metrics (`tabular-nums`), line measure (`65ch`), or font loading.
   - **`/surfaces-and-dark-mode`** when styling cards, modals, semi-transparent borders, shadows, dark-mode elevation, OKLCH badges, eased gradients, or glass chrome.
   - **`/layout-and-optical-alignment`** when tuning nested concentric border-radii (`R_outer = R_inner + padding`), asymmetrical icon alignment, `44px` hitboxes, density tiers, or `@container` queries.
   - **`/forms-and-states`** when building inputs, validation ("reward early, punish late"), zero-shift loading buttons, `<300ms` latency thresholds, optimistic UI + Undo, or empty/error states.
   - **`/rtl-and-i18n`** when supporting Persian, Arabic, Hebrew, or multilingual layouts: logical CSS, icon/motion mirroring, `<bdi>` isolation, and script-safe typography.

3. **Build the motion & interaction:**
   - **`/animate`** for one animation on the web: whether to animate at all, tool, GPU properties, custom curve, duration, interruption, and exit.
   - **`/modern-web-motion`** when View Transitions, CSS Scroll-Driven Animations (`scroll()`/`view()`), native `<dialog>`/`[popover]` transitions, `interpolate-size`, or Vue 3 / Svelte 5 idioms fit better than a JS runtime.
   - **`/choreograph`** when several elements move together: staggers, hero entrances, view swaps, an item leaving while siblings close the gap.
   - **`/gestures`** when the user's finger drives it on web: 1:1 tracking, rubber-banding, snap points, velocity-seeded release springs.
   - **`/animate-expo`** for 60/120fps motion, worklets, sheets, and haptics in React Native and Expo.
   - **`/animate-swiftui`** for native iOS/macOS SwiftUI springs, gestures (`500 pt/s` flicks), `matchedGeometryEffect`, zoom transitions, and `sensoryFeedback`.
   - **`/ask-sonner`** when the work is toasts with Sonner.

4. **Try to break and audit it before shipping:**
   - **`/break-ui`** feeds it realistic worst-case data (long names, unbreakable emails, zero/one/1,000 rows, RTL, emoji) behind a live toggle and reports what broke.
   - **`/accessibility-craft`** verifies `:focus-visible` double rings, focus traps and restoration, roving `tabindex`, keyboard parity for gestures, ARIA live regions, and sensory media queries.
   - **`/review-animations`** reviews the motion in the diff against 10 strict standards (`Block` / `Approve`).
   - **`/mobile-native`** if it runs on a phone as a web app: sticky hover, tap highlight flash, `100dvh`/`100svh`, 16px inputs, safe areas, `touch-action`.
   - **`/animation-performance`** if anything drops frames inside the 16.7ms / 8ms budget.

5. **Learn from the session.** **`/learn-taste`** closes the loop at the end of a session: it collects every design correction you made (including silent manual edits) and turns each into a rule with its *why* in `DESIGN.md` or a lint check.

## Upkeep: a codebase that already exists

- **The motion needs work across the app** → **`/improve-animations`**. Read-only audit producing self-contained execution plans in `plans/`.
- **It feels static** → **`/find-animation-opportunities`**. Read-only search for genuine motion seams plus explicit rejections.
- **It feels slow or over-animated** → **`/remove-animations`**. Subtracts motion on keyboard shortcuts, high-frequency UI, and data views while avoiding removal hazards.

## References underneath

- **`/emil-design-eng`**: core philosophy for UI polish, component interactions, and invisible details.
- **`/apple-design`**: Apple's WWDC principles for fluid interfaces, springs, materials, and typography.
- **`/animation-vocabulary`**: turns a vague description ("the bouncy thing when...") into the exact technical term.

## Native Swift Language

- **`/write-swift`**: modern Swift (through Swift 6.4), value types, approachable concurrency (`@concurrent`, main-actor-by-default), `some` vs `any`, `Span`/`InlineArray`, and Swift Testing. Pairs with `/animate-swiftui`.

## Common situations

| You say | Reach for |
| --- | --- |
| "Animate this" | `/animate` |
| "Use View Transitions or scroll-driven CSS / Vue / Svelte" | `/modern-web-motion` |
| "These should come in one after another" | `/choreograph` |
| "It doesn't follow my finger" | `/gestures` |
| "Animate this in Expo / React Native" | `/animate-expo` |
| "Animate this in SwiftUI" | `/animate-swiftui` |
| "Write or migrate Swift 6 code" | `/write-swift` |
| "It stutters" / "it's janky" | `/animation-performance` |
| "Does this animation feel right?" | `/review-animations` |
| "Make the app feel better" | `/improve-animations` |
| "What could animate here?" | `/find-animation-opportunities` |
| "Too much is moving" | `/remove-animations` |
| "Headings, numbers, or line spacing look off" | `/typography-craft` |
| "Fix the cards, borders, shadows, or dark mode" | `/surfaces-and-dark-mode` |
| "Nested corners or icons look crooked" | `/layout-and-optical-alignment` |
| "Support Persian / Arabic / RTL / i18n" | `/rtl-and-i18n` |
| "Build this form, loading button, or optimistic flow" | `/forms-and-states` |
| "Check keyboard focus, screen readers, and reduced motion" | `/accessibility-craft` |
| "Give me a few options" | `/prototype` |
| "Which library should I use?" | `/pick-ui-library` |
| "Set up or fix Sonner toasts" | `/ask-sonner` |
| "Works in Chrome, feels wrong on my phone" | `/mobile-native` |
| "Try the worst case" | `/break-ui` |
| "What's that bouncy thing called?" | `/animation-vocabulary` |
| "Stop making that mistake" | `/learn-taste` |
