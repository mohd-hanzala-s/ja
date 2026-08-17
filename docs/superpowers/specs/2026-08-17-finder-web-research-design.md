# Finder Web Research — Design Spec

Date: 2026-08-17
Status: Approved

## 1. Summary

Add an on-demand "Research on the web" layer to the Framework Finder. After a
local recommendation is produced, the user can request live research from the
internet to find additional frameworks/models and a more detailed answer.

The feature is **free-first**: it works with zero cost and zero API keys using
the Wikipedia API. It also includes a dormant LLM synthesis slot that activates
only when the site owner adds an OpenAI-compatible API key as a Vercel
environment variable. Until then, the feature returns cited Wikipedia sources.

## 2. Background & Constraints

- The finder (`src/lib/finder.ts`) is a 100% local, deterministic engine over
  `src/data/frameworks.ts`, `src/data/tools.ts`, `src/data/topics.ts`,
  `src/data/stages.ts`. It must stay local — research is an additive layer.
- The app is a Vite + React SPA deployed on Vercel (see `vercel.json`).
- No external AI/API today. This feature introduces the first backend function.
- **Never hallucinate**: every research result must be a real, cited source
  returned by the upstream API. No fabricated frameworks or citations.
- The user has no API keys and does not want any recurring cost. Wikipedia API
  is free and requires no key. Validated: DDG instant-answer API returns empty
  for real queries; DDG HTML endpoint returns HTTP 202 (blocked); Wikipedia API
  returns real hits for this domain (Hay Guide Chart, SFIA, John Kotter,
  Career ladder).

## 3. Approach

**Option B — Wikipedia now + LLM-ready slot** (approved).

## 4. Architecture

```
FinderPage (frontend)
  └─ "Research on the web" button (on each result card + follow-up + no-match)
       └─ POST /api/research            (Vercel serverless function)
            ├─ Step 1: build query from concepts + best framework
            ├─ Step 2: Wikipedia search API (free, no key) → cited sources
            └─ Step 3: IF USER_LLM_API_KEY set → LLM detailed synthesis
                       ELSE → omit synthesis, return sources only
       └─ frontend renders "Related reading" cards + optional "Detailed analysis"
```

### New files

- `api/research.ts` — Vercel serverless function (Node runtime). Handles POST,
  builds the query, calls Wikipedia, conditionally calls an LLM, returns JSON.
- `src/lib/research.ts` — client-side types + `fetchResearch()` wrapper.
- `src/components/content/finder/ResearchPanel.tsx` — UI for results.

### Modified files

- `src/pages/FinderPage.tsx` — add research button + panel, state, loading/error.
- `vercel.json` — ensure `/api/*` is not rewritten to `index.html` (Vercel
  functions take precedence, but add an explicit rule for safety).

## 5. API Contract

`POST /api/research`

Request:
```json
{
  "problem": "We have inconsistent job titles across departments.",
  "concepts": ["job-architecture"],
  "topFrameworkId": "point-factor",
  "topFrameworkName": "Point-Factor Method"
}
```

Response (200):
```json
{
  "sources": [
    {
      "title": "Hay Guide Chart",
      "snippet": "…",
      "url": "https://en.wikipedia.org/wiki/Hay_Guide_Chart"
    }
  ],
  "synthesis": "string | undefined"
}
```

Error (200 with `ok:false` or 5xx): `{ "error": "Research is unavailable right now. Please try again later." }`

## 6. LLM Slot

- Reads `process.env.USER_LLM_API_KEY` (+ optional `USER_LLM_BASE_URL`,
  `USER_LLM_MODEL`, default model `gpt-4o-mini`). If the key is absent, the
  LLM step is skipped silently — no error, no fallback text.
- OpenAI-compatible chat completions API over HTTPS.
- Prompt: given the user's problem and the returned Wikipedia sources, write a
  concise, grounded analysis of additional frameworks/models that could apply.
  Constrained to the sources; must not invent citations or frameworks.
- Hard caps: `max_tokens` ~500, request timeout ~12s, exactly one LLM call per
  research request.
- No key is ever hardcoded or read from this agent's environment. The site
  owner pastes the key into Vercel's env-var settings.

## 7. Data Flow

1. User submits problem → local `findRecommendation` result (unchanged).
2. User clicks "Research on the web".
3. Frontend POSTs to `/api/research` with problem, concepts, top framework.
4. Function queries Wikipedia (query like `"<concept>" <framework>`).
5. Function maps results → `{ title, snippet, url }` (real, cited).
6. If LLM key set → one LLM call produces `synthesis`; else omitted.
7. Frontend renders sources as linked cards + optional synthesis block.
8. Results cached client-side per query (dedupe repeat requests).

## 8. Error Handling & Guardrails

- Wikipedia failure → return `{ error: "Research is unavailable right now. Please try again later." }` with 200 status; never breaks the local result.
- Timeouts: Wikipedia ~8s, LLM ~12s.
- Client-side: loading state, error message, retry, cache.
- No fake citations — every source is a real Wikipedia title/URL.
- LLM constrained to given sources only.

## 9. Testing

- `scripts/research-check.ts` — dev harness that imports the research logic
  (query builder + Wikipedia call) and runs it against real Wikipedia, printing
  sources. Run via `node scripts/build-check.cjs && node /tmp/research-check.mjs`.
- Build check: `npm run build` stays green.
- Manual on deployed preview: `/api/research` works; no-key path returns sources
  with no synthesis.
- Confirm `vercel.json` does not rewrite `/api/*`.

## 11. Implementation Notes (learned during build)

- **Use the Wikipedia REST API** (`/w/rest.php/v1/search/page`), not the action
  API (`/w/api.php`). The action API returns HTTP 403 for undici/Node fetch
  clients (TLS fingerprint), while the REST endpoint works fine. Confirmed in
  testing.
- **Wikipedia rate limits are real**: burst testing from one IP returns HTTP
  429 with "You are making too many requests". The handler treats any upstream
  failure as the friendly "Research is unavailable right now" message, so a
  busy user never sees a crash. Keep per-request query count low (2-3 max).
- **Search by concept id, not raw problem text or long labels.** The frontend
  sends `concepts` as finder-concept ids (`job-architecture`, `skills`, …) and
  the server maps them to curated short phrases (`job evaluation`,
  `skills framework`, …) via `CONCEPT_SEARCH`. Long labels
  ("Job architecture & consistent structure") and raw problem sentences search
  badly on Wikipedia.
- **Relevance filter** drops disambiguation/album noise: a result must share a
  meaningful token (length ≥ 4) with the query in its title, or a longer token
  (length ≥ 8) in its snippet.
- **No-match state**: the frontend sends the outcome's `related` concept ids
  (the "start from these areas" chips) instead of the raw problem text.

## 10. Out of Scope

- General web search engines (Tavily/SerpAPI/Brave).
- Auto-running research on every local result.
- Persisting research to any store.
- Any code that reads or writes LLM keys from this environment.
