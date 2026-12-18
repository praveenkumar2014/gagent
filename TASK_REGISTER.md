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
