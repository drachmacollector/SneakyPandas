# SneakyPandas

The agency site of SneakyPandas: one page, React 19 + TypeScript + Vite + Tailwind v4, with GSAP and Lenis for motion.

- [README.md](README.md): what the page is, where things live, ground rules (English only, sample pricing, reduced motion).
- [DESIGN.md](DESIGN.md): the visual system. Read it before changing how anything looks.

## Commit and push

When Nakul asks for a change, commit it and push it to `main` once it is done, without asking first. This is standing approval.

- **Exception:** if Nakul asks to review or approve the change first, stop before committing and wait for the go-ahead.
- Do this for each major change, not for every small edit along the way.
- Always push to `main`, unless told to use another branch.
- Keep the commit message small, simple and easy to understand: 2-3 lines at most.
- Before committing, run `npm run lint` and `npm run build`. If either fails, fix it first.
- Never force-push. If the push is rejected, pull the new commits in and push again.
