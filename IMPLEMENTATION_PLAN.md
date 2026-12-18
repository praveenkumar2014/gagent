# Implementation Plan

Derived from the audit. Each step has a gate, so nothing is marked done without evidence.

## Phase 1 - Unblock deployment (blocked on you)

1. Collect Coolify URL, API token, target domain, server IP.
2. Create the Coolify application from this repository with the Dockerfile build pack.
3. Set the domain and enable TLS.
4. Gate: `curl -I https://<domain>/` returns 200 with the CSP header, `/healthz` returns 200.

## Phase 2 - CI (needs approval)

1. Commit `.github/workflows/ci.yml` from `CI_CD_AUDIT.md`.
2. Run it on a branch first and confirm green.
3. Gate: a red build blocks merge.

## Phase 3 - Close functional gaps

1. T-05: obtain signed installers and fill `src/config/downloads.ts`, or delete the CTA.
2. T-06: decide Guide scope; if it stays search, rename the CTA to "Search agents".
3. T-09: re-apply Open Graph and Twitter tags with a real absolute image URL.
4. Gate: each change ships with a test or a browser check recorded in `AUDIT_LOG.md`.

## Phase 4 - Harden

1. Error reporting behind a consent-free endpoint.
2. Self-host fonts and drop `fonts.googleapis.com` from the CSP.
3. Non-root container user and read-only filesystem.
4. Gate: headers re-verified, container still healthy.

## Phase 5 - Scale content

1. Move roster data behind an API if profiles become real.
2. Add routing for per-agent URLs.
3. Prerender or SSR if organic search matters.

## Working agreement

- No source change without a recorded verification step.
- Documentation updated in the same commit as the change it describes.
- Deployment, CI execution and infrastructure changes need explicit approval.
