# CI/CD Audit

## Current state

| Capability | Status | Evidence |
|---|---|---|
| CI pipeline | **FAIL** | no `.github/workflows/` directory |
| Typecheck on push | FAIL | local only |
| Tests on push | FAIL | local only |
| Build on push | FAIL | local only |
| Image publishing | FAIL | built by hand |
| Deployment pipeline | FAIL | no Coolify connection |
| Branch protection | UNKNOWN | needs repository settings access |
| Pre-commit hooks | FAIL | none configured |
| Secrets in CI | NOT_APPLICABLE | no CI |

## What runs locally

```bash
cd extracted
npm ci
npm run typecheck   # tsc --noEmit, exit 0
npm test            # 23 tests, pass
npm run build       # dist/index.html 601.62 kB
```

```bash
sudo docker build -t guidesoft-landing:local .
sudo docker run -d -p 12000:80 guidesoft-landing:local
curl -f localhost:12000/healthz   # 200
```

## Proposed pipeline (not created)

```yaml
# .github/workflows/ci.yml - needs approval before it runs on push
on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
          cache-dependency-path: extracted/package-lock.json
      - run: npm ci
        working-directory: extracted
      - run: npm run typecheck
        working-directory: extracted
      - run: npm test
        working-directory: extracted
      - run: npm run build
        working-directory: extracted
```

It is documented rather than committed because a workflow executes on push.

## Deployment options

| Option | Prerequisite |
|---|---|
| Coolify with Dockerfile build pack | Coolify URL + token, repo connected |
| Coolify with prebuilt image | registry credentials |
| Docker Compose on the server | server IP + SSH |
