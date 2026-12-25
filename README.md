# SneakyPandas

The agency site of **SneakyPandas**, a two-person web studio run by Nakul Bhadade ("the strategist") and Siddhi Dhoke ("the mischief"). The site is its own portfolio piece: a single-page scroll story in a flat, vermilion woodblock-poster style, narrated by two panda samurai who suit up in armour as you scroll.

The one action on the page is **start a conversation**: a `mailto:` to both founders. Secondary: see the work, find them on LinkedIn.

The visual system lives in [DESIGN.md](DESIGN.md). Read it before changing how anything looks.

## The page

One route, ten beats, numbered `01 / 08` to `08 / 08` in the margin rails:

1. **Hero**: a pinned title card; the panda suits up while you scroll
2. **About**: the clan crest beside a brief on who we are, sliding up over the hero
3. **Base**: a territory map whose provinces carry the studio's facts
4. **Arts**: the four disciplines
5. **Marquee**: giant type thrown by scroll speed
6. **Conquests**: the work, as an accordion (two live sites, the rest labelled concept pieces)
7. **Way**: the five-step process
8. **Masters**: Nakul and Siddhi, side by side; hover suits one up, click opens a short profile
9. **Pact**: pricing tiers in rupees, the contact seal, FAQ
10. **Footer**: emails and LinkedIn links

Founder profiles are part of the same page and deep-link as `/#nakul` and `/#siddhi`.

## Stack

React 19, TypeScript, Vite, Tailwind CSS v4. GSAP (ScrollTrigger, SplitText, DrawSVG, MorphSVG, CustomEase) and Lenis drive the motion. The pandas, crests and patterns are hand-drawn inline SVG; the work and founder images are WebP.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, then production build into dist/
npm run preview   # serve the build
npm run lint      # oxlint
```

## Where things live

| To change… | Edit |
|---|---|
| Any visitor-facing text | [src/data/content.ts](src/data/content.ts) |
| Names, emails, LinkedIn, domain, duo photo | [src/config/site.ts](src/config/site.ts) |
| Work and concept projects | [src/data/projects.ts](src/data/projects.ts) |
| Pricing tiers | [src/data/pricing.ts](src/data/pricing.ts) |
| Typefaces | [src/styles/fonts.css](src/styles/fonts.css) |
| Colour tokens, type styles, rails, notches | [src/index.css](src/index.css) |
| Panda armour and its suit-up timeline | [src/art/PandaWarrior.tsx](src/art/PandaWarrior.tsx), [src/art/armor.ts](src/art/armor.ts) |
| The logo and the founders' crests | [src/art/Mon.tsx](src/art/Mon.tsx) and [public/favicon.svg](public/favicon.svg) |
| The other logo concepts, animated | [brand/logos/](brand/logos/README.md) |
| Link-preview image | [scripts/make-og.mjs](scripts/make-og.mjs) |

Layout of `src/`: `sections/` (one file per beat above), `ui/` (Frame, BigWord, Cartouche, Accordion), `chrome/` (Nav, Cursor, Transition curtain, Footer), `art/`, `data/`, `lib/` (GSAP setup, Lenis scroll, jump navigation).

## Scripts

`scripts/` holds the image and QA tooling: `prepare-photos.mjs` and `prepare-art.mjs` build web-sized images into `public/`, `capture-covers.mjs` renders project covers, `shoot.mjs` takes screenshots at chosen sizes, `contrast-check.mjs` checks colour pairs, and `qa-states.mjs` exercises interactive states. They use Playwright and sharp.

## Ground rules

- **English only.** No Hindi or Marathi anywhere. Japanese appears only as decoration (katakana under names, kanji step numerals) and is never needed to understand a thing.
- **Prices are starting prices in rupees**, kept in `src/data/pricing.ts`. Concept projects are labelled as concept pieces.
- **The address is `sneakypandas.vercel.app`**, set in `site.ts` and in the `og:` tags of `index.html`. Change both when a domain is registered.
- **Motion respects `prefers-reduced-motion`**: pinned scrubs and overlaps fall back to a static layout.
- Performance target: Lighthouse desktop Performance ≥ 85, Accessibility ≥ 95.

## Deploy

Built for Vercel as a static Vite site (`npm run build`, output `dist/`). The site is a single page, so it needs no rewrites.

## A note on `docs/PLAN.md`

[docs/PLAN.md](docs/PLAN.md) is the original plan for an ink-wash, painterly version of the site. That direction was replaced by the current flat poster style. Treat the plan as history; [DESIGN.md](DESIGN.md) describes what ships.
