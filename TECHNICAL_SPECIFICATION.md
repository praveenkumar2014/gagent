# Technical Specification

## Runtime

| Item | Value |
|---|---|
| Node (build) | 22 (Dockerfile `node:22-alpine`) |
| Package manager | npm, `package-lock.json` committed |
| Build tool | Vite 7.3.7 with `vite-plugin-singlefile` 2.3.0 |
| Output | `dist/index.html` 601.62 kB, gzip 185.65 kB, plus `favicon.svg`, `gslogo.svg`, `images/`, `robots.txt`, `sitemap.xml` |
| Web server | nginx 1.29-alpine, `nginx.conf` |
| Test runner | Vitest 3.2.7 + jsdom 26 + Testing Library |

## Frontend stack

| Package | Version | Use |
|---|---|---|
| react / react-dom | 19.2.6 | UI |
| typescript | 5.9.3 | types, `tsc --noEmit` gate |
| tailwindcss + @tailwindcss/vite | 4.1.17 | styling via `@theme` tokens |
| framer-motion | ^15.0.3 | animation, `AnimatePresence`, `MotionConfig` |
| lucide-react | ^1.93.0 | icons |
| class-variance-authority | ^0.7.1 | button/badge variants |
| clsx + tailwind-merge | 2.1.1 / 3.4.0 | `cn()` helper |

## Functional requirements - status

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| FR-01 | Hero with primary CTAs | PASS | renders, CTAs open modals |
| FR-02 | Crew strip of featured agents | PASS | 9 cards, marquee |
| FR-03 | Browse all 825 agents | PASS | directory lists all, "Showing N of 825" |
| FR-04 | Search by keyword | PASS | `searchRoster`, tests + browser |
| FR-05 | Filter by 17 departments | PASS | chips with live counts |
| FR-06 | Sort by seat/rating/tasks/A-Z | PASS | `sortAgents`, tests |
| FR-07 | Agent dossier modal | PASS | opens from card, focus-trapped, Esc closes |
| FR-08 | Download desktop client | FAIL | buttons disabled, no artifact published |
| FR-09 | "Ask the Guide" routes a task | PARTIAL | client-side search only, no routing engine |
| FR-10 | Keyboard access throughout | PASS | skip link, focus-visible, focus trap, Esc |
| FR-11 | Reduced-motion support | PASS | `MotionConfig` + CSS media query |
| FR-12 | Crawler metadata | PARTIAL | robots + sitemap present; OG/Twitter tags not applied |

## Non-functional requirements

| ID | Requirement | Status | Note |
|---|---|---|---|
| NFR-01 | Type safety | PASS | `tsc --noEmit` exit 0 |
| NFR-02 | Automated tests | PARTIAL | 23 tests, data + dialog only |
| NFR-03 | CI pipeline | FAIL | no workflow file |
| NFR-04 | Container health check | PASS | `/healthz` 200, container `healthy` |
| NFR-05 | Security headers | PASS | CSP, nosniff, frame options, referrer, permissions policy |
| NFR-06 | Compression | PASS | gzip on text assets |
| NFR-07 | Immutable asset caching | PASS | `Cache-Control: public, immutable` on `/assets` |
| NFR-08 | Observability | FAIL | no logs shipping, no analytics, no error reporting |
| NFR-09 | Backup / recovery | NOT_APPLICABLE | no persistent data |
