---
name: "Wenes Benedict AC — Portfolio"
description: "Editorial Minimalism × Interactive Futurism portfolio for an AI/ML, Computer Vision, and Full-Stack Software Engineer."
colors:
  bg-canvas: "#0E0F0E"
  bg-elevated: "#151715"
  bg-surface: "#1C1F1B"
  text-primary: "#F2EFE9"
  text-secondary: "#A3A39C"
  text-muted: "#6B6C66"
  accent-primary: "#C5E063"
  accent-primary-dim: "#262D18"
  accent-secondary: "#8E9B77"
  status-paused: "#D4A359"
  border-hairline: "#262824"
  border-active: "#4A5434"
typography:
  display:
    fontFamily: "Manrope, Instrument Sans, sans-serif"
    fontSize: "clamp(3rem, 8.6vw, 6.8rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Manrope, Instrument Sans, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Manrope, Instrument Sans, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Instrument Sans, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
  full: "9999px"
spacing:
  gutter-desktop: "clamp(40px, 8vw, 128px)"
  gutter-mobile: "36px"
  section-y: "96px"
  section-y-lg: "128px"
components:
  button-primary:
    backgroundColor: "{colors.accent-primary}"
    textColor: "{colors.bg-canvas}"
    rounded: "{rounded.xs}"
    padding: "10px 20px"
    height: "46px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xs}"
    padding: "10px 20px"
    height: "46px"
  button-secondary-hover:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-primary}"
  modal-panel:
    backgroundColor: "{colors.bg-elevated}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
---

# Design System — Wenes Benedict AC Portfolio

## Overview

- **Aesthetic & Mood:** *Editorial Minimalism × Interactive Futurism* — calm, architectural, hairline-structured, and free of decorative clutter.
- **Visitor Mode:** *Experience* — the engineering work (live pipeline explorers, screenshot walkthroughs, and skill-to-project provenance) leads from the first viewport while the interface recedes.
- **Source of Truth:** Tokens live in [src/styles/variables.css](file:///d:/VS%20Projects/Portfolio/src/styles/variables.css) and base rules in [src/styles/globals.css](file:///d:/VS%20Projects/Portfolio/src/styles/globals.css).

## Colors

- **Neutral Surfaces:**
  - `--bg-canvas` (`#0E0F0E`): Primary warm obsidian-charcoal canvas.
  - `--bg-elevated` (`#151715`): Alternating section surface and modal container.
  - `--bg-surface` (`#1C1F1B`): Interactive hover surface and modal header/footer.
- **Ink:**
  - `--text-primary` (`#F2EFE9`): Warm bone off-white for headings and primary copy.
  - `--text-secondary` (`#A3A39C`): Warm stone grey for descriptions and supporting prose.
  - `--text-muted` (`#6B6C66`): Index numbers, captions, and quiet metadata.
- **Accents:**
  - `--accent-primary` (`#C5E063`): Signature olive-lime; reserved for active states, key highlights, and focus rings. **Keep under 5% of any viewport.**
  - `--accent-primary-dim` (`#262D18`): Low-opacity olive-moss fill for active pills, tabs, and selected nodes.
  - `--accent-secondary` (`#8E9B77`): Muted sage for secondary status indicators.
  - `--status-paused` (`#D4A359`): Muted amber-sand used solely for paused project status badges.
- **Borders:**
  - `--border-hairline` (`#262824`): `1px` structural dividers.
  - `--border-active` (`#4A5434`): Olive-tinted border on active/hovered controls.

## Typography

- **Display (`Getai Grotesk`):** Locally hosted single-weight display face for the hero name, section headings, project titles, and other prominent statements.
- **Body and Interface (`Martian Mono`, variable):** Locally hosted variable font for navigation, buttons, descriptions, and general interface copy; `16px` base with `line-height: 1.65` for readable long-form text.
- **Technical Metadata (`Departure Mono`):** Locally hosted OFL font for section numbers, project identifiers, skill tags, dates, and compact technical labels; use `font-variant-numeric: tabular-nums`.
- **Case Discipline:** Use sentence case for section headings and navigation links; avoid unnecessary all-caps or `//` terminal prefixes.

## Layout

- **Container:** `.editorial-container` (`width: min(1240px, calc(100% - clamp(40px, 8vw, 128px)))` on desktop; `calc(100% - 36px)` below `768px`).
- **Grid:** 12-column asymmetric desktop splits (`7/5` in Hero, `0.85fr/1.15fr` in About, `6/6` alternating bands in Selected Projects, `0.78fr/1.22fr` in Journey).
- **Rhythm:** Alternating `#0E0F0E` and `#151715` section bands with `py-24 sm:py-32` vertical pacing and `1px` hairline dividers (`divide-y divide-[var(--border-hairline)]`).

## Elevation & Depth

- **Flat Tonal Layering:** Depth is communicated through surface steps (`#0E0F0E` → `#151715` → `#1C1F1B`) and `1px` `#262824` hairlines rather than drop shadows or glassmorphism.
- **Exception:** `ProjectDossierModal` uses a subtle backdrop (`rgba(10,11,10,0.84)` + `backdrop-blur-sm`) and `shadow-2xl` to separate the dialog layer from the underlying page.

## Shapes

- **Crisp Micro-Radii:** `2px` (`rounded-[2px]`) for buttons, interactive pills, screenshot frames, and status badges; `4px` (`rounded-[4px]`) for `ProjectDossierModal`; `0px` for full-bleed hairline dividers; `9999px` only for small status dots and the navbar indicator.

## Components

- **Navbar (`src/components/Navbar/Navbar.tsx`):** `68px` fixed header with `rgba(14,15,14,0.86)` backdrop-blur on scroll, integrated `1.5px` `#C5E063` scroll-progress hairline, GSAP sliding active indicator on desktop (`>= 768px`), and full-viewport staggered drawer on mobile (`< 768px`).
- **Button (`src/components/Button/Button.tsx`):** `46px` min-height, `2px` radius, reduced-motion-safe magnetic pointer micro-interaction, and `ArrowUpRight` directional shift.
- **SectionHeading (`src/components/SectionHeading/SectionHeading.tsx`):** `Departure Mono` index (`01`–`05`), `Getai Grotesk` title with `#C5E063` highlight word, and optional right-aligned aside.
- **ProjectDossierModal (`src/components/ProjectDossierModal/ProjectDossierModal.tsx`):** 3-tab accessible dialog (`Overview & Problem`, `Architecture`, `Features & Stack`) with GSAP open/close/tab transitions and `Escape` / focus-restoration support.

## Do's and Don'ts

- **Do:** Use `gsap.matchMedia()` for `(prefers-reduced-motion: no-preference)` and simplify animations on mobile (`< 768px`).
- **Do:** Keep `#C5E063` olive-lime under 5% of any viewport so it retains visual authority.
- **Don't:** Introduce neon/cyberpunk glows, glitch effects, `//` terminal prefixes, or global custom cursor hijacking.
- **Don't:** Replace hairline editorial lists with repetitive rounded-rectangle card grids.
