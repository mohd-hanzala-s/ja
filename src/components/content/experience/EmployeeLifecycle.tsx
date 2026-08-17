import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { LIFECYCLE_STAGES, EX_LEVERS, readExDraft } from '../../../data/employee-experience';

export function EmployeeLifecycle({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const [stageId, setStageId] = useState(LIFECYCLE_STAGES[0].id);
  const [lever, setLever] = useState<string>('clarity');
  const [action, setAction] = useState('');
  const [saved, setSaved] = useState(false);

  const stage = LIFECYCLE_STAGES.find((s) => s.id === stageId)!;

  function pickStage(id: string) {
    setStageId(id);
    setLever('clarity');
    setAction('');
    setSaved(false);
  }

  function save() {
    if (!stageId || !action.trim()) return;
    const draft = readExDraft(progress[moduleId]?.data);
    recordData(moduleId, {
      moments: [...draft.moments, { stageId, lever, action: action.trim() }],
    });
    setAction('');
    setSaved(true);
  }

  return (
    <Card padded>
      <p className="da__prompt">
        Improve one lifecycle moment at RegulaTech. Walk the stages, pick the pain point that matters, choose
        the right lever, and write the intervention. Each fix is saved to your progress.
      </p>

      <div className="ex-stage-nav">
        {LIFECYCLE_STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            className={['ex-stage-chip', s.id === stageId ? 'ex-stage-chip--active' : ''].filter(Boolean).join(' ')}
            onClick={() => pickStage(s.id)}
          >
            {s.stage}
          </button>
        ))}
      </div>

      <div className="ex-stage">
        <div className="ex-stage__cols">
          <div>
            <span className="adj-card__label">Employee needs</span>
            <p>{stage.employeeNeed}</p>
          </div>
          <div>
            <span className="adj-card__label">Business needs</span>
            <p>{stage.businessNeed}</p>
          </div>
        </div>
        <div className="ex-stage__pain">
          <span className="adj-card__label">Top pain point</span>
          <p>{stage.painPoint}</p>
        </div>
        <div className="ex-stage__clarity">
          <span className="adj-card__label">How the architecture helps</span>
          <p>{stage.clarityRole}</p>
        </div>
      </div>

      <div className="je-section">
        <span className="eyebrow">Choose the lever for this moment</span>
        <div className="ex-levers">
          {EX_LEVERS.map((l) => (
            <button
              key={l.id}
              type="button"
              className={['ex-lever', lever === l.id ? 'ex-lever--active' : ''].filter(Boolean).join(' ')}
              onClick={() => setLever(l.id)}
            >
              <span className="ex-lever__label">{l.label}</span>
              <span className="small muted">{l.detail}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="field" style={{ marginTop: 12 }}>
        <label className="field__label" htmlFor="ex-action">Write the intervention for {stage.stage}</label>
        <input
          id="ex-action"
          className="field__input"
          value={action}
          onChange={(e) => { setAction(e.target.value); setSaved(false); }}
          placeholder={`e.g., Publish a standard ${stage.stage.toLowerCase()} checklist tied to the Job Profile`}
        />
      </div>

      <div className="da__nav">
        <span className="small muted">
          Each moment combines clarity with a supporting lever — process, technology, or capability.
        </span>
        {saved ? (
          <Badge variant="success"><CheckIcon size={14} /> Fix saved</Badge>
        ) : (
          <Button size="sm" onClick={save} disabled={!action.trim()}>
            Save fix
          </Button>
        )}
      </div>
    </Card>
  );
}
