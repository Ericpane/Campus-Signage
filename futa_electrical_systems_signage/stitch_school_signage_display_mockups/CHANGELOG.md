# CHANGELOG: SESE Announcement Board signage revision

Verified by rendering every page in Chromium at its exact frame size (Tailwind and fonts served locally because this sandbox cannot reach the CDNs; same Tailwind 3.x, Atkinson Hyperlegible Next from Fontsource, Material Symbols from npm).

## Corrections

1. **Gold = one accent per screen.** Before: gold on every event time, clock, header date, Sports tag, footer URLs. After: S1 gold only on `Thu, Dec 17 • 10:00 AM – 1:00 PM`; S2 gold only on `9:00 AM` (row 1; other times white; header date and footer URL `#A8C8F0`); all three tags white text (icon + label differ); S3 none; S4 `#664A00` only on the date/time line. Focus rings changed from gold to white/navy so no second gold exists. Measured: exactly 1 gold element on every screen, both ratios.
2. **Word count.** Eyebrow, QR caption, `• 5 Events` removed; supporting line `Practical sessions on circuit design, embedded systems and engineering innovation.`; link `Next up: SESE Activities Schedule`; clock removed (see below); S2 footer `Tomorrow: Power Systems Research Seminar • 10:00 AM`, `Full calendar` and the second footer line dropped. Counts (whitespace tokens / excluding bare `•` `–` glyphs): S1 24 / 22 (both ratios), S2 51 / 50 (both ratios), S3 17 (unchanged copy), S4 24 / 22 (identical to S1; the separate 4-word `Back to primary display` prototype link is excluded).
   - **NOT MET: Screen 1 is 24 words, target 20.** With the clock removed (the brief's first cut), the strings the brief fixed (headline 5, supporting 5, date/time line 9, Next-up 4, URL 1) already total 24. I did not cut headline or date/time wording on my own. To reach 20, e.g. shorten the date line to `Thu, Oct 16 • 5:30 PM` (−3) and drop `This Week` (−2), or similar; your call.
   - **S2 is 51 tokens (50 excluding the `•` glyph), target 50.** One token over; not trimmed further because that would change header or row copy.
   - The date-time-block component remains in `components/` but is no longer placed on S1/S4 (clock removed).
3. **Reverse accent** `#7A5800` → `#664A00`: 8.25:1 on `#FFFFFF` (was 6.51), 7.33:1 on `#EDF2F8` (was 5.79). Updated in the design-system file, every Tailwind config, and the annotation sheet.
4. **9:16 zone split.** Before: hero `flex-1` (~80%), utility ~17%. After: grid rows `65fr 35fr`, 48 px gap. Measured on S1 and S4: hero 1092 px = 63.2% of the 1728 px active height, utility 588 px = 34.0% (gap 2.8%). 16:9 S1/S4 (col-span 8/4): hero 1136 px = 65.7% of 1728 px width, utility 544 px = 31.5%. Utility content stacked: Next up, then QR 208 px (240 px with frame) + URL. Every frame is now `w-[…px] h-[…px] overflow-hidden`; `min-h-[1024px]` and `data-stitch-vh` removed. `Fall Parent-Teacher` measures 881 px in the 972 px column, so no line-break change was needed; headlines are `whitespace-nowrap`. Pixel scan: all ink inside the safe zones on all 8 screens; no overflow or clipping. (S2 has a 3-zone list layout and S3 a single zone, so the 60–70% hero rule does not apply; S2 zones: header 108, events 614, footer 160 px on 16:9.)
5. **Player** `player_16_9/` and `player_9_16/`: two stacked iframes (S1, S2), opacity-only cross-fade, loop. Fade and hold values are read at runtime from the `transitionDuration` tokens in the page's Tailwind config block (the runtime copy of the design-system `motion:` YAML; the .md cannot be fetched under `file://`, so keep the two in sync). Measured: computed transition `0.4s ease-in-out opacity`; holds S1 5050/5060 ms and S2 12053 ms (16:9), S1 5069 ms and S2 12045 ms (9:16), the extra ~50 ms being timer and load latency; no dip (outgoing layer stays at full opacity until the incoming is opaque). `prefers-reduced-motion`: transition none, instant cut (verified on 16:9). S3 and S4 are not in the loop.
6. **Links** fixed per the table and click-tested: all 6 land on the right file; S4 `Next up` also tested. S4 visible text equals aria-label (`Back to primary display`); `Next up: SESE Activities Schedule` stays identical to S1 and links to the matching schedule screen (my choice; the brief did not specify).
7. **Figma.** I cannot write to Figma from here, so I took the HTML route: `components/` with `announcement-card`, `category-tag`, `date-time-block`, `event-row`, `footer-bar`, `qr-block` sticker sheets (default + reverse; tag Academic/Club/Sports; landscape + portrait where sizes differ) with `<!-- COMPONENT: name -->` markers. Each screen is a single fixed root `#screen` with `data-screen`, `data-zone` and the existing `data-component-id` names. I added an `event-row` `data-component-state="next"` for the gold-time row. Not tested by pasting into Figma.
8. **Housekeeping.** Font: switched to Atkinson Hyperlegible Next, weights 400/500/700 (500 for fine print); load URL, `fontFamily` tokens and design-system file agree. I could not reach Google Fonts from here, so the URL is unverified; the same weights exist in the Fontsource mirror. Fallback stack is `Inter, sans-serif` everywhere. `headline-mobile`, `body-mobile`, `body-key-mobile` removed; the annotation sheet uses `doc-headline/doc-body-key/doc-body`, labelled documentation-only. Annotation sheet updated (single-gold rule, word targets with current counts, new accent and ratios, hold times, 10 ft).

## Not changed / notes
- Icons in tags remain at the Material Symbols default 24 px (as in the original).
- Screen 1 16:9 still loads the unused Material Symbols stylesheet, as in the original.
- Players need the Tailwind/Google Fonts CDNs online, like the other pages.

## Contrast (all text/background pairs actually rendered; all ≥ 7:1)
| Text | Background | Ratio | Used on |
|---|---|---|---|
| `#664A00` | `#EDF2F8` | 7.33 | components |
| `#A8C8F0` | `#14305A` | 7.61 | S2, components |
| `#664A00` | `#FFFFFF` | 8.25 | S4, components |
| `#FFD700` | `#14305A` | 9.36 | S2, components |
| `#1F3E6E` | `#EDF2F8` | 9.46 | S4, components |
| `#A8C8F0` | `#0B1F3A` | 9.58 | S2, components |
| `#FFFFFF` | `#8B0000` | 10.01 | S3 |
| `#1F3E6E` | `#FFFFFF` | 10.65 | annotation, components |
| `#FFD700` | `#0B1F3A` | 11.78 | S1, components |
| `#FFFFFF` | `#14305A` | 13.12 | S1, S2, components |
| `#0B1F3A` | `#EDF2F8` | 14.68 | S4, annotation, components |
| `#FFFFFF` | `#0B1F3A` | 16.52 | S1, S2, components |
| `#0B1F3A` | `#FFFFFF` | 16.52 | S4, annotation, components |

Lowest pair: 7.33:1.

## Interactive pass (JavaScript, links, offline)

Motion stays inside the design system: opacity only, 400 ms ease-in-out, no sliding, flashing or scrolling, and `prefers-reduced-motion` gives instant changes. No visible words or elements were added to any signage frame, so the single-gold rule, word counts and safe zones are unchanged (hero 1136 px / utility 544 px on 16:9, 1092 / 588 px on 9:16, S2 zones 108 / 614 / 160 px, re-measured in Chromium).

1. **Runs offline, from any folder.** The Tailwind CDN, Google Fonts and Material Symbols links are gone. Tailwind is pre-built into `assets/css/tailwind.css`; Atkinson Hyperlegible Next (400/500/700) and the three icons in use (`school`, `groups`, `sports_basketball`) are embedded in `assets/css/fonts.css` as data URIs, so they also load from `file://` in Firefox. The old inline `<script id="tailwind-config">` copy is now one shared `assets/js/tokens.js`. Every page reference is relative; a static check found no broken or absolute path.
2. **Fit to any screen.** `assets/js/signage.js` scales the fixed frame as one piece to the window (scale 1 on a matching display). The viewport meta is now `width=device-width`.
3. **Entrance.** On load, each zone fades in one after another (140 ms apart). Event rows fade in individually on screen 2.
4. **Page changes.** Links cross-fade out before the next page loads.
5. **Everything links to everything.** Screens 3 and 4 and the spec and component sheets were previously unreachable or dead ends. A navigation bar (hidden until the pointer or keyboard is used, so a kiosk never shows it) and shortcuts (see README.md) now reach every page, and the 16:9 / 9:16 counterpart of each. New `index.html` hub with live thumbnails. The four `href="#"` links on `components/footer-bar.html` now open screen 1 in the matching orientation. Existing links (S1 ↔ S2, S4 → S1 / S2) are unchanged.
6. **Player.** Logic moved to `assets/js/player.js`; fade and hold values still come from the `transitionDuration` tokens (each iframe names its token in `data-hold-token`). Measured holds: S1 5021 ms, S2 12016 ms, no dip. Added: the active slide replays its entrance when it comes back, plus Previous / Pause / Next, ← → and Space for people at the screen.
7. **Spec sheet.** Click a colour value to copy it.

Not tested: Firefox, Safari and real signage hardware (tested in Chromium only). The clock removed in the earlier revision was not added back.
