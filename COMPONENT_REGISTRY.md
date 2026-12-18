# Component Registry

Usage verified by scanning imports across `src/`.

## Design-system primitives - `src/components/ui`

| Component | Files using it | Notes |
|---|---|---|
| Button | 10 | variants via `class-variance-authority` |
| Badge | 4 | status pills |
| Card (+ Header/Eyebrow/Title/Description/Content/Footer) | 2 | panel surface |
| Chip | 3 | department filters |
| Input | 3 | search fields |
| Dialog | 3 | focus trap, scroll lock, topmost-only Escape |
| MenuItem | 3 | menu rows |
| Container, Kbd, Eyebrow, SectionHeading | 3+ | layout helpers |

## Motion kit - `src/components/magicui`

| Component | Files using it |
|---|---|
| BlurFade | 4 |
| BorderBeam | 3 |
| DotPattern | 3 |
| MagicCard | 3 |
| Marquee | 2 |
| NumberTicker | 2 |
| OrbitingCircles | 2 |
| Meteors | 2 |
| ShimmerButton | 2 |
| AnimatedShinyText | 2 |

## Feature components - `src/components`

| Component | Purpose |
|---|---|
| Header | top bar, nav triggers, search and download CTAs |
| MegaMenu | desktop dropdown |
| MobileNav | mobile drawer with its own scroll lock and Escape |
| AirplaneCrew | 9 featured agent cards in a marquee |
| AgentRoster | roster section plus the "Ask the Guide" card |
| RosterDirectory | full-screen browser: search, 17 chips, sort, paging |
| AgentDossierModal | single agent detail |
| DownloadModal | installer chooser, config-driven, honest about unpublished builds |
| DepartmentChips | filter chips |
| BoardingPassCard | boarding-pass styled agent card |
| AgentWindow, InkAvatar, GuidePortrait, ParallaxClouds, GuidesoftLogo, AppleIcon | illustration and decoration |
| ErrorBoundary | branded crash fallback |

## Reuse verdict

No dead primitives: every export is imported somewhere. The weak spot is
`RosterDirectory`, which reimplements scroll lock and Escape handling instead of
reusing `Dialog` - worth unifying if the overlay grows.
