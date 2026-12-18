# GUIDESOFT Agent Crew

Editorial landing page for a catalogue of 825 specialist AI agents, shipped as one
codebase for **Web**, **Desktop (Electron)** and **Mobile (Capacitor)**.

React 19 · TypeScript 5.9 · Vite 7 · Tailwind CSS 4 · Radix UI (shadcn/ui) · Framer Motion

---

## One-line commands

| Target | npm | pnpm | npx (no global CLI) |
|---|---|---|---|
| Web (dev) | `npm install && npm run dev` | `pnpm install && pnpm dev` | `node scripts/setup.mjs && npx vite` |
| Web (build) | `npm run build` | `pnpm build` | `npx vite build` |
| Web (preview build) | `npx serve dist` | `npx serve dist` | `npx serve dist` |
| Desktop (dev) | `npm run desktop:dev` | `pnpm desktop:dev` | `npx concurrently -k "npx vite" "npx wait-on tcp:5173 && npx electron electron/main.cjs"` |
| Desktop (package) | `npm run desktop:build:linux` (also `:win`, `:mac`) | `pnpm desktop:build:linux` | `npx electron-builder --linux --config electron-builder.json` |
| Mobile (init) | `npm run mobile:init` | `pnpm mobile:init` | `npx cap add android` (then `npx cap sync`) |
| Mobile (sync) | `npm run mobile:sync` | `pnpm mobile:sync` | `npx cap sync` |
| Mobile (open IDE) | `npm run mobile:android` / `npm run mobile:ios` | `pnpm mobile:android` | `npx cap open android` / `npx cap open ios` |
| Everything (auto) | `npm run setup` | `pnpm setup` | `node scripts/setup.mjs` |
| Setup + platforms | `node scripts/setup.mjs --mobile` | `pnpm setup --mobile` | `node scripts/setup.mjs --mobile` |
| Quality gate | `npm run typecheck && npm test && npm run build` | `pnpm typecheck && pnpm test && pnpm build` | `npx tsc --noEmit && npx vitest run && npx vite build` |

`scripts/setup.mjs` detects pnpm or npm, installs everything, and optionally adds
Capacitor platforms (`--mobile`), packages Electron (`--desktop`) or starts the dev
server (`--dev`).

> Desktop and mobile targets are scaffolded and configured. Building the desktop app
> needs the Electron binary (`npm install` downloads it; this sandbox blocked postinstall
> scripts) and packaging for macOS/iOS needs macOS with Xcode.

---

## Stack

| Layer | Choice |
|---|---|
| UI | React 19.2.6, TypeScript 5.9.3 |
| Build | Vite 7.3.7, `vite-plugin-singlefile` |
| Styling | Tailwind CSS 4.1.17 with `@theme` tokens |
| Primitives | shadcn/ui on Radix UI (`react-dialog`, `react-tabs`, `react-tooltip`, `react-slot`, `react-dropdown-menu`) |
| Motion | Framer Motion 15 + CSS keyframes |
| Icons | lucide-react |
| Tests | Vitest 3.2 + Testing Library + jsdom |
| Desktop | Electron 45 + electron-builder 26 |
| Mobile | Capacitor 9 (Android + iOS) |

## Source layout

```
extracted/
├── electron/            main.cjs, preload.cjs
├── scripts/setup.mjs    cross-platform installer
├── public/              favicon, logos, images, robots.txt, sitemap.xml, manifest.webmanifest
├── src/
│   ├── components/
│   │   ├── ui/          shadcn/ui primitives (Button, Card, Dialog, Tabs, Input, Badge, Tooltip, Sheet)
│   │   ├── magic/       BentoGrid, AnimatedGradientText + re-exports of BorderBeam, NumberTicker, Marquee, ShimmerButton
│   │   ├── magicui/     original animation kit
│   │   └── *.tsx        page sections and overlays
│   ├── data/            roster (825 agents), featured crew, navigation
│   ├── lib/utils.ts     cn()
│   └── config/downloads.ts
├── capacitor.config.ts
├── components.json      shadcn/ui config
└── electron-builder.json
```

## UI components

**shadcn/ui (`src/components/ui/`)** — Button, Card, Dialog (Radix), Tabs (Radix),
Input, Badge, Tooltip (Radix), Sheet (Radix).

**Magic UI (`src/components/magic/`)** — BentoGrid + BentoCard, AnimatedGradientText,
and re-exports of BorderBeam, NumberTicker, Marquee and ShimmerButton from
`src/components/magicui/` so there is one implementation of each.

Wired into the app: Radix Dialog powers both modals, Tabs split the agent dossier into
Specialties/Assignment, Tooltip labels the header search, BentoGrid renders the Guide's
three steps, AnimatedGradientText animates the "Ask the Guide" heading.

## Tests

```bash
npm test            # 23 tests
npm run typecheck   # tsc --noEmit
npm run build       # dist/index.html
```

## Container

```bash
# from the repository root (build context must include ./extracted)
docker build -t guidesoft-landing:local .
docker run -d -p 12000:80 guidesoft-landing:local
curl -f localhost:12000/healthz
```

## Deployment

See `../DEPLOYMENT_GUIDE.md` for Coolify, DNS and TLS steps.
