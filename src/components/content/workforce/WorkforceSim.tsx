import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import {
  BUILD_BUY_BORROW,
  WORKFORCE_GAPS,
  readWorkforceDraft,
  type WorkforceDecision,
} from '../../../data/workforce-planning';

const STRATEGY_TONE: Record<string, 'success' | 'info' | 'warning'> = {
  Build: 'success',
  Buy: 'info',
  Borrow: 'warning',
};

export function WorkforceSim({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const [decisions, setDecisions] = useState<Record<string, WorkforceDecision['strategy']>>(() => {
    const draft = readWorkforceDraft(progress[moduleId]?.data);
    const map: Record<string, WorkforceDecision['strategy']> = {};
    for (const d of draft.decisions) map[d.gapId] = d.strategy;
    for (const g of WORKFORCE_GAPS) if (!map[g.id]) map[g.id] = g.recommendation;
    return map;
  });
  const [saved, setSaved] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const counts = useMemo(() => {
    const c = { Build: 0, Buy: 0, Borrow: 0 } as Record<string, number>;
    for (const g of WORKFORCE_GAPS) c[decisions[g.id]] = (c[decisions[g.id]] ?? 0) + 1;
    return c;
  }, [decisions]);

  function setFor(gapId: string, strategy: WorkforceDecision['strategy']) {
    setDecisions((prev) => ({ ...prev, [gapId]: strategy }));
    setSaved(false);
    setRevealed(false);
  }

  function save() {
    recordData(moduleId, {
      decisions: WORKFORCE_GAPS.map((g) => ({ gapId: g.id, strategy: decisions[g.id] })),
    });
    setSaved(true);
  }

  return (
    <Card padded>
      <p className="da__prompt">
        Run RegulaTech’s workforce plan. For each gap, decide <strong>Build</strong>, <strong>Buy</strong>, or{' '}
        <strong>Borrow</strong> — then reveal the recommended strategy and its rationale to check your judgment.
      </p>

      <div className="wfp-list">
        {WORKFORCE_GAPS.map((g) => {
          const chosen = decisions[g.id];
          const isMatch = chosen === g.recommendation;
          return (
            <div key={g.id} className="wfp-row">
              <div className="wfp-row__info">
                <div className="wfp-row__title">
                  {g.role} <span className="muted">· {g.family}</span>
                </div>
                <div className="small muted">
                  Demand {g.demand} vs supply {g.supply} · {g.scarcity} scarcity
                </div>
                <div className="small muted">{g.note}</div>
              </div>
              <div className="wfp-row__controls">
                <div className="wfp-strategies">
                  {BUILD_BUY_BORROW.map((s) => (
                    <button
                      key={s.key}
                      type="button"
                      className={['wfp-chip', chosen === s.key ? `wfp-chip--${s.key.toLowerCase()}` : '']
                        .filter(Boolean)
                        .join(' ')}
                      onClick={() => setFor(g.id, s.key)}
                      title={s.question}
                    >
                      {s.key}
                    </button>
                  ))}
                </div>
                {revealed ? (
                  <div className={`wfp-feedback ${isMatch ? 'wfp-feedback--good' : 'wfp-feedback--off'}`}>
                    {isMatch ? (
                      <span>
                        <CheckIcon size={14} /> Recommended: <strong>{g.recommendation}</strong>
                      </span>
                    ) : (
                      <span>
                        You chose <strong>{chosen}</strong>; recommended <strong>{g.recommendation}</strong>.
                      </span>
                    )}
                    <span className="small">{g.rationale}</span>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className="je-section">
        <span className="eyebrow">Your resourcing mix</span>
        <div className="wfp-mix">
          {BUILD_BUY_BORROW.map((s) => (
            <div key={s.key} className="wfp-mix__item">
              <Badge variant={STRATEGY_TONE[s.key]}>{s.key}</Badge>
              <span className="wfp-mix__count">{counts[s.key] ?? 0}</span>
              <span className="small muted">{s.bestWhen}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="da__nav">
        <span className="small muted">
          {revealed
            ? 'Recommendations reflect scarcity and lead time — build scarce skills, buy market skills, borrow spiky demand.'
            : 'Set a strategy for every gap, then reveal the recommendation.'}
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" onClick={() => setRevealed(true)}>
            Reveal recommendations
          </Button>
          {saved ? (
            <Badge variant="success"><CheckIcon size={14} /> Plan saved</Badge>
          ) : (
            <Button size="sm" onClick={save}>Save plan</Button>
          )}
        </div>
      </div>
    </Card>
  );
}
