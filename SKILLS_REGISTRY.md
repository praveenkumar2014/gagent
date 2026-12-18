# Skills Registry

## Repository skills: none

No `.agents/skills/` directory, no skill manifests, no agent instructions beyond this
documentation set. Nothing in this repository is executed by an agent at runtime.

## Skills available in the build environment (not part of the product)

The build environment provided these skills while this audit ran. They are tooling for
the agent, not code shipped in the site.

| Skill | Relevant to this project |
|---|---|
| `docker` | yes - image build and run |
| `github` | yes - branch and push workflow |
| `uv`, `deno`, `npm` | npm only |
| `security` | yes - header and secret review |
| `qa-changes` | yes - functional verification |
| `frontend-design`, `theme-factory` | styling reference |
| Others (Slack, Jira, Notion, Datadog, Kubernetes, ...) | not used |

## Skills the product would need, if agents became real

| Skill | Purpose |
|---|---|
| task routing | map a request to a specialist |
| tool execution | run sandboxed tools |
| memory read/write | persist context |
| evaluation | score responses |
