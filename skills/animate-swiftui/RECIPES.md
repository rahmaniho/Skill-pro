# SwiftUI Animation Recipes

Ready-to-build SwiftUI patterns aligned with `SKILL.md`, `../apple-design/SKILL.md`, and `../write-swift/SKILL.md` (Swift 6 strict concurrency safe).

---

## 1. Physical Press Feedback (`ButtonStyle`)

Applies to buttons, cards, and tappable rows. Preserves native accessibility traits, keyboard activation, and scroll-view tap disambiguation — unlike `DragGesture(minimumDistance: 0)` or `onTapGesture`.

```swift
import SwiftUI

struct PressableScaleStyle: ButtonStyle {
  @Environment(\.accessibilityReduceMotion) private var reduceMotion

  func makeBody(configuration: Configuration) -> some View {
    configuration.label
      .scaleEffect(configuration.isPressed && !reduceMotion ? 0.97 : 1.0)
      .opacity(configuration.isPressed ? 0.92 : 1.0)
      .animation(.spring(duration: 0.14, bounce: 0), value: configuration.isPressed)
  }
}

extension ButtonStyle where Self == PressableScaleStyle {
  static var pressableScale: PressableScaleStyle { PressableScaleStyle() }
}
```

---

## 2. Origin-Aware Popover / Inline Menu Transition (`scale: 0.95`)

Bare `.transition(.scale)` animates from `0.0` at `.center`. Anchor to the trigger corner and start at `0.95`:

```swift
extension AnyTransition {
  static func originPop(anchor: UnitPoint = .topTrailing) -> AnyTransition {
    .asymmetric(
      insertion: .scale(scale: 0.95, anchor: anchor).combined(with: .opacity),
      removal: .scale(scale: 0.97, anchor: anchor).combined(with: .opacity)
    )
  }
}

// Usage
if isMenuOpen {
  MenuCard()
    .transition(reduceMotion ? .opacity : .originPop(anchor: .topTrailing))
}
```

Trigger with `withAnimation(.snappy(duration: 0.2)) { isMenuOpen.toggle() }`.

---

## 3. Rubber-Band Drag-to-Dismiss with Velocity Handoff

Tracks 1:1 while the finger is down, resists upward over-drag, commits on distance **or** a `500 pt/s` flick, and seeds the release spring with the finger's velocity:

```swift
import SwiftUI

private func rubberband(_ overshoot: CGFloat, dimension: CGFloat, constant: CGFloat = 0.55) -> CGFloat {
  (overshoot * dimension * constant) / (dimension + constant * abs(overshoot))
}

struct DismissibleToastCard: View {
  let onDismiss: () -> Void
  @Environment(\.accessibilityReduceMotion) private var reduceMotion
  @State private var offsetY: CGFloat = 0
  @State private var didSnapHome = false

  private let cardHeight: CGFloat = 88
  private let dismissDistance: CGFloat = 44
  private let flickVelocity: CGFloat = 500 // pt/s

  var body: some View {
    ToastContent()
      .offset(y: offsetY)
      .sensoryFeedback(.impact(weight: .light), trigger: didSnapHome)
      .gesture(
        DragGesture()
          .onChanged { value in
            let dy = value.translation.height
            // Downward moves 1:1; upward resists smoothly
            offsetY = dy >= 0 ? dy : rubberband(dy, dimension: cardHeight)
          }
          .onEnded { value in
            let vy = value.velocity.height
            let shouldDismiss = value.translation.height > dismissDistance || vy > flickVelocity

            if shouldDismiss {
              let remaining = max(1, (cardHeight * 2) - offsetY)
              let relativeVelocity = reduceMotion ? 0 : (vy / remaining)
              withAnimation(.interpolatingSpring(duration: 0.26, bounce: 0, initialVelocity: relativeVelocity)) {
                offsetY = cardHeight * 2
              } completion: {
                onDismiss()
              }
            } else {
              let remaining = max(1, abs(offsetY))
              let relativeVelocity = reduceMotion ? 0 : (-vy / remaining)
              withAnimation(.interpolatingSpring(duration: 0.34, bounce: reduceMotion ? 0 : 0.15, initialVelocity: relativeVelocity)) {
                offsetY = 0
              }
              didSnapHome.toggle()
            }
          }
      )
  }
}
```

---

## 4. Segmented Indicator (`matchedGeometryEffect`)

```swift
struct SegmentedPicker<Selection: Hashable>: View {
  let items: [(id: Selection, title: String)]
  @Binding var selection: Selection
  @Namespace private var pillNamespace
  @Environment(\.accessibilityReduceMotion) private var reduceMotion

  var body: some View {
    HStack(spacing: 2) {
      ForEach(items, id: \.id) { item in
        let isActive = selection == item.id
        Button {
          withAnimation(reduceMotion ? .easeOut(duration: 0.15) : .snappy(duration: 0.24)) {
            selection = item.id
          }
        } label: {
          Text(item.title)
            .font(.subheadline.weight(.medium))
            .padding(.horizontal, 12)
            .padding(.vertical, 6)
            .background {
              if isActive {
                Capsule()
                  .fill(.background)
                  .shadow(color: .black.opacity(0.08), radius: 2, y: 1)
                  .matchedGeometryEffect(id: "active-pill", in: pillNamespace)
              }
            }
        }
        .buttonStyle(.plain)
      }
    }
    .padding(3)
    .background(.quaternary, in: Capsule())
    .sensoryFeedback(.selection, trigger: selection)
  }
}
```

---

## 5. Native Zoom Navigation Transition (iOS 18+)

Never rebuild a hero card-to-screen push manually — `.navigationTransition(.zoom)` runs at 120fps and keeps iOS's interactive pinch/swipe-to-dismiss gesture for free:

```swift
struct ProjectGrid: View {
  let projects: [Project]
  @Namespace private var zoomNamespace

  var body: some View {
    NavigationStack {
      ScrollView {
        LazyVGrid(columns: [GridItem(.adaptive(minimum: 160), spacing: 12)], spacing: 12) {
          ForEach(projects) { project in
            NavigationLink(value: project) {
              ProjectCardView(project: project)
                .matchedTransitionSource(id: project.id, in: zoomNamespace)
            }
            .buttonStyle(.pressableScale)
          }
        }
        .padding()
      }
      .navigationDestination(for: Project.self) { project in
        ProjectDetailView(project: project)
          .navigationTransition(.zoom(sourceID: project.id, in: zoomNamespace))
      }
    }
  }
}
```

---

## 6. Tabular Rolling Numbers (`numericText`)

```swift
Text(balance, format: .currency(code: "USD"))
  .font(.title2.weight(.semibold))
  .monospacedDigit()
  .contentTransition(.numericText(value: balance))
  .animation(.snappy(duration: 0.24), value: balance)
```

---

## 7. Asymmetric Hold-to-Confirm Button

`linear` while the user holds (`2.0s` honest progress indicator); snappy `.snappy(duration: 0.2)` snap-back on early release:

```swift
struct HoldToDeleteButton: View {
  let action: () -> Void
  @State private var isHolding = false
  @State private var progress: CGFloat = 0
  @State private var didConfirm = false
  @State private var holdTask: Task<Void, Never>?

  var body: some View {
    Text("Hold to Delete")
      .font(.subheadline.weight(.semibold))
      .foregroundStyle(.red)
      .padding(.horizontal, 16)
      .padding(.vertical, 10)
      .background(.red.opacity(0.12), in: Capsule())
      .overlay {
        Text("Hold to Delete")
          .font(.subheadline.weight(.semibold))
          .foregroundStyle(.white)
          .frame(maxWidth: .infinity, maxHeight: .infinity)
          .background(.red, in: Capsule())
          .mask(alignment: .leading) {
            GeometryReader { geo in
              Rectangle().frame(width: geo.size.width * progress)
            }
          }
      }
      .scaleEffect(isHolding ? 0.97 : 1.0)
      .sensoryFeedback(.warning, trigger: didConfirm)
      .onLongPressGesture(minimumDuration: 2.0, pressing: { pressing in
        isHolding = pressing
        holdTask?.cancel()
        if pressing {
          withAnimation(.linear(duration: 2.0)) { progress = 1.0 }
        } else if progress < 1.0 {
          withAnimation(.snappy(duration: 0.2)) { progress = 0 }
        }
      }, perform: {
        didConfirm.toggle()
        progress = 0
        action()
      })
      .animation(.spring(duration: 0.15, bounce: 0), value: isHolding)
  }
}
```

---

## 8. Off-Main-Actor Scroll Transition (Swift 6 Safe)

`.scrollTransition` closures are `@Sendable` so SwiftUI evaluates them off the main thread without hitching scroll. Capture value types only — never `self`:

```swift
ScrollView(.horizontal) {
  LazyHStack(spacing: 16) {
    ForEach(cards) { card in
      CardView(card: card)
        .scrollTransition(.interactive, axis: .horizontal) { content, phase in
          content
            .scaleEffect(phase.isIdentity ? 1.0 : 0.95)
            .opacity(phase.isIdentity ? 1.0 : 0.78)
        }
    }
  }
  .scrollTargetLayout()
}
.scrollTargetBehavior(.viewAligned)
```
