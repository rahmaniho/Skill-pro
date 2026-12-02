# Skill-pro — Design Engineering Skills for AI Agents

> Expanded, validated, multi-agent edition built upon [Emil Kowalski's Skills](https://github.com/emilkowalski/skills) (MIT License) — **28 specialized skills**, multi-agent exporters (Claude Code, Cursor, GitHub Copilot, Windsurf, `AGENTS.md`), automated validation, and an interactive live playground.

For designers and engineers who want AI coding agents to build interfaces with **real craft and taste** — crisp motion, optical alignment, subtle surfaces & dark mode, resilient forms, native-grade touch & gestures across Web/Expo/SwiftUI, accessible interactions, and native RTL/multilingual precision.

## Install

### Skills CLI (`npx skills`)

```bash
npx skills@latest add rahmaniho/Skill-pro
```

### Claude Code Plugin

```
/plugin marketplace add rahmaniho/Skill-pro
/plugin install skill-pro@skill-pro
```

Plugin skills are namespaced as `/skill-pro:animate`, `/skill-pro:typography-craft`, `/skill-pro:rtl-and-i18n`, `/skill-pro:ask-emil`, and so on, while Claude also picks them up automatically when your request matches.

### Multi-Agent Exports & Interactive Playground

```bash
npm run validate         # Verify all 28 skills, frontmatter, links, router coverage & CSS invariants
npm run export           # Generate AGENTS.md, Cursor (.cursor/rules), Copilot & Windsurf bundles
npm run playground:dev   # Launch interactive Before/After UI & Motion Playground
```

## Quick Cheatsheets

- **[UI Cheatsheet](./ui-cheatsheet.md)** — Fast symptom → fix lookup for typography, borders, concentric radii, RTL, forms, and motion.
- **[Performance Cheatsheet](./performance-cheatsheet.md)** — Fast symptom → fix lookup for jank, layout thrashing, blur, and containing-block traps.

## Complete Skill Catalog (28 Skills)

### 1. Router & Taste Loop
- **[ask-emil](./skills/ask-emil/SKILL.md)** — Smart router across all 28 skills: describe your situation and get the exact skill or sequence from idea to shipped.
- **[learn-taste](./skills/learn-taste/SKILL.md)** — Collect every design correction from a session (including silent manual edits) and turn each into a permanent rule with its *why* in `DESIGN.md` or a lint check.

### 2. Design Foundations & References
- **[emil-design-eng](./skills/emil-design-eng/SKILL.md)** — Core design-engineering philosophy for UI polish, animation decisions, component craft, and unseen details.
- **[apple-design](./skills/apple-design/SKILL.md)** — Apple's WWDC principles for fluid interfaces, springs, velocity handoff, translucent materials, and typography, translated for the web.
- **[animation-vocabulary](./skills/animation-vocabulary/SKILL.md)** — Reverse-lookup glossary turning vague motion descriptions into exact technical terms.

### 3. Visual Craft, Layout, Forms & Multilingual UI *(New in Skill-pro)*
- **[typography-craft](./skills/typography-craft/SKILL.md)** — Size-specific tracking & leading, optical sizing, `tabular-nums`, `text-wrap: balance/pretty`, `65ch` measure, and zero-CLS font loading.
- **[surfaces-and-dark-mode](./skills/surfaces-and-dark-mode/SKILL.md)** — Semi-transparent hairline borders & shadows, dark-mode elevation via surface lightness, OKLCH tokens, eased gradients, glass chrome, and flash-free theme switching.
- **[layout-and-optical-alignment](./skills/layout-and-optical-alignment/SKILL.md)** — Concentric nested radii (`R_outer = R_inner + padding`), optical vs geometric centering, `44×44px` invisible hitboxes, density tiers, and `@container` queries.
- **[rtl-and-i18n](./skills/rtl-and-i18n/SKILL.md)** — Native Right-to-Left (Persian, Arabic, Hebrew) & i18n engineering: CSS logical properties, directional icon/motion mirroring, `<bdi>` isolation, cursive typography rules, and `Intl` formatting.
- **[forms-and-states](./skills/forms-and-states/SKILL.md)** — "Reward early, punish late" validation, zero-shift CSS Grid loading buttons, `<300ms` latency thresholds, Optimistic UI + Undo over confirmation modals, and actionable empty/error states.
- **[accessibility-craft](./skills/accessibility-craft/SKILL.md)** — Double-ring `:focus-visible`, modal focus traps & restoration, roving `tabindex`, keyboard parity for gestures, ARIA live regions, and the reduced-motion / reduced-transparency / high-contrast triad.

### 4. Motion, Gestures & Prototyping (Web, Expo & SwiftUI)
- **[prototype](./skills/prototype/SKILL.md)** — Build 3–5 genuinely divergent versions of a UI piece behind a live glass switcher (`PICKER.md`) and promote the winner.
- **[pick-ui-library](./skills/pick-ui-library/SKILL.md)** — Curated picks for primitives (Base UI), drawers, command menus (cmdk), toasts (Sonner), charts, virtualization, drag-and-drop, and state.
- **[animate](./skills/animate/SKILL.md)** — Build web animations step by step (frequency gate → purpose → tool → GPU properties → custom curves & duration → interruption → reduced motion) with 14 copy-ready recipes.
- **[modern-web-motion](./skills/modern-web-motion/SKILL.md)** *(New in Skill-pro)* — Zero-bundle native web motion: View Transitions API, CSS Scroll-Driven Animations (`scroll()`/`view()`), native `<dialog>`/`[popover]` entry & exit, `interpolate-size`, plus Vue 3 and Svelte 5 mappings.
- **[choreograph](./skills/choreograph/SKILL.md)** — Coordinate multi-element entrances, view swaps (`popLayout`), and exits: casting Lead/Support/Decoration/Static roles and non-uniform staggers.
- **[gestures](./skills/gestures/SKILL.md)** — Direct-manipulation drag, swipe, and sheet interactions with 1:1 tracking, rubber-banding, and velocity-seeded release springs.
- **[animate-expo](./skills/animate-expo/SKILL.md)** — 60/120fps motion for React Native & Expo using Reanimated 4 worklets, Gesture Handler, Expo Router native sheets, and synced haptics.
- **[animate-swiftui](./skills/animate-swiftui/SKILL.md)** *(New in Skill-pro)* — Native iOS/macOS SwiftUI motion & gestures: non-stacking `Spring` interruptions, `500 pt/s` flick projection, `ButtonStyle` press scale, `matchedGeometryEffect`, `.navigationTransition(.zoom)`, and `sensoryFeedback`.
- **[write-swift](./skills/write-swift/SKILL.md)** — Modern Swift (through Swift 6.4): value types, approachable concurrency (`@concurrent`, main-actor-by-default), `some` vs `any`, `Span`/`InlineArray`, and Swift Testing.
- **[ask-sonner](./skills/ask-sonner/SKILL.md)** — Complete setup, styling escalation ladder, and troubleshooting guide for Sonner toasts (`API.md`).

### 5. Review, Adversarial QA, Performance & Upkeep
- **[review-animations](./skills/review-animations/SKILL.md)** — Strict motion diff review against 10 non-negotiable standards (`STANDARDS.md`) with `Before | After | Why` tables and Block/Approve verdicts.
- **[improve-animations](./skills/improve-animations/SKILL.md)** — Read-only codebase motion audit (`AUDIT.md`) that emits self-contained execution plans (`PLAN-TEMPLATE.md`) for any agent.
- **[find-animation-opportunities](./skills/find-animation-opportunities/SKILL.md)** — Restrained search for high-leverage motion seams, paired with explicit rejected candidates.
- **[remove-animations](./skills/remove-animations/SKILL.md)** — Subtract unneeded motion on keyboard shortcuts, high-frequency UI, and data views while guarding against removal hazards.
- **[animation-performance](./skills/animation-performance/SKILL.md)** — Diagnose dropped frames inside 16.7ms/8ms budgets: composite-only properties, WAAPI vs rAF, inherited CSS var traps, and containing blocks.
- **[mobile-native](./skills/mobile-native/SKILL.md)** — Remove every "website in a browser" tell on mobile web: sticky hovers, tap flash, `100dvh`/`100svh`, 16px inputs, safe areas, and `touch-action`.
- **[break-ui](./skills/break-ui/SKILL.md)** — Adversarial worst-case UI stress testing (`CATALOG.md`) behind a live `Demo / Worst case / Empty / One / 1,000 rows` toggle.

## License & Attribution

MIT License. Built on [Emil Kowalski's Skills](https://github.com/emilkowalski/skills) and expanded by **Skill-pro**.
