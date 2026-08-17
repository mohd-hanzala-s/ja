import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { FrameworkCard } from '../components/content/framework/FrameworkCard';
import { FrameworkDetailModal } from '../components/content/framework/FrameworkDetailModal';
import { FRAMEWORKS, FRAMEWORK_CATEGORIES, getFramework } from '../data/frameworks';

function norm(s: string): string {
  return s.toLowerCase().trim();
}

export function FrameworksPage() {
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string | null>(params.get('f'));

  useEffect(() => {
    const id = params.get('f');
    if (id && getFramework(id)) {
      setSelectedId(id);
    }
  }, [params]);

  const selected = selectedId ? getFramework(selectedId) : undefined;

  const list = useMemo(() => {
    const q = norm(query);
    return FRAMEWORKS.filter((f) => {
      if (category !== 'All' && f.category !== category) return false;
      if (!q) return true;
      return (
        norm(f.name).includes(q) ||
        norm(f.note).includes(q) ||
        norm(f.purpose).includes(q) ||
        norm(f.category).includes(q)
      );
    });
  }, [category, query]);

  function open(id: string) {
    setSelectedId(id);
    setParams({ f: id }, { replace: true });
  }

  function close() {
    setSelectedId(null);
    setParams({}, { replace: true });
  }

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">Framework Library</span>
        <h1>Frameworks, grounded in practice</h1>
        <p className="lede">
          Every framework traces to the research library — consultancies, standards bodies, and
          open taxonomies. Flagged <Badge variant="warning">Proprietary</Badge>,{' '}
          <Badge variant="success">Open</Badge>, or <Badge variant="accent">Synthesis</Badge> so
          you always know the source. Proprietary scoring tables are never reproduced. Select a
          framework to read what it is, how it works, and when to use it.
        </p>
      </div>

      <div className="container section">
        <div className="fw-toolbar">
          <div className="row" style={{ flexWrap: 'wrap' }}>
            {['All', ...FRAMEWORK_CATEGORIES].map((c) => (
              <button
                key={c}
                type="button"
                className={`pill ${category === c ? 'is-active' : ''}`.trim()}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="fw-search">
            <span className="sr-only">Search frameworks</span>
            <input
              type="search"
              placeholder="Search frameworks…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search frameworks"
            />
          </label>
        </div>

        <div className="grid grid--3">
          {list.map((f) => (
            <FrameworkCard key={f.id} framework={f} onOpen={open} />
          ))}
        </div>
        {list.length === 0 ? (
          <p className="muted center" style={{ marginTop: 24 }}>
            No frameworks match your filter{query ? ` for “${query}”` : ''}.
          </p>
        ) : null}
      </div>

      {selected ? (
        <FrameworkDetailModal framework={selected} onClose={close} onNavigate={open} />
      ) : null}
    </>
  );
}
