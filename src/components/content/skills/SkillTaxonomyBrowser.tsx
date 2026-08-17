import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { Collapsible } from '../../ui/Collapsible';
import { SearchIcon } from '../../ui/Icon';
import { SKILLS, SKILL_DOMAINS, SKILL_CRITICALITY, type SkillCriticality } from '../../../data/skills';

const CRITICALITY_VARIANT: Record<SkillCriticality, 'danger' | 'info' | 'neutral' | 'warning'> = {
  Critical: 'danger',
  Emerging: 'info',
  Standard: 'neutral',
  Obsolete: 'warning',
};

export function SkillTaxonomyBrowser() {
  const [query, setQuery] = useState('');
  const [domain, setDomain] = useState<string>('All');
  const [criticality, setCriticality] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILLS.filter((s) => {
      if (domain !== 'All' && s.domain !== domain) return false;
      if (criticality !== 'All' && s.criticality !== criticality) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, domain, criticality]);

  return (
    <div>
      <div className="comp-toolbar">
        <div className="search-box" style={{ maxWidth: 340, flex: 1 }}>
          <SearchIcon className="search-box__icon" size={18} />
          <input
            className="search-box__input"
            type="search"
            placeholder="Search skills…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search skills"
          />
        </div>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {['All', ...SKILL_DOMAINS].map((d) => (
            <button
              key={d}
              type="button"
              className={`pill ${domain === d ? 'is-active' : ''}`.trim()}
              onClick={() => setDomain(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="comp-toolbar comp-toolbar--secondary">
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {['All', ...SKILL_CRITICALITY].map((c) => (
            <button
              key={c}
              type="button"
              className={`pill ${criticality === c ? 'is-active' : ''}`.trim()}
              onClick={() => setCriticality(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <span className="small muted">
          {filtered.length} of {SKILLS.length} skills
        </span>
      </div>

      {filtered.length === 0 ? (
        <p className="muted" style={{ marginTop: 16 }}>
          No skills match your search.
        </p>
      ) : (
        <div className="grid grid--2" style={{ marginTop: 16 }}>
          {filtered.map((s) => (
            <Card key={s.id} padded flat className="comp-card">
              <div className="comp-card__head">
                <h4 className="comp-card__name">{s.name}</h4>
                <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
                  <Badge variant={CRITICALITY_VARIANT[s.criticality]}>{s.criticality}</Badge>
                  <Badge variant="neutral">{s.category}</Badge>
                </div>
              </div>
              <p className="comp-card__def">{s.description}</p>
              <Collapsible title="Classification">
                <ul className="org-brief__list">
                  <li>
                    <strong>Domain:</strong> {s.domain}
                  </li>
                  <li>
                    <strong>Category:</strong> {s.category}
                  </li>
                  <li>
                    <strong>Criticality:</strong> {s.criticality}
                  </li>
                </ul>
              </Collapsible>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
