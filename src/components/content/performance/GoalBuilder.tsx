import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { readDraft, PROFILE_TEMPLATES } from '../../../data/job-architecture';
import { SMART_CRITERIA, readPerformanceDraft, type GoalDraft } from '../../../data/performance';

export function GoalBuilder({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const roleOptions = useMemo<string[]>(() => {
    const profiles = readDraft(progress['job-architecture']?.data).profiles;
    if (profiles.length) return profiles.map((p) => p.title);
    return PROFILE_TEMPLATES.map((t) => t.title);
  }, [progress]);

  const [role, setRole] = useState(roleOptions[0] ?? '');
  const [kra, setKra] = useState('');
  const [kpi, setKpi] = useState('');
  const [objective, setObjective] = useState('');
  const [behavioral, setBehavioral] = useState('');
  const [smart, setSmart] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);

  function toggleSmart(letter: string) {
    setSmart((prev) => ({ ...prev, [letter]: !prev[letter] }));
    setSaved(false);
  }

  function save() {
    if (!role) return;
    const goal: GoalDraft = { role, kra: kra.trim(), kpi: kpi.trim(), objective: objective.trim(), behavioral: behavioral.trim(), smart };
    const draft = readPerformanceDraft(progress[moduleId]?.data);
    recordData(moduleId, { goals: [...draft.goals, goal] });
    setSaved(true);
    setKra('');
    setKpi('');
    setObjective('');
    setBehavioral('');
    setSmart({});
  }

  return (
    <Card padded>
      <p className="da__prompt">
        Write a performance goal for a RegulaTech role, tracing from the job to the measure. Start with the
        role’s Key Result Area (what they own), attach a KPI, write a SMART objective, and add the behavioral
        expectation — then self-check it against SMART.
      </p>

      <div className="field" style={{ marginBottom: 12 }}>
        <label className="field__label" htmlFor="goal-role">Role</label>
        <select id="goal-role" className="comp-assign__select" value={role} onChange={(e) => { setRole(e.target.value); setSaved(false); }}>
          {roleOptions.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      <div className="goal-grid">
        <div className="field">
          <label className="field__label" htmlFor="goal-kra">Key Result Area (KRA) — the “what I own”</label>
          <input id="goal-kra" className="field__input" value={kra} onChange={(e) => { setKra(e.target.value); setSaved(false); }} placeholder="e.g., Platform data integrity" />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="goal-kpi">KPI — metric + target</label>
          <input id="goal-kpi" className="field__input" value={kpi} onChange={(e) => { setKpi(e.target.value); setSaved(false); }} placeholder="e.g., Reduce data-quality incidents by 40%" />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="goal-obj">Objective (SMART goal)</label>
          <input id="goal-obj" className="field__input" value={objective} onChange={(e) => { setObjective(e.target.value); setSaved(false); }} placeholder="e.g., Ship automated validation on the reporting pipeline" />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="goal-beh">Behavioral expectation</label>
          <input id="goal-beh" className="field__input" value={behavioral} onChange={(e) => { setBehavioral(e.target.value); setSaved(false); }} placeholder="e.g., Owns end-to-end quality; raises defects with root-cause context" />
        </div>
      </div>

      <div className="je-section">
        <span className="eyebrow">SMART self-check</span>
        <div className="smart-grid">
          {SMART_CRITERIA.map((c) => (
            <button
              key={c.letter}
              type="button"
              className={['smart-chip', smart[c.letter] ? 'is-on' : ''].filter(Boolean).join(' ')}
              onClick={() => toggleSmart(c.letter)}
              title={c.description}
            >
              <span className="smart-chip__letter">{c.letter}</span>
              <span className="smart-chip__name">{c.name}</span>
              {smart[c.letter] ? <CheckIcon size={14} /> : null}
            </button>
          ))}
        </div>
      </div>

      <div className="da__nav">
        <span className="small muted">
          {Object.values(smart).filter(Boolean).length === SMART_CRITERIA.length
            ? 'All SMART criteria met — a defensible goal.'
            : `Tick each SMART criterion that your objective satisfies (${Object.values(smart).filter(Boolean).length}/${SMART_CRITERIA.length}).`}
        </span>
        {saved ? (
          <Badge variant="success"><CheckIcon size={14} /> Goal saved for {role}</Badge>
        ) : (
          <Button size="sm" onClick={save} disabled={!role || !kra.trim() || !objective.trim()}>
            Save goal
          </Button>
        )}
      </div>
    </Card>
  );
}
