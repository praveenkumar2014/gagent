# Task Register

Statuses: COMPLETED_VERIFIED, COMPLETED_NEEDS_REVIEW, IN_PROGRESS, PENDING, BLOCKED,
NEEDS_VERIFICATION, NOT_STARTED, DEFERRED, NOT_APPLICABLE. Priorities P0 (blocking) to P3.

| ID | Task | Module | Pri | Status | Depends on | Acceptance criteria | Evidence |
|---|---|---|---|---|---|---|---|
| T-01 | Extract archive, install deps | build | P0 | COMPLETED_VERIFIED | - | install succeeds, `src/` present | 70 files, lockfile committed |
| T-02 | Production build | build | P0 | COMPLETED_VERIFIED | T-01 | `dist/index.html` emitted | 601.62 kB, gzip 185.65 kB |
| T-03 | Container image + nginx | deploy | P0 | COMPLETED_VERIFIED | T-02 | image builds, healthcheck passes | `healthy`, `/healthz` 200 |
| T-04 | Modal focus/scroll behaviour | frontend | P1 | COMPLETED_VERIFIED | T-02 | trap, restore, scroll lock, topmost Esc | 6 dialog tests + browser |
| T-05 | Real download artifacts | frontend | P1 | BLOCKED | signed builds | click downloads a signed build | URLs empty, buttons disabled |
| T-06 | Guide routing backend | backend | P2 | NOT_STARTED | product decision | submit returns a routing result | no backend exists |
| T-07 | Automated tests | qa | P2 | COMPLETED_NEEDS_REVIEW | T-02 | `npm test` passes | 23 tests, 2 files |
| T-08 | Error boundary | frontend | P2 | COMPLETED_NEEDS_REVIEW | T-02 | fallback instead of blank page | `ErrorBoundary.tsx` |
| T-09 | Crawler metadata | frontend | P2 | IN_PROGRESS | - | robots, sitemap, OG/Twitter, canonical | robots + sitemap done; meta rejected |
| T-10 | Focus-visible styling | frontend | P3 | COMPLETED_NEEDS_REVIEW | T-02 | visible focus ring | `index.css` |
| T-11 | CSP header | deploy | P3 | COMPLETED_NEEDS_REVIEW | T-03 | header present, fonts still load | `nginx.conf` |
| T-12 | Audit documentation set | docs | P3 | IN_PROGRESS | - | brief documents exist or marked N/A | this set |
| T-13 | CI workflow | ci | P2 | PENDING | approval | typecheck + test + build on push | not added |
| T-14 | Coolify deployment | deploy | P0 | BLOCKED | credentials, DNS | site reachable on domain | nothing deployed |
| T-15 | Analytics / error reporting | ops | P3 | DEFERRED | vendor decision | events visible | none |
| T-16 | Prerender / SSR | frontend | P3 | DEFERRED | - | crawlers see content | CSR only |
| T-17 | Per-agent deep links | frontend | P3 | NOT_STARTED | router | URL opens a dossier | no router |
| T-18 | shadcn/ui on Radix | frontend | P1 | COMPLETED_VERIFIED | - | Dialog/Tabs/Tooltip/Sheet built and used | 5 Radix packages, 23 tests pass |
| T-19 | Magic UI component set | frontend | P2 | COMPLETED_VERIFIED | T-18 | BentoGrid, AnimatedGradientText wired | used in guide card and dossier |
| T-20 | PWA manifest + safe areas | frontend | P2 | COMPLETED_NEEDS_REVIEW | T-02 | manifest served, insets applied | `/manifest.webmanifest` 200 |
| T-21 | Electron desktop target | desktop | P2 | NEEDS_VERIFICATION | T-02 | packaged app launches | configs only, never launched |
| T-22 | Capacitor mobile target | mobile | P2 | NEEDS_VERIFICATION | T-02 | app runs on device/emulator | config only, platforms not added |
| T-23 | Auto-installer script | tooling | P2 | COMPLETED_NEEDS_REVIEW | - | `node scripts/setup.mjs` installs | script present, install path exercised manually |
