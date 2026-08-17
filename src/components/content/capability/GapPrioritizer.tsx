import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useProgress } from '../../../context/ProgressContext';
import { CAPABILITY_GROUPS, type Capability } from '../../../data/capability';
import {
  CAPABILITY_BASELINE,
  GAP_TYPES,
  MATURITY_LEVELS,
  PRIORITY_FACTORS,
  defaultFactors,
  gapSize,
  gapTone,
  priorityScore,
  type PriorityFactors,
} from '../../../data/capability-gaps';

interface Assessment {
  capability: Capability;
  current: number;
  target: number;
  gapType: string;
  factors: PriorityFactors;
}

const DRIVER_RANGE = [1, 2, 3, 4, 5] as const;

export function GapPrioritizer({ moduleId }: { moduleId: string }) {
  const { recordData } = useProgress();

  const [assessments, setAssessments] = useState<Record<string, Assessment['factors'] & { current: number; target: number; gapType: string }>>(() => {
    const init: Record<string, { current: number; target: number; gapType: string } & PriorityFactors> = {};
    for (const c of CAPABILITY_GROUPS.flatMap((g) => g.capabilities)) {
      const base = CAPABILITY_BASELINE[c.id] ?? { current: 1, target: 3 };
      init[c.id] = { current: base.current, target: base.target, gapType: 'Skill', ...defaultFactors(c.importance) };
    }
    return init;
  });
  const [saved, setSaved] = useState(false);

  const rows = useMemo<Assessment[]>(() => {
    return CAPABILITY_GROUPS.flatMap((g) => g.capabilities).map((c) => {
      const a = assessments[c.id];
      return {
        capability: c,
        current: a.current,
        target: a.target,
        gapType: a.gapType,
        factors: {
          businessImpact: a.businessImpact,
          strategicImportance: a.strategicImportance,
          risk: a.risk,
          urgency: a.urgency,
          scarcity: a.scarcity,
          customerImpact: a.customerImpact,
        },
      };
    });
  }, [assessments]);

  const prioritized = useMemo(() => {
    return [...rows]
      .map((r) => ({
        ...r,
        gap: gapSize(r.current, r.target),
        priority: priorityScore(r.factors, r.current, r.target),
      }))
      .sort((a, b) => b.priority - a.priority);
  }, [rows]);

  const topFive = prioritized.slice(0, 5);

  function setValue(id: string, field: 'current' | 'target' | 'gapType', value: string | number) {
    setAssessments((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
    setSaved(false);
  }

  function setFactor(id: string, key: keyof PriorityFactors, value: number) {
    setAssessments((prev) => ({ ...prev, [id]: { ...prev[id], [key]: value } }));
    setSaved(false);
  }

  function save() {
    const payload = CAPABILITY_GROUPS.flatMap((g) => g.capabilities).map((c) => {
      const a = assessments[c.id];
      return {
        capabilityId: c.id,
        name: c.name,
        current: a.current,
        target: a.target,
        gapType: a.gapType,
        factors: {
          businessImpact: a.businessImpact,
          strategicImportance: a.strategicImportance,
          risk: a.risk,
          urgency: a.urgency,
          scarcity: a.scarcity,
          customerImpact: a.customerImpact,
        },
      };
    });
    recordData(moduleId, { assessments: payload });
    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Assess RegulaTech’s capabilities. Set current and target maturity, tag the gap type, and tune the
          six priority drivers. The backlog re-sorts by weighted priority as you go.
        </p>

        <div className="comp-assign">
          {CAPABILITY_GROUPS.map((group) => (
            <div key={group.name} className="comp-assign__group">
              <span className="eyebrow">{group.name}</span>
              {group.capabilities.map((c) => {
                const a = assessments[c.id];
                const gap = gapSize(a.current, a.target);
                const tone = gapTone(a.current, a.target);
                return (
                  <details key={c.id} className="gap-row-details">
                    <summary className="gap-row">
                      <div className="gap-row__name" title={c.outcome}>
                        {c.name}
                        <span className="small muted"> · importance {a.strategicImportance}</span>
                      </div>
                      <label className="gap-row__field">
                        <span className="small muted">Current</span>
                        <select
                          className="comp-assign__select"
                          value={a.current}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setValue(c.id, 'current', Number(e.target.value))}
                        >
                          {MATURITY_LEVELS.map((m) => (
                            <option key={m.value} value={m.value}>
                              {m.value} · {m.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="gap-row__field">
                        <span className="small muted">Target</span>
                        <select
                          className="comp-assign__select"
                          value={a.target}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setValue(c.id, 'target', Number(e.target.value))}
                        >
                          {MATURITY_LEVELS.map((m) => (
                            <option key={m.value} value={m.value}>
                              {m.value} · {m.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <Badge variant={tone === 'ok' ? 'success' : tone === 'watch' ? 'warning' : 'danger'}>
                        {gap === 0 ? 'at target' : `gap −${gap}`}
                      </Badge>
                    </summary>

                    <div className="gap-drivers">
                      <label className="gap-row__field">
                        <span className="small muted">Gap type</span>
                        <select
                          className="comp-assign__select"
                          value={a.gapType}
                          onChange={(e) => setValue(c.id, 'gapType', e.target.value)}
                        >
                          {GAP_TYPES.map((t) => (
                            <option key={t.key} value={t.key}>
                              {t.key}
                            </option>
                          ))}
                        </select>
                      </label>

                      {PRIORITY_FACTORS.map((f) => (
                        <label key={f.key} className="gap-row__field" title={f.description}>
                          <span className="small muted">{f.label}</span>
                          <select
                            className="comp-assign__select"
                            value={a[f.key]}
                            onChange={(e) => setFactor(c.id, f.key, Number(e.target.value))}
                          >
                            {DRIVER_RANGE.map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>
                        </label>
                      ))}
                    </div>
                  </details>
                );
              })}
            </div>
          ))}
        </div>

        <div className="da__nav">
          <span className="small muted">{prioritized.filter((p) => p.gap > 0).length} gaps identified</span>
          {saved ? (
            <Badge variant="success">Assessment saved</Badge>
          ) : (
            <Button size="sm" onClick={save}>
              Save assessment
            </Button>
          )}
        </div>
      </Card>

      <Card padded style={{ marginTop: 16 }}>
        <span className="eyebrow">Prioritized backlog (top 5)</span>
        <div className="je-eval-list">
          {topFive.map((p, i) => (
            <div key={p.capability.id} className="je-eval-row">
              <span className="steps-list__num">{i + 1}</span>
              <span className="je-eval-row__role">{p.capability.name}</span>
              <span className="small muted">
                {p.gapType} · {p.gap} gap
              </span>
              <Badge variant="primary">priority {p.priority}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
