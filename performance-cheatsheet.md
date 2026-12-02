# Performance Cheatsheet

Fast lookup from frame-drop symptom to exact root cause and deeper skill reference.

| Problem | Solution | Skill Reference |
| --- | --- | --- |
| Animation stutters every frame | Animate `transform` / `opacity`, never `width` / `height` / `top` / `margin` | [animation-performance](./skills/animation-performance/SKILL.md) |
| Long list scrolls slowly | Virtualize (`Virtuoso` on web, `FlashList`/`FlatList` on RN) — render visible items only | [pick-ui-library](./skills/pick-ui-library/SKILL.md) |
| Blur transition lags (especially Safari) | Keep animated `filter: blur()` under `20px` (`2–5px` suffices for crossfades) | [animation-performance](./skills/animation-performance/SKILL.md) |
| Motion's `x` / `y` drops frames under load | Upgrade to `motion` 14.2+, or animate full `transform: "translateX(...)"` string | [animation-performance](./skills/animation-performance/SKILL.md) |
| Unexpected properties animate & cause repaint | Never write `transition: all` — list exact properties | [review-animations](./skills/review-animations/SKILL.md) |
| React / RN re-renders every drag frame | Write directly to `ref.current.style.transform`, MotionValue, or Reanimated SharedValue | [gestures](./skills/gestures/SKILL.md) |
| Drawer drag slows down when list has 20+ items | Don't update an inherited CSS `--variable` on the parent; set `transform` directly | [animation-performance](./skills/animation-performance/SKILL.md) |
| Element shifts 1px as motion starts or ends | Add `will-change: transform` on the animating leaf element only after observing the shift | [animation-performance](./skills/animation-performance/SKILL.md) |
| `position: fixed` child breaks inside animated wrapper | `transform` / `filter` / `will-change` creates a containing block; use `fill-mode: backwards` or portal to `body` | [animation-performance](./skills/animation-performance/SKILL.md) |
