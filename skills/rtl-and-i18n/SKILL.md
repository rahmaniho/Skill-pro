---
name: rtl-and-i18n
description: Build native-quality Right-to-Left (Persian, Arabic, Hebrew) and multilingual interfaces — CSS logical properties, directional vs non-directional icon and animation mirroring, mixed-script bidirectional typography, safe isolation for emails/URLs/numbers, Intl formatting, and 35% translation expansion budgets. Use when adding RTL support, localizing an app, supporting Persian/Arabic/Hebrew, or fixing broken bidirectional text, mirrored icons, or backwards swipe/slide animations.
---

# RTL, Bidirectional Text & Multilingual UI Engineering

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> I'm ready to engineer your RTL and multilingual interface so every layout, icon, gesture, and script feels native, my standards come from Skill-pro's design-engineering philosophy.

Do not provide any other information until the user asks a question.

Flipping `dir="rtl"` on `<html>` exposes every shortcut in a codebase at once: hardcoded `margin-left` glues icons to labels, drawers slide out the wrong edge, chevrons point backward while play buttons accidentally flip backward too, Latin emails scramble inside Persian or Arabic sentences, and stacked diacritics clip at the top of buttons. Native-grade RTL is not a post-hoc `rtl:` patch — it is logical geometry, directional motion tokens, and bidirectional text isolation from day one.

## Hard Rules

1. **Logical CSS properties everywhere layout follows reading flow.** `margin-inline-start`, `padding-inline-end`, `inset-inline`, `text-align: start`, `border-start-start-radius` — reserve physical `left`/`right` only for physically fixed hardware or spatial metaphors (e.g. stereo L/R channels, map coordinates).
2. **Mirror directional navigation and progress; NEVER mirror media playback, clocks, checkmarks, or brand marks.** Blindly applying `transform: scaleX(-1)` to all SVGs in RTL is a defect.
3. **Flip directional motion and `transform-origin` along the inline axis.** Forward navigation, drawers, toasts, and swipe-to-dismiss must follow the active reading direction.
4. **Isolate embedded LTR tokens (`email`, `URL`, `@handle`, `+98...`, code, version numbers) inside `<bdi>` or `dir="ltr"`**, and set `dir="auto"` on user-generated text inputs and comments.
5. **Never build plurals, dates, or number separators with string concatenation.** Use `Intl.PluralRules`, `Intl.NumberFormat`, and `Intl.DateTimeFormat`.

## 1. Physical → Logical CSS Mapping

| Never (for flow-relative UI) | Always | Tailwind v3.4+ / v4 |
| --- | --- | --- |
| `margin-left` / `margin-right` | `margin-inline-start` / `margin-inline-end` | `ms-*` / `me-*` |
| `padding-left` / `padding-right` | `padding-inline-start` / `padding-inline-end` | `ps-*` / `pe-*` |
| `left: 0` / `right: 16px` | `inset-inline-start: 0` / `inset-inline-end: 16px` | `start-0` / `end-4` |
| `text-align: left` / `right` | `text-align: start` / `end` | `text-start` / `text-end` |
| `border-left` | `border-inline-start` | `border-s` |
| `border-top-left-radius` | `border-start-start-radius` | `rounded-ss-*` |

Note on `transform: translateX(...)`: CSS `translateX(100%)` is **physical** — positive `X` always moves right, even under `dir="rtl"`! Drive inline-axis transforms through a direction multiplier token:

```css
:root { --dir: 1; }
:root[dir="rtl"], [dir="rtl"] { --dir: -1; }

/* Slides from the inline-end edge in both LTR (+100%) and RTL (-100%) */
.drawer-end[data-closed] {
  transform: translateX(calc(100% * var(--dir)));
}
```

## 2. What Mirrors vs What Never Mirrors

| Category | Mirror in RTL? | Examples & Reasoning |
| --- | --- | --- |
| **Navigation & hierarchy** | **YES** | Back/forward arrows (`←`/`→`), breadcrumb chevrons, sidebar collapse icons, external-link diagonal arrows (`↗` → `↖`), tree disclosure triangles |
| **Reading order & progress** | **YES** | Progress bars, multi-step wizards, horizontal carousels, skeleton shimmer sweep direction, text-alignment icons (bulleted list lines) |
| **Asymmetric UI chrome** | **YES** | Chat bubbles tails, notification drawers, swipe-to-delete / swipe-to-reply axes |
| **Media & universal time** | **NO** | Play/pause/fast-forward/rewind (`▶` always points right for tape/timeline standards), volume sliders, circular clockwise refresh/clock hands |
| **Checkmarks & asymmetrical objects** | **NO** | Checkmarks (`✓` — never flip backward!), magnifying glass (`🔍`), key, slash `/` in keyboard shortcuts (`⌘K`), brand logos |
| **Code, math & phone numbers** | **NO (`dir="ltr"`)** | `+98 912 345 6789`, `v2.4.1`, `user@example.com`, URLs, credit cards, OTP boxes (digits are entered left-to-right even in Persian/Arabic!) |

Wait — verify that OTP detail: **even in Arabic, Persian, and Hebrew, multi-digit numbers and OTP verification codes are read and typed left-to-right** (`1 → 2 → 3 → 4`). Force `dir="ltr"` on OTP containers (`input-otp`), phone inputs, and credit card fields, or focus jumps backward on every digit!

## 3. Directional Motion & Gesture Mirroring

Pair with `../choreograph/SKILL.md` and `../gestures/SKILL.md`:

- **Forward vs Back step transitions:** In LTR, "Next" brings new content in from the right (`+X`) while pushing old content left (`-X`). In RTL, "Next" moves forward in reading order — new content enters from the **left** (`-X`) and exits **right** (`+X`). Multiply `direction` by `isRTL ? -1 : 1` before passing `custom` to `AnimatePresence`.
- **Origin-aware popovers:** Base UI's `var(--transform-origin)` resolves automatically from physical anchor rects. When setting manual origins (`top right` for a profile menu), map them via `[dir="rtl"]` (`top left`) so the menu still grows out of the avatar.
- **Swipe-to-dismiss / swipe-to-reveal:** Reverse horizontal velocity and offset signs (`const inlineX = isRTL ? -e.translationX : e.translationX`) so "swipe toward inline-end" feels identical in both directions.

## 4. Persian, Arabic & Mixed-Script Typography

- **Disable negative `letter-spacing` in Arabic/Persian scripts!** Arabic and Persian are cursive connected scripts (`نستعلیق` / `نسخ` / modern sans like `Vazirmatn`, `IRANSans`, `IBM Plex Sans Arabic`). Non-zero `letter-spacing` can sever ligatures (`لا`) or leave hairline gaps between connected glyphs in several engines:

```css
:lang(fa), :lang(ar), [dir="rtl"] {
  letter-spacing: 0 !important;
}
```

- **Generous `line-height` (`1.65–1.8` for body, `>= 1.3` for headings):** Persian/Arabic ascenders (`ک`, `گ`, `آ`) plus deep descenders (`ی`, `ق`, `ر`) and vowel marks occupy more vertical space than Latin `x-height`. Tight `line-height: 1.1` + `overflow: hidden` slices dots off characters (`پ`, `ت`, `ی`), changing word meaning!
- **Pair Latin + RTL fonts cleanly with `unicode-range`:** Declare your Latin UI font (`Inter`, `Geist`) first with Latin `unicode-range` (or vice versa with `size-adjust`) followed by `Vazirmatn` / `IBM Plex Sans Arabic`, so English product names (`Linear`, `Sonner`, `API`) inside Persian paragraphs render in crisp Latin geometry instead of fallback glyphs.
- **Numerals:** In Persian (`fa-IR`), prose, prices, dates, and counts use Extended Arabic-Indic Persian digits (`۰۱۲۳۴۵۶۷۸۹`, via `new Intl.NumberFormat('fa-IR')` or `font-feature-settings: "ss01"` in Vazirmatn), while code, URLs, IP addresses, and version tags stay ASCII (`0-9`). Never convert digits with naive `.replace(/\d/g, ...)` across raw HTML or URLs!

## 5. Bidirectional Isolation (`<bdi>` & `dir="auto"`)

The Unicode Bidirectional Algorithm gets confused by punctuation (`.`, `@`, `-`, `+`, parentheses) at the boundary between RTL text and LTR identifiers:

```html
<!-- Broken in RTL: "+98 21 8877 6655" or "user@acme.com!" reorders punctuation/segments -->
<p>ایمیل تایید به user@acme.com! ارسال شد.</p>

<!-- Correct: <bdi> isolates embedded dynamic values, phone numbers use dir="ltr" -->
<p>ایمیل تایید به <bdi>user@acme.com</bdi>! ارسال شد.</p>
<a href="tel:+982188776655" dir="ltr">+98 21 8877 6655</a>

<!-- User-authored inputs/messages pick direction from their first strong character -->
<textarea dir="auto" name="comment"></textarea>
```

## 6. Translation Expansion Budget (`+30%–40%`)

English UI labels ("Save", "Views", "Edit") expand by **30%–40%** in German, French, and Russian, and change word count in Persian/Arabic:
- Never set fixed `width` on buttons, tabs, or badges — use `min-width` + horizontal padding (`padding-inline`).
- Allow navigation rails and filter bars to wrap or overflow gracefully, and stress-test with `../break-ui/SKILL.md` in both `dir="ltr"` and `dir="rtl"`.

## Never Ship

| Never | Instead |
| --- | --- |
| `margin-left` / `padding-right` / `text-align: left` on UI chrome | `margin-inline-start`, `padding-inline-end`, `text-align: start` |
| Negative or positive `letter-spacing` on Persian/Arabic text | `letter-spacing: 0` on `:lang(fa), :lang(ar), [dir="rtl"]` |
| Flipping checkmarks (`✓`), play icons (`▶`), or clocks in RTL | Mirror only directional navigation/progress icons |
| RTL OTP inputs or phone fields without `dir="ltr"` | Explicit `dir="ltr"` on OTP, phone, card, URL, and code inputs |
| Un-isolated emails/handles/filenames inside RTL sentences | Wrap dynamic values in `<bdi>` |
| Hardcoded `+X` drawer/step slides ignoring `dir="rtl"` | Multiply inline offsets by `--dir` (`1` LTR, `-1` RTL) |
| String-concatenated plurals (`count + " items"`) | `Intl.PluralRules` + `Intl.NumberFormat(locale)` |

## Output

Apply the logical CSS, bidirectional isolation, typography, and motion direction fixes. Summarize in 3–5 concise lines:
- Physical properties converted to logical equivalents.
- Icons, animations, and OTP/numeric inputs mirrored vs preserved.
- Bidirectional (`<bdi>`, `dir="auto"`) and script-specific typography (`letter-spacing: 0`, `line-height`) safeguards applied.
