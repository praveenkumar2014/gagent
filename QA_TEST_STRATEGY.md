# QA Test Strategy

## Current state

Automated testing was added on 2026-12-17. The project had none before.

| Layer | Tool | Command | Status |
|---|---|---|---|
| Types | TypeScript 5.9.3 | `npm run typecheck` | PASS (exit 0) |
| Unit | Vitest 3.2.7 | `npm test` | PASS (23 tests) |
| DOM | jsdom 26 + Testing Library 16 | included above | PASS |
| Build | Vite 7 | `npm run build` | PASS |
| Container | Docker healthcheck | `/healthz` | PASS |
| Manual browser | agent browser | render, search, modals | PASS |
| End-to-end | not installed | - | NOT_TESTED |
| Visual regression | not installed | - | NOT_TESTED |
| Accessibility audit | not installed | - | NOT_TESTED |

## Strategy

1. Data logic first: the roster is the product; tokenising, scoring, sorting and
   formatting are pure and cheap to test.
2. Behaviour over markup: assert what a user does (open, Tab, Escape, close).
3. Smoke the container on every image change: `/healthz` and `/` must return 200.
4. Grow toward end-to-end once CI exists.

## Gaps

- No coverage threshold.
- No browser-level tests, so layout and CSS regressions are invisible.
- No accessibility assertions beyond focus behaviour.
- No performance budget.

## How to run

```bash
cd extracted
npm ci
npm run typecheck
npm test
npm run build
```
