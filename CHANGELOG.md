# Changelog

## [Unreleased] - 2026-12-17

### Added
- Vitest suite: 23 tests in `src/data/roster.test.ts` and
  `src/components/ui/dialog.test.tsx`, plus `vitest.config.ts` and `src/test/setup.ts`.
- `npm test`, `npm run test:watch` and `npm run typecheck` scripts.
- `ErrorBoundary` with a branded fallback and reload action, wrapped around the app.
- Skip-to-content link and `id="main"` on the main landmark.
- Global `:focus-visible` outline and `.skip-link` styling.
- `public/robots.txt` and `public/sitemap.xml`.
- `src/config/downloads.ts` with explicit artifact URLs and an `isPublished` guard.
- Content-Security-Policy header in `nginx.conf`.
- Full audit documentation set: architecture, specification, task register, pending
  tasks, blockers, risks, security audit, QA strategy, coverage register, API, storage,
  environment, SDK and dependency inventories, agent and model registers, AI
  integration, CI audit, readiness, component registry, CLI inventory, roadmap,
  milestones, checklist, implementation plan, PRD, BRD.

### Changed
- `Dialog` traps focus, restores it to the trigger, locks body scroll and lets only the
  topmost dialog handle Escape.
- `DownloadModal` is driven by `DOWNLOAD_TARGETS`; unpublished installers render
  disabled with a "Soon" label instead of a simulated success.

### Fixed
- Keyboard focus escaping modal dialogs.
- Page scrolling behind an open dialog.
- One Escape press closing two stacked dialogs.

### Known issues
- Installer artifacts are not published, so the download buttons stay disabled.
- "Ask the Guide" has no backend; it routes to client-side search.
- No CI pipeline and no deployment: Coolify credentials and DNS access are missing.
