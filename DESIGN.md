---
name: SneakyPandas
description: "A two-panda web studio told as a flat vermilion woodblock poster: giant Anton type, notched cartouches, and two samurai pandas who suit up as you scroll."
colors:
  shu: "#d8322a"
  shu-deep: "#b8261e"
  shu-dark: "#8f1b15"
  blush: "#f2a493"
  paper: "#f7efe2"
  paper-dim: "#eee3d0"
  ink: "#1f1714"
  ink-soft: "#3b2c26"
typography:
  giant:
    fontFamily: "Anton, Impact, Arial Narrow, sans-serif"
    fontSize: "clamp(4.25rem, 17.5vw, 16.5rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.02em"
  wide:
    fontFamily: "Archivo Variable, Arial Black, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.9vw, 1.75rem)"
    fontWeight: 850
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  label:
    fontFamily: "Archivo Variable, Arial Black, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "0.02em"
  body:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(0.95rem, 0.9rem + 0.2vw, 1.0625rem)"
    fontWeight: 520
    lineHeight: 1.55
    letterSpacing: "0em"
  garnish:
    fontFamily: "Mochiy Pop One, Hiragino Sans, Yu Gothic, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  notch: "14px"
  notch-card: "16px"
  notch-frame: "18px"
  pill: "9999px"
  seal: "50%"
spacing:
  hairline: "1px"
  gutter: "clamp(1rem, 2.4vw, 2rem)"
  rail: "clamp(3.25rem, 8vw, 7.25rem)"
  nav-height: "5.25rem"
  section-pad: "clamp(3.5rem, 9vh, 6rem)"
components:
  cartouche-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.shu}"
    rounded: "{rounded.notch}"
    padding: "10px"
  tier-featured:
    backgroundColor: "{colors.shu}"
    textColor: "{colors.paper}"
    rounded: "{rounded.notch}"
    padding: "40px 24px"
  tag-solid:
    backgroundColor: "{colors.shu}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "6px 12px"
  chip-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.shu-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  accordion-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.shu}"
    typography: "{typography.wide}"
    padding: "26px 32px"
  accordion-row-hover:
    backgroundColor: "{colors.shu}"
    textColor: "{colors.paper}"
  seal-cta:
    backgroundColor: "{colors.shu}"
    textColor: "{colors.paper}"
    rounded: "{rounded.seal}"
    size: "12.5rem"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "12px"
---

# Design System: SneakyPandas

## Overview

**Creative North Star: "The Woodblock Poster"**

The whole site is one flat, hot-vermilion print. Everything is two-dimensional: a single red (`shu`) carries the big type, the fills and the art, a warm washi paper holds the quiet sections, and a warm brown-black ink draws the details. Nothing has a drop shadow, a gradient surface or a 3D transform. Depth is made the way a woodblock printer makes it: by switching the whole sheet between red-on-paper and paper-on-red, by overlapping plates, and by a fine film of print grain over the lot.

The world is feudal Japan told by two pandas. **SneakyPandas** is the clan, and its crest (the Twins: two pandas circling in a ring, each the other's negative) is the one logo, used as the About crest, the contact seal, the favicon and the page-transition stamp. The two founders are its warriors. **Nakul, "the strategist",** is the general: red lacquer plates over black, a tall helmet crowned with a sweeping crescent, a moon mon. **Siddhi, "the mischief",** is the shinobi: ink-black kit, a red hood and scarf with streaming tails, a shuriken pinned to the brow, a sakura mon. Both begin bare-headed in a straw hat and *suit up*: hat lifts off, neck guard drops, helmet lands, crest blooms, mask clicks on, plates swing in. The hero scrubs this across a long pinned scroll, and the Meet the Masters cards replay it on hover.

Japanese is garnish, never load-bearing. Katakana sits under names, one-stroke kanji number the five steps of the Way, and a curtain stamp carries a two-character mark. All of it is redundant with English that carries the real meaning. The language of the site is English only.

**Key Characteristics:**
- Flat 2D poster: one red, one paper, one ink; no shadows, no gradients on surfaces.
- Scale as the hero: single words set at up to 16.5rem in Anton, with tiny wide labels beside them.
- Print furniture: hairline margin rails with rotated "02 / 08" counters, notched (concave-cornered) frames, a multiply-blended grain overlay.
- Section tone flips between red and paper; the nav reads whichever it sits over.
- Motion is the storytelling: pinned hero, letters rising from masks, wipes and floods, never decoration for its own sake.
- Two distinct heroes of the story: the general and the shinobi, drawn as inline SVG.

## Colors

A one-hue palette. Red does all the shouting; the neutrals are warm, never grey or white.

### Primary
- **Shu Vermilion** (`#d8322a`): the red. Giant headline words, section floods (`tone="red"` frames), the hero ground, the seal, hover floods, cursor seal. Small text is never set in this red on paper.
- **Deep Shu** (`#b8261e`): the body copy colour on paper and the small-text red. About 5:1 on paper, which is what keeps small red text AA-legible.
- **Dark Shu** (`#8f1b15`): shading inside illustrations only (armour folds, scarf shadow). Never a UI colour.

### Secondary
- **Blush** (`#f2a493`): cheeks on the pandas and the occasional soft wash (an open profile card's background is Blush at 40%).

### Neutral
- **Washi Paper** (`#f7efe2`): the page and every light section; also the type colour on red.
- **Dim Washi** (`#eee3d0`): an inset ground for cards and the scrollbar track.
- **Sumi Ink** (`#1f1714`): the armour, linework, the cursor dot, the focus ring, the skip link. Warm, never `#000`.
- **Soft Ink** (`#3b2c26`): secondary linework inside illustrations.

### Named Rules
**The One Red Rule.** There is exactly one red voice. Variants (`shu-deep`, `shu-dark`) exist for legibility and shading, not as a second accent. No blues, greens or golds appear anywhere on the site.

**The Small-Text Rule.** Small text on paper is `shu-deep`. Small text on red is paper, bold and uppercase. Never `shu` at body size on paper.

**The Hairline Rule.** Dividers are `shu` at 55% (`--line`) on paper and paper at 45% on red. They are 1px, always.

## Typography

**Display Font:** Anton (with Impact, Arial Narrow fallback)
**Body Font:** Archivo Variable (with system-ui fallback), run at normal width for body and expanded (`font-stretch` 112–125%) for headings and labels
**Garnish Font:** Mochiy Pop One, kana and kanji only

**Character:** A tall, tight poster face against a wide, heavy grotesque. The contrast is the point: a monolith word, then a small expanded line that sets it. Typefaces swap from one file (`src/styles/fonts.css`).

### Hierarchy
- **Giant** (Anton 400, `clamp(4.25rem, 17.5vw, 16.5rem)`, line-height 0.86, tracking -0.02em, uppercase): the section words (ARTS, CONQUESTS, THE PACT) and the hero name. Letters climb out of a baseline mask in random order, tied to scroll.
- **Wide** (Archivo 850, `font-stretch: 125%`, line-height 1.02, uppercase): kickers, nav links, list and accordion titles, tier names, emails. Sizes run roughly 1.05rem to 2.2rem by role.
- **Label** (Archivo 750, `font-stretch: 112%`, 0.8125rem, tracking 0.02em, uppercase): rail counters, tags, captions, terms. Always uppercase.
- **Body** (Archivo 520, `clamp(0.95rem, 0.9rem + 0.2vw, 1.0625rem)`, line-height 1.55): paragraphs, capped around 40–52ch and centred under poster headings.
- **Garnish** (Mochiy Pop One 400): katakana under founder names, kanji step markers, curtain stamp. Never a sentence.

### Named Rules
**The Monolith Rule.** One giant word per section, not two. If two things want to be giant, one of them is a Wide.

**The Garnish Rule.** Japanese characters never carry information a visitor needs. If removing them changes the meaning, they are in the wrong place.

## Layout

Every section is a **frame**: a three-column grid `[rail | body | rail]` where the rails are `clamp(3.25rem, 8vw, 7.25rem)` wide, separated from the body by 1px hairlines. Rotated rail labels sit in them: a counter like "05 / 08" near the top and the chapter name lower down, riding sticky so they travel with the viewport and clip to their own section. Below 768px the rails and their labels vanish and the body takes the full width (rail = 0).

Sections alternate between paper and red ground, and the order is the story: Hero (pinned), About, Base (territory map), Arts, Marquee, Conquests (work), Way, Masters, Pact (pricing, seal, FAQ), Footer. Content is centred on a poster axis rather than left-aligned; cards in the Arts grid stagger vertically in alternating columns. Vertical rhythm is generous: `clamp(3.5rem, 9vh, 6rem)` of padding around major blocks and ~`clamp(2.25rem, 6vh, 3.75rem)` between a title and what it introduces, so a title always shares the screen with its content.

The nav is a fixed three-up bar (Menu, Work, Contact) 5.25rem tall (4rem on mobile). It shows over anything, takes the section's tone (paper text over red, red on paper), tucks away when scrolling down and returns on scroll up. The Menu opens a full-screen overlay of three cards (studio, Nakul, Siddhi) that glide to their targets.

Founder detail lives in the single page, not on its own routes: `/#nakul` and `/#siddhi` deep-link to an open profile.

## Elevation & Depth

**Flat by default, and flat all the way down.** There are no box-shadows anywhere in the system. Depth is conveyed by:

1. **Tone flips**: the whole section switches between red and paper.
2. **Overlap**: the About sheet slides up over the still-pinned hero (a `-70svh` margin overlap).
3. **Print grain**: a fixed, `multiply`-blended fractal-noise layer at 13% opacity over the entire page, so flat fills feel inked rather than rendered. Touch screens print the same grain unblended: blending re-reads the whole screen on every scrolled frame.
4. **The curtain**: a red panel wipes up over the page during jump navigation with the clan crest spinning in, a stage change rather than a surface.

### Named Rules
**The No-Shadow Rule.** If something needs to feel lifted, change its colour or scale it, don't shade it.

## Shapes

The signature shape is the **notch** (a "cartouche"): a rectangle whose four corners are *concave* quarter-circles, like a print border or a seal impression. Radius is 12–20px depending on the box (14px default fill, 16px cards, 18px outer frames, 20px for the profile panel). It is applied two ways: as a CSS mask on solid fills (`.notch`), and as a measured SVG outline (`Cartouche`) that draws a 1px stroke following the same path, optionally doubled with an inner line inset 8px. The outline can be drawn on with DrawSVG.

Everything else is straight-edged or fully round: seals and avatar lenses are circles, tags are square blocks, chips are pills, the accordion markers are drawn plus-signs. Small rotated squares (45°) act as bullet diamonds. There are no rounded rectangles in the 4–12px range, because soft corners are not part of this print.

The rising-sun ray motif is excluded. A plain solid red disc is fine.

## Components

### Cartouche Card (Arts cards, tiers, profile panel)
A notched fill inside a 1px notched outline, with 8–10px of paper between the two so it reads like a framed print.
- **Shape:** concave 14–18px corners (`rounded.notch*`)
- **Default:** paper fill, red type, `shu-deep` body.
- **Featured:** red fill, paper type. The middle pricing tier ("The Stronghold") uses this.
- **Art slot:** 3:4 notched window holding a looping geometric pattern (orbit, blocks, coins, waves) in GSAP-driven SVG.

### Accordion Row (work list, FAQ)
A year or index + title, ruled by hairlines. Hover floods the row red from the bottom (`scaleY` origin bottom, 500ms ease-out) and flips type to paper. Click unfolds a red panel (one open at a time): body copy at left, notched image windows wiping up in sequence at right. The plus marker rotates 135° into a cross. Rows slide in from the left on first view. In the work list a closed row shows its cover in a notched frame that trails the pointer (`CoverPeek`, mouse only).

### Territory Map
Voronoi provinces cut to the exact size of their box, one studio fact in each. Under a mouse a province floods with ink from where it was entered and shoulders its neighbours aside; the dojo never moves.

### Tags and Chips
- **Solid tag:** red block, paper uppercase label (role names on the profile card).
- **Outline chip:** pill, 1px hairline, `shu-deep` label (art-card items, strengths).
- **Term bullet:** a small rotated red square beside a label.

### Navigation
Three wide-weight links centred in thirds. Underline is a 0.12em bar that scales in from the left on hover or focus (`.u-line`, 450ms). Text colour follows the section under the bar.

### Cursor
On fine pointers, a small ink dot plus a trailing ring. Over anything labelled (`data-cursor`) the ring swells into a red seal stamped with its word ("Open", "Go", "Write", "Copy"); over red surfaces it flips to paper. Over a founder's name it becomes a round photo of them. Hidden entirely on touch.

### Seal CTA (the one action)
The clan crest on a 12.5rem red disc. Hover gives it a half-turn (the Twins look the same either way up) and scales it 1.05. A shockwave ring pulses on reveal. It opens `mailto:` to both founders; the emails beneath are click-to-copy.

### Marquee
Two counter-running rows of giant type, with velocity-driven speed and skew from scroll.

### Founder Avatars (signature)
Two flat inline-SVG pandas side by side. Nakul wears red lacquer plates over black, a tall helmet with a crescent, the moon mon; Siddhi wears black shinobi kit, red hood and scarf tails, a shuriken, the sakura mon. Hover suits up the armour in one soft, overlapping timeline; click opens a short profile (photo in a red circular lens, greyscale and multiplied onto red until hovered) with name, kana, role tag, one-line head, strengths and contact links.

### Clan Entrance (loader, signature)
Nakul and Siddhi swing in one-handed on two ropes, almost touch paws, cross, then swing back at the viewer until they fill the screen and part like a curtain onto the hero, which is already mounted underneath. They wear the clan face (`src/art/pandaPaths.ts`) but are the site's one *furry* drawing: combed, tufted edges that stream with the swing, no kimono. Nakul keeps the court hat, moustache and sash; Siddhi the headband, grin and scarf. Still flat: solid fills, no shadows. `src/art/swing/scene.ts` holds the choreography (`BEATS`), `panda.ts` the drawing; both are pure functions of time, so `/dev/swing.html` can print any moment as a contact sheet. Reduced motion skips it.

### Hero Panda (signature)
Pinned title card. The name climbs out of masks on load; on scroll the name eases up and out, the panda grows and suits up piece by piece, then the About sheet slides over. Every animated element has an outer layer owned by scroll and an inner layer owned by the entrance so they never fight.

## Do's and Don'ts

### Do:
- **Do** keep every surface flat: solid fills, 1px hairlines, concave notched corners.
- **Do** set small text on red in paper, bold and uppercase; set small red text on paper in `shu-deep` (`#b8261e`).
- **Do** give each section one giant Anton word and a small wide kicker above it.
- **Do** use the 3-column frame (rails + body) with hairlines, rotated labels and "NN / 08" counters for every section.
- **Do** draw the two founders as distinct warriors: Nakul the red-plated general with a crescent, Siddhi the black-and-red shinobi with a shuriken. Never swap or merge their kit.
- **Do** use the one clan crest (the Twins) for logo, favicon, seal, curtain and link preview. The unused concepts stay in `brand/logos/`.
- **Do** keep type, photo and price swaps in single files: `src/styles/fonts.css`, `src/config/site.ts`, `src/data/pricing.ts`.
- **Do** honour `prefers-reduced-motion`: static layouts, no overlaps, no pinned scrub.
- **Do** write in the panda's confident, playful, first-person-plural voice.

### Don't:
- **Don't** add box-shadows, gradient surfaces, glassmorphism, or 3D transforms on surfaces.
- **Don't** introduce a second hue. No blue, green, gold, or a black that is actually `#000`.
- **Don't** use rounded rectangles in the 4–12px range. Corners are notched, circular or square.
- **Don't**  write any Hindi or Marathi. English is the site language.
- **Don't** use stock-agency phrasing, lorem ipsum, or emoji as icons.
- **Don't** present a starting price as a fixed quote: tiers say "from". Concept projects stay labelled as concept pieces.
- **Don't** wire a hover effect without checking `canHover` (`src/lib/device.ts`), or leave a loop running off screen. Loops and scrubs move whole elements (transform, opacity); animating shapes inside a large SVG repaints all of it, which phones can't keep up with.
- **Don't** animate for decoration alone; every move is part of the scroll story or answers a pointer.
