import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { Collapsible } from '../../ui/Collapsible';
import { SearchIcon } from '../../ui/Icon';
import {
  COMPETENCIES,
  COMPETENCY_CATEGORIES,
  PROFICIENCY_SCALE,
  type CompetencyCategory,
} from '../../../data/competencies';

const CATEGORY_VARIANT: Record<CompetencyCategory, 'primary' | 'info' | 'accent' | 'neutral' | 'warning'> = {
  Core: 'primary',
  Functional: 'info',
  Leadership: 'accent',
  Behavioral: 'neutral',
  Technical: 'warning',
};

export function CompetencyDictionary() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [family, setFamily] = useState<string>('All');

  const families = useMemo(() => {
    const set = new Set<string>();
    for (const c of COMPETENCIES) {
      if (c.family !== 'All families') set.add(c.family);
    }
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPETENCIES.filter((c) => {
      if (category !== 'All' && c.category !== category) return false;
      if (family !== 'All' && c.family !== family && c.family !== 'All families') return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.definition.toLowerCase().includes(q) ||
        c.whyItMatters.toLowerCase().includes(q) ||
        c.behavioralIndicators.some((b) => b.toLowerCase().includes(q)) ||
        c.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, category, family]);

  return (
    <div>
      <div className="comp-toolbar">
        <div className="search-box" style={{ maxWidth: 340, flex: 1 }}>
          <SearchIcon className="search-box__icon" size={18} />
          <input
            className="search-box__input"
            type="search"
            placeholder="Search competencies…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search competencies"
          />
        </div>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {['All', ...COMPETENCY_CATEGORIES].map((c) => (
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

      <div className="comp-toolbar comp-toolbar--secondary">
        <label className="comp-family">
          <span className="small muted">Job family</span>
          <select className="field__input" value={family} onChange={(e) => setFamily(e.target.value)}>
            <option value="All">All families</option>
            {families.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
        <span className="small muted">
          {filtered.length} of {COMPETENCIES.length} competencies
        </span>
      </div>

      {filtered.length === 0 ? (
        <p className="muted" style={{ marginTop: 16 }}>
          No competencies match your search.
        </p>
      ) : (
        <div className="grid grid--2" style={{ marginTop: 16 }}>
          {filtered.map((c) => (
            <Card key={c.id} padded flat className="comp-card">
              <div className="comp-card__head">
                <h4 className="comp-card__name">{c.name}</h4>
                <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
                  <Badge variant={CATEGORY_VARIANT[c.category]}>{c.category}</Badge>
                  <Badge variant="neutral">{c.family}</Badge>
                </div>
              </div>
              <p className="comp-card__def">{c.definition}</p>
              <p className="small muted">
                <strong>Why it matters:</strong> {c.whyItMatters}
              </p>

              <Collapsible title="Behavioral indicators">
                <ul className="org-brief__list">
                  {c.behavioralIndicators.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </Collapsible>

              <Collapsible title="Proficiency levels">
                <div className="comp-prof">
                  {c.proficiency.map((p, i) => (
                    <div key={i} className="comp-prof__row">
                      <Badge variant="neutral">{PROFICIENCY_SCALE[i].level}</Badge>
                      <span className="small muted">{p}</span>
                    </div>
                  ))}
                </div>
              </Collapsible>

              <Collapsible title="Examples">
                <ul className="org-brief__list">
                  {c.examples.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </Collapsible>

              <p className="small muted">
                <strong>Assessment:</strong> {c.assessmentMethod}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
