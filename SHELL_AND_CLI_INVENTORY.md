# Shell and CLI Inventory

## Application commands - `extracted/package.json`

| Command | Does | Verified |
|---|---|---|
| `npm run dev` | Vite dev server | yes |
| `npm run build` | production single-file build | yes |
| `npm run preview` | serves `dist/` | yes |
| `npm test` | `vitest run` | yes, 23 pass |
| `npm run test:watch` | Vitest watch mode | yes |
| `npm run typecheck` | `tsc --noEmit` | yes, exit 0 |

## Container commands

| Command | Purpose |
|---|---|
| `docker build -t guidesoft-landing:local .` | build the image |
| `docker run -d -p 12000:80 guidesoft-landing:local` | run it |
| `curl -f localhost:12000/healthz` | health probe |
| `docker compose up -d` | compose alternative |

## Repository scripts

No `scripts/` directory, no Makefile, no task runner.

## Environment notes learned the hard way

| Note | Detail |
|---|---|
| `unzip` unavailable | archive extracted with Python `zipfile` |
| Docker needs `sudo` | daemon started with `sudo dockerd` |
| esbuild postinstall blocked | environment script policy; prebuilt binary works |
| `pkill -f` avoided | targeted PIDs used instead |
