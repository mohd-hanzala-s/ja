import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import {
  CAPABILITY_GROUPS,
  ALL_CAPABILITIES,
  type Capability,
} from '../../../data/capability';
import {
  CAPABILITY_BASELINE,
  MATURITY_LEVELS,
  defaultFactors,
  gapSize,
  gapTone,
  priorityScore,
} from '../../../data/capability-gaps';

const TONE_VARIANT: Record<'ok' | 'watch' | 'gap', 'success' | 'warning' | 'danger'> = {
  ok: 'success',
  watch: 'warning',
  gap: 'danger',
};

const TYPE_VARIANT: Record<Capability['type'], 'primary' | 'neutral' | 'accent'> = {
  Core: 'primary',
  Enabling: 'neutral',
  Future: 'accent',
};

interface Row {
  capability: Capability;
  current: number;
  target: number;
  gap: number;
  tone: 'ok' | 'watch' | 'gap';
  priority: number;
}

function maturityLabel(value: number): string {
  return MATURITY_LEVELS.find((m) => m.value === value)?.label ?? `${value}`;
}

export function CapabilityHeatmap() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const rows = useMemo<Row[]>(() => {
    return ALL_CAPABILITIES.map((c) => {
      const base = CAPABILITY_BASELINE[c.id] ?? { current: 1, target: 3 };
      return {
        capability: c,
        current: base.current,
        target: base.target,
        gap: gapSize(base.current, base.target),
        tone: gapTone(base.current, base.target),
        priority: priorityScore(defaultFactors(c.importance), base.current, base.target),
      };
    }).sort((a, b) => b.priority - a.priority);
  }, []);

  const selected = rows.find((r) => r.capability.id === selectedId) ?? null;

  const counts = useMemo(() => {
    let ok = 0;
    let watch = 0;
    let gap = 0;
    for (const r of rows) {
      if (r.tone === 'ok') ok += 1;
      else if (r.tone === 'watch') watch += 1;
      else gap += 1;
    }
    return { ok, watch, gap };
  }, [rows]);

  return (
    <div>
      <div className="scorecard">
        <div>
          <span className="eyebrow">Gap summary</span>
          <div className="row" style={{ flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
            <Badge variant="success">{counts.ok} at target</Badge>
            <Badge variant="warning">{counts.watch} one behind</Badge>
            <Badge variant="danger">{counts.gap} two or more behind</Badge>
          </div>
        </div>
        <p className="small muted" style={{ maxWidth: 420 }}>
          Rows are sorted by priority — six drivers (impact, importance, risk, urgency, scarcity, customer)
          × gap. Select a row to see its components.
        </p>
      </div>

      <Card padded style={{ marginTop: 16 }}>
        <div className="cap-heat__legend">
          <span className="small muted">Maturity scale:</span>
          {MATURITY_LEVELS.map((m) => (
            <span key={m.value} className="small muted">
              {m.value} {m.label}
            </span>
          ))}
        </div>

        <div className="cap-heat">
          {CAPABILITY_GROUPS.map((group) => {
            const groupRows = rows.filter((r) => r.capability.group === group.name);
            if (!groupRows.length) return null;
            return (
              <div key={group.name} className="cap-heat__group">
                <div className="cap-heat__group-label">{group.name}</div>
                {groupRows.map((r) => (
                  <button
                    key={r.capability.id}
                    type="button"
                    className={[
                      'cap-heat__row',
                      `cap-heat__row--${r.tone}`,
                      selectedId === r.capability.id ? 'is-selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => setSelectedId(r.capability.id)}
                  >
                    <span className="cap-heat__name">
                      {r.capability.name}
                      <Badge variant={TYPE_VARIANT[r.capability.type]}>{r.capability.type}</Badge>
                    </span>
                    <span className="cap-heat__bar" aria-label={`Current ${r.current}, target ${r.target}`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          className={[
                            'cap-heat__seg',
                            n <= r.current ? 'is-current' : '',
                            n > r.current && n <= r.target ? 'is-target' : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                        />
                      ))}
                    </span>
                    <span className="cap-heat__nums">
                      <span className="small muted">
                        {maturityLabel(r.current)} → {maturityLabel(r.target)}
                      </span>
                      <Badge variant={TONE_VARIANT[r.tone]}>{r.gap === 0 ? 'at target' : `−${r.gap}`}</Badge>
                    </span>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </Card>

      {selected ? (
        <div className="cap-detail">
          <div className="cap-detail__head">
            <h4 className="cap-detail__title">{selected.capability.name}</h4>
            <Badge variant={TONE_VARIANT[selected.tone]}>
              {selected.gap === 0 ? 'At target' : `Gap of ${selected.gap}`}
            </Badge>
          </div>
          <p className="cap-detail__outcome">
            <strong>Business outcome:</strong> {selected.capability.outcome}
          </p>
          <p className="small muted">
            Priority score (six drivers × gap {selected.gap}) = <strong>{selected.priority}</strong>
          </p>
          <div className="rm-cols">
            <div>
              <span className="eyebrow">People</span>
              <ul className="org-brief__list" style={{ marginTop: 8 }}>
                {selected.capability.people.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="eyebrow">Process</span>
              <ul className="org-brief__list" style={{ marginTop: 8 }}>
                {selected.capability.process.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="eyebrow">Technology</span>
              <ul className="org-brief__list" style={{ marginTop: 8 }}>
                {selected.capability.technology.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
