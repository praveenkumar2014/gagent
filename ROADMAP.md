# Roadmap

## Now - unblock launch

| Item | Owner |
|---|---|
| Provide Coolify URL + API token | you |
| Confirm the production domain and DNS/IP access | you |
| Decide whether download installers exist | you |
| Deploy and verify TLS, `/healthz`, headers | agent, once unblocked |

## Next - close functional gaps

| Item | Priority |
|---|---|
| Download artifacts or remove the CTA (T-05) | P1 |
| CI workflow with typecheck, tests, build (T-13) | P2 |
| Guide routing decision and implementation (T-06) | P2 |
| Finish crawler metadata (T-09) | P2 |
| Playwright smoke tests (T-07) | P2 |

## Later - hardening

| Item | Priority |
|---|---|
| Error reporting and analytics (T-15) | P3 |
| Prerender for crawlers (T-16) | P3 |
| Per-agent deep links (T-17) | P3 |
| Hash-based CSP without `unsafe-inline` | P3 |
| Self-hosted fonts | P3 |
| Non-root container, read-only rootfs | P3 |

## Out of scope until asked

Model integration, agent orchestration, databases, authentication, RBAC,
multi-tenancy, billing.
