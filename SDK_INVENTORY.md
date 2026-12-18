# SDK Inventory

## Installed SDKs

| SDK | Version | Purpose | Used | Status |
|---|---|---|---|---|
| React | 19.2.6 | UI runtime | yes | PASS |
| React DOM | 19.2.6 | browser renderer | yes | PASS |
| Framer Motion | ^15.0.3 | animation, `AnimatePresence`, `MotionConfig` | yes, 15+ components | PASS |
| Tailwind CSS | 4.1.17 | utilities, `@theme` tokens | yes | PASS |
| Vitest | ^3.2.7 | test runner | yes, 23 tests | PASS |
| Testing Library (react, jest-dom, user-event) | 16.3.3 / 6.9.1 / 14.6.15 | DOM assertions | yes | PASS |
| jsdom | ^26.1.0 | DOM environment | yes | PASS |

## Build tooling

| Tool | Version | Purpose |
|---|---|---|
| Vite | 7.3.7 | dev server, bundler |
| @vitejs/plugin-react | 5.1.1 | JSX, fast refresh |
| vite-plugin-singlefile | 2.3.0 | inline everything into one HTML file |
| TypeScript | 5.9.3 | type checking |
| @tailwindcss/vite | 4.1.17 | Tailwind integration |

## Not installed

| SDK | Why it matters | Status |
|---|---|---|
| LLM provider SDK (OpenAI, Anthropic, Google, Bedrock, Ollama) | no AI features | NOT_APPLICABLE |
| Agent framework (LangChain, LlamaIndex, OpenHands SDK) | no agents run | NOT_APPLICABLE |
| Vector store / embedding client | no RAG | NOT_APPLICABLE |
| Router (React Router, TanStack) | single page | GAP (T-17) |
| State manager (Redux, Zustand, Jotai) | local state suffices | NOT_APPLICABLE |
| Form library | one search input | NOT_APPLICABLE |
| E2E runner (Playwright, Cypress) | no browser tests | GAP |
| Analytics or error SDK | no telemetry | GAP (T-15) |
