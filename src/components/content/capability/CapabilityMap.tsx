import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import {
  CAPABILITY_GROUPS,
  CAPABILITY_TYPES_NOTE,
  type Capability,
} from '../../../data/capability';

const TYPE_VARIANT: Record<Capability['type'], 'primary' | 'neutral' | 'accent'> = {
  Core: 'primary',
  Enabling: 'neutral',
  Future: 'accent',
};

function ImportanceDots({ value }: { value: number }) {
  return (
    <span className="imp-dots" aria-label={`Strategic importance ${value} of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`imp-dots__dot ${n <= value ? 'is-on' : ''}`.trim()} />
      ))}
    </span>
  );
}

export function CapabilityMap() {
  const all = CAPABILITY_GROUPS.flatMap((g) => g.capabilities);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = all.find((c) => c.id === selectedId) ?? null;

  return (
    <div>
      <div className="gov-list">
        {CAPABILITY_TYPES_NOTE.map((t) => (
          <div key={t.type} className="gov-item">
            <h4 className="gov-item__heading">
              <Badge variant={TYPE_VARIANT[t.type as Capability['type']]}>{t.type}</Badge>
            </h4>
            <p className="small muted">{t.meaning}</p>
          </div>
        ))}
      </div>

      {CAPABILITY_GROUPS.map((group) => (
        <Card key={group.name} padded style={{ marginTop: 16 }}>
          <div className="cap-group__head">
            <h4 className="cap-group__title">{group.name}</h4>
            <p className="small muted">{group.description}</p>
          </div>
          <div className="cap-grid">
            {group.capabilities.map((c) => (
              <button
                key={c.id}
                type="button"
                className={['cap-chip', selectedId === c.id ? 'is-selected' : '']
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => setSelectedId(c.id)}
              >
                <span className="cap-chip__name">{c.name}</span>
                <Badge variant={TYPE_VARIANT[c.type]}>{c.type}</Badge>
              </button>
            ))}
          </div>
        </Card>
      ))}

      {selected ? (
        <div className="cap-detail">
          <div className="cap-detail__head">
            <h4 className="cap-detail__title">{selected.name}</h4>
            <Badge variant={TYPE_VARIANT[selected.type]}>{selected.type}</Badge>
          </div>
          <p className="cap-detail__outcome">
            <strong>Business outcome:</strong> {selected.outcome}
          </p>
          <div className="cap-detail__meta">
            <span className="small muted">Strategic importance</span>
            <ImportanceDots value={selected.importance} />
          </div>
          <div className="rm-cols">
            <div>
              <span className="eyebrow">People</span>
              <ul className="org-brief__list" style={{ marginTop: 8 }}>
                {selected.people.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="eyebrow">Process</span>
              <ul className="org-brief__list" style={{ marginTop: 8 }}>
                {selected.process.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="eyebrow">Technology</span>
              <ul className="org-brief__list" style={{ marginTop: 8 }}>
                {selected.technology.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <p className="small muted" style={{ marginTop: 16 }}>
          Select a capability to see its outcome and people-process-technology components.
        </p>
      )}
    </div>
  );
}
