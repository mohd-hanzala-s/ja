import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchBar } from '../components/SearchBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { search } from '../lib/search';

const TYPE_VARIANT: Record<string, 'primary' | 'info' | 'accent' | 'success'> = {
  page: 'primary',
  topic: 'info',
  glossary: 'accent',
  stage: 'success',
};

export function SearchPage() {
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';
  const results = useMemo(() => search(q), [q]);

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">Search</span>
        <h1>Find it in the academy</h1>
        <p className="lede">Search topics, frameworks, tools, and definitions.</p>
      </div>

      <div className="container section">
        <SearchBar initialValue={q} autoFocus showKbd={false} />

        <div style={{ marginTop: 24 }}>
          {q && results.length === 0 ? (
            <p className="muted">No results for “{q}”.</p>
          ) : q ? (
            <>
              <p className="small muted" style={{ marginBottom: 12 }}>
                {results.length} result{results.length === 1 ? '' : 's'} for “{q}”.
              </p>
              <div className="stack">
                {results.map((r) => (
                  <Card key={r.id} padded={false} flat>
                    <Link to={r.route} className="search-result">
                      <div className="row" style={{ gap: 8 }}>
                        <span className="search-result__title">{r.title}</span>
                        <Badge variant={TYPE_VARIANT[r.type] ?? 'neutral'}>{r.subtitle}</Badge>
                      </div>
                      <div className="search-result__desc">{r.description}</div>
                    </Link>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <p className="muted">Type a query above to search the academy.</p>
          )}
        </div>
      </div>
    </>
  );
}
