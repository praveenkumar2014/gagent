# Product Requirements Document

## Product

GUIDESOFT Agent Crew - a marketing site for a catalogue of 825 specialist AI agents,
presented as a flight manifest ("crew", "seats", "boarding pass").

## Users

| Persona | Need |
|---|---|
| Prospective customer | understand what the agents do and pick one |
| Recruiter / partner | scan the roster by department |
| Desktop user | install the native client |

## Goals

1. Convince a visitor within one screen that the agents are professional and specific.
2. Let them find the right agent in under 30 seconds.
3. Convert to install or contact.

## Requirements

| ID | Requirement | Status |
|---|---|---|
| PR-01 | Hero states the promise, offers download and search | PASS |
| PR-02 | Featured crew shows range | PASS |
| PR-03 | Full roster browsable, searchable, filterable, sortable | PASS |
| PR-04 | Agent dossier with capabilities and stats | PASS |
| PR-05 | Download chooser for macOS arm64, macOS x86_64, CLI | PARTIAL - disabled until artifacts exist |
| PR-06 | Guide card accepting a plain-language task | PARTIAL - client-side search only |
| PR-07 | Mobile experience | PASS |
| PR-08 | Accessibility: keyboard, focus, reduced motion | PASS |

## Non-goals

Accounts, payments, dashboards, real agent execution, model integration.

## Open product questions

1. Do installers exist? If not, should the download CTA be removed?
2. Is "The Guide" a real routing product or a search affordance?
3. Are the 825 profiles placeholders or the intended final content?
