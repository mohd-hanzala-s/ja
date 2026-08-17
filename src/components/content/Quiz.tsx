import { useEffect, useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { CheckIcon } from '../ui/Icon';
import { useProgress } from '../../context/ProgressContext';
import type { QuizQuestion } from '../../data/fundamentals-exercises';

interface QuizProps {
  moduleId: string;
  questions: QuizQuestion[];
}

export function Quiz({ moduleId, questions }: QuizProps) {
  const { recordScore } = useProgress();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);
  const [recorded, setRecorded] = useState(false);

  const question = questions[index];

  function check() {
    if (selected === null || submitted) return;
    setSubmitted(true);
    if (selected === question.correctIndex) setCorrect((c) => c + 1);
  }

  function next() {
    if (index === questions.length - 1) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
    }
  }

  useEffect(() => {
    if (finished && !recorded) {
      recordScore(moduleId, correct, questions.length);
      setRecorded(true);
    }
  }, [finished, recorded, correct, moduleId, questions.length, recordScore]);

  function restart() {
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setCorrect(0);
    setFinished(false);
    setRecorded(false);
  }

  if (finished) {
    const pct = Math.round((correct / questions.length) * 100);
    return (
      <Card padded className="quiz quiz--summary">
        <span className="eyebrow">Knowledge check</span>
        <h3>
          You scored {correct} of {questions.length}.
        </h3>
        <div className="quiz__scorebar">
          <div className="quiz__scorebar-fill" style={{ width: `${pct}%` }} />
        </div>
        <p className="muted small">
          {pct >= 80
            ? 'Strong foundation. Your score is saved to your progress.'
            : 'Your score is saved to your progress. Revisit the Learn phase and retry.'}
        </p>
        <Button onClick={restart}>Retake the quiz</Button>
      </Card>
    );
  }

  return (
    <div>
      <div className="quiz__progress small muted">
        Question {index + 1} of {questions.length} · {correct} correct
      </div>
      <Card padded className="quiz">
        <p className="quiz__question">{question.question}</p>
        <div className="quiz__options">
          {question.options.map((opt, i) => {
            const cls = [
              'quiz__option',
              submitted && i === question.correctIndex ? 'quiz__option--correct' : '',
              submitted && selected === i && i !== question.correctIndex ? 'quiz__option--wrong' : '',
              selected === i ? 'quiz__option--selected' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button
                key={i}
                type="button"
                className={cls}
                onClick={() => !submitted && setSelected(i)}
                disabled={submitted}
              >
                <span className="quiz__key">{String.fromCharCode(65 + i)}</span>
                <span>{opt}</span>
                {submitted && i === question.correctIndex ? <CheckIcon size={16} /> : null}
              </button>
            );
          })}
        </div>

        {submitted ? (
          <div className="quiz__feedback">
            <Badge variant={selected === question.correctIndex ? 'success' : 'danger'}>
              {selected === question.correctIndex ? 'Correct' : 'Incorrect'}
            </Badge>
            <p className="muted small" style={{ marginTop: 8 }}>
              {question.explanation}
            </p>
          </div>
        ) : null}

        <div className="quiz__nav">
          {submitted ? (
            <Button size="sm" onClick={next}>
              {index === questions.length - 1 ? 'See results' : 'Next question'}
            </Button>
          ) : (
            <Button size="sm" onClick={check} disabled={selected === null}>
              Check answer
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
