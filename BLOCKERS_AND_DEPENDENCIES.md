# Blockers and Dependencies

## Blockers

| ID | Blocker | Blocks | Action needed |
|---|---|---|---|
| B-01 | No Coolify host reachable, no token | T-14 | provide URL + token |
| B-02 | `guideitol.com` NXDOMAIN; live domain is `guideitsol.com` | DNS, TLS, canonical | confirm domain, grant registrar access |
| B-03 | No signed desktop installers | T-05 | publish artifacts or drop the CTA |
| B-04 | No decision on a Guide backend | T-06 | product decision |
| B-05 | CI must not run without approval | T-13 | approve |
| B-06 | Server IP unknown | A records | provide IP |

## Dependency graph

```
T-01 -> T-02 -> T-03 -> T-14 (B-01, B-02, B-06)
         |-> T-04
         |-> T-07 -> T-13 (B-05)
         |-> T-08
T-05 (B-03)   T-06 (B-04)   T-09 (B-02 for canonical)
```

## External services

| Service | Use | Status |
|---|---|---|
| GitHub `praveenkumar2014/gagent` | source | connected |
| Docker Hub base images | `node:22-alpine`, `nginx:1.29-alpine` | pulled |
| Google Fonts | typography at runtime | unverified in production |
| Coolify | deployment | not connected |
| DNS registrar | domain | not accessible |
