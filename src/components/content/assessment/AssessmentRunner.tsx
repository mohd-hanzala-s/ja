import { useEffect, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import {
  questionsForLevel,
  levelModuleId,
  readAnswers,
  type AssessmentLevelId,
  type AssessmentAnswers,
} from '../../../data/assessments';

interface AssessmentRunnerProps {
  level: AssessmentLevelId;
}

export function AssessmentRunner({ level }: AssessmentRunnerProps) {
  const { progress, recordData, recordScore } = useProgress();
  const moduleId = levelModuleId(level);
  const questions = questionsForLevel(level);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<AssessmentAnswers>(() => readAnswers(progress[moduleId]?.data));
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const correctCount = Object.values(answers).filter(Boolean).length;

  function check() {
    if (selected === null || submitted) return;
    setSubmitted(true);
    setAnswers((prev) => ({ ...prev, [question.id]: selected === question.correctIndex }));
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
    if (finished) {
      const total = questions.length;
      const correct = questions.filter((q) => answers[q.id]).length;
      recordData(moduleId, { answers });
      recordScore(moduleId, correct, total);
    }
  }, [finished]); // eslint-disable-line react-hooks/exhaustive-deps

  function restart() {
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setAnswers({});
    setFinished(false);
  }

  if (questions.length === 0) return null;

  if (finished) {
    const correct = questions.filter((q) => answers[q.id]).length;
    const pct = Math.round((correct / questions.length) * 100);
    return (
      <Card padded className="quiz quiz--summary">
        <span className="eyebrow">{level} assessment</span>
        <h3>
          You scored {correct} of {questions.length}.
        </h3>
        <div className="quiz__scorebar">
          <div className="quiz__scorebar-fill" style={{ width: `${pct}%` }} />
        </div>
        <p className="muted small">
          {pct >= 80
            ? 'Strong result. It feeds your capability scorecard below.'
            : 'Your result is saved. Review the concepts and retry.'}
        </p>
        <Button onClick={restart}>Retake this level</Button>
      </Card>
    );
  }

  return (
    <div>
      <div className="quiz__progress small muted">
        {level} · Question {index + 1} of {questions.length} · {correctCount} correct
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
