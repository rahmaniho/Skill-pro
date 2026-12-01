# UI Cheatsheet

Fast lookup from visible UI symptom to exact fix and deeper skill reference.

| Problem | Solution | Skill Reference |
| --- | --- | --- |
| Old timestamps read "340 days ago" | Switch to an absolute date after 7 days | [break-ui](./skills/break-ui/SKILL.md) |
| Numbers jitter when they change | `font-variant-numeric: tabular-nums` | [break-ui](./skills/break-ui/SKILL.md) |
| Large headings look loose or off | Tighter tracking (`-0.02em` to `-0.03em`) and tighter `line-height` (`1.05–1.15`) | [apple-design](./skills/apple-design/SKILL.md) |
| Body text looks awkward to read | Cap line measure around 65 characters (`max-width: 65ch`) | [emil-design-eng](./skills/emil-design-eng/SKILL.md) |
| Button feels unresponsive | `transform: scale(0.97)` on `:active` (`100–160ms var(--ease-out)`) | [animate](./skills/animate/SKILL.md) |
| Avatar squished into an oval | `flex-shrink: 0` on the avatar, `min-width: 0` on text column | [break-ui](./skills/break-ui/SKILL.md) |
| Gradient fade has a visible hard edge | Use an eased multi-stop gradient instead of a two-stop linear fade | [emil-design-eng](./skills/emil-design-eng/SKILL.md) |
| Crossfade shows two overlapping ghosts | Add subtle `filter: blur(2px)` during the transition (`< 20px`) | [animate](./skills/animate/SKILL.md) |
| Dropdown feels sluggish | Custom `--ease-out` under `300ms` (`150–250ms`), never `ease-in` | [animate](./skills/animate/SKILL.md) |
| Popover grows from the wrong spot | `transform-origin` anchored to trigger (`var(--transform-origin)`); modals stay `center` | [animate](./skills/animate/SKILL.md) |
| Count reads "1 members" | Pluralize with `Intl.PluralRules` | [break-ui](./skills/break-ui/SKILL.md) |
| Hover stays stuck after tap on phone | Gate hover inside `@media (hover: hover) and (pointer: fine)` | [mobile-native](./skills/mobile-native/SKILL.md) |
| Fixed button/modal scrolls with page after entrance | Use `animation-fill-mode: backwards` (not `forwards`/`both`) so `transform` resets to `none` | [animation-performance](./skills/animation-performance/SKILL.md) |
