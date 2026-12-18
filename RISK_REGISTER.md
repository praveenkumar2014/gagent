# Risk Register

| ID | Risk | Likelihood | Impact | Mitigation | Status |
|---|---|---|---|---|---|
| R-01 | Deployment never happens (no credentials) | High | High | Steps documented in `DEPLOYMENT_GUIDE.md`; request token and DNS | Open |
| R-02 | Wrong domain in use (`guideitol.com` does not exist) | High | High | Confirm `guideitsol.com`; canonical must match | Open |
| R-03 | Download CTA misleads visitors | Medium | Medium | Buttons disabled, labelled "Soon", explicit note | Mitigated |
| R-04 | Synthetic roster presented as real agents | Medium | Medium | Content decision | Accepted |
| R-05 | Single 600 kB bundle slows first paint | Medium | Medium | 185 kB gzip; split if page grows | Accepted |
| R-06 | `'unsafe-inline'` weakens CSP | Medium | Medium | Hash-based CSP needs build work | Accepted |
| R-07 | UI regressions ship unnoticed | Medium | Medium | Add Playwright smoke tests | Open |
| R-08 | Client crashes invisible | Medium | Medium | Add error reporting | Open |
| R-09 | Google Fonts is a runtime third party | Low | Low | Self-host fonts | Open |
| R-10 | Recent majors (React 19, Tailwind 4) | Low | Medium | Pinned in lockfile | Accepted |
| R-11 | nginx master runs as root | Low | Medium | `USER nginx`, read-only rootfs | Open |
