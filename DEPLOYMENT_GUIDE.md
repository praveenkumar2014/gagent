# Deployment Guide — GUIDESOFT Landing Page (Coolify)

Status: **image verified, Coolify deploy and DNS not executed** — blocked on access
inputs listed at the end. Nothing in this guide has been applied to any live server.

## 1. What is being deployed

A static single-page site. The build produces `dist/index.html` (598 KB, all JS and
CSS inlined) plus `favicon.svg`, `gslogo.svg` and `public/images/agents/*.png`.

Consequences that make deployment simple and constrain it:

- No server-side runtime, no database, no API, no secrets, no runtime env vars.
- Any static host works; Coolify is used here to run the nginx container.
- The only external runtime dependency is Google Fonts
  (`fonts.googleapis.com` / `fonts.gstatic.com`), requested by `index.html`.
- Output is one HTML file per page, so cache headers matter more than usual: the
  HTML shell must not be cached, or a deploy stays invisible to returning visitors.

## 2. Verified build evidence (local, this workspace)

| Step | Command | Result |
|---|---|---|
| Dependency install | `npm ci` in `extracted/` | 65 top-level packages, lockfile unchanged |
| Typecheck | `npx tsc --noEmit` | exit 0, no diagnostics |
| Production build | `npm run build` | 2733 modules, `dist/index.html` 598.27 kB (gzip 184.42 kB), 2.53 s |
| Dev server | `vite` | HTTP 200, page renders, directory search returns 49 matches for "kubernetes devops" |
| Container build | `docker build -t guidesoft-landing:local .` | built, manifest `sha256:3e03efce…` |
| Container run | `docker run -p 12000:80` | health `healthy`, `/healthz` 200, `/` 200 (598267 B), `/gslogo.svg` 200, `/images/agents/devops.png` 200 |
| Rendered check | headless browser against the container | hero, 9-agent crew, 825-agent roster and directory modal render correctly |

## 3. Files added for deployment

| File | Purpose |
|---|---|
| `Dockerfile` | Multi-stage: `node:22-alpine` builds `extracted/`, `nginx:1.29-alpine` serves `dist/` |
| `nginx.conf` | SPA fallback, gzip, security headers, `/healthz`, immutable caching for `/assets/` and images, `no-cache` for HTML |
| `docker-compose.yaml` | Coolify compose service (`web`), `expose: 80`, healthcheck, `SERVICE_FQDN_WEB_80` passthrough |
| `.dockerignore` | Keeps `.git`, `node_modules`, `dist`, the source zip out of the build context |

No application source file was modified. `extracted/` is untouched apart from
generated `node_modules/` and `dist/` build output.

## 4. Coolify deployment steps

Two supported paths. Pick one.

### Path A — Dockerfile build pack (simplest)

1. In Coolify: **Project → + New Resource → Private/Public Repository**, point at the
   Git remote that contains this repository.
2. **Build Pack: Dockerfile**. Build context `/`, Dockerfile location `/Dockerfile`.
3. **Ports Exposes: `80`**.
4. **Domains**: set the application FQDN (see §5 for the name to use).
5. **Healthcheck**: path `/healthz`, port `80`, expect `200`.
6. Deploy. Coolify builds the image, starts the container and Traefik routes the FQDN
   to port 80 with a Let's Encrypt certificate.

### Path B — Docker Compose

1. **+ New Resource → Docker Compose**, same repository.
2. Compose file location `/docker-compose.yaml`.
3. Set the domain in the UI; Coolify injects `SERVICE_FQDN_WEB_80` and routes to the
   `web` service on port 80.
4. Deploy.

### Post-deploy verification

```bash
curl -fsS https://<app-domain>/healthz            # -> ok
curl -fsSI https://<app-domain>/ | head -1        # -> HTTP/2 200
curl -fsS https://<app-domain>/ | grep -c 'GUIDESOFT'   # -> >0
```

Then load the page in a browser: hero renders, ⌘K / "Search agents" opens the
directory, a card opens the dossier modal, "Download" opens the download modal.

## 5. DNS

### Names given in the request

| Name | Observed state (checked 2026-12-17) |
|---|---|
| `coolify.guideitol.in` | **NXDOMAIN** — no record. Also mixes a `.in` TLD with the `guideitol` label. |
| `guideitol.com` | **NXDOMAIN** — this domain does not exist. |
| `guideitsol.com` | Resolves to `216.198.79.1`, responds `HTTP 200`. This is the domain the site itself links to (`COMPANY_URL` in `src/data/navigation.ts`) and prints in the header and footer. |

The likely intent is `guideitsol.com`; `guideitol.com` looks like a typo. Confirm
before any record is created, because a wrong apex record breaks the live site.

### Records to create once the names are confirmed

Replace `<SERVER_IPV4>` / `<SERVER_IPV6>` with the Coolify server's public addresses.

| Type | Name | Value | TTL | Notes |
|---|---|---|---|---|
| A | `app` (or `www`) | `<SERVER_IPV4>` | 300 | Landing page. Use a subdomain first — do not repoint the apex until the deploy is verified. |
| AAAA | `app` (or `www`) | `<SERVER_IPV6>` | 300 | Only if the server has IPv6. |
| A | `coolify` | `<SERVER_IPV4>` | 300 | Coolify dashboard FQDN, e.g. `coolify.guideitsol.com`. |
| CNAME | `www` | `app.<domain>` | 300 | Optional alias. |
| TXT | `_acme-challenge.app` | issued by Let's Encrypt | 300 | Only for DNS-01 validation; HTTP-01 needs nothing. |

Apex cutover (only after the subdomain works):

| Type | Name | Value | Notes |
|---|---|---|---|
| A | `@` | `<SERVER_IPV4>` | Repoints the live site. Coordinate with whoever owns the current `216.198.79.1` hosting first. |
| CNAME | `www` | `@` | Or keep the existing `www` target. |

Check propagation with `dig +short app.guideitsol.com` and
`dig +short coolify.guideitsol.com` before deploying the certificate.

## 6. Blockers — what is needed to actually deploy

1. **Coolify access.** No instance URL resolves from this environment
   (`coolify.guideitol.in`, `coolify.guideitsol.com`, `app.guideitsol.com` are all
   NXDOMAIN) and no Coolify API token or dashboard credentials exist here. Provide
   either the Coolify URL + API token, or run the four steps in §4 in the UI.
2. **Git remote.** Deployment needs the repository reachable by Coolify. There is no
   remote configured in this workspace and no commit has been pushed. The new
   deployment files are uncommitted local files.
3. **Domain decision.** `guideitol.com` does not exist. Confirm whether the target is
   `guideitsol.com`, and which subdomain the app should live on.
4. **DNS control.** Creating the records in §5 needs registrar/DNS provider access,
   which this environment does not have.
5. **Server address.** `<SERVER_IPV4>` is unknown here, so the record values cannot
   be filled in yet.

## 7. Rollback

The container is stateless and the image is immutable, so rollback is a redeploy of
the previous image tag. In Coolify: **Deployments → previous successful deployment →
Redeploy**. For DNS, keep the old record value and TTL 300 until the new target has
served traffic for a full day, then lower nothing further.

## 8. Not covered here

- No CI pipeline exists in this repository (no `.github/workflows`), so Coolify's
  webhook build is the only automated path. See `AUDIT_LOG.md` item A-07.
- No staging environment is configured. Recommended: one Coolify resource per
  environment (`app-staging`, `app-prod`) fed by different branches.
