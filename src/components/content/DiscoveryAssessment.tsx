import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { CheckIcon } from '../ui/Icon';
import { useProgress } from '../../context/ProgressContext';
import { DISCOVERY_QUESTIONS, DESIGN_PRINCIPLES } from '../../data/discovery';

type Phase = 'questions' | 'principles' | 'done';

export function DiscoveryAssessment({ moduleId }: { moduleId: string }) {
  const { recordResult } = useProgress();
  const [phase, setPhase] = useState<Phase>('questions');
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [checked, setChecked] = useState(false);

  const q = DISCOVERY_QUESTIONS[qIndex];
  const answered = selected !== null;
  const isLastQ = qIndex === DISCOVERY_QUESTIONS.length - 1;
  const recommendedChosen = DESIGN_PRINCIPLES.filter((p) => p.recommended && chosen.has(p.id)).length;
  const totalRecommended = DESIGN_PRINCIPLES.filter((p) => p.recommended).length;

  function choose(i: number) {
    if (answered) return;
    setSelected(i);
    if (q.options[i].correct) setCorrect((c) => c + 1);
  }

  function nextQuestion() {
    if (isLastQ) setPhase('principles');
    else {
      setQIndex((i) => i + 1);
      setSelected(null);
    }
  }

  function togglePrinciple(id: string) {
    if (checked) return;
    setChosen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function finish() {
    recordResult(moduleId, {
      label: 'Discovery complete',
      detail: `${correct} of ${DISCOVERY_QUESTIONS.length} questions correct · ${recommendedChosen} of ${totalRecommended} recommended design principles selected`,
    });
    setPhase('done');
  }

  if (phase === 'done') {
    return (
      <Card padded className="assess-summary">
        <span className="eyebrow">Discovery assessment</span>
        <h3>Discovery complete</h3>
        <p className="muted small">
          You answered {correct} of {DISCOVERY_QUESTIONS.length} questions correctly and identified{' '}
          {recommendedChosen} of {totalRecommended} recommended design principles. Your result is saved to
          your progress.
        </p>
        <Button onClick={() => {
          setPhase('questions');
          setQIndex(0);
          setSelected(null);
          setCorrect(0);
          setChosen(new Set());
          setChecked(false);
        }}>
          Retake the assessment
        </Button>
      </Card>
    );
  }

  if (phase === 'principles') {
    return (
      <div>
        <div className="da__progress small muted">
          Step 2 of 2 · Define design principles
        </div>
        <Card padded>
          <p className="da__prompt">
            You have completed the discovery questions. Now select the design principles you would adopt
            for RegulaTech. Choose all that apply, then check your work.
          </p>
          <div className="principle-list">
            {DESIGN_PRINCIPLES.map((p) => {
              const isChosen = chosen.has(p.id);
              const cls = [
                'principle-card',
                isChosen ? 'principle-card--chosen' : '',
                checked && p.recommended ? 'principle-card--good' : '',
                checked && !p.recommended ? 'principle-card--bad' : '',
              ]
                .filter(Boolean)
                .join(' ');
              return (
                <button key={p.id} type="button" className={cls} onClick={() => togglePrinciple(p.id)}>
                  <span className="principle-card__check">
                    {isChosen ? <CheckIcon size={14} /> : null}
                  </span>
                  <span className="principle-card__body">
                    <span className="principle-card__label">{p.label}</span>
                    <span className="principle-card__desc">{p.description}</span>
                    {checked ? (
                      <span className="principle-card__feedback">
                        {p.recommended ? 'Recommended: ' : 'Not recommended: '}
                        {p.feedback}
                      </span>
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="da__nav">
            {checked ? (
              <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
                <Badge variant={recommendedChosen === totalRecommended ? 'success' : 'info'}>
                  {recommendedChosen} of {totalRecommended} recommended
                </Badge>
                <Button size="sm" onClick={finish}>
                  Finish assessment
                </Button>
              </div>
            ) : (
              <Button size="sm" onClick={() => setChecked(true)} disabled={chosen.size === 0}>
                Check my principles
              </Button>
            )}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="da__progress small muted">
        Step 1 of 2 · Question {qIndex + 1} of {DISCOVERY_QUESTIONS.length}
      </div>
      <Card padded>
        <p className="da__prompt">{q.prompt}</p>
        <div className="da__options">
          {q.options.map((opt, i) => {
            const cls = [
              'da__option',
              answered && opt.correct ? 'da__option--correct' : '',
              answered && !opt.correct && selected === i ? 'da__option--wrong' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button key={i} type="button" className={cls} onClick={() => choose(i)} disabled={answered}>
                <span>{opt.label}</span>
                {answered && opt.correct ? <CheckIcon size={16} /> : null}
              </button>
            );
          })}
        </div>

        {answered ? (
          <div className="da__feedback">
            <strong>{q.options[selected as number].correct ? 'Correct.' : 'Not quite.'}</strong>{' '}
            {q.options[selected as number].feedback}
          </div>
        ) : null}

        <div className="da__nav">
          <span className="small muted">{correct} correct so far</span>
          <Button size="sm" onClick={nextQuestion} disabled={!answered}>
            {isLastQ ? 'Continue to design principles' : 'Next'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
