---
name: "SESE Announcement Board"
description: "High-legibility digital signage design system for a 55-inch 1080p school lobby display viewed at 10 ft."
---

## Overview

A calm, clean, and functional digital signage system designed for a wall-mounted 55-inch 1080p display in a school lobby or hallway, viewed at a typical distance of 10 ft (3 m) by students and staff walking past or pausing briefly.

Every color, type size, and layout ratio is grounded in legibility research: light-on-dark polarity reduces halation in bright indoor lobbies, high-contrast ratios (>= 7:1) support low-vision viewers, and strict content economy (the 3x5 rule, max 2 large elements per frame) ensures instant comprehension at a glance.

**Do's and Don'ts:**
- **Do** use only solid flat surfaces (`#0B1F3A`, `#14305A`, `#8B0000`, `#FFFFFF`).
- **Do** pair every color code (e.g., event categories) with a clear text label and a simple icon.
- **Do** keep all text and logos inside the 5% safe zone (`96px` horizontal / `54px` vertical in 16:9; `54px` horizontal / `96px` vertical in 9:16).
- **Do** use mixed case, left-aligned text, and generous line/letter spacing.
- **Don't** use gradients, glow effects, drop shadows, decorative illustrations, or busy photography.
- **Don't** use flashing, blinking, or scrolling/marquee text.
- **Don't** use yellow on white, light grey on white, red on green, or blue on red.
- **Don't** use Dark Red (`#8B0000`) for normal content; reserve it strictly for Urgent Notices.

## Colors

The palette uses a **Deep Navy** (`#0B1F3A`) primary background with **White** (`#FFFFFF`, ~16:1 contrast) primary text and **Light Blue** (`#A8C8F0`, ~9.5:1 contrast) secondary labels. **Gold** (`#FFD700`, ~11.8:1 on Deep Navy, ~9.4:1 on `#14305A`) is the single accent color: **exactly one gold item per screen**, reserved for the single most important item (Screen 1: the event date/time line; Screen 2: the time of the next upcoming event, i.e. the first row; Screen 3: none). Everything else uses White or Light Blue. **Slightly Lighter Navy** (`#14305A`) groups utility content without borders or shadows. **Dark Red** (`#8B0000`) with white text (~10:1) is reserved exclusively for Urgent Notices. A **Reverse-Polarity** white surface (`#FFFFFF` with `#0B1F3A` text) is included for A/B legibility testing; its single accent is a dark gold-brown (`#664A00`, 8.25:1 on `#FFFFFF`, 7.33:1 on `#EDF2F8`) used only on the event date/time line.

**Category tags** (Academic, Club, Sports) all use the same White text; they are told apart by icon and text label, never by colour alone.

```yaml
colors:
  background: "#0B1F3A"
  on-background: "#FFFFFF"
  surface: "#14305A"
  on-surface: "#FFFFFF"
  secondary-text: "#A8C8F0"
  accent: "#FFD700"
  on-accent: "#0B1F3A"
  urgent: "#8B0000"
  on-urgent: "#FFFFFF"
  reverse-bg: "#FFFFFF"
  on-reverse-bg: "#0B1F3A"
  reverse-surface: "#EDF2F8"
  on-reverse-surface: "#0B1F3A"
  reverse-secondary: "#1F3E6E"
  reverse-accent: "#664A00"   # >= 7:1 on #FFFFFF (8.25) and #EDF2F8 (7.33); was #7A5800 (6.51 / 5.79)
  outline: "#2B4C7E"
```

## Typography

All signage uses a single accessible sans-serif family: **Atkinson Hyperlegible Next** (loaded weights 400, 500, 700; fallback stack: **Inter**, then `sans-serif`), chosen for its distinct letterforms and open counters at distance. Exactly three signage sizes are used, derived from `Body (pt) = 12 + 2.4 × 10 ft = 36 pt` (`1 pt ≈ 1.33 px`):
- **Headline**: `96px` (`72pt`), Bold (`700`)
- **Body**: `48px` (`36pt`), Bold/Semibold (`700`) for key lines, Regular (`400`) for supporting lines
- **Fine print**: `32px` (`24pt`), Medium (`500`) for room numbers, dates, QR URLs, and category tags

Google Fonts load URL (must match the `fontFamily` tokens): `https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;700&family=Inter:wght@400;500;600;700&display=swap`.

```yaml
typography:
  headline:
    fontFamily: "Atkinson Hyperlegible Next, Inter, sans-serif"
    fontSize: 96px
    fontWeight: 700
    lineHeight: 108px
    letterSpacing: 0.5px
  body-key:
    fontFamily: "Atkinson Hyperlegible Next, Inter, sans-serif"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: 0.5px
  body:
    fontFamily: "Atkinson Hyperlegible Next, Inter, sans-serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 64px
    letterSpacing: 0.5px
  fine:
    fontFamily: "Atkinson Hyperlegible Next, Inter, sans-serif"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 44px
    letterSpacing: 0.5px
```

Signage sizes are exactly the three above. The annotation sheet (`signage_spec_token_annotation/code.html`) needs smaller text for its own labels; those are **documentation-only** tokens and are **not signage sizes**:

```yaml
doc-typography:   # documentation-only, never used on a signage frame
  doc-headline: { fontSize: 32px, fontWeight: 700, lineHeight: 38px }
  doc-body-key: { fontSize: 24px, fontWeight: 700, lineHeight: 32px }
  doc-body:     { fontSize: 24px, fontWeight: 400, lineHeight: 32px }
```

## Layout & Spacing

Frames are designed at native 1080p resolution: **1920×1080** (16:9 landscape, primary) and **1080×1920** (9:16 portrait, secondary), with zero stretching or letterboxing.
- **5% Safe Zone**: `96px` horizontal and `54px` vertical margins on 1920×1080; `54px` horizontal and `96px` vertical margins on 1080×1920.
- **Frame size**: every screen is one fixed root, `w-[1920px] h-[1080px]` (landscape) or `w-[1080px] h-[1920px]` (portrait), `overflow-hidden`.
- **Zone Split**: The Hero zone occupies 60–70% of the active area for the primary announcement; the Secondary Utility zone occupies 30–40% for "Next up" and the QR code block. Screen 1 landscape: `col-span-8` / `col-span-4`. Screen 1 portrait: CSS grid rows `65fr 35fr` with the 48 px gap (active height 1728 px = 1920 − 2 × 96 px); the utility content is stacked vertically (Next up, then QR at 208 px + URL).
- **Grouping**: Content is grouped using whitespace, proximity, and `#14305A` surface panels—never decorative borders. Maximum 2 large elements per screen.

```yaml
spacing:
  safe-x-landscape: 96px
  safe-y-landscape: 54px
  safe-x-portrait: 54px
  safe-y-portrait: 96px
  gap-xs: 8px
  gap-sm: 16px
  gap-md: 24px
  gap-lg: 36px
  gap-xl: 48px
  panel-pad: 40px
```

## Elevation & Depth

Flat architectural hierarchy with zero drop shadows, zero blur, and zero gradients. Depth is communicated strictly through tonal surface contrast (`#0B1F3A` canvas vs. `#14305A` utility panel) and generous whitespace.

## Shapes

Clean, restrained corner radii (`16px` on utility panels, `12px` on category tags and QR frames) soften the grid without drawing attention away from typography.

```yaml
rounded:
  none: 0px
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions between signage slides use a calm cross-fade (`300–500 ms`, `400ms` chosen, opacity only, `ease-in-out`). Standard announcement slides hold for at least `5 seconds` (`5000ms`), and text-heavy schedule slides hold for `10–15 seconds` (`12000ms`). Flashing, blinking, sliding, and scrolling text are strictly prohibited.

The loop is implemented in `player_16_9/code.html` and `player_9_16/code.html`: Screen 1 (5000 ms hold), cross-fade 400 ms, Screen 2 (12000 ms hold), cross-fade 400 ms, repeat. Screen 3 (urgent) and Screen 4 (reverse polarity) are **not** in the loop and are reachable by link only. With `prefers-reduced-motion: reduce` the player switches to an instant cut. The players read the values below from the `transitionDuration` tokens of the shared Tailwind config block (the runtime copy of this YAML); keep the two in sync.

```yaml
motion:
  slide-fade:
    duration: 400ms
    delay: 0ms
    timingFunction: ease-in-out
  slide-hold-standard:
    duration: 5000ms
    delay: 0ms
    timingFunction: linear
  slide-hold-schedule:
    duration: 12000ms
    delay: 0ms
    timingFunction: linear
```

## Voice & Content Strategy

Copy is direct, calm, and scannable at walking speed:
- **3×5 Rule**: Headlines use a maximum of 3 lines with <= 5 words per line. Total slide copy stays near 15–20 words (Screen 1 target: 20 words or fewer; list screens such as Today's Schedule: 50 words or fewer). Words are counted as whitespace-separated tokens of visible text, excluding the QR graphic.
- **Viewing distance**: 10 ft (3 m) on a 55-inch 1080p display.
- **Mixed Case**: Never use ALL CAPS; mixed case preserves word-shape recognition at 10 ft.
- **Left-Aligned**: All primary and supporting text is left-aligned for predictable eye tracking.
- **Time & Date Format**: Use `5:30 PM` and `Thu, Oct 16` consistently across all screens.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/` (each shows the default and reverse variants; the category tag shows Seminar, IEEE and Laboratory; the event row also shows the `next` state that carries the single gold accent). Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Announcement Card** → `@components/announcement-card.html` — `announcement-card-default`
- **Category Tag** → `@components/category-tag.html` — `category-tag-default`
- **Date Time Block** → `@components/date-time-block.html` — `date-time-block-default`
- **Event Row** → `@components/event-row.html` — `event-row-default`
- **Footer Bar** → `@components/footer-bar.html` — `footer-bar-default`
- **Qr Block** → `@components/qr-block.html` — `qr-block-default`
