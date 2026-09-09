---
name: Unseen
description: A quiet signal readout, not a brochure — but a calm one, not a HUD.
colors:
  reveal-signal-blue: "#0eadff"
  conceal-signal-green: "#39ca8e"
  alert-signal-red: "#f23c57"
  void-ground: "#0e0e0e"
  panel-surface: "#17171a"
  panel-line: "rgba(255, 255, 255, 0.09)"
  foreground: "#f4f4f2"
  foreground-dim: "rgba(244, 244, 242, 0.66)"
  foreground-faint: "rgba(244, 244, 242, 0.56)"
typography:
  display:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  data:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.02em"
rounded:
  pill: "9999px"
  md: "6px"
  lg: "8px"
spacing:
  section-y: "6rem"
  section-y-lg: "8rem"
components:
  button-primary:
    backgroundColor: "{colors.reveal-signal-blue}"
    textColor: "#04141c"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  panel:
    backgroundColor: "rgba(255,255,255,0.05)"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "24px"
  pill-tag:
    backgroundColor: "rgba(255,255,255,0.05)"
    textColor: "{colors.foreground-faint}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
---

# Design System: Unseen

## Overview

**Creative North Star: "The Quiet Signal"**

Unseen's whole pitch is that it reads signals Snapchat's own client already has but doesn't show you — presence, typing, peeking, read receipts. The site stages that as a soft, live readout rather than a feature list: a few faint concentric rings behind the hero, with a couple of signals drawn as thin colored lines finding their way to a quiet label. The three brand colors carry real meaning — blue for what's active, green for what's been silenced, red for what's an alert — but the execution stays close to the extension's own plain, friendly UI: soft `bg-white/5` panels, one sans typeface, sentence-case copy, no dial chrome.

This is a second pass on an earlier version of the redesign that leaned much harder into an "instrument console" reading — heavy monospace, all-caps HUD labels, a ticked dial, drawn corner brackets on every panel. That read as considerably more technical than the product actually is, so this pass keeps the ring/signal idea (it's a good one) and strips the console cosplay around it: no degree ticks, no brackets, no all-caps mono labels outside a couple of real version numbers. It also replaced the original generic dark-SaaS incumbent before that (gradient hero, floating blurred orbs, uniform icon-cards) — both predecessors are the anti-reference here.

**Key Characteristics:**
- Near-black ground with three signal colors doing double duty as both brand and data legend
- A soft concentric-ring / thin-signal-line hero, understated rather than instrument-panel literal
- Content reads as simple icon + title + description rows and plain soft panels — never brackets, never a uniform icon-card grid
- One typeface (Space Grotesk) for everything readable; monospace is reserved for the one or two real version numbers on the page
- No kickers, no gradient text, no blurred glow orbs, no colored left-borders, no drawn HUD chrome

## Colors

Three saturated signal colors against one near-black ground; nothing else competes for attention.

### Primary
- **Reveal Signal Blue** (`#0eadff`): the "active/present" state. Primary CTA background, focus rings, caret, link hover, and every "what it reveals" section element.

### Secondary
- **Conceal Signal Green** (`#39ca8e`): the "silenced/idle" state. Used across "what it silences" and anywhere a control is framed as successfully suppressing a signal.

### Tertiary
- **Alert Signal Red** (`#f23c57`): the "alert" state. Reserved for the peek track in the hero and the risk-notice panel — genuinely important content only, never decorative.

### Neutral
- **Void Ground** (`#0e0e0e`): page background. Chosen for the real use scene — a laptop at night beside an open Snapchat tab — not the category default.
- **Panel Surface** (`rgba(255,255,255,0.05)`, `bg-white/5`): the fill for every soft panel, tile, and card — matches the extension's own `Section` component fill exactly.
- **Panel Line** (`rgba(255,255,255,0.09)`): borders and dividers where a panel needs one (the hero CTA card, the divided signal-row lists); most panels use the tinted fill alone with no border at all.
- **Foreground** (`#f4f4f2`): headings and primary text.
- **Foreground Dim** (`rgba(244,244,242,0.66)`): body/paragraph text.
- **Foreground Faint** (`rgba(244,244,242,0.56)`): captions, footnotes, footer nav — tuned to still clear 4.5:1 against Void Ground.

### Named Rules
**The Legend Rule.** The three signal colors are never chosen for decoration. Blue always means active/reveal, green always means concealed/idle, red always means alert. A new UI element introducing a fourth "meaning" color is a system violation, not a style choice.

## Typography

**Display Font:** Space Grotesk (with ui-sans-serif, system-ui fallback)
**Body Font:** Space Grotesk (same family — the pairing is size/weight, not a second typeface)
**Data Font:** IBM Plex Mono — used sparingly, see rule below.

**Character:** Space Grotesk's geometric-with-quirks letterforms carry the entire page — headings, body copy, hero track labels, panel tags, footer nav. It reads clean and a little technical at display size without needing a second typeface to do the work.

### Hierarchy
- **Display** (600, `clamp(2.25rem, 6vw, 6rem)`, 0.95 line-height): the "Unseen" wordmark and section headings (`h2`).
- **Body** (400, 1rem–1.25rem, 1.6 line-height): paragraph copy, capped near 60ch per column.
- **Small label** (400–500, `text-xs`–`text-sm`, sentence case): panel tags, hero track labels, footer nav, install-step captions. Regular Space Grotesk, not mono, not all-caps.
- **Data** (500, `text-xs`, tabular-nums): the one or two real version-number digits on the page (hero CTA card, install console).

### Named Rules
**The One Mono Exception Rule.** IBM Plex Mono appears in exactly one place: literal version-number digits. Every tag, label, badge, and nav item on the page is regular-weight Space Grotesk in sentence case — the previous version's all-caps mono labels are the single biggest thing that made the site read as more technical than the product.

## Layout

Single-column content, `max-w-4xl` (signal rows, message tools, install steps) or `max-w-3xl` (hero), centered, `px-6`. Sections run large vertical rhythm (`py-24` to `py-32`) so each section gets room before the next. The hero is the one exception to single-column flow: a full-bleed, centered SVG ring system sits behind the text column, bleeding past the viewport edge on mobile (`130vw`) and settling to `90vw`/capped at `1000px` on larger screens; its two labeled tracks are hidden below the `sm` breakpoint where there isn't room for them to sit clear of the text. The message-tools section is the one place content uses a bento-style variable grid (`sm:grid-cols-3` with 1–2 column spans) instead of a single column, to avoid uniform-tile rhythm.

## Elevation & Depth

Flat by design — no drop shadows anywhere. Depth is conveyed through one soft layer only: `bg-white/5` panels over the void ground, lightening slightly on hover (`rgba(255,255,255,0.07)`) — the same trick the extension's own `Section` component uses. The hero's CTA card is the one panel with a real border and backdrop blur, because it needs to legibly sit over the ring art.

### Named Rules
**The No-Orb Rule.** Ambient texture comes only from the fixed-size dither dot-field (`.dither-field`) or the radial `void-ground` legibility scrim behind the hero text column. A soft, colored, blurred circle used as background decoration is a regression to the rejected incumbent design.

## Shapes

Two radii: `pill` (small tags) and a shared `6–8px` for buttons/panels — nothing sharp, nothing heavily rounded, matching the extension's own `rounded-lg`/`rounded-md` vocabulary. Panels get their edge from a tinted fill, not a border and not drawn corner brackets — an earlier pass used bracket chrome on every panel and it read as HUD cosplay the product doesn't have; it's gone.

Two browser-surface details sit outside this scale on purpose, not by drift: the custom scrollbar thumb (`4px` radius) and the `:focus-visible` outline (`2px` radius) are themed to match the palette per the craft floor's "browser surfaces" rule, but their radius follows what reads correctly at that tiny native scale, not the panel/button ramp.

## Components

### Buttons
- **Shape:** 6px radius (`rounded-md`).
- **Primary:** Reveal Signal Blue background, `#04141c` text (near-black navy, not pure black, for warmth at AA contrast), `px-6 py-3`, semibold. Hover lifts `-translate-y-0.5`; no shadow is added on hover — the lift alone is the affordance.
- **Secondary/Ghost:** transparent, `foreground-dim` text with an underline (`decoration-panel-line`), used for the "Install steps" jump-link.

### Panels / Tiles
- **Fill:** `bg-white/5`, lightening to `rgba(255,255,255,0.07)` on hover. No border by default.
- **Corner style:** plain `rounded-lg` (8px). No drawn brackets.
- **Internal padding:** 24px (`p-6`).
- **Tag:** where a panel needs a small descriptor (message-tools tiles), it's a `bg-white/5 rounded-full` pill in regular sentence-case text — never mono, never a colored border.

### Signal Row (signature component)
The recurring device for "what it reveals" / "what it silences": a small icon in a tinted circle (background = the section's legend color at 15% opacity, icon = full legend color, matching the icon language already used across `lucide-react` in the extension), a title, and a description. Rows are divided by a hairline (`divide-panel-line/60`) rather than boxed into cards, and height follows content — no uniform tile grid.

### Hero Ring Display (signature component)
The hero's backdrop: an SVG with 3 concentric circles (`panel-line`-colored, no ticks, no degree labels) and 2 short animated tracks (quadratic-bezier paths in legend colors) drawing outward from center on load, each ending in a small dot and a plain sentence-case label in Space Grotesk. A radial `void-ground` gradient scrim sits between the rings and the text column purely for legibility — functional occlusion, not decoration. Kept deliberately restrained (fewer rings, no ticks) compared to an earlier pass that read as a literal instrument dial.

### Navigation / Footer
No persistent nav bar — the site is a single scroll with in-page anchors (`#reveals`, `#conceals`, `#messages`, `#install`, `#risk`). Footer repeats the ghost mark + wordmark, contact links (Discord, email), and a link to `/privacy`, all in plain sentence-case text.

## Do's and Don'ts

### Do:
- **Do** assign every new saturated color use to one of the three legend roles (reveal/conceal/alert) or keep it neutral.
- **Do** use a plain `bg-white/5` panel when something needs a visual container — match the extension, don't invent new chrome.
- **Do** keep IBM Plex Mono to literal version-number digits and nothing else.
- **Do** vary row/tile height by content in list-like sections; a repeating uniform card is a rejected pattern.

### Don't:
- **Don't** add a kicker/eyebrow label above any heading.
- **Don't** reintroduce blurred gradient orbs or glass-as-decoration; texture comes from the dither field only.
- **Don't** reintroduce drawn corner brackets, ticked dials, or all-caps mono labels — that's the "too techy" version this system walked back from.
- **Don't** invent install counts, ratings, or testimonials — the product has none yet, and the site says so rather than filling the gap.
- **Don't** surface pricing or the Pro/license tier on this surface; that's an explicit, separate product decision not yet made.
