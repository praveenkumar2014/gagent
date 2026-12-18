# Commands Registry

Commands the project exposes today. All verified by running them.

| Command | Scope | Verified | Notes |
|---|---|---|---|
| `npm install` | dependencies | yes | `npm ci` preferred in CI |
| `npm run dev` | development | yes | Vite dev server |
| `npm run build` | production build | yes | single-file `dist/index.html` |
| `npm run preview` | local preview | yes | serves `dist/` |
| `npm run typecheck` | quality gate | yes | `tsc --noEmit`, exit 0 |
| `npm test` | quality gate | yes | Vitest, 23 tests |
| `npm run test:watch` | development | yes | Vitest watch |
| `docker build -t guidesoft-landing:local .` | packaging | yes | node 22 -> nginx 1.29 |
| `docker run -d -p 12000:80 guidesoft-landing:local` | run | yes | healthy |
| `docker compose up -d` | run | yes | compose file present |
| `curl -f localhost:12000/healthz` | health | yes | 200 |

## Not implemented

| Command | Why |
|---|---|
| `npm run lint` | no linter configured |
| `npm run format` | no formatter configured |
| `npm run e2e` | no browser test runner |
| `npm run deploy` | no deployment credentials |
| `make *` | no Makefile |
