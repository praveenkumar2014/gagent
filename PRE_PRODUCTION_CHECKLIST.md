# Pre-Production Checklist

Tick only with evidence.

## Build and artefacts
- [x] `npm ci` reproducible from the committed lockfile
- [x] `npm run typecheck` exit 0
- [x] `npm test` 23 passing
- [x] `npm run build` emits `dist/index.html` with assets
- [ ] Build reproduced in CI

## Container
- [x] Image builds from `Dockerfile`
- [x] Container reaches `healthy`
- [x] `/healthz` returns 200
- [x] `/` returns 200 and serves the app
- [x] Static assets return 200
- [ ] Image scanned for CVEs
- [ ] Container runs as non-root

## Security
- [x] No secrets in tracked files
- [x] CSP present
- [x] `nosniff`, frame, referrer and permissions headers present
- [ ] TLS verified on the real domain
- [ ] HSTS enabled after TLS confirmed
- [ ] Dependency audit clean

## Functional
- [x] Roster renders all 825 agents
- [x] Search filters correctly
- [x] Department filters and sort work
- [x] Dossier modal opens and closes
- [x] Keyboard-only path works
- [ ] Download CTA works or is removed
- [ ] Guide behaviour decided

## Operations
- [ ] Domain resolves and points at the deployment
- [ ] Coolify application created and healthy
- [ ] Error reporting receiving events
- [ ] Rollback plan written (redeploy the previous image)
- [ ] Owner named for on-call
