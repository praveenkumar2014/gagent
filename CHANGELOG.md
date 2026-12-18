# Changelog

## [Unreleased] - 2026-12-17 (cross-platform upgrade)

### Added
- Radix UI primitives: `@radix-ui/react-dialog`, `react-tabs`, `react-tooltip`,
  `react-slot`, `react-dropdown-menu` (shadcn/ui base).
- `components.json` (shadcn/ui config) and `src/lib/utils.ts` with `cn()`;
  `src/utils/cn.ts` now re-exports it so existing imports keep working.
- shadcn-style components: `ui/tabs.tsx`, `ui/tooltip.tsx`, `ui/sheet.tsx`.
- Magic UI set in `src/components/magic/`: `BentoGrid`, `BentoCard`,
  `AnimatedGradientText`, plus re-exports of `BorderBeam`, `NumberTicker`, `Marquee`,
  `ShimmerButton` so each has one implementation.
- Electron desktop target: `electron/main.cjs`, `electron/preload.cjs`,
  `electron-builder.json`, scripts `desktop:dev`, `desktop:build`, and
  `desktop:build:win|mac|linux`.
- Capacitor mobile target: `capacitor.config.ts` (`webDir: dist`), scripts `mobile:init`,
  `mobile:sync`, `mobile:android`, `mobile:ios`.
- PWA: `public/manifest.webmanifest` linked from `index.html`, safe-area inset CSS.
- `scripts/setup.mjs`: detects pnpm or npm, installs, and optionally adds Capacitor
  platforms (`--mobile`), packages Electron (`--desktop`) or starts dev (`--dev`).
- One-line npm / pnpm / npx commands in `extracted/README.md`.

### Changed
- `Dialog` now wraps `@radix-ui/react-dialog` (focus trap, scroll lock, Escape, focus
  restore, ARIA) while keeping its existing props; CSS keyframes replace the old motion
  wrapper.
- Agent dossier body split into Radix Tabs: Specialties / Assignment.
- Guide steps rendered with `BentoGrid`/`BentoCard`; heading uses `AnimatedGradientText`.
- Header search button wrapped in a Radix `Tooltip`.

### Verified
- `npx tsc --noEmit` exit 0, `npm test` 23 passed, `npm run build` 706.44 kB
  (gzip 222.51 kB), container healthy, `/`, `/healthz`, `/manifest.webmanifest` all 200.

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
