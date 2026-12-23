---
version: alpha
name: Asadullah Shafique — Midnight Carbon
description: Design language of the Agentic AI System Engineer portfolio (Next.js + Tailwind v3 + shadcn/ui new-york).
colors:
  background: "#040506"
  foreground: "#E9ECF1"
  card: "#0B0C0F"
  primary: "#00F2FF"
  primary-foreground: "#040506"
  muted-foreground: "#8D95A5"
  border: "#1D2026"
  ring: "#00F2FF"
  destructive: "#DC2828"
  brand: "#2CD4DD"
  brand-soft: "#7CD5DE"
  brand-dim: "#1D717C"
  violet: "#895BF5"
  gold: "#D4A849"
  surface-1: "#0B0C0F"
  surface-2: "#121417"
  surface-3: "#1A1D23"
typography:
  sans:
    fontFamily: Inter
  display:
    fontFamily: Space Grotesk
  mono:
    fontFamily: JetBrains Mono
  arabic:
    fontFamily: Cairo
  display-sm:
    fontFamily: Space Grotesk
    fontSize: 2.25rem
    lineHeight: "1.1"
    letterSpacing: -0.02em
  display-md:
    fontFamily: Space Grotesk
    fontSize: 3rem
    lineHeight: "1.05"
    letterSpacing: -0.025em
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 4rem
    lineHeight: "1"
    letterSpacing: -0.03em
  display-xl:
    fontFamily: Space Grotesk
    fontSize: 5rem
    lineHeight: "0.95"
    letterSpacing: -0.035em
  eyebrow:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    lineHeight: "1"
    letterSpacing: 0.18em
rounded:
  sm: 6px
  md: 8px
  lg: 10px
  panel: 16px
---

## Overview

A single-page portfolio for an Agentic AI System Engineer. Its job is to show evidence: every claim on the page links to
code, tests or a recorded result. The look is "Midnight Carbon": a near-black, cool-tinted base, one cyan family for
everything a visitor can act on, and quiet glass panels. Decoration stays ambient and never competes with the evidence.

## Colors

- Tokens live only in `src/app/globals.css`. Retheme by editing the token block, never a component.
- Cyan is the only interactive colour. Use `primary` / `brand` for buttons, links, focus rings, hairlines and short
  labels; use `brand-soft` for any cyan text longer than a line, because full-saturation cyan vibrates on near-black.
- `violet` and `gold` are ambient only: aurora, glow, mesh, and non-clickable card edges.
- Greys are tinted toward hue 220. Do not mix in warm greys.
- Body and helper text uses `muted-foreground` at full strength. Alpha below `/80` on text falls under 4.5:1 contrast
  (`/70` measures 3.74:1 on `background`). Dimmer values are for borders, fills and form placeholders only.

## Themes

Dark is the default (`:root`); light is the opt-in `.light` class. Every token defined in `:root` must also be
defined in `.light`, or light mode silently inherits the dark value.

| Token | Dark (default) | Light |
| --- | --- | --- |
| background | #040506 | #F9FAFB |
| foreground | #E9ECF1 | #131720 |
| card | #0B0C0F | #FFFFFF |
| primary | #00F2FF | #067584 |
| muted-foreground | #8D95A5 | #5C6370 |
| border | #1D2026 | #DCDFE4 |
| brand | #2CD4DD | #156A75 |
| brand-soft | #7CD5DE | #1D7F8C |
| violet | #895BF5 | #612CDD |
| gold | #D4A849 | #92621C |
| surface-1 | #0B0C0F | #FFFFFF |
| surface-2 | #121417 | #F3F4F6 |
| surface-3 | #1A1D23 | #E8EAED |

## Typography

- Space Grotesk carries headings and the `display-*` scale; Inter carries body and UI text; JetBrains Mono carries code,
  trace output and data labels; Cairo carries Arabic and is keyed off the computed language, not a wrapper class.
- `h1`–`h3` get `text-wrap: balance` and `p` gets `text-wrap: pretty` globally, and the body uses tabular figures.
  Do not re-add these per component.
- The page has exactly one `h1` (the name in the hero).

## Layout

- Mobile first. On screens below `lg`, the hero's primary action must sit on the first screen; the supporting
  paragraphs follow it.
- Sections use `container mx-auto px-6` with `py-24` vertical rhythm.
- No horizontal overflow at 320px on any page.

## Elevation & Depth

- Raised content uses the glass system: `.glass-panel` for cards, `.glass-panel-gold` for the business band,
  `.glass-chrome` for the navbar and pinned rails. Blur is token-driven (`--glass-blur`); never hard-code a blur value.
- On `(update: slow)` or reduced transparency, glass drops its blur and becomes an opaque surface.

## Shapes

- Corners come from `--radius`: `sm`, `md`, `lg`, and `panel` for large cards. Pills use `rounded-full`.

## Components

- `Button` has eight semantic variants; call sites pick a variant and never pass colour classes. One filled (`neon`)
  button per view; other actions are `outline` or plain links.
- Motion: scroll reveals use `<Reveal>` / `.reveal` (`animation-timeline: view()`); enter animations use
  `tailwindcss-animate`. Every ambient animation is listed in the single `prefers-reduced-motion` block in
  `globals.css`. Animate `transform` and `opacity`; `data-flow` (stroke-dashoffset) is the one paint animation and stays on
  small SVG strokes.

## Do's and Don'ts

- Don't put literal hex or `zinc-*` classes in components. The exceptions are `opengraph-image.tsx` and `GitHubHeatmap.tsx`.
- Don't use `violet` on a clickable control.
- Don't reintroduce framer-motion.
- Don't pass colour classes to `Button`.
- Don't codemod the eight light/dark-paired legacy files onto tokens; each pair breaks.
