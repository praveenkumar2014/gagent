# Dependency Audit

Manifest `extracted/package.json`, lockfile `extracted/package-lock.json` committed.

## Production dependencies (7)

| Package | Declared | Purpose |
|---|---|---|
| react | 19.2.6 | UI |
| react-dom | 19.2.6 | renderer |
| framer-motion | ^15.0.3 | animation |
| lucide-react | ^1.93.0 | icons |
| class-variance-authority | ^0.7.1 | variant API |
| clsx | 2.1.1 | class joining |
| tailwind-merge | 3.4.0 | class conflict resolution |

## Development dependencies (14)

`@tailwindcss/vite` 4.1.17, `tailwindcss` 4.1.17, `vite` 7.3.7, `@vitejs/plugin-react`
5.1.1, `vite-plugin-singlefile` 2.3.0, `typescript` 5.9.3, `@types/node` 22.19.17,
`@types/react` 19.2.7, `@types/react-dom` 19.2.3, `vitest` ^3.2.7, `jsdom` ^26.1.0,
`@testing-library/react` ^16.3.3, `@testing-library/jest-dom` ^6.9.1,
`@testing-library/user-event` ^14.6.15.

## Observations

| Observation | Detail |
|---|---|
| Pins vs ranges | React, React DOM, clsx, tailwind-merge, Tailwind, Vite, TypeScript pinned; motion, icons, cva and test packages use `^` |
| Lockfile | present, so `npm ci` is reproducible |
| Unused dependencies | none detected |
| Duplicates | none at top level |
| Install scripts | `esbuild` postinstall blocked by environment policy; prebuilt binary still works |
| Vulnerability scan | **not run** |
| License review | **not performed** |
| Outdated check | **not performed** |

## Recommended additions

| Package | Purpose | Priority |
|---|---|---|
| `@playwright/test` | browser smoke tests | P2 |
| `@axe-core/playwright` | accessibility assertions | P3 |
| Dependabot or Renovate config | automated updates | P2 |
