import { useMemo, useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { SearchIcon } from '../ui/Icon';
import { TERMINOLOGY, TERMINOLOGY_CATEGORIES } from '../../data/terminology';

export function TerminologyGrid() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const terms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TERMINOLOGY.filter((t) => {
      const inCategory = category === 'All' || t.category === category;
      if (!inCategory) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.simple.toLowerCase().includes(q) ||
        t.professional.toLowerCase().includes(q) ||
        t.example.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <div>
      <div className="term-toolbar">
        <div className="search-box" style={{ maxWidth: 360, flex: 1 }}>
          <SearchIcon className="search-box__icon" size={18} />
          <input
            className="search-box__input"
            type="search"
            placeholder="Search terms…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search terminology"
          />
        </div>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {TERMINOLOGY_CATEGORIES.map((c) => (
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
      </div>

      {terms.length === 0 ? (
        <p className="muted" style={{ marginTop: 16 }}>
          No terms match your search.
        </p>
      ) : (
        <div className="grid grid--3" style={{ marginTop: 16 }}>
          {terms.map((t) => (
            <Card key={t.term} padded flat className="term-card">
              <div className="term-card__head">
                <h4 className="term-card__term">{t.term}</h4>
                <Badge variant="info">{t.category}</Badge>
              </div>
              <dl className="term-card__dl">
                <dt>In plain words</dt>
                <dd>{t.simple}</dd>
                <dt>Definition</dt>
                <dd>{t.professional}</dd>
                <dt>Example</dt>
                <dd>{t.example}</dd>
                <dt>Why it matters</dt>
                <dd>{t.why}</dd>
              </dl>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
