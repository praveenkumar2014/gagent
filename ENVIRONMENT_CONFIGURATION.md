# Environment Configuration

## Runtime environment variables

**None.** The bundle reads no `import.meta.env` value and no `process.env` variable.
Verified by grep across `src/`.

| Variable | Required | Purpose |
|---|---|---|
| - | - | nothing is configurable at runtime |

## Build-time inputs

| Input | Default | Effect |
|---|---|---|
| `NODE_ENV` | set by Vite | minification, dev warnings |
| npm registry | npmjs.com | dependency source |

## Ports

| Port | Used by |
|---|---|
| 80 | nginx inside the container |
| 12000 | container published here during verification |
| 12001 | Vite dev server during verification |

## Configuration that lives in code

| Setting | File | Current value |
|---|---|---|
| Canonical host | `index.html` (proposed, not applied) | `https://guideitsol.com/` |
| Sitemap host | `public/sitemap.xml` | `https://guideitsol.com/` |
| Download artifacts | `src/config/downloads.ts` | empty strings |
| Security headers | `nginx.conf` | see `SECURITY_AUDIT.md` |

## Consequence

The same image runs on any host without a rebuild, but the host baked into
`sitemap.xml` and any canonical tag must match the serving domain.
