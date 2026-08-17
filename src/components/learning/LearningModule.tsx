import { useMemo, useState, type ReactNode } from 'react';
import { useProgress } from '../../context/ProgressContext';
import { LEARNING_PHASES } from '../../data/topics';
import { Button } from '../ui/Button';
import { CheckIcon, ArrowLeftIcon, ArrowRightIcon } from '../ui/Icon';

export interface LearningStep {
  id: string;
  phase: string;
  title: string;
}

interface LearningModuleProps {
  moduleId: string;
  moduleTitle: string;
  stage?: number;
  steps?: LearningStep[];
  renderStep?: (step: LearningStep) => ReactNode;
}

function Placeholder({ step, stage }: { step: LearningStep; stage?: number }) {
  return (
    <div className="lm__placeholder">
      <p>
        <strong>{step.title}</strong> — {step.phase.toLowerCase()} content for this module
        {stage ? ` arrives in Stage ${stage}` : ' arrives in a later stage'}.
      </p>
    </div>
  );
}

export function LearningModule({
  moduleId,
  moduleTitle,
  stage,
  steps,
  renderStep,
}: LearningModuleProps) {
  const { progress, markComplete, setProgress } = useProgress();
  const [index, setIndex] = useState(0);

  const resolvedSteps = useMemo<LearningStep[]>(
    () =>
      steps ??
      LEARNING_PHASES.map((p) => ({ id: p.key, phase: p.key, title: p.label })),
    [steps]
  );

  const total = resolvedSteps.length;
  const step = resolvedSteps[index];
  const isLast = index === total - 1;
  const isComplete = Boolean(progress[moduleId]?.completed);

  function go(next: number) {
    const clamped = Math.max(0, Math.min(total - 1, next));
    setIndex(clamped);
    setProgress(moduleId, Math.round(((clamped + 1) / total) * 100));
  }

  function complete() {
    markComplete(moduleId);
  }

  return (
    <div className="lm">
      <nav className="lm__stepper" aria-label={`${moduleTitle} phases`}>
        {resolvedSteps.map((s, i) => {
          const cls = [
            'lm__step',
            i === index ? 'is-active' : '',
            i < index || (isComplete && i <= index) ? 'is-done' : '',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <button key={s.id} type="button" className={cls} onClick={() => setIndex(i)}>
              <span className="lm__step-dot">{i < index || isComplete ? <CheckIcon size={14} /> : i + 1}</span>
              <span>{s.title}</span>
            </button>
          );
        })}
      </nav>

      <div className="lm__panel">
        <span className="lm__phase-tag">
          {step.phase} · {index + 1} of {total}
        </span>
        <h3>{step.title}</h3>
        <div className="lm__body">
          {renderStep ? renderStep(step) : <Placeholder step={step} stage={stage} />}
        </div>

        <div className="lm__nav">
          <Button variant="ghost" size="sm" disabled={index === 0} onClick={() => go(index - 1)}>
            <ArrowLeftIcon size={16} />
            Previous
          </Button>
          {isLast ? (
            <Button size="sm" onClick={complete} disabled={isComplete}>
              {isComplete ? (
                <>
                  <CheckIcon size={16} /> Completed
                </>
              ) : (
                'Mark module complete'
              )}
            </Button>
          ) : (
            <Button size="sm" onClick={() => go(index + 1)}>
              Next
              <ArrowRightIcon size={16} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
