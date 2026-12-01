# UI Cheatsheet

Fast lookup from visible UI symptom to exact fix and deeper skill reference.

| Problem | Solution | Skill Reference |
| --- | --- | --- |
| Old timestamps read "340 days ago" | Switch to an absolute date after 7 days | [break-ui](./skills/break-ui/SKILL.md) |
| Numbers jitter when they change | `font-variant-numeric: tabular-nums` | [typography-craft](./skills/typography-craft/SKILL.md) |
| Large headings look loose or leave 1-word orphans | Negative tracking (`-0.025em`), tight `line-height` (`1.08`), `text-wrap: balance` | [typography-craft](./skills/typography-craft/SKILL.md) |
| Body text looks tiring to read | Cap measure around 65 chars (`max-width: 65ch`) + `text-wrap: pretty` | [typography-craft](./skills/typography-craft/SKILL.md) |
| Card borders look chalky; dark mode cards look muddy | `1px` alpha ring/border (`rgba`) + surface lightness elevation in dark mode | [surfaces-and-dark-mode](./skills/surfaces-and-dark-mode/SKILL.md) |
| Gradient fade has a visible hard crease | Multi-stop eased gradient instead of two-stop `transparent → black` | [surfaces-and-dark-mode](./skills/surfaces-and-dark-mode/SKILL.md) |
| Nested rounded button looks pinched inside card | Concentric radius: `R_inner = max(0px, R_outer - padding)` | [layout-and-optical-alignment](./skills/layout-and-optical-alignment/SKILL.md) |
| Play icon or `[Icon + Label]` button looks off-center | Nudge play triangle `+1..2px`; tighten inline-start padding on icon side by `2–4px` | [layout-and-optical-alignment](./skills/layout-and-optical-alignment/SKILL.md) |
| Submit button shrinks when showing spinner | Stack label & spinner in 1-cell CSS Grid (`grid-area: 1 / 1`) | [forms-and-states](./skills/forms-and-states/SKILL.md) |
| Email/URL scrambles inside Persian or Arabic text | Wrap dynamic LTR values in `<bdi>`, use logical CSS, set `letter-spacing: 0` | [rtl-and-i18n](./skills/rtl-and-i18n/SKILL.md) |
| Button feels unresponsive | `transform: scale(0.97)` on `:active` (`100–160ms var(--ease-out)`) | [animate](./skills/animate/SKILL.md) |
| Avatar squished into an oval | `flex-shrink: 0` on the avatar, `min-width: 0` on text column | [break-ui](./skills/break-ui/SKILL.md) |
| Crossfade shows two overlapping ghosts | Add subtle `filter: blur(2px)` during the transition (`< 20px`) | [animate](./skills/animate/SKILL.md) |
| Dropdown feels sluggish | Custom `--ease-out` under `300ms` (`150–250ms`), never `ease-in` | [animate](./skills/animate/SKILL.md) |
| Popover grows from the wrong spot | `transform-origin` anchored to trigger (`var(--transform-origin)`); modals stay `center` | [animate](./skills/animate/SKILL.md) |
| Count reads "1 members" | Pluralize with `Intl.PluralRules` | [rtl-and-i18n](./skills/rtl-and-i18n/SKILL.md) |
| Hover stays stuck after tap on phone | Gate hover inside `@media (hover: hover) and (pointer: fine)` | [mobile-native](./skills/mobile-native/SKILL.md) |
| Focus ring vanishes on brand buttons | Double ring (`0 0 0 2px var(--bg), 0 0 0 4px var(--ring)`) on `:focus-visible` | [accessibility-craft](./skills/accessibility-craft/SKILL.md) |
| Fixed button/modal scrolls with page after entrance | Use `animation-fill-mode: backwards` (not `forwards`/`both`) so `transform` resets to `none` | [animation-performance](./skills/animation-performance/SKILL.md) |
