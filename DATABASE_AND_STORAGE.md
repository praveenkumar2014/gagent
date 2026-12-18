# Database and Storage

## Database

**None.** No driver installed, no schema, no migrations, no connection string. Verified
by searching dependencies and `src/` for `pg`, `mysql`, `sqlite`, `prisma`, `drizzle`,
`mongo`, `redis`, `supabase`, `firebase`.

## Storage

| Kind | Where | Persisted | Notes |
|---|---|---|---|
| Agent roster | `src/data/roster.ts` | build time | seeded RNG, identical on every load |
| Navigation tree | `src/data/navigation.ts` | build time | static |
| Download URLs | `src/config/downloads.ts` | build time | empty until artifacts exist |
| Browser storage | - | none | no `localStorage`, `sessionStorage` or cookies |
| Uploads | - | none | no upload path |
| Container volumes | - | none | nginx serves static files |

## Data protection

Nothing personal is collected or stored. No PII, no analytics identifier, no tracking
cookie, so no data-processing obligation arises from the application itself.

## Backup and recovery

NOT_APPLICABLE. The only state is source code in Git; recovery is a redeploy.
