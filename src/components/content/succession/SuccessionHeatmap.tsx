import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import {
  CRITICAL_ROLES,
  READINESS_LEVELS,
  PEOPLE,
  readSuccessionDraft,
} from '../../../data/succession';

interface Plan {
  successorId: string;
  readiness: string;
  developmentPlan: string;
}

const EMPTY_PLAN: Plan = { successorId: '', readiness: 'future', developmentPlan: '' };

export function SuccessionHeatmap({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const [plans, setPlans] = useState<Record<string, Plan>>(() => {
    const draft = readSuccessionDraft(progress[moduleId]?.data);
    const map: Record<string, Plan> = {};
    for (const role of CRITICAL_ROLES) map[role.id] = { ...EMPTY_PLAN };
    for (const plan of draft.plans) {
      if (map[plan.roleId]) map[plan.roleId] = { successorId: plan.successorId, readiness: plan.readiness, developmentPlan: plan.developmentPlan };
    }
    return map;
  });
  const [saved, setSaved] = useState(false);

  function setFor(roleId: string, patch: Partial<Plan>) {
    setPlans((prev) => ({ ...prev, [roleId]: { ...prev[roleId], ...patch } }));
    setSaved(false);
  }

  function save() {
    recordData(moduleId, {
      plans: CRITICAL_ROLES.map((r) => ({
        roleId: r.id,
        successorId: plans[r.id].successorId,
        readiness: plans[r.id].readiness,
        developmentPlan: plans[r.id].developmentPlan,
      })),
    });
    setSaved(true);
  }

  function successorName(id: string) {
    return PEOPLE.find((p) => p.id === id)?.name ?? '';
  }

  function successorsAt(readinessId: string) {
    return CRITICAL_ROLES.filter((r) => plans[r.id].successorId && plans[r.id].readiness === readinessId);
  }

  const readyNowCount = successorsAt('ready-now').length;

  return (
    <Card padded>
      <p className="da__prompt">
        Build RegulaTech’s succession plan. These are the critical roles identified in the Job Architecture
        stage. For each, name a successor, rate readiness, and note the development plan — then read the
        resulting heatmap.
      </p>

      <div className="succ-heat">
        <div className="succ-heat__corner">Critical role</div>
        {READINESS_LEVELS.map((r) => (
          <div key={r.id} className={`succ-heat__head succ-heat__head--${r.tone}`}>{r.label}</div>
        ))}
        {CRITICAL_ROLES.map((role) => (
          <div key={role.id} className="succ-heat__row">
            <div className="succ-heat__role">
              <span className="succ-heat__role-title">{role.title}</span>
              <span className="succ-heat__role-reason small muted">{role.reason}</span>
            </div>
            {READINESS_LEVELS.map((r) => {
              const placed = plans[role.id].readiness === r.id && plans[role.id].successorId;
              return (
                <div key={r.id} className={`succ-heat__cell ${placed ? `succ-heat__cell--${r.tone}` : ''}`}>
                  {placed ? successorName(plans[role.id].successorId) : ''}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="je-section">
        <div className="je-section__head">
          <span className="eyebrow">Assign successors &amp; readiness</span>
          <Badge variant={readyNowCount ? 'success' : 'warning'}>{readyNowCount} Ready Now</Badge>
        </div>
        <div className="succ-assign">
          {CRITICAL_ROLES.map((role) => (
            <div key={role.id} className="succ-assign__row">
              <div className="succ-assign__role">
                <span className="succ-assign__role-title">{role.title}</span>
                <span className="small muted">{role.reason}</span>
              </div>
              <select
                className="comp-assign__select"
                value={plans[role.id].successorId}
                onChange={(e) => setFor(role.id, { successorId: e.target.value })}
              >
                <option value="">— no successor —</option>
                {PEOPLE.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} · {p.role}</option>
                ))}
              </select>
              <select
                className="comp-assign__select"
                value={plans[role.id].readiness}
                onChange={(e) => setFor(role.id, { readiness: e.target.value })}
              >
                {READINESS_LEVELS.map((r) => (
                  <option key={r.id} value={r.id}>{r.label}</option>
                ))}
              </select>
              <input
                className="field__input"
                placeholder="Development plan (e.g., lead the Q3 migration)"
                value={plans[role.id].developmentPlan}
                onChange={(e) => setFor(role.id, { developmentPlan: e.target.value })}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="da__nav">
        <span className="small muted">
          Readiness is a status, not a promise — pair every successor with a development plan and review cadence.
        </span>
        {saved ? (
          <Badge variant="success"><CheckIcon size={14} /> Succession plan saved</Badge>
        ) : (
          <Button size="sm" onClick={save}>Save plan</Button>
        )}
      </div>
    </Card>
  );
}
