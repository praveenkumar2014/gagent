# API Documentation

**There is no API.** This is a static single-page application: no server, no endpoints,
no authentication, no network calls at runtime.

| Check | Result |
|---|---|
| `fetch` / `axios` in `src/` | none |
| API base URL configuration | none |
| Server framework in dependencies | none (no express, fastify, hono, next) |
| OpenAPI / GraphQL schema | none |
| Webhook receivers | none |

## Internal contracts (TypeScript modules)

| Module | Exports | Consumers |
|---|---|---|
| `src/data/roster.ts` | `ROSTER_ALL`, `ROSTER_TOTAL`, `DEPARTMENTS`, `DEPT_COUNTS`, `searchRoster`, `sortAgents`, `formatTasks`, `tokenize` | `App`, `RosterDirectory`, `AgentRoster`, `DownloadModal` |
| `src/data/agents.ts` | featured crew records | `AirplaneCrew`, `AgentRoster` |
| `src/data/navigation.ts` | menu tree | `Header`, `MegaMenu`, `MobileNav` |
| `src/config/downloads.ts` | `DOWNLOAD_TARGETS`, `isPublished` | `DownloadModal` |

## Before any endpoint is documented

1. A server process in the image or as a separate service.
2. Authentication and rate limiting.
3. An OpenAPI document committed to the repo.
4. Contract tests in CI.
