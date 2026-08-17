import { Fragment, useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { REGULATORY_SKILL_MAP, type SkillMapNode } from '../../../data/skills';

const KIND_LABEL: Record<SkillMapNode['kind'], string> = {
  role: 'Role',
  domain: 'Domain',
  skill: 'Skill',
  subskill: 'Sub-skill',
};

const KIND_VARIANT: Record<SkillMapNode['kind'], 'primary' | 'accent' | 'info' | 'neutral'> = {
  role: 'primary',
  domain: 'accent',
  skill: 'info',
  subskill: 'neutral',
};

export function SkillMap() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const allNodes = REGULATORY_SKILL_MAP.flatMap((l) => l.nodes);
  const selected = allNodes.find((n) => n.id === selectedId) ?? null;

  return (
    <Card padded>
      <span className="eyebrow">Interactive skill map</span>
      <p className="small muted" style={{ marginTop: 4 }}>
        Trace a role down to its sub-skills. Select any node to read what it means.
      </p>

      <div className="skill-map">
        {REGULATORY_SKILL_MAP.map((level, i) => (
          <Fragment key={level.label}>
            {i > 0 ? (
              <div className="skill-map__connector" aria-hidden="true">
                →
              </div>
            ) : null}
            <div className="skill-map__level">
              <span className="skill-map__label">{level.label}</span>
              <div className="skill-map__nodes">
                {level.nodes.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    className={[
                      'skill-map__node',
                      `skill-map__node--${n.kind}`,
                      selectedId === n.id ? 'is-selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => setSelectedId(n.id)}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>
          </Fragment>
        ))}
      </div>

      {selected ? (
        <div className="skill-map__detail">
          <div className="skill-map__detail-head">
            <h4 className="skill-map__detail-title">{selected.label}</h4>
            <Badge variant={KIND_VARIANT[selected.kind]}>{KIND_LABEL[selected.kind]}</Badge>
          </div>
          <p className="small muted">{selected.description}</p>
        </div>
      ) : (
        <p className="small muted" style={{ marginTop: 12 }}>
          Select a node to see its description.
        </p>
      )}
    </Card>
  );
}
