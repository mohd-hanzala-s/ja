// Client-side wrapper for the /api/research Vercel function.
// Mirrors the server's ResearchRequest / ResearchResponse types.

export interface ResearchSource {
  title: string;
  snippet: string;
  url: string;
}

export interface ResearchResponse {
  sources: ResearchSource[];
  synthesis?: string;
  error?: string;
}

export interface ResearchRequest {
  problem: string;
  concepts: string[];
  topFrameworkId?: string;
  topFrameworkName?: string;
}

const REQUEST_TIMEOUT_MS = 20000;

// Simple in-memory cache keyed on problem + concepts + framework, so repeat
// research requests (e.g. after a scope re-rank) don't hit the network again.
const cache = new Map<string, Promise<ResearchResponse>>();

export async function fetchResearch(req: ResearchRequest): Promise<ResearchResponse> {
  const key = JSON.stringify(req);
  const cached = cache.get(key);
  if (cached) return cached;

  const promise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req),
        signal: controller.signal,
      });
      if (!res.ok) {
        return {
          sources: [],
          error: 'Research is unavailable right now. Please try again later.',
        };
      }
      return (await res.json()) as ResearchResponse;
    } catch {
      return {
        sources: [],
        error: 'Research is unavailable right now. Please try again later.',
      };
    } finally {
      clearTimeout(timer);
    }
  })();

  cache.set(key, promise);
  return promise;
}
