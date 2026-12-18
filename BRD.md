# Business Requirements Document

## Context

GUIDESOFT (guideitsol.com) presents a catalogue of AI agents for professional work.
This repository holds the landing site.

## Objectives

| ID | Objective | Measure |
|---|---|---|
| BO-01 | Establish credibility for the agent catalogue | visitor finds a relevant agent in <30s |
| BO-02 | Drive desktop client installs | install clicks |
| BO-03 | Generate qualified enquiries | contact link clicks |

## Scope

In: public marketing site, agent browsing, install funnel UI.
Out: agent runtime, billing, customer accounts, support tooling.

## Stakeholders

| Role | Responsibility |
|---|---|
| Product owner | content, roster, download strategy |
| Engineering | build, deploy, quality |
| Marketing | domain, SEO, analytics |

## Business risks

| Risk | Impact | Mitigation |
|---|---|---|
| Site never deployed | no funnel at all | provide Coolify and DNS access |
| Download CTA leads nowhere | lost trust | publish artifacts or remove CTA |
| Profiles are synthetic | credibility damage if discovered | decide on real content |
| No analytics | cannot measure BO-01..03 | add analytics |

## Assumptions to confirm

1. The production domain is `guideitsol.com`; `guideitol.com` does not resolve.
2. The site is public and unauthenticated by design.
3. No personal data is collected.
