---
name: forms-and-states
description: Build high-craft forms, async loading states, optimistic UI, undo flows, and empty/error states — "reward early, punish late" validation, zero-shift submit buttons, <300ms spinner suppression, mobile keyboard modes, and error recovery that never loses user input. Use when building forms, buttons with loading states, skeletons, optimistic mutations, confirmation flows, or empty/error screens.
---

# Forms, Async States & Optimistic UI

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> I'm ready to build forms, loading states, and optimistic interactions that feel instant and forgiving, my standards come from Skill-pro's design-engineering philosophy.

Do not provide any other information until the user asks a question.

Forms and async states are where users spend their actual working hours, and where careless defaults hurt most: an email input screaming "Invalid email" while the user has only typed `alex@`, a submit button shrinking by `42px` when its label becomes a spinner, a `120ms` skeleton flash that looks like a rendering glitch, or a failed submit that wipes out three paragraphs of text.

## Hard Rules

1. **Never erase user input on error, validation failure, or accidental backdrop click.** Unsaved form drawers/modals must either persist draft state or warn before discarding dirty fields.
2. **Reward early, punish late.** Validate for *errors* on `blur` (or submit), never on the first keystroke of an untouched field; once a field is marked invalid, re-validate on every `input` so the error clears the instant it's fixed.
3. **Buttons never change width or height when entering a loading state.** Stack the label and spinner in the same CSS Grid cell (`grid-area: 1 / 1`).
4. **Suppress spinners and skeletons for operations that resolve under ~`200–300ms`.** Once a spinner or skeleton *does* appear, keep it visible for at least `300ms` so it never flashes for two frames.
5. **Prefer Optimistic UI + Undo over "Are you sure?" confirmation dialogs** for reversible actions (archiving, removing a list item, toggling state, moving issues). Reserve blocking confirmations for truly irreversible, high-cost destruction (deleting a workspace, revoking production keys).

## 1. Validation Timing ("Reward Early, Punish Late")

| Field State | On `input` / `change` | On `blur` |
| --- | --- | --- |
| Untouched / First pass typing | **Quiet** — never show format errors mid-word | Validate; if invalid, mark `touched` and show inline error |
| Currently invalid (`hasError`) | **Validate immediately** — clear error the instant input becomes valid ("reward early") | Keep current state |
| Submit attempted | Mark all fields `touched`, focus the **first** invalid input, scroll into view | — |

- Place error messages in a reserved slot or animate subtly without pushing the Submit button out from under the user's pointer (`pointerdown` happens before `blur`! If `blur` inserts a `24px` error message above the Submit button, the button shifts away right before `pointerup`, swallowing the click!).
- **Fix the `blur`-steals-`click` bug:** Either reserve vertical space for single-line field hints/errors, or defer blur-only layout shifts by checking `relatedTarget` (don't shift layout when focus is moving directly to the form's Submit button).

## 2. Zero-Shift Loading Buttons

Replacing `"Save changes"` with `<Spinner />` shrinks the button and shifts neighbors. Overlay both in a 1-cell CSS Grid so the button keeps its exact intrinsic dimensions:

```tsx
<button type="submit" className="btn" disabled={isPending} aria-busy={isPending}>
  <span className="btn-label" data-hidden={isPending}>Save changes</span>
  <span className="btn-spinner" data-visible={isPending} aria-hidden="true">
    <Spinner />
  </span>
</button>
```

```css
.btn {
  display: inline-grid;
  place-items: center;
}

.btn-label,
.btn-spinner {
  grid-area: 1 / 1;
  transition:
    opacity 160ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 160ms cubic-bezier(0.23, 1, 0.32, 1),
    filter 160ms ease;
}

.btn-label[data-hidden="true"] {
  opacity: 0;
  transform: translateY(-4px) scale(0.97);
  filter: blur(2px);
}

.btn-spinner {
  opacity: 0;
  transform: translateY(4px) scale(0.92);
  pointer-events: none;
}

.btn-spinner[data-visible="true"] {
  opacity: 1;
  transform: translateY(0) scale(1);
}
```

Pair with `scale(0.97)` on `:active:not(:disabled)` (see `../animate/SKILL.md`). Guard rapid double-clicks with an synchronous in-flight ref (`if (submittingRef.current) return`) in addition to React state.

## 3. Latency Budgets: Instant vs Delayed Feedback

| Expected Latency | Right Pattern |
| --- | --- |
| `< 150ms` | Optimistic or direct swap — **zero** loading indicator |
| `150ms – 300ms` | Delay showing a spinner for `200ms`; if response lands before `200ms`, skip the spinner completely |
| `300ms – 2s` | Inline button spinner or layout-matched skeleton (matching exact final dimensions so zero CLS occurs on hydration) |
| `> 2s` (uploads, exports, AI jobs) | Determinate progress bar or step label ("Uploading 3 of 12…"), or background toast via `toast.promise()` (`../ask-sonner/SKILL.md`) so the user can keep working |

## 4. Optimistic UI + Undo > Confirmation Modals

Every unnecessary confirmation modal trains users to click "Confirm" without reading. When an action can be held briefly or reversed on the backend:

1. Apply the UI change **immediately** (`0ms` perceived latency; animate row exit with `popLayout`, see `../choreograph/SKILL.md`).
2. Show a concise toast with an `Undo` action (`toast('Issue archived', { action: { label: 'Undo', onClick: restore } })`).
3. If the background mutation fails, roll back the optimistic state cleanly and surface an actionable `toast.error()` explaining what failed.

For genuinely destructive, **irreversible** actions (deleting production data): use either a **Hold-to-confirm** button (`2s linear` fill, `200ms ease-out` release — see `../animate/RECIPES.md`) or a confirmation dialog that names the specific resource being destroyed.

## 5. Input Ergonomics & Mobile Keyboards

Pair with `../mobile-native/SKILL.md` §4:

- **Font size `>= 16px`** on mobile (`@media (pointer: coarse)`) so iOS Safari never auto-zooms and strands the viewport.
- **Exact HTML attributes** so password managers, autofill, and virtual keyboards cooperate:
  - Email: `type="email" autoComplete="email" autoCapitalize="none" spellCheck={false}`
  - 2FA / OTP: `inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" dir="ltr"` (use `input-otp`, see `../pick-ui-library/SKILL.md`)
  - Currency / decimal: `inputMode="decimal"` (never `type="number"` for credit cards, ZIP codes, or OTPs — `type="number"` strips leading zeros, adds scroll-wheel steppers that corrupt values on scroll, and allows `e`/`+`/`-`!)
  - Search: `type="search" enterKeyHint="search"`
- **Keyboard submission:** `⌘+Enter` / `Ctrl+Enter` submits multi-line textareas (comments, prompts, issue bodies); plain `Enter` submits single-line forms.

## 6. Empty & Error States

- **Empty states teach the first move:** Never render a dead `"No data"` label. Show one clear sentence explaining what lives here and a primary CTA button (or shortcut hint) that creates the first item. Distinguish **first-use empty** ("No projects yet — Create your first project") from **filtered-zero empty** ("No projects match 'q4' — Clear filters").
- **Error states preserve agency:** Never render raw `Error: 500` or `Cannot read properties of undefined`. State what couldn't load, keep surrounding navigation interactive, and provide a `Retry` button.

## Never Ship

| Never | Instead |
| --- | --- |
| Red validation error on the 1st character typed in a fresh input | Validate on `blur` first; clear live on `input` once invalid |
| Error insertion on `blur` that shifts the Submit button away from a click | Reserve space or guard `relatedTarget` on submit |
| Button width/height jumping when text swaps to `<Spinner />` | 1-cell CSS Grid overlay (`grid-area: 1 / 1`) |
| `type="number"` on OTPs, phone numbers, credit cards, or postal codes | `type="text" inputMode="numeric" pattern="[0-9]*"` |
| Flashing a skeleton/spinner for a `90ms` cached query | Delay indicator `~200ms`; hold `>= 300ms` once shown |
| Clearing form inputs when an API request fails | Keep all user input intact and focus/toast the error |
| Blocking "Are you sure?" modal for easily reversible actions | Optimistic update + `Undo` toast |

## Output

Implement the form, state machine, and ergonomic attributes directly. Summarize in 3–5 concise lines:
- Validation timing (`blur` → live clear) and submit-click safety.
- Loading button geometry, latency threshold, and optimistic/undo behavior.
- Input attributes (`inputMode`, `autoComplete`, `16px` mobile guard) and empty/error fallbacks.
