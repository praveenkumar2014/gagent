# Production Readiness

Assessment 2026-12-17. Verdict: **not ready to launch** - the application is sound but
it is not deployed and two visitor-facing flows are incomplete.

## Subsystem assessment

| Subsystem | Verdict | Evidence |
|---|---|---|
| Build | PASS | `npm run build`, 601.62 kB, gzip 185.65 kB |
| Type safety | PASS | `tsc --noEmit` exit 0 |
| Unit tests | PARTIAL | 23 tests pass, data + dialog only |
| Frontend rendering | PASS | browser verified |
| Reusable components | PASS | 21 primitives, all used |
| Search / filter / sort | PASS | tests plus browser |
| Modal workflows | PASS | focus trap, scroll lock, Esc |
| Download flow | FAIL | buttons disabled, no artifacts |
| Guide routing | PARTIAL | client-side search only |
| Accessibility | PARTIAL | keyboard path solid; no axe or screen-reader test |
| SEO | PARTIAL | robots + sitemap; no OG/Twitter tags |
| Security headers | PASS | CSP and companions present |
| Dependency scanning | FAIL | no audit gate |
| Container | PASS | healthy, `/healthz` 200 |
| CI/CD | FAIL | no pipeline |
| Monitoring / logging | FAIL | none |
| Backup / recovery | NOT_APPLICABLE | stateless |
| Documentation | PARTIAL | this set plus README and deployment guide |
| Deployment | BLOCKED | no Coolify access, no DNS |

## Launch gate

1. Coolify deployment with verified domain and TLS.
2. Download CTA working or removed.
3. CI running typecheck, tests and build on every push.
4. Error reporting wired.
5. Guide behaviour decided and labelled honestly.

## Scores

| Area | Score |
|---|---|
| Code quality | 8/10 |
| Test coverage | 3/10 |
| Operational readiness | 2/10 |
| Security posture | 6/10 |
| Documentation | 7/10 |
