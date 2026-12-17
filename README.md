# GUIDESOFT Editorial Landing Page

Marketing site for GUIDESOFT — "800+ professional AI agents that do the work for you".
Single-page React application with an editorial / airline-manifest visual language:
night-sky hero, boarding-pass agent cards, a searchable directory of 825 agents,
dossier modals, and a download modal.

The application is a **static frontend**. There is no backend, no database, no API
client, no authentication and no runtime environment variable. All agent data is
compiled into the bundle from `src/data/`.

## Stack

| Layer | Technology | Version |
|---|---|---|
| UI framework | React + React DOM | 19.2.6 |
| Language | TypeScript (strict) | 5.9.3 |
| Build tool | Vite | 7.3.7 |
| CSS | Tailwind CSS via `@tailwindcss/vite` | 4.1.17 |
| Animation | framer-motion | ^15.0.3 |
| Icons | lucide-react | ^1.93.0 |
| Variants / class utils | class-variance-authority, clsx, tailwind-merge | 0.7.1 / 2.1.1 / 3.4.0 |
| Bundling | vite-plugin-singlefile (inlines JS+CSS into one HTML) | 2.3.0 |
| Runtime | nginx:1.29-alpine (container) | — |

Node 22+ is required for the build; verified locally on Node 24.22.3 / npm 12.2.2.

## Source layout

```
extracted/                 application root (build context ./extracted)
├── index.html             Vite entry, fonts, meta/SEO tags
├── package.json           scripts: dev, build, preview
├── vite.config.ts         react + tailwind + singlefile, "@" -> src alias
├── tsconfig.json          strict, noUnusedLocals/Parameters
├── public/                favicon, gslogo, 9 agent portraits
└── src/
    ├── App.tsx            page composition, modal/directory state, ⌘K handler
    ├── main.tsx           React root
    ├── index.css          design tokens + Tailwind layers
    ├── data/              agents.ts (9 featured crew), roster.ts (825 agents,
    │                      17 departments, search + sort), navigation.ts (mega menu)
    ├── components/        14 page components (Header, AirplaneCrew, AgentRoster,
    │                      RosterDirectory, AgentDossierModal, DownloadModal, …)
    │   ├── magicui/       10 vendored animation primitives
    │   ├── navigation/    MegaMenu, MobileNav
    │   └── ui/            badge, button, card, chip, dialog, input, layout, menu-item
    └── utils/cn.ts        clsx + tailwind-merge helper
```

## Commands

Run from `extracted/`:

```bash
npm ci            # install the locked dependency tree
npm run dev       # dev server, http://localhost:5173
npm run build     # production build -> dist/ (single inlined index.html)
npm run preview   # serve the built dist/
npx tsc --noEmit  # typecheck only
```

## Container

```bash
# from the repository root (build context must include ./extracted)
docker build -t guidesoft-landing:local .
docker run -d -p 8080:80 guidesoft-landing:local
curl -f http://localhost:8080/healthz
```

Multi-stage build: Node 22 builds `dist/`, nginx serves it with SPA fallback,
immutable caching for hashed assets, no-cache on the HTML shell, and a `/healthz`
endpoint used by the container healthcheck.

## Deployment

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for the Coolify setup, the exact
DNS records, and the currently blocking inputs. See [AUDIT_LOG.md](AUDIT_LOG.md)
for the verified build/run evidence and open audit items.
