import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { AI_USE_CASES, readAiDraft, type AiDecision } from '../../../data/ai';

const RISK_TONE: Record<string, 'success' | 'warning' | 'danger'> = {
  Low: 'success',
  Medium: 'warning',
  High: 'danger',
};

export function AiGovernance({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const [decisions, setDecisions] = useState<Record<string, AiDecision['decision']>>(() => {
    const draft = readAiDraft(progress[moduleId]?.data);
    const map: Record<string, AiDecision['decision']> = {};
    for (const d of draft.decisions) map[d.useCaseId] = d.decision;
    return map;
  });
  const [saved, setSaved] = useState(false);
  const [revealed, setRevealed] = useState(false);

  function setFor(id: string, decision: AiDecision['decision']) {
    setDecisions((prev) => ({ ...prev, [id]: decision }));
    setSaved(false);
  }

  function save() {
    recordData(moduleId, {
      decisions: AI_USE_CASES.map((u) => ({ useCaseId: u.id, decision: decisions[u.id] ?? u.recommended })),
    });
    setSaved(true);
  }

  function matches(id: string) {
    const u = AI_USE_CASES.find((x) => x.id === id)!;
    return decisions[id] === u.recommended;
  }

  return (
    <Card padded>
      <p className="da__prompt">
        For each AI use case, decide <strong>Augment</strong> (human in the loop) or <strong>Automate</strong>{' '}
        (safe to run end-to-end), then reveal the recommendation and its rationale.
      </p>

      <div className="wfp-list">
        {AI_USE_CASES.map((u) => (
          <div key={u.id} className="wfp-row">
            <div className="wfp-row__info">
              <div className="wfp-row__title" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                {u.title}
                <Badge variant={RISK_TONE[u.risk]}>{u.risk} risk</Badge>
              </div>
              <div className="small muted">{u.description}</div>
            </div>
            <div className="wfp-row__controls">
              <div className="wfp-strategies">
                <button
                  type="button"
                  className={['wfp-chip', decisions[u.id] === 'Augment' ? 'wfp-chip--build' : ''].filter(Boolean).join(' ')}
                  onClick={() => setFor(u.id, 'Augment')}
                >
                  Augment
                </button>
                <button
                  type="button"
                  className={['wfp-chip', decisions[u.id] === 'Automate' ? 'wfp-chip--buy' : ''].filter(Boolean).join(' ')}
                  onClick={() => setFor(u.id, 'Automate')}
                >
                  Automate
                </button>
              </div>
              {revealed ? (
                <div className={`wfp-feedback ${matches(u.id) ? 'wfp-feedback--good' : 'wfp-feedback--off'}`}>
                  <span>
                    {matches(u.id) ? (
                      <><CheckIcon size={14} /> Recommended: <strong>{u.recommended}</strong></>
                    ) : (
                      <>You chose <strong>{decisions[u.id]}</strong>; recommended <strong>{u.recommended}</strong>.</>
                    )}
                  </span>
                  <span className="small">{u.rationale}</span>
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <div className="da__nav">
        <span className="small muted">
          {revealed
            ? 'Low-stakes, easily-corrected work can be automated; consequential people decisions stay augmented.'
            : 'Decide for every use case, then reveal the recommendation.'}
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" onClick={() => setRevealed(true)}>
            Reveal recommendations
          </Button>
          {saved ? (
            <Badge variant="success"><CheckIcon size={14} /> Decisions saved</Badge>
          ) : (
            <Button size="sm" onClick={save}>Save decisions</Button>
          )}
        </div>
      </div>
    </Card>
  );
}
