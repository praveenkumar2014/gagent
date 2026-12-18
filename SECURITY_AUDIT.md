# Security Audit

Scope: static SPA, container image, nginx config, repository hygiene. No backend, no
database, no authentication, no persisted user input.

## Controls present

| Control | Status | Evidence |
|---|---|---|
| TLS | PARTIAL | terminated by the hosting proxy; not in this repo |
| Security headers | PASS | CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` |
| CSP | PARTIAL | present, but `'unsafe-inline'` needed by the single-file build |
| Frame embedding | PASS | `X-Frame-Options: SAMEORIGIN` + `frame-ancestors 'none'` |
| MIME sniffing | PASS | `nosniff` |
| Secrets in repo | PASS | none found; `.env*`, `.openhands/` ignored |
| Dependency scanning | FAIL | no audit gate, no Dependabot, no CodeQL |
| Authentication | NOT_APPLICABLE | no accounts |
| Authorisation / RBAC | NOT_APPLICABLE | no roles or privileged operations |
| Input handling | PASS | search is client-side, React escaping, no `dangerouslySetInnerHTML` |
| Outbound links | PASS | `rel="noreferrer"` |
| Container user | PARTIAL | nginx base defaults to root master process |
| Logging | FAIL | nginx access log only |
| Error exposure | PASS | generic fallback, details to console only |

## Findings

| ID | Severity | Finding | Recommendation |
|---|---|---|---|
| S-01 | Medium | `script-src 'unsafe-inline'` | emit per-build hashes or external chunks |
| S-02 | Medium | no dependency vulnerability gate | add `npm audit --omit=dev` to CI |
| S-03 | Low | no HSTS | add once HTTPS is confirmed |
| S-04 | Low | Google Fonts third party | self-host fonts |
| S-05 | Low | container master runs as root | `USER nginx`, `read_only`, tmpfs |
| S-06 | Low | no rate limiting | `limit_req` if publicly exposed |
| S-07 | Info | no authentication by design | confirm the site stays public |
