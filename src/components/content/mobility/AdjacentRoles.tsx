import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { ADJACENCY_MAP, MOBILITY_ROLES, readMobilityDraft } from '../../../data/mobility';

export function AdjacentRoles({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const [currentRole, setCurrentRole] = useState<string>(MOBILITY_ROLES[0]);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const targets = ADJACENCY_MAP[currentRole] ?? [];

  function chooseRole(role: string) {
    setCurrentRole(role);
    setSelectedTarget(null);
    setSaved(false);
  }

  function pickTarget(role: string) {
    setSelectedTarget(role);
    setSaved(false);
  }

  function save() {
    if (!selectedTarget) return;
    const draft = readMobilityDraft(progress[moduleId]?.data);
    recordData(moduleId, {
      selections: [...draft.selections, { currentRole, targetRole: selectedTarget }],
    });
    setSaved(true);
  }

  return (
    <Card padded>
      <p className="da__prompt">
        Use the Role-to-Skill map to find adjacent roles for a RegulaTech person. Pick their current role,
        then choose a target role to plan the move — shared skills carry over, the development path closes
        the gap.
      </p>

      <div className="field" style={{ marginBottom: 12 }}>
        <label className="field__label" htmlFor="adj-current">Current role</label>
        <select
          id="adj-current"
          className="comp-assign__select"
          value={currentRole}
          onChange={(e) => chooseRole(e.target.value)}
        >
          {MOBILITY_ROLES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      <div className="adj-list">
        {targets.map((t) => {
          const isSelected = selectedTarget === t.role;
          return (
            <button
              key={t.role}
              type="button"
              className={['adj-card', isSelected ? 'adj-card--selected' : ''].filter(Boolean).join(' ')}
              onClick={() => pickTarget(t.role)}
            >
              <div className="adj-card__head">
                <span className="adj-card__title">{t.role}</span>
                <span className="small muted">{t.family}</span>
              </div>
              <div className="adj-card__skills">
                <span className="adj-card__label">Shared skills</span>
                <span className="adj-card__chips">
                  {t.sharedSkills.map((s) => (
                    <Badge key={s} variant="success">{s}</Badge>
                  ))}
                </span>
              </div>
              <div className="adj-card__skills">
                <span className="adj-card__label">Gap to close</span>
                <span className="adj-card__chips">
                  {t.missingSkills.map((s) => (
                    <Badge key={s} variant="warning">{s}</Badge>
                  ))}
                </span>
              </div>
              <div className="adj-card__path">
                <span className="adj-card__label">Development path</span>
                <ol className="adj-card__steps">
                  {t.developmentPath.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ol>
              </div>
            </button>
          );
        })}
      </div>

      <div className="da__nav">
        <span className="small muted">
          {selectedTarget
            ? `Target: ${selectedTarget}. Shared skills transfer; the path closes the gap.`
            : 'Select a target role to plan the move.'}
        </span>
        {saved ? (
          <Badge variant="success"><CheckIcon size={14} /> Move planned</Badge>
        ) : (
          <Button size="sm" onClick={save} disabled={!selectedTarget}>
            Plan this move
          </Button>
        )}
      </div>
    </Card>
  );
}
