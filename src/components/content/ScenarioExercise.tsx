import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { CheckIcon } from '../ui/Icon';
import type { Scenario } from '../../data/fundamentals-exercises';

export function ScenarioExercise({ scenarios }: { scenarios: Scenario[] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);

  const scenario = scenarios[index];
  const answered = selected !== null;
  const isLast = index === scenarios.length - 1;

  function choose(i: number) {
    if (answered) return;
    setSelected(i);
    if (scenario.options[i].correct) setCorrect((c) => c + 1);
  }

  function next() {
    if (isLast) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setCorrect(0);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((correct / scenarios.length) * 100);
    return (
      <Card padded className="scenario scenario--summary">
        <span className="eyebrow">Practice complete</span>
        <h3>
          You answered {correct} of {scenarios.length} correctly.
        </h3>
        <p className="muted small">
          {pct === 100
            ? 'Perfect. You can tell a Job from a Position and a Skill from a Competency.'
            : 'Review the feedback below and retry to solidify the distinctions.'}
        </p>
        <Button onClick={restart}>Retry the scenarios</Button>
      </Card>
    );
  }

  return (
    <div>
      <div className="scenario__progress small muted">
        Scenario {index + 1} of {scenarios.length}
      </div>
      <Card padded className="scenario">
        <p className="scenario__prompt">{scenario.prompt}</p>
        <div className="scenario__options">
          {scenario.options.map((opt, i) => {
            const cls = [
              'scenario__option',
              answered && opt.correct ? 'scenario__option--correct' : '',
              answered && !opt.correct && selected === i ? 'scenario__option--wrong' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button
                key={i}
                type="button"
                className={cls}
                onClick={() => choose(i)}
                disabled={answered}
              >
                <span>{opt.label}</span>
                {answered && opt.correct ? <CheckIcon size={16} /> : null}
              </button>
            );
          })}
        </div>

        {answered ? (
          <div className="scenario__feedback">
            <strong>{scenario.options[selected as number].correct ? 'Correct.' : 'Not quite.'}</strong>{' '}
            {scenario.options[selected as number].feedback}
          </div>
        ) : null}

        <div className="scenario__nav">
          <span className="small muted">
            {correct} correct so far
          </span>
          <Button size="sm" onClick={next} disabled={!answered}>
            {isLast ? 'See results' : 'Next'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
