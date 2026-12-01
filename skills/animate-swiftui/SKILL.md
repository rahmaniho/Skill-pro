---
name: animate-swiftui
description: Build fluid, native-bar SwiftUI animations and gestures for iOS and macOS — choosing springs over stacking timing curves, pt/s release velocity handoff, ButtonStyle press feedback, PhaseAnimator, KeyframeAnimator, matchedGeometryEffect, zoom navigation transitions, numericText, synced sensoryFeedback, and off-main-actor visualEffect/scrollTransition. Pairs with write-swift and apple-design.
---

# Building Fluid Animations in SwiftUI

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> I'm ready to build native SwiftUI animations and gestures that feel fluid on real Apple hardware, my standards come from Emil Kowalski's motion philosophy and Apple's fluid interface architecture.

Do not provide any other information until the user asks a question.

A construction skill for native SwiftUI (iOS 17+ / iOS 18+ / macOS 14+). Web animation instincts translate in **taste** (restraint, frequency gate, spatial consistency, origin awareness, never `scale(0)`), but **not in runtime mechanics**. Three native realities govern SwiftUI motion:

1. **Interrupted timing curves stack additively and overshoot; springs hand off velocity.** On iOS, reversing a running `.easeInOut` at 4% doesn't smoothly return from 4% — the old additive timing animation keeps running underneath and can carry the view 60%+ toward the cancelled target before coming back! A `Spring` integrates velocity into the new target cleanly. **In SwiftUI, anything a user can reverse or interrupt mid-flight wants a `Spring`, not a timing curve.**
2. **SwiftUI reports gesture velocity at release in points per second (`pt/s`), not average `px/ms`.** Web Sonner's `0.11 px/ms` drag average maps to **`~500 pt/s`** instantaneous release velocity (`value.velocity.height` / `predictedEndTranslation`) in SwiftUI.
3. **Value-scoped `.animation(_:value:)` or explicit `withAnimation` only.** Unscoped `.animation(.spring)` is deprecated and animates accidental geometry changes during layout passes.

For Swift 6 concurrency and `@MainActor` rules in SwiftUI closures (`visualEffect`, `Layout`, `onGeometryChange`), pair with `../write-swift/SKILL.md` §6. For design foundations, pair with `../apple-design/SKILL.md`.

## Hard Rules

1. **Pass the frequency & purpose gate first.** Tab switches, keyboard shortcuts (`⌘K` on macOS/iPadOS), and 100+/day toggles do not get custom decorative transitions.
2. **Springs (`Spring(duration:bounce:)` / `.snappy` / `.smooth`) are the default for interactive & reversible UI**, because SwiftUI springs blend velocity on interruption without timing-curve stacking artifacts.
3. **Never scale from `0.0`.** `.scaleEffect(0.95)` + `.opacity` (`.transition(.scale(scale: 0.95).combined(with: .opacity))`, anchored to the trigger `UnitPoint`). Note that bare `.transition(.scale)` defaults to `scale: 0` (or tiny) from `.center` — always specify `scale: 0.95` and `anchor:`!
4. **Track 1:1 during drag with `@GestureState` or un-animated `@State`, then wrap only `onEnded` in `withAnimation(.spring(...))` seeded with velocity.** Animating every `onChanged` tick makes the view lag behind the finger.
5. **Ship `@Environment(\.accessibilityReduceMotion)` and `.sensoryFeedback(...)` with the interaction**, not as an afterthought.

## The Build Sequence

### 1. Frequency & Purpose Gate

| Frequency | Decision |
| --- | --- |
| 100+ times/day (`TabView` switches, `⌘`-shortcuts, typing) | Platform instant default — **no custom motion** |
| Tens of times/day (button press, row tap, toggle) | Crisp press style (`scaleEffect(0.97)`, `0.12–0.16s`) or system control |
| Occasional (sheets, popovers, inline expansion, banners) | Standard `Spring(duration: 0.25–0.38, bounce: 0.0–0.15)` |
| Rare / first-time (onboarding, completion celebration) | `PhaseAnimator` / `KeyframeAnimator` / `bounce: 0.2–0.28` |

### 2. Pick the Right SwiftUI Primitive

| Need | SwiftUI Tool |
| --- | --- |
| Press feedback on buttons / cards | Custom **`ButtonStyle`** reading `configuration.isPressed` (never `onTapGesture` — it loses press-down state and VoiceOver traits!) |
| State-driven reversible transition | **`withAnimation(.snappy(duration: 0.25))`** or `.animation(.smooth(duration: 0.25), value: state)` |
| Conditional view insertion / removal | **`.transition(.scale(scale: 0.95, anchor: ...).combined(with: .opacity))`** |
| Card → Detail screen push / sheet | **`.navigationTransition(.zoom(sourceID: id, in: namespace))`** + `.matchedTransitionSource` (iOS 18+ — keeps native interactive swipe-back!) |
| In-screen active pill / Morphing segmented indicator | **`.matchedGeometryEffect(id:in:)`** |
| Changing numbers / counters / prices | **`.contentTransition(.numericText(value: amount))`** + `.monospacedDigit()` |
| Swapping SF Symbols cleanly | **`.contentTransition(.symbolEffect(.replace))`** |
| Multi-step looping or sequential beat | **`PhaseAnimator`** |
| Coordinated multi-track timeline (shake, pop + tilt) | **`KeyframeAnimator`** (`SpringKeyframe` / `CubicKeyframe`) |
| Scroll-driven scale / fade / parallax off `@MainActor` | **`.scrollTransition`** or **`.visualEffect`** (`@Sendable` closure — capture values, never `self`!) |
| Bottom sheet / inspector | Native **`.sheet` + `.presentationDetents([.medium, .large])`** + `.presentationDragIndicator(.visible)` — never hand-roll a UIKit sheet in JS/Swift unless custom chrome requires it |

### 3. Spring & Curve Parameters

Apple's `Spring(duration:bounce:)` (iOS 17+) maps directly to perceptual duration (`response`) and damping:

| Interaction | SwiftUI Animation |
| --- | --- |
| Button `isPressed` down / up | `.spring(duration: 0.15, bounce: 0)` |
| Popover, menu, inline disclosure, chip | `.snappy(duration: 0.22)` (`bounce: 0`, crisp settle) |
| View morph, segmented pill, card resize | `.smooth(duration: 0.28)` (`bounce: 0`) |
| Gesture release / snap-back with momentum | `.spring(duration: 0.35, bounce: 0.15)` seeded via `initialVelocity` (or `predictedEndTranslation`) |
| Non-interactive progress / hold-to-confirm fill | `.linear(duration: 2.0)` on press, `.snappy(duration: 0.2)` on cancel |

Why avoid `.easeIn` entirely and prefer `.snappy`/`.smooth` over `.easeOut` on interactive state? Because `.snappy` (`Spring(duration:bounce: 0)`) has the immediate initial velocity of a strong `ease-out` *plus* seamless velocity preservation if the user taps again `80ms` later!

### 4. Gestures: 1:1 Tracking + `500 pt/s` Flick Projection

- During `DragGesture().onChanged`: update offset directly **without** `withAnimation` so the view stays glued 1:1 to the finger. Apply rubber-banding past hard edges (`rubberband(overshoot, dimension)`).
- On `.onEnded`: decide commit vs snap-back from **`abs(value.translation.height) > threshold || abs(value.velocity.height) > 500`** (or `abs(value.predictedEndTranslation.height) > threshold`), then settle inside `withAnimation`.
- Normalize initial spring velocity when using `interpolatingSpring` / `Spring`: `initialVelocity = gestureVelocity / remainingDistance`.

### 5. Haptics (`.sensoryFeedback`) & Reduced Motion

- Attach `.sensoryFeedback(.selection, trigger: selectedTab)` or `.sensoryFeedback(.impact(weight: .light), trigger: didSnap)` directly in SwiftUI so feedback fires on the exact causal state change. Never fire haptics on every `onChanged` frame.
- Read `@Environment(\.accessibilityReduceMotion) private var reduceMotion`: replace spatial slides, zooms, and bounces with `.opacity` transitions (`withAnimation(reduceMotion ? .easeOut(duration: 0.18) : .snappy(duration: 0.26))`).

## Recipes

Load [RECIPES.md](RECIPES.md) for copy-ready SwiftUI implementations: `PressableScaleStyle`, origin-aware `.scale(0.95)` transition, rubber-banded drag-to-dismiss card with velocity handoff, `matchedGeometryEffect` segmented pill, `.navigationTransition(.zoom)`, `numericText` counter, hold-to-confirm button, and `@Sendable` `scrollTransition`.

## Never Ship

| Never | Instead |
| --- | --- |
| `.onTapGesture` on a button to build custom press motion | `Button` + custom `ButtonStyle` (`configuration.isPressed`) |
| Bare `.transition(.scale)` (scales from `0.0` at center!) | `.transition(.scale(scale: 0.95, anchor: anchor).combined(with: .opacity))` |
| Unscoped `.animation(.default)` modifier | `.animation(.snappy(duration: 0.24), value: state)` or `withAnimation` |
| `.easeIn` on UI, or `.easeOut`/`.easeInOut` on rapidly reversible toggles | `Spring` (`.snappy` / `.smooth`) so interruptions preserve velocity instead of stacking |
| Wrapping `DragGesture.onChanged` in `withAnimation(.spring())` | Un-animated 1:1 tracking in `onChanged`; spring only in `onEnded` |
| Distance-only swipe dismissal (`translation.height > 150`) | Distance **or** velocity (`abs(value.velocity.height) > 500`) / `predictedEndTranslation` |
| Capturing `self` or `@MainActor` model inside `.visualEffect` | Capture value copies (`[isSelected]`) per `../write-swift/SKILL.md` §6 |
| Rebuilding a modal sheet or zoom push transition by hand | `.sheet` + `.presentationDetents` / `.navigationTransition(.zoom)` |

## Output

Write idiomatic Swift 6 / SwiftUI code. Then state in 3–5 concise lines:
- Frequency gate result & named purpose.
- Primitive & `Spring` parameters chosen (and why it stays interruptible).
- What to verify on a physical ProMotion (120Hz) iPhone: rapid mid-flight reversal, flick dismissal, VoiceOver focus, and Reduce Motion enabled.
