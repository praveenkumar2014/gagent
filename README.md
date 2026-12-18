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

## Tests

```bash
cd extracted
npm test            # Vitest, 23 tests
npm run typecheck   # tsc --noEmit
```

## Documentation index

| Document | What it answers |
|---|---|
| `ARCHITECTURE.md` | how the app is put together |
| `TECHNICAL_SPECIFICATION.md` | stack, versions, requirement status |
| `TASK_REGISTER.md` | every task with ID, priority, status, evidence |
| `PENDING_TASKS.md` | what is left, in priority order |
| `BLOCKERS_AND_DEPENDENCIES.md` | what is stuck and on whom |
| `RISK_REGISTER.md` | risks and mitigations |
| `SECURITY_AUDIT.md` | headers, secrets, findings |
| `QA_TEST_STRATEGY.md` | how the app is tested |
| `TEST_COVERAGE_REGISTER.md` | what the 23 tests cover |
| `API_DOCUMENTATION.md` | why there is no API |
| `DATABASE_AND_STORAGE.md` | why there is no database |
| `ENVIRONMENT_CONFIGURATION.md` | why there are no env vars |
| `SDK_INVENTORY.md` | installed SDKs and build tools |
| `DEPENDENCY_AUDIT.md` | dependency list and gaps |
| `AI_AGENT_REGISTRY.md` | what "agents" actually are here |
| `LLM_MODELS_REGISTER.md` | no model is configured |
| `AI_INTEGRATION_ARCHITECTURE.md` | what the Guide really does |
| `CI_CD_AUDIT.md` | missing pipeline, proposed workflow |
| `COMPONENT_REGISTRY.md` | every component and where it is used |
| `SHELL_AND_CLI_INVENTORY.md` | commands and environment quirks |
| `COMMANDS_REGISTRY.md` | verified commands, unimplemented ones |
| `SKILLS_REGISTRY.md` | no repo skills exist |
| `IMPLEMENTATION_PLAN.md` | phased plan with gates |
| `PRE_PRODUCTION_CHECKLIST.md` | launch gate |
| `PRODUCTION_READINESS.md` | subsystem verdicts |
| `ROADMAP.md`, `MILESTONES.md` | sequencing |
| `PRD.md`, `BRD.md` | product and business requirements |
| `CHANGELOG.md` | what changed |
| `AUDIT_LOG.md` | evidence for every audit finding |
| `DEPLOYMENT_GUIDE.md` | Coolify, DNS, TLS steps |
