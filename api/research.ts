// Vercel serverless function: "Research on the web" for the Framework Finder.
//
// Works free with zero keys by querying the Wikipedia search API (no key, no
// cost). If the site owner later sets USER_LLM_API_KEY as a Vercel env var, an
// OpenAI-compatible chat-completions model also writes a grounded "detailed
// analysis" of the returned sources. Without the key the synthesis is simply
// omitted — the endpoint always succeeds with the free path.
//
// Never hallucinates: every source is a real title/URL returned by Wikipedia,
// and the LLM (when enabled) is constrained to those sources only.

import type { IncomingMessage, ServerResponse } from 'node:http';

export interface ResearchSource {
  title: string;
  snippet: string;
  url: string;
}

export interface ResearchRequest {
  problem?: string;
  concepts?: string[];
  topFrameworkId?: string;
  topFrameworkName?: string;
}

export interface ResearchResponse {
  sources: ResearchSource[];
  synthesis?: string;
}

const WIKI_SEARCH_URL = 'https://en.wikipedia.org/w/rest.php/v1/search/page';
const WIKI_TIMEOUT_MS = 8000;
const LLM_TIMEOUT_MS = 12000;

/* ------------------------------------------------------------------ */
/* Query building                                                      */
/* ------------------------------------------------------------------ */

const STOPWORDS = new Set([
  'the', 'a', 'an', 'of', 'to', 'in', 'on', 'for', 'and', 'or', 'with', 'at',
  'by', 'from', 'is', 'are', 'we', 'our', 'your', 'how', 'what', 'that',
]);

// Curated Wikipedia search phrases per finder concept id (src/data/finder-concepts.ts).
// Long concept labels like "Job architecture & consistent structure" search
// badly, so we translate ids into short, high-precision phrases.
const CONCEPT_SEARCH: Record<string, string> = {
  'job-architecture': 'job evaluation',
  'job-evaluation': 'job evaluation',
  career: 'career ladder',
  skills: 'skills framework',
  competency: 'competency',
  'role-mapping': 'job analysis',
  capability: 'organizational capability',
  learning: 'learning and development',
  performance: 'performance appraisal',
  talent: 'succession planning',
  workforce: 'workforce planning',
  change: 'change management',
  analytics: 'people analytics',
  governance: 'corporate governance',
  mobility: 'career mobility',
};

function normalize(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function tokens(...parts: string[]): string[] {
  const set = new Set<string>();
  for (const p of parts) {
    for (const t of normalize(p).split(' ')) {
      if (t.length >= 3 && !STOPWORDS.has(t)) set.add(t);
    }
  }
  return [...set];
}

export function buildQueries(req: ResearchRequest): string[] {
  const queries: string[] = [];
  // Concept ids → curated short phrases search well on Wikipedia and surface
  // related frameworks/models (the feature's purpose). Framework names are
  // noisy when they have no article (e.g. "Point-Factor Method" matches
  // interior-point math), so concepts come first.
  for (const id of req.concepts ?? []) {
    const phrase = CONCEPT_SEARCH[id] ?? id;
    if (phrase && phrase.trim().length > 0) queries.push(phrase);
  }
  if (queries.length === 0 && req.topFrameworkName) queries.push(req.topFrameworkName);
  // No-match fallback: research the raw problem text.
  if (queries.length === 0 && req.problem) queries.push(req.problem);
  return queries;
}

// Keep a result only if it shares a meaningful token with the query. A short
// token (e.g. "job") matching a title is fine; snippet-only matches need a
// longer token so generic words ("design", "skills") don't let noise through.
function isRelevant(source: ResearchSource, queryTokens: string[]): boolean {
  if (queryTokens.length === 0) return true;
  const title = normalize(source.title);
  const snippet = normalize(source.snippet);
  return queryTokens.some((t) => {
    if (t.length < 4) return false;
    if (title.includes(t)) return true;
    return t.length >= 8 && snippet.includes(t);
  });
}

/* ------------------------------------------------------------------ */
/* Wikipedia search                                                    */
/* ------------------------------------------------------------------ */

function cleanSnippet(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function searchWikipedia(query: string): Promise<ResearchSource[]> {
  const params = new URLSearchParams({ q: query, limit: '6' });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), WIKI_TIMEOUT_MS);
  try {
    const res = await fetch(`${WIKI_SEARCH_URL}?${params.toString()}`, {
      signal: controller.signal,
      headers: {
        // Wikimedia requires a descriptive UA + contact; the action API is
        // fingerprint-blocked for undici clients, so we use the REST API.
        'User-Agent': 'people-architecture-academy/0.1 (https://example.com; research layer)',
        Accept: 'application/json',
      },
    });
    if (!res.ok) throw new Error(`Wikipedia responded ${res.status}`);
    const data = (await res.json()) as {
      pages?: Array<{ key: string; title: string; excerpt?: string }>;
    };

    const qTokens = tokens(query);
    return (data.pages ?? [])
      .map((r) => ({
        title: r.title,
        snippet: cleanSnippet(r.excerpt ?? ''),
        url: `https://en.wikipedia.org/wiki/${encodeURIComponent(r.key)}`,
      }))
      .filter((s) => isRelevant(s, qTokens));
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------------ */
/* LLM synthesis (dormant until USER_LLM_API_KEY is set)               */
/* ------------------------------------------------------------------ */

function buildSynthesisPrompt(req: ResearchRequest, sources: ResearchSource[]): string {
  const lines = sources.map((s) => `- ${s.title}: ${s.snippet} (${s.url})`);
  return [
    `The user described this people problem: "${req.problem ?? ''}"`,
    `The academy's local finder detected these concepts: ${(req.concepts ?? []).join(', ') || 'none'}.`,
    `The top locally-matched framework is: ${req.topFrameworkName ?? 'n/a'}.`,
    '',
    'Below are related sources found on Wikipedia. Write a concise, well-structured',
    'analysis (about 200-350 words) of the frameworks and models that could apply to',
    'this problem, going beyond the local match where the sources justify it.',
    'Ground everything in the sources below. Never invent frameworks, citations, or',
    'facts not present in the sources. If the sources do not support an additional',
    'framework, say so plainly.',
    '',
    ...lines,
  ].join('\n');
}

async function runLlmSynthesis(req: ResearchRequest, sources: ResearchSource[]): Promise<string | undefined> {
  const apiKey = process.env.USER_LLM_API_KEY;
  if (!apiKey) return undefined;

  const baseUrl = (process.env.USER_LLM_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const model = process.env.USER_LLM_MODEL || 'gpt-4o-mini';

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), LLM_TIMEOUT_MS);
  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 500,
        messages: [
          {
            role: 'system',
            content:
              'You are a careful people-practice analyst. You only reason from the sources provided and never fabricate frameworks, citations, or facts.',
          },
          { role: 'user', content: buildSynthesisPrompt(req, sources) },
        ],
      }),
    });
    if (!res.ok) throw new Error(`LLM responded ${res.status}`);
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return data.choices?.[0]?.message?.content?.trim() || undefined;
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------------ */
/* Main research orchestration                                         */
/* ------------------------------------------------------------------ */

export async function runResearch(req: ResearchRequest): Promise<ResearchResponse> {
  const queries = buildQueries(req);
  const sources: ResearchSource[] = [];
  const seen = new Set<string>();

  for (const query of queries) {
    const results = await searchWikipedia(query);
    for (const s of results) {
      if (seen.has(s.title)) continue;
      seen.add(s.title);
      sources.push(s);
    }
    if (sources.length >= 5) break;
  }

  const synthesis = await runLlmSynthesis(req, sources);
  return { sources, synthesis };
}

/* ------------------------------------------------------------------ */
/* Handler                                                             */
/* ------------------------------------------------------------------ */

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  let body = '';
  for await (const chunk of req) body += chunk;
  let payload: ResearchRequest = {};
  try {
    payload = JSON.parse(body || '{}') as ResearchRequest;
  } catch {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Invalid JSON body' }));
    return;
  }

  try {
    const result = await runResearch(payload);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(result));
  } catch {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Research is unavailable right now. Please try again later.' }));
  }
}
