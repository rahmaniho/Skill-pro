# Skill-pro — Design Engineering Skills for AI Agents

> Expanded, validated, multi-agent edition built upon [Emil Kowalski's Skills](https://github.com/emilkowalski/skills) (MIT License).

For designers and engineers who want AI coding agents to build interfaces with **real craft and taste** — crisp motion, optical alignment, resilient layouts, native-grade touch & gestures, accessible surfaces, and multilingual/RTL precision.

Agents don't have great taste out of the box. They pick `ease-in` for entrances, animate from `scale(0)`, draw heavy solid borders in dark mode, hardcode `left`/`right` in multilingual layouts, and trap `position: fixed` elements inside persisted transforms. **Skill-pro** turns hard-won design-engineering expertise into strict decision gates, exact tokens, recipes, and automated checks.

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

Plugin skills are namespaced as `/skill-pro:animate`, `/skill-pro:review-animations`, `/skill-pro:ask-emil`, and so on, while Claude also loads them automatically when your task matches.

### Validation & Tooling

```bash
npm run validate         # Verify skill frontmatter, links, router coverage & anti-regressions
npm run export           # Generate Cursor, GitHub Copilot, Windsurf & AGENTS.md bundles
npm run playground:dev   # Launch interactive Before/After UI & Motion Playground
```

## Quick Cheatsheets

- **[UI Cheatsheet](./ui-cheatsheet.md)** — Fast symptom → fix lookup for typography, borders, radii, motion, and pluralization.
- **[Performance Cheatsheet](./performance-cheatsheet.md)** — Fast symptom → fix lookup for jank, layout thrashing, blur, and containing-block traps.

## Skill Catalog

### Router & Taste Loop
- **[ask-emil](./skills/ask-emil/SKILL.md)** — Router over every skill in Skill-pro: describe your situation and get the exact skill or sequence from idea to shipped.
- **[learn-taste](./skills/learn-taste/SKILL.md)** — Collect every design correction from a session and turn each into a permanent rule (with its *why*) in `DESIGN.md` or a lint check.

### Foundations & References
- **[emil-design-eng](./skills/emil-design-eng/SKILL.md)** — Core design-engineering philosophy for UI polish, animation decisions, component craft, and invisible details.
- **[apple-design](./skills/apple-design/SKILL.md)** — Apple's WWDC principles for fluid interfaces, springs, velocity handoff, translucent materials, and typography, translated for the web.
- **[animation-vocabulary](./skills/animation-vocabulary/SKILL.md)** — Reverse-lookup glossary turning vague motion descriptions into exact technical terms.

### Construction & Prototyping
- **[prototype](./skills/prototype/SKILL.md)** — Build 3–5 genuinely divergent versions of a UI piece behind a live glass switcher (`PICKER.md`) and promote the winner.
- **[pick-ui-library](./skills/pick-ui-library/SKILL.md)** — Opinionated curated picks for UI primitives, drawers, command menus, toasts, charts, virtualization, drag-and-drop, and state.
- **[animate](./skills/animate/SKILL.md)** — Build web animations step by step (frequency gate → purpose → tool → GPU properties → custom curves & duration → interruption → reduced motion) with 14 recipes.
- **[choreograph](./skills/choreograph/SKILL.md)** — Coordinate multi-element entrances, view swaps, and exits: casting Lead/Support/Decoration/Static roles and avoiding uniform staggers.
- **[gestures](./skills/gestures/SKILL.md)** — Direct-manipulation drag, swipe, and sheet interactions with 1:1 tracking, rubber-banding, and velocity-seeded release springs.
- **[animate-expo](./skills/animate-expo/SKILL.md)** — 60/120fps motion for React Native & Expo using Reanimated 4 worklets, Gesture Handler, Expo Router native sheets, and synced haptics.
- **[ask-sonner](./skills/ask-sonner/SKILL.md)** — Complete setup, styling ladder, and troubleshooting guide for Sonner toasts (`API.md`).
- **[write-swift](./skills/write-swift/SKILL.md)** — Modern Swift (through Swift 6.4): value types, approachable concurrency (`@concurrent`, main-actor-by-default), `some` vs `any`, `Span`/`InlineArray`, and Swift Testing.

### Review, QA & Upkeep
- **[review-animations](./skills/review-animations/SKILL.md)** — Strict motion diff review against 10 non-negotiable standards (`STANDARDS.md`) with `Before | After | Why` tables and Block/Approve verdicts.
- **[improve-animations](./skills/improve-animations/SKILL.md)** — Read-only codebase motion audit (`AUDIT.md`) that emits self-contained execution plans (`PLAN-TEMPLATE.md`) for any agent.
- **[find-animation-opportunities](./skills/find-animation-opportunities/SKILL.md)** — Restrained search for high-leverage motion seams, paired with explicit rejected candidates.
- **[remove-animations](./skills/remove-animations/SKILL.md)** — Subtract unneeded motion on keyboard shortcuts, high-frequency UI, and data views while guarding against removal hazards.
- **[animation-performance](./skills/animation-performance/SKILL.md)** — Diagnose dropped frames inside 16.7ms/8ms budgets: composite-only properties, WAAPI vs rAF, inherited CSS var traps, and containing blocks.
- **[mobile-native](./skills/mobile-native/SKILL.md)** — Remove every "website in a browser" tell on mobile web: sticky hovers, tap flash, `100dvh`/`100svh`, 16px inputs, safe areas, and `touch-action`.
- **[break-ui](./skills/break-ui/SKILL.md)** — Adversarial worst-case UI stress testing (`CATALOG.md`) behind a live `Demo / Worst case / Empty / One / 1,000 rows` toggle.

## License & Attribution

MIT License. Originally created by [Emil Kowalski](https://github.com/emilkowalski/skills) and expanded by **Skill-pro**.
