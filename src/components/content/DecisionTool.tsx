import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { CheckIcon } from '../ui/Icon';
import { useProgress } from '../../context/ProgressContext';
import { readChoiceDraft, type DecisionChoice } from '../../data/decision-tool';

interface DecisionToolProps {
  moduleId: string;
  decisions: DecisionChoice[];
  intro: string;
  revealLabel?: string;
  saveLabel?: string;
}

// A generic "choose your approach, then reveal the recommendation" tool. The
// learner picks one option per decision, reveals the recommended answer and its
// rationale, and saves their choices to progress.
export function DecisionTool({
  moduleId,
  decisions,
  intro,
  revealLabel = 'Reveal recommendations',
  saveLabel = 'Save choices',
}: DecisionToolProps) {
  const { progress, recordData } = useProgress();

  const [choices, setChoices] = useState<Record<string, number>>(() => {
    const draft = readChoiceDraft(progress[moduleId]?.data);
    const map: Record<string, number> = {};
    for (const c of draft.choices) map[c.id] = c.choice;
    return map;
  });
  const [saved, setSaved] = useState(false);
  const [revealed, setRevealed] = useState(false);

  function setFor(id: string, choice: number) {
    setChoices((prev) => ({ ...prev, [id]: choice }));
    setSaved(false);
  }

  function save() {
    recordData(moduleId, {
      choices: decisions.map((d) => ({ id: d.id, choice: choices[d.id] ?? -1 })),
    });
    setSaved(true);
  }

  function matchCount() {
    let n = 0;
    for (const d of decisions) {
      if (choices[d.id] === d.recommendedIndex) n += 1;
    }
    return n;
  }

  return (
    <Card padded>
      <p className="da__prompt">{intro}</p>

      <div className="wfp-list">
        {decisions.map((d) => {
          const chosen = choices[d.id];
          const isCorrect = chosen === d.recommendedIndex;
          return (
            <div key={d.id} className="wfp-row">
              <div className="wfp-row__info">
                <div className="wfp-row__title">{d.title}</div>
                <div className="small muted">{d.description}</div>
              </div>
              <div className="wfp-row__controls">
                <div className="wfp-strategies">
                  {d.options.map((opt, i) => (
                    <button
                      key={opt}
                      type="button"
                      className={[
                        'wfp-chip',
                        chosen === i && !revealed ? 'wfp-chip--selected' : '',
                        revealed && i === d.recommendedIndex ? 'wfp-chip--build' : '',
                        revealed && chosen === i && i !== d.recommendedIndex ? 'wfp-chip--borrow' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onClick={() => setFor(d.id, i)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {revealed && chosen !== undefined ? (
                  <div className={`wfp-feedback ${isCorrect ? 'wfp-feedback--good' : 'wfp-feedback--off'}`}>
                    <span>
                      {isCorrect ? (
                        <><CheckIcon size={14} /> Recommended: <strong>{d.options[d.recommendedIndex]}</strong></>
                      ) : (
                        <>You chose <strong>{d.options[chosen]}</strong>; recommended <strong>{d.options[d.recommendedIndex]}</strong>.</>
                      )}
                    </span>
                    <span className="small">{d.rationale}</span>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className="da__nav">
        <span className="small muted">
          {revealed
            ? `${matchCount()} of ${decisions.length} choices match the recommendation.`
            : 'Choose an approach for each, then reveal the recommendation.'}
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" onClick={() => setRevealed(true)}>
            {revealLabel}
          </Button>
          {saved ? (
            <Badge variant="success"><CheckIcon size={14} /> Choices saved</Badge>
          ) : (
            <Button size="sm" onClick={save}>{saveLabel}</Button>
          )}
        </div>
      </div>
    </Card>
  );
}
