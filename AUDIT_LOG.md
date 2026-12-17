# Audit Log

Chronological record of inspection, build, run and documentation work.
Scope rule applied: no application source was modified, no package versions changed,
no external system was touched, no secret was read or printed.

## 2026-12-17 — Session 1: intake, build, run, deploy preparation

### A-01 Artifact intake — COMPLETED_VERIFIED

- Source: `guidesoft-editorial-landing-page (2).zip` (2,556,105 bytes, 70 entries).
- Extracted to `extracted/` with Python `zipfile` (`unzip` is not installed in this image).
- Contents: Vite + React 19 + TypeScript 5.9 + Tailwind 4 single-page app, 51 source
  files, 5,370 lines of `.ts/.tsx/.css`, 9 agent portraits in `public/images/agents/`.
- The zip contains no README, no LICENSE, no CI config, no Dockerfile, no tests, no
  `.gitignore`, and no git history.

### A-02 Toolchain inventory — COMPLETED_VERIFIED

| Tool | Version | Location |
|---|---|---|
| Node.js | v24.22.3 | `/usr/local/bin/node` |
| npm | 12.2.2 | `/usr/local/bin/npm` |
| Python | 3.13.15 | `/usr/local/bin/python` |
| Docker Engine | 29.10.1 (client + daemon, started via `sudo dockerd`) | `/usr/bin/docker` |
| git | repo at `/workspace/project/gagent`, shallow, single commit `0af2d1a` | — |

`unzip` is absent; `zipfile` used instead. Docker CLI needs `sudo` (socket is root-owned).

### A-03 Dependency install — COMPLETED_VERIFIED

`npm ci` in `extracted/` against the committed `package-lock.json`. 65 top-level
packages. No version was changed, added or upgraded.

### A-04 Typecheck — COMPLETED_VERIFIED

`npx tsc --noEmit` → exit 0, zero diagnostics, with `strict`, `noUnusedLocals` and
`noUnusedParameters` enabled.

### A-05 Production build — COMPLETED_VERIFIED

`npm run build` → 2733 modules transformed in 2.53 s, single `dist/index.html`
(598.27 kB, gzip 184.42 kB). `vite-plugin-singlefile` inlines the JS and CSS, so the
runtime artifact is one HTML file plus static images.

### A-06 Runtime verification — COMPLETED_VERIFIED

- `vite` dev server and a static server of `dist/` both returned 200.
- Headless browser against the served build: hero, "9 of 825 agents" crew strip,
  roster section, footer all render; no blank-screen or console-blocking failure.
- "Search agents" opened the directory modal showing "Showing 96 of 825"; typing
  `kubernetes devops` returned "Showing 49 of 49" filtered results — search works.
- Department filter chips, sort select and result cards are present and populated.
- Note: `vite preview` / `vite dev` reject the workspace proxy hostname unless
  `server.allowedHosts` is widened. Worked around with a throwaway config passed via
  `--config` (kept out of the app source, then removed); the app's own
  `vite.config.ts` was not edited.

### A-07 Deployment preparation — COMPLETED_NEEDS_REVIEW

Added, without touching application source: `Dockerfile`, `nginx.conf`,
`docker-compose.yaml`, `.dockerignore`.

Container verification: `docker build` succeeded; `docker run -p 12000:80` reached
`healthy`; `/healthz` 200, `/` 200 (598267 B), `/gslogo.svg` 200,
`/images/agents/devops.png` 200; the container-served page renders in the browser.

### A-08 Coolify deployment — BLOCKED

Not executed. Blocking inputs, all external to this environment:

1. No Coolify endpoint resolves (`coolify.guideitol.in`, `coolify.guideitsol.com`,
   `app.guideitsol.com` → NXDOMAIN) and no Coolify API token is available.
2. No git remote configured and no commit pushed, so no repository for Coolify to build.
3. The requested domain `guideitol.com` is NXDOMAIN; `guideitsol.com` is live
   (`216.198.79.1`, HTTP 200) and is the domain the app itself links to. Needs confirmation.
4. No DNS provider credentials, and the target server IPv4/IPv6 is unknown.

See `DEPLOYMENT_GUIDE.md` §4–§6 for the exact steps and record table to run once
these are supplied.

### A-09 Domain/DNS inspection — COMPLETED_VERIFIED

| Query | Result |
|---|---|
| `guideitol.com` | NXDOMAIN |
| `coolify.guideitol.in` | NXDOMAIN |
| `coolify.guideitsol.com` | NXDOMAIN |
| `app.guideitsol.com` | NXDOMAIN |
| `guideitsol.com` | `216.198.79.1`, `https://guideitsol.com` → 200 |

### A-10 Subsystem assessment (evidence-based)

| Subsystem | Status | Evidence |
|---|---|---|
| Frontend build | PASS | `npm run build` succeeds, artifact verified in browser |
| Type safety | PASS | `tsc --noEmit` clean under strict mode |
| Routing / navigation | PASS | anchor scroll, mega menu, ⌘K directory, external link to `guideitsol.com` verified in browser |
| Search & filtering | PASS | 825-agent roster filters to 49 matches for a two-word query |
| Data layer | PARTIAL | all content is hardcoded in `src/data/`; the advertised "800+ agents" and per-agent ratings/task counts are static sample data, not a live service |
| Backend / API | NOT_APPLICABLE | no server code, no API client, no `fetch` call in the codebase |
| Database / storage | NOT_APPLICABLE | no database, no `localStorage`, no cookies |
| Authentication / RBAC | NOT_APPLICABLE | no auth surface; the only outbound interaction is a link to the company site |
| Secrets management | PASS | no secrets, keys or tokens in the repository or bundle |
| Environment configuration | NOT_APPLICABLE | no `.env`, no `import.meta.env` usage; build has no runtime config |
| Automated tests | NOT_STARTED | no test framework, no test files, no `test` script |
| CI/CD | NOT_STARTED | no `.github/workflows`, no pipeline config |
| Containerization | PASS (added) | Dockerfile + compose added and verified locally |
| Documentation | PARTIAL | README rewritten, DEPLOYMENT_GUIDE and AUDIT_LOG created; the wider document set requested in the brief is still outstanding |
| Accessibility | NOT_TESTED | ARIA labels and `aria-hidden` present in markup, but no automated a11y run |
| Performance | PARTIAL | single 598 KB inlined HTML (184 KB gzip) — fine for a landing page, but it blocks first paint and defeats per-asset caching; no Lighthouse run |
| Observability | NOT_STARTED | no analytics, no error reporting, no logging beyond the nginx access log |
| Security headers | PASS (added) | `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` set in `nginx.conf`; no CSP yet |

### A-11 Risks and open items

| ID | Priority | Item |
|---|---|---|
| R-01 | P1 | Domain mismatch in the deployment request (`guideitol.com` does not exist) — must be resolved before any DNS write |
| R-02 | P1 | No CSP header; the page loads Google Fonts from a third-party origin, so a policy must allow `fonts.googleapis.com` / `fonts.gstatic.com` |
| R-03 | P2 | Zero automated tests and no CI — every deploy is manually verified |
| R-04 | P2 | Single-file bundle: one 598 KB HTML blocks render and cannot be cached incrementally |
| R-05 | P2 | Agent roster is static demo data; if the "800+ agents" claim must be accurate and maintained, a content source is needed |
| R-06 | P3 | No staging environment, no rollback drill, no monitoring/alerting |
| R-07 | P3 | Outbound links and download modal point to a placeholder download flow — verify the real target before launch |

### A-12 Files created or updated in this session

Created: `Dockerfile`, `nginx.conf`, `docker-compose.yaml`, `.dockerignore`,
`DEPLOYMENT_GUIDE.md`, `AUDIT_LOG.md`.
Updated: `README.md` (was a one-line placeholder).

No file under `extracted/` was edited.
