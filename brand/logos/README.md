# Logo concepts

Five ideas drawn for SneakyPandas in December 2026. **The Twins** is the live logo; the other four are kept for later use (stickers, loading states, campaign pages).

| File | Idea | Motion |
|---|---|---|
| `twins.svg` | Two pandas in one circle, each the other's negative | Half-turns; it looks the same upside down |
| `cut.svg` | A panda's face sliced corner to corner | The halves slide apart |
| `grove.svg` | Bamboo stalks that swell and thin into a panda | The stalks shuffle, then line up |
| `star.svg` | A throwing star around a calm face | The blades spin, the face stays still |
| `peek.svg` | A panda climbing over a browser window | He pops up in two goes |

Open `index.html` to see all five moving, large and small. The SVGs are animated and stop for reduced motion.

`marks.mjs` holds the drawings as functions of two colours. After changing one, run `node brand/logos/build.mjs`. The site draws the Twins from `src/art/Mon.tsx`, so change that and `public/favicon.svg` too.
