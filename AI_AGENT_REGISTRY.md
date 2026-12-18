# AI Agent Registry

## Runtime agents: none

This repository contains **no AI runtime**. No model is called, no prompt executes, no
tool is invoked, no agent loop exists. "Agent" appears only as product copy and as
static data describing fictional specialist profiles.

| Check | Result |
|---|---|
| LLM client code | none |
| Prompt templates | none |
| Tool / function calling | none |
| Orchestration loop | none |
| Memory or vector store | none |
| MCP servers | none |
| Background jobs | none |

## Content agents (static data)

| Item | Count | Location | Nature |
|---|---|---|---|
| Agent profiles | 825 | `src/data/roster.ts` | generated from a seeded RNG |
| Featured crew | 9 | `src/data/agents.ts` | hand-written showcase records |
| Departments | 17 | `src/data/roster.ts` | Engineering, Data, Design, Marketing, Sales, Support, Finance, Legal, People, DevOps & Cloud, Security, Research, Training, Product, Operations, Executive, AI & Automation |

Fields per profile: id, seat, role, short and long description, department,
capabilities, rating, task count, avatar traits.

The 825 figure is a product claim rendered from `ROSTER_TOTAL`. The records are
synthetic; no real agent exists behind any of them.

## What a real implementation needs

1. A model provider and credentials.
2. A server-side routing service with authentication and rate limits.
3. A real capability catalogue instead of generated records.
4. Sandboxed tool execution and audit logging.
5. Cost controls and per-tenant quotas.

None of that exists. Any claim that the site routes work to agents is marketing copy.
