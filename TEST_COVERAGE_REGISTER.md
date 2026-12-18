# Test Coverage Register

Generated 2026-12-17. Counts are `it()` blocks, not line coverage.

| File | Tests | Covers | Result |
|---|---|---|---|
| `src/data/roster.test.ts` | 17 | roster integrity, department references, tokenizer, search, sort, task formatting | PASS |
| `src/components/ui/dialog.test.tsx` | 6 | ARIA dialog, initial focus, Escape, close button, scroll lock, Tab containment | PASS |
| **Total** | **23** | | **PASS** |

## Covered behaviour

- 825 agents exist; each has id, seat, role, description, department and capabilities.
- Every `departmentId` resolves to one of the 17 departments.
- `tokenize` lowercases, splits, strips a trailing plural `s`, drops stop words.
- `searchRoster` returns all for an empty query, matches case-insensitively, narrows
  results, returns nothing for nonsense, never mutates the source.
- `sortAgents` orders by seat, rating desc, tasks desc, role A-Z, and returns a copy.
- `formatTasks` renders `-`, plain numbers, `2.3k`, `57k`.
- `Dialog` exposes `role="dialog"`, `aria-modal`, accessible name; focuses inside;
  closes on Escape and the close button; locks `body` overflow and restores it; keeps
  Tab inside the panel.

## Not covered

| Area | Reason |
|---|---|
| `RosterDirectory` | large list, needs integration setup |
| `DownloadModal` | recently refactored; test pending |
| `MegaMenu`, `MobileNav` | interaction-heavy, better in Playwright |
| `Header`, `Footer`, `AirplaneCrew` | presentational |
| `ErrorBoundary` | needs an injected throwing child |
| Visual layout / breakpoints | no visual regression tool |
| Real browser behaviour | jsdom does not paint |
