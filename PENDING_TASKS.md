# Pending Tasks

Nothing here is claimed as done.

## P0 - blocks launch

1. **T-14 Coolify deployment.** No instance reachable, no API token. Need: URL, token,
   target domain, server IP.
2. **DNS.** `guideitol.com` is NXDOMAIN. The app references `guideitsol.com`. Need:
   registrar access and the A/AAAA target.

## P1

3. **T-05 Download artifacts.** `src/config/downloads.ts` has empty URLs, so the three
   installer buttons render disabled with "Soon". Publish signed builds or remove the CTA.

## P2

4. **T-13 CI workflow.** `.github/workflows/ci.yml` running `npm ci`, typecheck, test,
   build. Not added because it executes on push.
5. **T-06 Guide backend.** Decide: keep as search shortcut or build a routing service.
6. **T-09 Finish metadata.** Open Graph and Twitter tags were proposed and rejected;
   canonical assumes `guideitsol.com`.
7. **T-07 Coverage.** 23 tests cover data logic and Dialog only. Missing: RosterDirectory,
   DownloadModal, MegaMenu, MobileNav, ErrorBoundary.

## P3

8. **T-15** Analytics and error reporting.
9. **T-16** Prerender for crawlers.
10. **T-17** Per-agent deep links.
11. **CSP tightening.** `'unsafe-inline'` is required by the single-file build.
