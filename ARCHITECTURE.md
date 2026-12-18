# Architecture

Audited 2026-12-17 against the working tree. Everything below is verified from files,
not from intent.

## System shape

```
Browser
  └── nginx:1.29 (Dockerfile runtime stage)
        ├── /            -> dist/index.html   (single self-contained file)
        ├── /assets/*    -> static assets, immutable cache
        └── /healthz     -> 200 "ok"
              └── React 19 SPA (Vite 7 build, vite-plugin-singlefile)
                    ├── data/      roster, agents, navigation (static TS modules)
                    ├── components/ feature components
                    ├── components/ui        design-system primitives
                    └── components/magicui   animation primitives
```

There is no server-side tier. No API, no database, no session, no auth, no runtime
configuration. All content ships inside the JavaScript bundle.

## Layers

| Layer | Location | Responsibility |
|---|---|---|
| Entry | `src/main.tsx` | mounts React, wraps the tree in `ErrorBoundary` |
| Shell | `src/App.tsx` | page composition, modal state, navigation handlers |
| Sections | `src/components/*.tsx` | hero, crew strip, roster, guide, footer |
| Overlays | `AgentDossierModal`, `RosterDirectory`, `DownloadModal`, `MobileNav`, `MegaMenu` | focused tasks |
| Design system | `src/components/ui/*` | Button, Badge, Card, Chip, Input, Dialog, MenuItem, layout helpers |
| Motion kit | `src/components/magicui/*` | Marquee, BlurFade, BorderBeam, NumberTicker, OrbitingCircles, Meteors, DotPattern, MagicCard, ShimmerButton, AnimatedShinyText |
| Content | `src/data/*` | 825 agent profiles, 17 departments, navigation tree |
| Theme | `src/index.css` | `@theme` tokens, utilities, focus and reduced-motion rules |

## Data flow

1. `roster.ts` builds 9 featured crew profiles plus 816 generated ones from a seeded
   pseudo-random generator, so the roster is identical on every load.
2. `searchRoster()` tokenises the query (lowercase, split, trailing-plural strip, stop
   words removed), scores each agent by field weight (role > focus > department >
   keywords > name) and returns matches.
3. `sortAgents()` orders by seat, rating, task count or A-Z.
4. `App.tsx` holds modal state and passes callbacks down; no global store is needed.

## Design decisions worth knowing

- Single-file build: `vite-plugin-singlefile` inlines JS and CSS into `index.html`.
  This makes the CSP need `'unsafe-inline'` for scripts and styles, and it means one
  ~600 kB request instead of parallel asset requests.
- Seeded randomness instead of real data: the roster is illustrative. No backend
  exists to serve real profiles.
- Motion is wrapped in `<MotionConfig reducedMotion="user">` and the CSS disables
  marquee/orbit/meteor animations under `prefers-reduced-motion`.

## Known architectural gaps

| Gap | Impact |
|---|---|
| No backend for "Ask the Guide" | The form only routes to client-side search |
| No artifact hosting for downloads | Installer buttons are disabled (T-05) |
| No routing library | Single page only; no deep links to an agent |
| No SSR/SSG | Crawlers see an empty root until JS runs |
