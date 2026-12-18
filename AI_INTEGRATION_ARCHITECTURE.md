# AI Integration Architecture

## Current: no AI layer

```
Browser -> nginx -> static bundle
                     -> searchRoster(): keyword scoring over static records
```

`searchRoster` is deterministic string matching. It is often mistaken for AI routing
because the UI calls it "The Guide". It is not: no model, no network call, no inference.

## What "The Guide" actually does

1. Reads input on every keystroke, deferred with `useDeferredValue`.
2. Tokenises, strips stop words, drops a trailing plural `s`.
3. Scores agents by field weight: role > focus > department > keywords > name.
4. Shows the top 3 matches and hands the query to the directory on submit.

## Target architecture if AI is added

```
Browser
  -> POST /api/guide (authenticated, rate limited)
       -> Router service
            -> intent classification (model)
            -> agent selection (retrieval over a real catalogue)
            -> response synthesis (model)
       -> audit log + cost meter
```

Prerequisites: provider credentials, a server tier, a real catalogue, prompt
versioning, an evaluation harness, a PII policy and cost caps.

## Status

| Component | Status |
|---|---|
| Intent classification | NOT_STARTED |
| Retrieval / embeddings | NOT_STARTED |
| Model gateway | NOT_STARTED |
| Prompt management | NOT_STARTED |
| Evaluation harness | NOT_STARTED |
| Guardrails | NOT_STARTED |
