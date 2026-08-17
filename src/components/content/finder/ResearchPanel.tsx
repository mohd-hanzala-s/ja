import { useState } from 'react';
import { Button } from '../../ui/Button';
import { fetchResearch, type ResearchRequest, type ResearchResponse } from '../../../lib/research';

interface ResearchPanelProps {
  request: ResearchRequest;
}

// "Research on the web" — queries the /api/research Vercel function (Wikipedia,
// free, no key) and renders the cited sources. If an LLM key is configured on
// the server, an additional grounded synthesis section appears.
export function ResearchPanel({ request }: ResearchPanelProps) {
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [result, setResult] = useState<ResearchResponse | null>(null);

  async function run() {
    setState('loading');
    const res = await fetchResearch(request);
    if (res.error || res.sources.length === 0) {
      setState('error');
      setResult(res);
      return;
    }
    setResult(res);
    setState('done');
  }

  if (state === 'idle') {
    return (
      <div className="research-block">
        <Button variant="secondary" onClick={run}>
          Research on the web
        </Button>
        <p className="muted small" style={{ marginTop: 8 }}>
          Fetch related frameworks and models from Wikipedia — free, no key needed. If a detailed
          synthesis is configured, it will appear here too.
        </p>
      </div>
    );
  }

  if (state === 'loading') {
    return (
      <div className="research-block research-block--state" role="status">
        <span className="spinner" aria-hidden="true" />
        <span className="muted small">Researching related frameworks on the web…</span>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="research-block research-block--state">
        <p className="muted small">
          {result?.error || 'Research is unavailable right now. Please try again later.'}
        </p>
        <Button variant="ghost" size="sm" onClick={run}>
          Try again
        </Button>
      </div>
    );
  }

  const sources = result?.sources ?? [];
  const synthesis = result?.synthesis;

  return (
    <div className="research-block">
      <div className="section-head">
        <span className="eyebrow">Related frameworks &amp; models</span>
        <h3 className="section-title">Research on the web</h3>
        <p className="section-sub">
          Real sources pulled live from Wikipedia on this topic. Every link is cited.
        </p>
      </div>

      {synthesis ? (
        <div className="research-synthesis">
          <span className="eyebrow">Detailed analysis</span>
          <p className="research-synthesis__text">{synthesis}</p>
        </div>
      ) : null}

      {sources.length > 0 ? (
        <ul className="research-sources">
          {sources.map((s) => (
            <li key={s.url} className="research-source">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="research-source__title">
                {s.title}
              </a>
              <p className="research-source__snippet">{s.snippet}</p>
            </li>
          ))}
        </ul>
      ) : null}

      <p className="muted small">
        Sources are fetched live from Wikipedia at research time and are external to the academy.
      </p>
    </div>
  );
}
