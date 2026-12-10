# Bandita V2 · Homepage prototype (Phase 7)

Isolated Next.js project for the Phase 7 design prototype. It is not the production site and is not deployed; the live site on `main` stays untouched.

## Run

```
npm install
npm run dev        # http://localhost:3007/
npm run build && npm run start
npm run typecheck
```

## Stack

- Next.js 14 (App Router), React 18, TypeScript, Tailwind 3 with the brand tokens from `CLAUDE.md` §7
- React Three Fiber 8 + drei 9 (`View` ports into one fixed canvas), three 0.169
- GSAP 3 ScrollTrigger for scroll progress; pinning is `position: sticky`
- next/font for Bodoni Moda (variable, `opsz` axis) and Inter

## Structure

```
app/            layout (fonts, metadata, noindex), page, globals.css (tone tokens, type, overlays)
content/de.ts   all approved German copy (Phase 3), chapter by chapter
components/
  Home.tsx      chapter order + the one SceneCanvas
  Nav.tsx       tone-following navigation, phone menu, "Weniger Bewegung"
  chapters/     Title, Intro, Services, Showcase, Manifesto, Evidence, House, FirstDay, Questions, Contact
  scene/        SceneCanvas, Lights (L-01/L-02), Stiletto (+ procedural geometry), Medallion, SilkBand,
                GlassCards, NameGlass, Explosion
  ui/           Chapter (section with tone, forwards its ref), Reveal
lib/
  tier.tsx      device tiers A/B/C, reduced-motion override
  gsap.ts       plugin registration
  scroll-store.ts  mutable progress store written by ScrollTrigger, read in useFrame
  view.ts       world size of a drei View from its own camera (the store's viewport is stale per view)
public/         models (Draco), fonts (typeface JSON), brand, cocktails, editorial, team, portfolio, video
```

## Conventions

- Headlines are real text; WebGL layers above or below them per chapter (`z-index` on the sticky container decides).
- One `<Canvas>` per page, `View.Port` per chapter, one `PerspectiveCamera makeDefault` per view.
- Tier C (reduced motion, data saver, no WebGL, low memory) renders no canvas at all; every chapter has a DOM fallback.
- No `mailto:` anywhere. Prices only as approved in Phase 3.

## Screenshots

`project/phases/07-prototype/screenshots/` was captured headless (Chromium + SwiftShader) at 1440 × 900 and 390 × 844. Transmission, sheen and particles look finer on a real GPU.
