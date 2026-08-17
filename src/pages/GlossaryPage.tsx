import { useMemo, useState } from 'react';
import { Card } from '../components/ui/Card';
import { GLOSSARY } from '../data/topics';

export function GlossaryPage() {
  const [query, setQuery] = useState('');

  const terms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY;
    return GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        g.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">Glossary</span>
        <h1>Canonical terminology</h1>
        <p className="lede">
          The academy uses these terms consistently — never redefined. Understanding the exact
          distinction between Position, Job, and Role is the foundation of a sound architecture.
        </p>
      </div>

      <div className="container section">
        <div className="search-box" style={{ maxWidth: 480, marginBottom: 24 }}>
          <input
            className="search-box__input"
            type="search"
            placeholder="Filter terms…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter glossary terms"
          />
        </div>

        {terms.length === 0 ? (
          <p className="muted">No terms match “{query}”.</p>
        ) : (
          <div className="grid grid--3">
            {terms.map((g) => (
              <Card key={g.term} padded flat>
                <h3 style={{ marginBottom: 6 }}>{g.term}</h3>
                <p className="muted small">{g.definition}</p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
